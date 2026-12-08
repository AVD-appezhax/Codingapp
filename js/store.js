// Progress store. Everything is an append-only list of events with unique ids, so copies from
// different devices merge by union (no conflicts). Saved to localStorage on every device.
// When the page runs as a claude.ai artifact, events also sync through the artifact's private
// per-user database. Copies hosted elsewhere (GitHub Pages, Streamlit) can sync with a sync code (CODE below).
(function () {
  const KEY = 'cs1cp2.v1';
  const S = { dev: '', events: [], byId: new Set(), settings: { theme: 'auto', minutes: 10, focus: 'balanced' }, sync: { mode: 'local', status: 'Not connected', last: null }, listeners: [] };
  let seq = 0;
  function rid() { return Math.random().toString(36).slice(2, 8); }
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw) { S.dev = typeof raw.dev === 'string' ? raw.dev : ''; S.events = (raw.events || []).filter(validEvent); Object.assign(S.settings, cleanSettings(raw.settings)); seq = raw.seq || 0; }
    } catch (e) { console.warn('progress load failed', e); }
    if (!S.dev) S.dev = 'd' + rid();
    S.events.sort((a, b) => a.t - b.t); S.byId = new Set(S.events.map(e => e.i));
  }
  let saveTimer = null;
  function saveLocal() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify({ dev: S.dev, seq, events: S.events, settings: S.settings })); }
      catch (e) { S.sync.status = 'Local storage full: export a backup now'; emit(); }
    }, 50);
  }
  function emit() { S.listeners.forEach(f => { try { f(); } catch (e) { console.error(e); } }); }
  // Compact event: i id, t time(ms), y type, c concept/lesson/task id, s source, k item key, o score 0..1,
  // h hint used, x solution seen, m misconception tag, d duration (s), f self-marked, v extra value
  function add(ev) {
    const e = Object.assign({ i: S.dev + '-' + (++seq).toString(36), t: Date.now() }, ev);
    if (typeof e.o === 'number') e.o = Math.round(e.o * 100) / 100;
    S.events.push(e); S.byId.add(e.i); saveLocal(); SYNC.queue(e); emit();
    return e;
  }
  // Events and settings from other devices, sync codes and backup files are untrusted: anyone with a sync code
  // can write to it. Only known event types with the expected field types are merged, and settings are whitelisted.
  const TYPES = new Set(['a', 'study', 'lesson', 'race', 'sess']);
  const fin = v => typeof v === 'number' && isFinite(v);
  const optStr = v => v == null || (typeof v === 'string' && v.length <= 200);
  const optNum = v => v == null || fin(v);
  const optFlag = v => v == null || typeof v === 'boolean' || fin(v);
  function validEvent(e) {
    if (!e || typeof e !== 'object' || typeof e.i !== 'string' || !e.i || e.i.length > 80 || !fin(e.t) || !TYPES.has(e.y)) return false;
    if (!optStr(e.c) || !optStr(e.s) || !optStr(e.k) || !optStr(e.m) || !optNum(e.o) || !optNum(e.d) || !optFlag(e.h) || !optFlag(e.x) || !optFlag(e.f)) return false;
    if (e.r != null && !(Array.isArray(e.r) && e.r.every(x => typeof x === 'string'))) return false;
    if (e.y === 'race') return typeof e.c === 'string' && fin(e.v);
    if (e.y === 'sess') return !!e.v && typeof e.v === 'object' && fin(e.v.n) && fin(e.v.acc) && optNum(e.v.min);
    return e.v == null || typeof e.v === 'string' || fin(e.v);
  }
  const SETTINGS = {
    theme: v => ['auto', 'light', 'dark'].includes(v), minutes: v => [5, 10, 20, 30].includes(v), focus: v => ['balanced', 'P1', 'P2'].includes(v),
    xpGoal: v => [10, 20, 30, 50].includes(v), level: v => ['zero', 'some', 'py'].includes(v), skipZero: v => typeof v === 'boolean',
    sound: v => typeof v === 'boolean', onboarded: v => typeof v === 'boolean', examDate: v => v === '' || (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)), updated: fin
  };
  const SKEW = 5 * 60e3; // a device clock may run a little fast, but a far-future 'updated' must not win forever
  function cleanSettings(s) {
    const o = {}; if (!s || typeof s !== 'object') return o;
    for (const k in SETTINGS) if (Object.prototype.hasOwnProperty.call(s, k) && SETTINGS[k](s[k])) o[k] = s[k];
    if (o.updated != null) o.updated = Math.min(o.updated, Date.now() + SKEW);
    return o;
  }
  function merge(list) {
    let n = 0;
    for (const e of list || []) if (validEvent(e) && !S.byId.has(e.i)) { S.events.push(e); S.byId.add(e.i); n++; }
    if (n) { S.events.sort((a, b) => a.t - b.t); saveLocal(); emit(); }
    return n;
  }
  function setSetting(k, v) { S.settings[k] = v; saveLocal(); SYNC.saveSettings(); emit(); }
  function exportJSON() { return JSON.stringify({ app: 'gcse-cs-1cp2', version: 1, exported: new Date().toISOString(), dev: S.dev, settings: S.settings, events: S.events }); }
  function importJSON(text) {
    const d = JSON.parse(text);
    if (!d || d.app !== 'gcse-cs-1cp2' || !Array.isArray(d.events)) throw new Error('This is not a backup from this app.');
    const n = merge(d.events); SYNC.pushAll(); return n;
  }
  function reset() { S.events = []; S.byId = new Set(); seq = 0; saveLocal(); emit(); }

  // ---- Sync adapter: claude.ai artifact database (private per user, syncs between devices) ----
  // Each device writes only its own documents (ev-<device>-<yyyymm>-<part>), so writes never collide.
  const SET_DOC = 'settings-1cp2';
  const SYNC = {
    db: null, col: null, cloud: new Set(), dirty: new Set(), writing: false, timer: null,
    async init() {
      if (!window.claude || typeof window.claude.use !== 'function') { if (!CODE.init()) { S.sync.status = 'This copy saves on this device only. Turn on sync with a sync code, or use a backup file.'; emit(); } return; }
      S.sync.status = 'Connecting…'; emit();
      try {
        const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
        const uid = user ? await user.id() : null;
        if (!db || !uid) { S.sync.status = 'Sign in to claude.ai to sync between devices. Saving on this device only.'; emit(); return; }
        this.db = db; this.col = db.collection('data/users/' + uid);
        S.sync.mode = 'cloud';
        let loaded = false;
        const timeout = setTimeout(() => { if (!loaded) { S.sync.status = 'Sync server not answering yet; progress is saved on this device.'; emit(); } }, 10000);
        this.col.onSnapshot(snap => {
          for (const d of snap.docs) {
            const b = d.data(); if (!b) continue;
            // v:1 documents belong to the old 4CP0 version of this app (different statement numbers): ignore them
            if (d.id !== SET_DOC && b.v !== 2) continue;
            if (Array.isArray(b.e)) { const l = b.e.map(unpack); l.forEach(x => this.cloud.add(x.i)); merge(l); }
            if (d.id === SET_DOC && b.s && !loaded) { const rs = cleanSettings(b.s); if ((rs.updated || 0) > (S.settings.updated || 0)) { Object.assign(S.settings, rs); saveLocal(); emit(); } }
          }
          if (!snap.metadata.fromCache) { clearTimeout(timeout); if (!loaded) { loaded = true; this.pushAll(); } S.sync.status = 'Synced across your devices'; S.sync.last = Date.now(); emit(); }
        }, err => { clearTimeout(timeout); S.sync.status = 'Sync stopped (' + err.code + '). Progress is still saved on this device.'; emit(); });
      } catch (e) { S.sync.status = 'Sync unavailable: ' + (e.message || e); emit(); }
    },
    chunks() {
      // one pass: own events grouped into documents of at most 800 events per month
      const m = new Map(), count = {};
      for (const e of S.events) {
        if (!e.i.startsWith(S.dev + '-')) continue;
        const mo = month(e.t), n = count[mo] = (count[mo] || 0) + 1;
        const key = 'ev-' + S.dev + '-' + mo + '-' + Math.floor((n - 1) / 800);
        if (!m.has(key)) m.set(key, []); m.get(key).push(e);
      }
      return m;
    },
    queue(e) {
      if (CODE.id) { CODE.soon(); return; }
      if (!this.col || !e.i.startsWith(S.dev + '-')) return;
      const mo = month(e.t), n = S.events.filter(x => x.i.startsWith(S.dev + '-') && month(x.t) === mo).length;
      this.dirty.add('ev-' + S.dev + '-' + mo + '-' + Math.floor((n - 1) / 800)); this.schedule();
    },
    pushAll() {
      // write every document of this device; imported events (other device ids) go in an import document
      if (CODE.id) { CODE.soon(); return; }
      if (!this.col) return;
      if (S.events.some(e => !e.i.startsWith(S.dev + '-') && !this.cloud.has(e.i))) this.dirty.add('import-' + S.dev + '-' + Date.now().toString(36));
      for (const k of this.chunks().keys()) this.dirty.add(k);
      this.schedule();
    },
    schedule() { clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 1500); },
    async flush() {
      if (this.writing || !this.col) return;
      this.writing = true;
      try {
        while (this.dirty.size) {
          const key = this.dirty.values().next().value; this.dirty.delete(key);
          const list = key.startsWith('import-') ? S.events.filter(e => !e.i.startsWith(S.dev + '-') && !this.cloud.has(e.i)).slice(-1500) : (this.chunks().get(key) || []);
          try { await this.col.doc(key).set({ v: 2, e: list.map(pack) }); }
          catch (err) {
            if (err.code === 'unavailable') { this.dirty.add(key); await new Promise(r => setTimeout(r, 2000 + Math.random() * 2000)); continue; }
            S.sync.status = err.code === 'quota_exceeded' ? 'Cloud storage full: export a backup.' : 'Sync write failed (' + err.code + '). Saved on this device.'; emit(); break;
          }
          S.sync.last = Date.now(); S.sync.status = 'Synced across your devices'; emit();
        }
      } finally { this.writing = false; }
    },
    async saveSettings() {
      S.settings.updated = Date.now();
      if (CODE.id) { CODE.soon(); return; }
      if (!this.col) return;
      try { await this.col.doc(SET_DOC).set({ s: S.settings }); } catch (e) { /* settings are also local */ }
    }
  };
  // ---- Sync adapter 2: sync code, for copies hosted outside claude.ai ----
  // All devices share one JSON document on jsonblob.com (free, no account). Each sync downloads it,
  // merges by event id (a union, so nothing is lost or duplicated) and uploads the union if this
  // device has events or newer settings the document lacks. If two devices upload at the same moment,
  // one can drop the other's newest events from the document, but every device keeps its own events
  // and puts them back on its next sync, so all copies converge.
  // Anyone who has the code can read and change the document; it holds only answers and settings.
  const CODE = {
    LS: 'cs1cp2.sync', id: null, busy: false, again: false, t: null, poll: null, vis: false, added: 0,
    base() { return window.SYNC_BASE || 'https://jsonblob.com/api/jsonBlob'; },
    init() {
      this.id = localStorage.getItem(this.LS);
      if (!this.id) return false;
      S.sync.mode = 'code'; S.sync.status = 'Syncing with your sync code…'; emit();
      this.start(); this.sync(); return true;
    },
    start() {
      clearInterval(this.poll);
      this.poll = setInterval(() => { if (!document.hidden) this.sync(); }, 60000);
      if (!this.vis) {
        this.vis = true;
        document.addEventListener('visibilitychange', () => { if (!document.hidden && this.id) this.sync(); });
        window.addEventListener('online', () => { if (this.id) this.sync(); });
      }
    },
    soon() { clearTimeout(this.t); this.t = setTimeout(() => this.sync(), 4000); },
    body() { return JSON.stringify({ app: 'gcse-cs-1cp2', v: 2, s: S.settings, e: S.events.map(pack) }); },
    async req(method, url, body) {
      const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body, cache: 'no-store' });
      if (!r.ok) { const e = new Error(method + ' ' + r.status); e.status = r.status; throw e; }
      return r;
    },
    clean(code) {
      code = String(code || '').trim();
      const m = code.match(/(?:jsonBlob\/|join-)([A-Za-z0-9-]{6,80})/); if (m) code = m[1];
      return /^[A-Za-z0-9-]{6,80}$/.test(code) ? code : null;
    },
    async create() {
      const r = await this.req('POST', this.base(), this.body());
      let id = r.headers.get('x-jsonblob-id') || r.headers.get('x-jsonblob') || '';
      if (!id) id = (r.headers.get('location') || '').split('/').pop();
      id = this.clean(id);
      if (!id) throw new Error('the sync service did not send back a code');
      this.save(id); S.sync.status = 'Synced across your devices (sync code)'; S.sync.last = Date.now(); emit();
      return id;
    },
    async join(code) {
      const id = this.clean(code); if (!id) throw new Error('That does not look like a sync code.');
      const prev = this.id; this.id = id;
      try { await this.sync(true); } catch (e) { this.id = prev; throw e; }
      this.save(id); return this.added;
    },
    save(id) { this.id = id; localStorage.setItem(this.LS, id); S.sync.mode = 'code'; this.start(); },
    leave() { localStorage.removeItem(this.LS); this.id = null; clearInterval(this.poll); S.sync.mode = 'local'; S.sync.status = 'Sync is off on this device. Progress stays here.'; emit(); },
    link() {
      if (!this.id) return '';
      if (/^https?:$/.test(location.protocol)) return location.origin + location.pathname + '#join-' + this.id;
      // single-file build inside Streamlit (about:srcdoc): link to the Streamlit page; it passes ?join= back in
      try { const t = window.top.location; return t.origin + t.pathname + '?join=' + this.id; } catch (e) { return ''; }
    },
    async sync(strict) {
      if (!this.id) return;
      if (this.busy) { this.again = true; return; }
      this.busy = true; this.added = 0;
      try {
        const r = await this.req('GET', this.base() + '/' + this.id);
        const d = await r.json();
        if (!d || d.app !== 'gcse-cs-1cp2' || !Array.isArray(d.e)) { const e = new Error('That code is not a sync code for this app.'); e.status = 'app'; throw e; }
        const remote = d.e.map(unpack), ids = new Set(remote.map(x => x.i));
        this.added = merge(remote);
        let push = S.events.some(x => !ids.has(x.i));
        const rs = cleanSettings(d.s), ru = rs.updated || 0, lu = S.settings.updated || 0;
        if (ru > lu) { Object.assign(S.settings, rs); saveLocal(); emit(); } else if (lu > ru) push = true;
        if (push) await this.req('PUT', this.base() + '/' + this.id, this.body());
        S.sync.status = 'Synced across your devices (sync code)'; S.sync.last = Date.now(); emit();
      } catch (e) {
        if (strict) throw e.status === 404 ? new Error('No synced progress was found for that code.') : e;
        S.sync.status = e.status === 404 ? 'The sync code was not found on the server (it may have expired). Your progress is safe here: turn sync off and create a new code.'
          : navigator.onLine === false ? 'Offline: progress is saved here and will sync when you reconnect.'
          : 'Sync failed (' + (e.message || e) + '). Progress is saved on this device.';
        emit();
      } finally {
        this.busy = false;
        if (this.again) { this.again = false; this.soon(); }
      }
    }
  };
  // field order for packing events into arrays (smaller documents)
  const F = ['i', 't', 'y', 'c', 's', 'k', 'o', 'h', 'x', 'm', 'd', 'f', 'v'];
  function pack(e) { const a = F.map(f => e[f] === undefined ? null : e[f]); while (a.length && a[a.length - 1] === null) a.pop(); return a; }
  function unpack(a) { if (!Array.isArray(a)) return a; const e = {}; F.forEach((f, i) => { if (a[i] !== null && a[i] !== undefined) e[f] = a[i]; }); return e; }
  function month(t) { const d = new Date(t); return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0'); }

  window.STORE = { S, validEvent, cleanSettings, load, add, merge, setSetting, exportJSON, importJSON, reset, on: f => S.listeners.push(f), SYNC, CODE, pack, unpack };
})();

// Router, navigation and start-up.
(function () {
  const { $, ICONS } = window.UI, V = window.VIEWS;
  const NAV = [['today', 'Today', 'today'], ['learn', 'Learn Python', 'learn'], ['p1', 'Paper 1', 'p1'], ['p2', 'Paper 2', 'p2'], ['tracker', 'Spec tracker', 'tracker'], ['freq', 'Exam frequency', 'freq'], ['progress', 'Progress', 'progress'], ['settings', 'Settings', 'settings']];
  const BOTTOM = [['today', 'Today'], ['learn', 'Learn'], ['p1', 'Paper 1'], ['p2', 'Paper 2'], ['more', 'More']];
  const SECTION = { join: 'settings', lesson: 'learn', concept: 'tracker', topic: 'p1', code: 'p2', codeitem: 'p2', lab: 'p2', labtask: 'p2', scratch: 'p2', pseudo: 'p2', race: 'today', blitz: 'today', surprise: 'today', go: 'today', play: 'today' };
  function nav(active, sec) {
    sec = sec || SECTION[active] || active;
    $('#side').innerHTML = '<div class="brand">' + window.UI.mascot('happy', 44) + '<span>CS with Pip<small>Edexcel GCSE 1CP2</small></span></div>' + NAV.map(([h, t, i], k) => (k === 4 ? '<div class="sep"></div>' : '') + `<a href="#/${h}" class="${sec === h ? 'on' : ''}" ${sec === h ? 'aria-current="page"' : ''}>${ICONS[i]}${t}</a>`).join('');
    const moreSet = ['tracker', 'freq', 'progress', 'settings', 'more', 'report'];
    $('#bnav').innerHTML = BOTTOM.map(([h, t]) => { const on = sec === h || (h === 'more' && moreSet.includes(sec)); return `<a href="#/${h}" class="${on ? 'on' : ''}" ${on ? 'aria-current="page"' : ''}>${ICONS[h] || ICONS.more}<span>${t}</span></a>`; }).join('');
  }
  // claude.ai only passes plain #names (letters, digits, hyphens) between the page and its URL,
  // so routes are written as #concept-3-1-2, #tracker-due, #freq-p2. Links in the code use #/path and are converted.
  function plain(h) {
    const [path, qs] = h.replace(/^#\/?/, '').split('?'); const q = new URLSearchParams(qs || '');
    let [r, a] = path.split('/'); a = a ? decodeURIComponent(a) : '';
    if (r === 'settings') r = 'backup';
    const extra = q.get('f') || (q.get('p') ? q.get('p').toLowerCase() : '');
    const arg = a.replace(/[.#]/g, '-') || extra;
    return '#' + r + (arg ? '-' + arg : '');
  }
  function unplain(h) {
    h = h.replace(/^#/, '');
    if (h.startsWith('/')) return h.slice(1);
    const i = h.indexOf('-'), r = i < 0 ? h : h.slice(0, i), a = i < 0 ? '' : h.slice(i + 1);
    if (r === 'backup') return 'settings';
    if (!a) return r;
    if (r === 'concept') return 'concept/' + a.replace(/-/g, '.');
    if (r === 'codeitem') { const p = a.split('-'); return 'codeitem/' + encodeURIComponent(p.slice(0, -1).join('.') + '#' + p[p.length - 1]); }
    if (r === 'tracker') return 'tracker?f=' + a;
    if (r === 'freq') return 'freq?p=' + a.toUpperCase();
    return r + '/' + a;
  }
  function go(h) { const t = plain(h); if (location.hash === t) route(); else location.hash = t; }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#/"]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); go(a.getAttribute('href'));
  });
  function route() {
    const h = unplain(location.hash) || 'today';
    const [path, qs] = h.split('?'), parts = path.split('/'), q = new URLSearchParams(qs || '');
    const r = parts[0];
    // leaving a running session: the player shows a summary if anything was answered
    if (r !== 'play' && window.PLAYER.current() && !window.PLAYER.current().ended) { const p = window.PLAYER.current(); if (p.results.length === 0) { /* nothing to save */ } }
    // a lesson belongs to Learn (Python) or Paper 1, depending on its track
    const les = r === 'lesson' && window.ENGINE.LESSONS.find(l => l.id === parts[1]);
    nav(r, les && les.track === 'P1' ? 'p1' : null);
    document.body.classList.toggle('playing', r === 'play' && !!window.PLAYER.current());
    const map = {
      today: V.today, go: V.go, learn: V.learn, lesson: () => V.lesson(parts[1]), concept: () => V.concept(parts[1]), p1: V.paper1, p2: V.paper2,
      topic: () => V.topic(parts[1]), code: () => V.codeTopic(parts[1]), codeitem: () => V.codeItem(parts[1]), lab: V.lab, labtask: () => V.labTask(parts[1]),
      scratch: V.scratch, pseudo: V.pseudo, join: () => V.join(parts.slice(1).join('/')), tracker: () => V.tracker(q), freq: () => V.freq(q), progress: V.progress, settings: V.settings, more: V.more, report: V.report,
      race: V.race, blitz: () => V.blitz(parts[1]), surprise: V.surprise, play: () => window.PLAYER.current() ? window.PLAYER.render() : V.today()
    };
    try { (map[r] || V.notFound)(); } catch (e) { console.error(e); $('#main').innerHTML = '<h1>Something went wrong</h1><pre>' + window.UI.esc(e.stack || e) + '</pre><p><a href="#/today">Back to Today</a></p>'; }
    if (r !== 'play') $('#main').focus({ preventScroll: true });
  }
  window.APP = { go, plain, unplain };
  window.STORE.load();
  V.applyTheme();
  // the Streamlit wrapper passes ?join=<code> from its own URL in as window.__JOIN__
  if (window.__JOIN__ && !location.hash) location.hash = '#join-' + window.__JOIN__;
  window.addEventListener('hashchange', route);
  // start sync before the first render so Settings shows the right state (a sync code is read synchronously)
  window.STORE.SYNC.init();
  route();
  // re-render passive screens when synced data arrives from another device
  let t = null;
  window.STORE.on(() => { clearTimeout(t); t = setTimeout(() => { const r = (unplain(location.hash) || 'today').split(/[/?]/)[0]; if (['today', 'tracker', 'progress', 'learn', 'p1'].includes(r)) route(); }, 400); });
  // offline support where service workers are allowed (the standalone install); silently skipped elsewhere
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* not allowed here */ }
  }
})();

// Offline support for the standalone install: the app shell is cached on install,
// and Python (Pyodide, ~12 MB) is cached the first time it is used.
const VERSION = 'v5-2026-12-08-1cp2-p1-full';
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./js/pyworker.js", "./data/c1.js", "./data/c2.js", "./data/c3.js", "./data/c4.js", "./data/c5.js", "./data/c6.js", "./data/course.js", "./data/exam.js", "./data/py.js", "./data/ref.js", "./data/spec.js", "./data/zero.js", "./fonts/nunito-latin-400-normal.woff2", "./fonts/nunito-latin-700-normal.woff2", "./fonts/nunito-latin-800-normal.woff2", "./fonts/jetbrains-mono-latin-400-normal.woff2", "./fonts/jetbrains-mono-latin-700-normal.woff2", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./js/app.js", "./js/engine.js", "./js/gen.js", "./js/player.js", "./js/runner.js", "./js/store.js", "./js/ui.js", "./js/views.js", ];
self.addEventListener('install', e => { e.waitUntil(caches.open('shell-' + VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !k.endsWith(VERSION) && k !== 'pyodide-0.29.5').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const py = u.pathname.includes('/pyodide/') || u.hostname === 'cdn.jsdelivr.net';
  if ((u.origin !== location.origin && !py) || u.pathname.includes('/api/')) return;
  if (py) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => { if (res.ok) { const c = res.clone(); caches.open('pyodide-0.29.5').then(x => x.put(e.request, c)); } return res; })));
    return;
  }
  // app files: answer from cache at once, refresh the cache in the background (updates show on next open)
  e.respondWith(caches.open('shell-' + VERSION).then(cache => cache.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => hit || (e.request.mode === 'navigate' ? cache.match('./index.html') : Response.error()));
    return hit || net;
  })));
});

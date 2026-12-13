// Network first: always show the newest results when online,
// fall back to the last saved copy at the pool when the signal is weak.
const C = 'ym-v2';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, nav = r.mode === 'navigate';
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // Pages: ask the server every time (cheap "not changed" answer), so new results show up right away.
  e.respondWith(fetch(nav ? new Request(r.url, { cache: 'no-cache', credentials: r.credentials }) : r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(nav ? './' : r, cp)); }
    return res;
  }).catch(() => caches.match(nav ? './' : r).then(m => m || caches.match('./'))));
});

// Pages you have opened keep working offline. Same-origin files only.
const C = 'mansa-v1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  const save = r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)) } return r }
  // Built files have a hash in their name, so a cached copy is always right. Everything else: network first.
  e.respondWith(u.pathname.includes('/assets/')
    ? caches.match(e.request).then(m => m || fetch(e.request).then(save))
    : fetch(e.request).then(save).catch(() => caches.match(e.request)))
})

// The app moved to https://ops.adventurelab.mx . This worker replaces the old one, deletes its saved copies and removes itself.
const CACHE = 'al-ops-v9999';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('al-ops-')).map(k => caches.delete(k))))
  .then(() => self.registration.unregister())
  .then(() => self.clients.matchAll({ type: 'window' }))
  .then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {})))));

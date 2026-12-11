// Champaign service worker (2026-12-10): only here so Android can show "Your turn" / "X joined" notifications.
// It caches NOTHING (no fetch handler), so new uploads still load straight away.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
// tapping a notification brings the game back to the front
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    if (cs.length) return cs[0].focus();
    return self.clients.openWindow('./');
  }));
});

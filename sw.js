/* READINGS.II: retirement of the previous offline shell.
 * Do not register this worker from the new hero. Existing registrations only.
 * Never remove another application's caches or localStorage.
 */
"use strict";
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const prefix = "lectures-dec26:" + new URL(self.registration.scope).pathname + ":";
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix)).map(name => caches.delete(name)));
    await self.clients.claim();
    await self.registration.unregister();
  })());
});

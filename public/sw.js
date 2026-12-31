const CACHE_NAME = 'psifiakos-dafnos-v30';
const CORE_ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './qr-psifiakos-dafnos.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('.apk')) return;

  // Network-first for HTML / page navigations so app updates appear immediately
  const isNavigation =
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html');

  if (isNavigation) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for immutable hashed assets & icons
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});

// ---- Ειδοποιήσεις Web Push (υποστηρίζει Declarative Web Push & in-app banner) ----
self.addEventListener('push', (event) => {
  let d = {};
  try {
    const p = event.data ? event.data.json() : {};
    d = p.notification || p.data || p || {};
  } catch (e) {}
  const title = d.title || '📢 Νέα ανακοίνωση';
  const body = d.body || 'Δείτε τη νέα ανακοίνωση του Συλλόγου.';
  const iconUrl = new URL('./icons/icon-192.png', self.registration.scope).href;
  const navUrl = d.navigate || d.url || new URL('./?announcement=latest', self.registration.scope).href;
  event.waitUntil(
    Promise.all([
      self.registration.showNotification(title, {
        body,
        icon: iconUrl,
        badge: iconUrl,
        data: { url: navUrl },
      }),
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        for (const c of list) {
          c.postMessage({ type: 'DAFNOS_PUSH_BANNER', title, body, url: navUrl });
        }
      }),
    ])
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || './?announcement=latest', self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) {
          c.postMessage({ type: 'DAFNOS_OPEN_LATEST' });
          return c.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});

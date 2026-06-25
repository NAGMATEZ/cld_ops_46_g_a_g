/**
 * Budget Manager PWA — Service Worker
 * Cache-first stratégia minden helyi assetre és CDN függőségre.
 * Az install esemény során azonnal cache-eli az összes szükséges fájlt.
 */

const CACHE_NAME = 'budget-pwa-v1';

// Összes pre-cache-elendő asset: helyi fájlok + CDN függőségek
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './service-worker.js',
  './icon-192.png',
  './icon-512.png',
  'https://unpkg.com/dexie/dist/dexie.js',
  'https://cdn.jsdelivr.net/npm/chart.js'
];

// Install: cache-eljük az összes szükséges fájlt
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Pre-caching assets...');
      return cache.addAll(PRECACHE_ASSETS);
    })
  );
});

// Activate: régi cache-ek törlése, azonnali átvétel
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => {
            console.log('[SW] Régi cache törlése:', key);
            return caches.delete(key);
          })
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch: cache-first stratégia, ismeretlen kérések cache-elése first-use után
self.addEventListener('fetch', (event) => {
  // Csak GET kéréseket cache-eljük
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Cache-ben megtalálható: azonnal visszaadjuk
      if (cachedResponse) {
        return cachedResponse;
      }

      // Nincs cache-ben: hálózatról töltjük, majd cache-eljük (CDN-ek, Tesseract worker, stb.)
      return fetch(event.request)
        .then((networkResponse) => {
          // Csak sikeres, alapvető válaszokat cache-eljük (nem opaque)
          if (
            networkResponse &&
            networkResponse.ok &&
            (event.request.url.startsWith('http://') ||
              event.request.url.startsWith('https://'))
          ) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Hálózat sem elérhető, offline fallback
          if (event.request.destination === 'document') {
            return caches.match('./index.html');
          }
          return new Response('Offline', {
            status: 503,
            statusText: 'Service Unavailable'
          });
        });
    })
  );
});

// Skip waiting üzenet kezelése (frissítési flow)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

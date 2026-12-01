/* Avocat DZ — عامل خدمة: تخزين مؤقت للأصول الثابتة (stale-while-revalidate) */
const CACHE = 'avocat-dz-v6';
const ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './terms.html',
  './disclaimer.html',
  './complaints.html',
  './register.html',
  './login.html',
  './profile.html',
  './admin.html',
  './css/styles.css',
  './js/config.js',
  './js/data.js',
  './js/app.js',
  './js/vendor/supabase.js',
  './js/vendor/591.supabase.js',
  './manifest.webmanifest',
  './assets/icon.svg',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) return;
  // لا تخزين مؤقت لطلبات Supabase (بيانات حساسة)
  if (event.request.url.includes('supabase')) return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});

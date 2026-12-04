// JEE Sprint '27 — Offline-First PWA Service Worker
// Network-first for app shell & ES modules (fresh deploys show instantly when online,
// full offline fallback when disconnected); cache-first for KaTeX & fonts.
const CACHE_NAME = 'jee-sprint-27-v25';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './theme_studio.js',
  './sync.js',
  './planner.js',
  './manifest.json',
  './data/syllabus.js',
  './data/i18n.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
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
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never cache Supabase auth/API/realtime or non-http(s)
  if (!url.protocol.startsWith('http')) return;
  if (url.hostname.includes('supabase.co')) return;

  const isSameOrigin = url.origin === self.location.origin;
  const isStaticCdn = url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';

  if (isStaticCdn) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fetched = fetch(req).then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => cached);
        return cached || fetched;
      })
    );
    return;
  }

  if (isSameOrigin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
  }
});

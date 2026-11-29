// Bump VERSION on every deploy that changes cached files. Old caches are deleted on activate.
const VERSION = 'v2';
const SHELL = `shazly-shell-${VERSION}`;
const RUNTIME = `shazly-runtime-${VERSION}`;
const BASE = new URL('./', self.location).pathname; // e.g. /portfolio-app/
const FILES = [
  '', 'index.html', 'style.css', 'script.js', 'offline.html', 'manifest.webmanifest',
  'img/hassan.jpg', 'img/planner.jpg', 'img/tasty.jpg', 'img/fizzup.jpg',
  'icons/7-hs-icon-192.png', 'icons/8-hs-icon-512.png', 'icons/11-hs-apple-touch.png'
];
const SHELL_FILES = FILES.map((f) => BASE + f);
const OWN = new Set(SHELL_FILES);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![SHELL, RUNTIME].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: cache after first load so text looks right offline.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(staleWhileRevalidate(req, RUNTIME));
    return;
  }
  // Only handle this app's own files.
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    if (url.pathname !== BASE && url.pathname !== BASE + 'index.html') return;
    // Network first so updates show right away; cache or offline page when offline.
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(BASE + 'index.html', copy)); return res; })
        .catch(() => caches.match(BASE + 'index.html').then((r) => r || caches.match(BASE + 'offline.html')))
    );
    return;
  }
  if (OWN.has(url.pathname)) {
    e.respondWith(staleWhileRevalidate(req, SHELL));
  }
});

function staleWhileRevalidate(req, cacheName) {
  return caches.open(cacheName).then((cache) =>
    cache.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
}

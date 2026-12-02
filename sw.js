// Bump VERSION on every deploy that changes cached files. Old caches are deleted on activate.
const VERSION = 'v4';
const SHELL = `shazly-shell-${VERSION}`;
const RUNTIME = `shazly-runtime-${VERSION}`;
const BASE = new URL('./', self.location).pathname; // e.g. /portfolio-app/

// Everything the app needs to work offline, including the three projects.
const FILES = [
  '', 'index.html', 'style.css', 'script.js', 'offline.html', 'manifest.webmanifest',
  'img/hassan.jpg', 'img/planner.jpg', 'img/tasty.jpg', 'img/fizzup.jpg',
  'icons/7-hs-icon-192.png', 'icons/8-hs-icon-512.png', 'icons/11-hs-apple-touch.png',
  'apps/study-planner/', 'apps/study-planner/index.html', 'apps/study-planner/style.css', 'apps/study-planner/script.js',
  'apps/restaurant-landing/', 'apps/restaurant-landing/index.html', 'apps/restaurant-landing/style.css', 'apps/restaurant-landing/script.js',
  'apps/restaurant-landing/img/1-bowl.jpg', 'apps/restaurant-landing/img/2-brunch.jpg', 'apps/restaurant-landing/img/3-cafe.jpg',
  'apps/restaurant-landing/img/4-cake.jpg', 'apps/restaurant-landing/img/5-hero.jpg', 'apps/restaurant-landing/img/6-mezze.jpg',
  'apps/restaurant-landing/img/7-plates.jpg', 'apps/restaurant-landing/img/8-ribs.jpg', 'apps/restaurant-landing/img/9-rice.jpg',
  'apps/restaurant-landing/img/10-salad.jpg', 'apps/restaurant-landing/img/11-salmon.jpg', 'apps/restaurant-landing/img/12-table.jpg',
  'apps/product-landing/', 'apps/product-landing/index.html', 'apps/product-landing/style.css', 'apps/product-landing/script.js',
  'apps/product-landing/img/13-iced.jpg', 'apps/product-landing/img/14-juices.jpg'
];
const SHELL_FILES = FILES.map((f) => BASE + f);

// Google Fonts used by the pages. Saved at install so text looks right offline from the first run.
const FONT_CSS = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;700&display=swap',
  'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,400&family=DM+Sans:wght@400;500;700&display=swap',
  'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;600;800&display=swap',
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap'
];

async function precacheFonts() {
  const cache = await caches.open(RUNTIME);
  for (const url of FONT_CSS) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const css = await res.clone().text();
      await cache.put(url, res);
      const files = [...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]);
      await Promise.all(files.map((f) => fetch(f).then((r) => r.ok && cache.put(f, r)).catch(() => {})));
    } catch (err) { /* offline at install: fonts fall back to system fonts */ }
  }
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(SHELL).then((c) => c.addAll(SHELL_FILES))
      .then(() => precacheFonts())
      .then(() => self.skipWaiting())
  );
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

  // Google Fonts: cache first (saved at install), update in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(staleWhileRevalidate(req, RUNTIME, false));
    return;
  }
  // Only handle this app's own files.
  if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;

  if (req.mode === 'navigate') {
    // Saved copy first so it opens instantly and offline; refreshed in the background.
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => {
        const net = fetch(req).then((res) => {
          if (res && res.ok) { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(req, copy)); }
          return res;
        }).catch(() => null);
        return hit || net.then((r) => r || caches.match(BASE + 'offline.html'));
      })
    );
    return;
  }
  e.respondWith(staleWhileRevalidate(req, SHELL, true));
});

function staleWhileRevalidate(req, cacheName, ignoreSearch) {
  return caches.open(cacheName).then((cache) =>
    cache.match(req, { ignoreSearch }).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
}

const CACHE_NAME = "indo2027-atlas-v3";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/styles.css",
  "/data.js",
  "/extras.js",
  "/app.js",
  "/gemini-studio.js",
  "/manifest.webmanifest",
  "/assets/apple-touch-icon.png",
  "/assets/scene-0.jpg",
  "/assets/scene-1.jpg",
  "/assets/scene-2.jpg",
  "/assets/scene-3.jpg",
  "/assets/scene-4.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Only handle same-origin requests; let external APIs (Open-Meteo, FX, Google Maps, YouTube) go direct
  if (url.origin !== self.location.origin) return;

  // Cache-first for local images & icons
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.match(req).then(cached => {
        if (cached) return cached;
        return fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        }).catch(() => cached);
      })
    );
    return;
  }

  // Network-first with cache fallback for HTML/JS/CSS
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then(cached => cached || caches.match("/index.html")))
  );
});

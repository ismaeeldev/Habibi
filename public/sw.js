const CACHE_NAME = "biolivier-pwa-v1";
const CORE_ASSETS = [
  "/",
  "/offline",
  "/manifest.webmanifest",
  "/assets/logo/logo-icon.png",
  "/assets/pwa/icon-192.png",
  "/assets/pwa/icon-512.png",
  "/assets/pwa/maskable-192.png",
  "/assets/pwa/maskable-512.png",
  "/assets/pwa/apple-touch-icon.png",
];

const isSameOrigin = (url) => url.origin === self.location.origin;
const isSensitivePath = (pathname) =>
  pathname.startsWith("/api") ||
  pathname.startsWith("/admin") ||
  pathname.startsWith("/checkout");

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(
          CORE_ASSETS.map(
            (asset) => new Request(asset, { cache: "reload" })
          )
        )
      )
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => (key === CACHE_NAME ? undefined : caches.delete(key)))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (!isSameOrigin(url) || isSensitivePath(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request, event));
    return;
  }

  if (["image", "font", "style", "script"].includes(request.destination)) {
    event.respondWith(staleWhileRevalidate(request, event));
  }
});

async function handleNavigation(request, event) {
  try {
    const response = await fetch(request);
    const cache = await caches.open(CACHE_NAME);
    event.waitUntil(cache.put(request, response.clone()));
    return response;
  } catch {
    return (
      (await caches.match(request)) ||
      (await caches.match("/offline")) ||
      (await caches.match("/"))
    );
  }
}

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  const fresh = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);

  event.waitUntil(fresh);

  return cached || fresh;
}

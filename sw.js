const CACHE = "seerah-v1";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data.js",
  "./manifest.webmanifest",
  "./fonts/amiri-400.woff",
  "./fonts/amiri-700.woff",
  "./fonts/tajawal-400-ar.woff2",
  "./fonts/tajawal-500-ar.woff2",
  "./fonts/tajawal-700-ar.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./img/hira.jpg", "./img/thumb-hira.jpg",
  "./img/isra.jpg", "./img/thumb-isra.jpg",
  "./img/hijra.jpg", "./img/thumb-hijra.jpg",
  "./img/badr.jpg", "./img/thumb-badr.jpg",
  "./img/hudaybiyah.jpg", "./img/thumb-hudaybiyah.jpg",
  "./img/abubakr.jpg", "./img/thumb-abubakr.jpg",
  "./img/bilal.jpg", "./img/thumb-bilal.jpg",
  "./img/khabbab.jpg", "./img/thumb-khabbab.jpg",
  "./img/musab.jpg", "./img/thumb-musab.jpg",
  "./img/saad.jpg", "./img/thumb-saad.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        return res;
      }).catch(() =>
        req.mode === "navigate" ? caches.match("./index.html") : Response.error()
      );
    })
  );
});

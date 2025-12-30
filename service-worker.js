const CACHE_NAME = "cemre-pwa-v1";

const FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",

  "./icon-192.png",
  "./icon-512.png",

  "./muzik1.mp3",
  "./muzik2.mp3",
  "./muzik3.mp3",

  "./1.jpg","./2.jpg","./3.jpg","./4.jpg","./5.jpg",
  "./6.jpg","./7.jpg","./8.jpg","./9.jpg","./10.jpg",
  "./11.jpg","./12.jpg","./13.jpg","./14.jpg","./15.jpg",
  "./16.jpg","./17.jpg","./18.jpg","./19.jpg"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});

const CACHE = "kairo-demo-v1";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/kairo.svg"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener("fetch", event => event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request))));

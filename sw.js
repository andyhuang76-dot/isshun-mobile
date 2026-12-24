// 一瞬手機版：離線快取。先用快取，背景更新；沒網路時仍可開啟。
const CACHE = "isshun-mobile-v1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "./mobile.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./assets/mobile-QorDXpjG.js","./assets/mobile-Bp4BVpWX.css","./assets/sam.worker-BWabaqhs.js"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== "isshun-mobile-models").map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (/\.(onnx|onnx_data|wasm)$/.test(new URL(req.url).pathname)) return; // AI 模型由程式自己存，不重複快取
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req, { ignoreSearch: true });
      const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit ?? net;
    }),
  );
});

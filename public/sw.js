/* لوتکا — Service Worker (PWA)
 * سازگار با پایهٔ مسیر Joorchin (/app/<id>/): هیچ مسیر ریشه‌ای هاردکد نشده،
 * همهٔ مقایسه‌ها روی بخشی از pathname انجام می‌شود و شل از scope ثبت‌شده پر می‌شود.
 */
const CACHE = "lotka-v1";

function scopeUrl() {
  return self.registration.scope;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll([scopeUrl()]))
      .catch(() => undefined),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname;

  // داده‌ها و API: همیشه شبکه، در شکست از کش
  if (path.includes("/api/")) {
    event.respondWith(
      fetch(request).catch(() => caches.match(request).then((r) => r || Response.error())),
    );
    return;
  }

  // تصاویر و استاتیک: کش اول
  const isStatic = path.includes("/images/") || path.includes("/_next/static/");
  if (isStatic) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((res) => {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => undefined);
            return res;
          }),
      ),
    );
    return;
  }

  // صفحات: شبکه اول، بعد کش، بعد شل برنامه
  event.respondWith(
    fetch(request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => undefined);
        return res;
      })
      .catch(() =>
        caches.match(request).then((r) => r || caches.match(scopeUrl()).then((s) => s || Response.error())),
      ),
  );
});

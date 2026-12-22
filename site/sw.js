// Service worker : garde l'application en cache pour qu'elle s'ouvre vite.
// Les données (Supabase) ne sont jamais mises en cache.
const CACHE = "daftar-v65";
const SHELL = ["./", "./index.html", "./style.css", "./app.js", "./config.js", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./vendor/supabase.js", "./vendor/qrcode.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== "daftar-badge").map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // réseau d'abord, cache si hors ligne
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});

// Notification « nouvelle commande » envoyée par Supabase (fonction notify-order)
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {title: "Daftar", body: e.data ? e.data.text() : ""}; }
  e.waitUntil(bumpBadge().then(() => self.registration.showNotification(d.title || "دفتر · Daftar", {
    body: d.body || "", tag: d.tag || "daftar", renotify: true, icon: "./icons/icon-192.png", badge: "./icons/icon-192.png",
    vibrate: [120, 60, 120], data: {url: d.url || "./"}, dir: "auto", lang: "ar"})));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(cs => {
    for (const c of cs) { if ("focus" in c) { c.postMessage({type: "refresh"}); return c.focus(); } }
    return self.clients.openWindow("./");
  }));
});

// Pastille rouge sur l'icône de l'application (nombre de nouvelles commandes)
async function bumpBadge() {
  try {
    const c = await caches.open("daftar-badge"); const r = await c.match("./badge-count");
    const n = (r ? (parseInt(await r.text(), 10) || 0) : 0) + 1;
    await c.put("./badge-count", new Response(String(n)));
    if (self.navigator && self.navigator.setAppBadge) await self.navigator.setAppBadge(n);
  } catch (e) {}
}

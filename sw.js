/* Приложение Tradeoil: хранит на телефоне только саму оболочку (значок, логотип, экран загрузки).
   Данные кабинета каждый раз берутся свежими из Google, здесь они не сохраняются. */
const V = 'tradeoil-shell-2';
const FILES = ['./', './index.html', './manifest.webmanifest', './logo.png', './icon192.png', './icon512.png', './icon180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // сначала сеть (чтобы новая версия оболочки приходила сразу), без сети — сохранённая копия
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

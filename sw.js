/* Hành trang sang Nhật (HP05) · service worker: mở nhanh và học được khi mất mạng.
   Mỗi lần sửa khóa: đổi VERSION cho trùng APP_VER trong config.js và các ?v= trong index.html. */
const VERSION = '1.24.1';
const BASE = new URL(self.registration.scope);
const PREFIX = 'nbdk-' + encodeURIComponent(BASE.pathname) + '-';
const SHELL = PREFIX + 'shell-' + VERSION;
const RUNTIME = PREFIX + 'runtime';
const CORE = ['./', 'offline.html', 'manifest.webmanifest', 'config.js?v=' + VERSION,
  ...['core/core.css', 'core/core.js', 'core/pwa.js', 'core/avatar.js', 'core/shin.js', 'core/shin-live.js', 'core/shin-live.css', 'tk/tk.css', 'tk/plus.css', 'tk/gate.css', 'tk/art.js', 'tk/content.js', 'tk/device.js',
    'tk/engine.js', 'tk/steps.js', 'tk/report.js', 'tk/pin.js', 'tk/extras.js', 'tk/scene.js', 'tk/bay.js', 'tk/dem.js', 'tk/dich.js', 'tk/covers.js', 'tk/faces.js', 'tk/comic.js', 'tk/call.js', 'tk/slip.js', 'tk/ride.js', 'tk/noi.js', 'tk/hoso.js', 'tk/doitien.js', 'tk/xela.js', 'tk/luong.js', 'tk/senpai.js', 'tk/book.js', 'tk/notebook.js', 'tk/actions.js', 'tk/gate.js', 'tk/start.js'].map(p => p + '?v=' + VERSION),
  'icons/app-192.png?v=2'];
const abs = p => new URL(p, BASE).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL).then(cache =>
    Promise.all(CORE.map(p => cache.add(new Request(abs(p), { cache: 'reload' })).catch(() => null)))));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== SHELL && k !== RUNTIME).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'ACTIVATE_UPDATE') event.waitUntil(self.skipWaiting());
});

async function trim(cache, max) {
  const keys = await cache.keys();
  if (keys.length > max) await Promise.all(keys.slice(0, keys.length - max).map(k => cache.delete(k)));
}
async function fromCache(request) {
  const exact = await caches.match(request);
  if (exact) return exact;
  return caches.match(request, { ignoreSearch: true });
}
async function offlinePage() {
  const r = await caches.match(abs('offline.html'));
  return r || new Response('Máy đang mất mạng. Bạn kết nối lại rồi mở khóa học nhé.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
function networkFirst(event, resource = event.request) {
  const request = event.request;
  const net = fetch(resource).then(async response => {
    if (response && response.ok && response.type === 'basic') {
      try { const c = await caches.open(RUNTIME); await c.put(resource, response.clone()); trim(c, 300); } catch (e) {}
    }
    return response;
  });
  event.waitUntil(net.then(() => undefined, () => undefined));
  return (async () => {
    let cached = await fromCache(resource);
    if (!cached && resource !== request) cached = await fromCache(request);
    if (cached?.redirected && request.redirect !== 'follow') cached = null;
    if (!cached) {
      try { return await net; } catch (e) { return request.mode === 'navigate' ? offlinePage() : new Response('', { status: 503 }); }
    }
    let timer;
    const quick = net.then(r => (r && r.ok ? r : cached), () => cached);
    const slow = new Promise(resolve => { timer = setTimeout(() => resolve(cached), 2000); });
    return Promise.race([quick, slow]).finally(() => clearTimeout(timer));
  })();
}
/* tệp có ?v=: bộ nhớ trước (khớp đúng cả ?v=, không bỏ qua phần sau dấu ?) */
async function cacheFirst(event) {
  const request = event.request;
  const hit = await caches.match(request);
  if (hit) return hit;
  let r;
  /* PS1.21.04: mất mạng mà chưa có đúng ?v= → dùng bản đã lưu cùng tệp (khác ?v=, hoặc tải sẵn không có ?v=) */
  try { r = await fetch(request); } catch (e) { const old = await caches.match(request, { ignoreSearch: true }); if (old) return old; throw e; }
  if (r && r.ok && r.type === 'basic') {
    const copy = r.clone();
    event.waitUntil(caches.open(RUNTIME).then(c => c.put(request, copy).then(() => trim(c, 300))).catch(() => undefined));
  }
  return r;
}
/* hình, phông, âm thanh không có ?v=: mở bản đã lưu ngay, cập nhật chạy ngầm */
async function staleRevalidate(event) {
  const request = event.request;
  const hit = await fromCache(request);
  const net = fetch(request).then(async r => {
    if (r && r.ok && r.type === 'basic') { try { const c = await caches.open(RUNTIME); await c.put(request, r.clone()); } catch (e) {} }
    return r;
  });
  if (hit) { event.waitUntil(net.then(() => undefined, () => undefined)); return hit; }
  try { return await net; } catch (e) { return new Response('', { status: 503 }); }
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;
  if (url.pathname.endsWith('/sw.js')) return;
  // Serve the directory index directly, including old bookmarks and PWA shortcuts.
  if (url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.slice(0, -'index.html'.length);
    event.respondWith(networkFirst(event, url.href));
    return;
  }
  const page = request.mode === 'navigate' || /\.html?$/.test(url.pathname) || url.pathname.endsWith('/');
  if (page || url.pathname.endsWith('.webmanifest') || url.pathname.endsWith('/config.js')) event.respondWith(networkFirst(event));
  else if (/(^|&)v=/.test(url.search.slice(1))) event.respondWith(cacheFirst(event));
  else if (/\.(png|jpe?g|webp|gif|svg|woff2?|ttf|mp3|m4a|ogg|wav)$/i.test(url.pathname)) event.respondWith(staleRevalidate(event));
  else event.respondWith(networkFirst(event));
});

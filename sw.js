/* Pulso Studio sin conexión. Con internet siempre se pide lo último a la red; la copia guardada solo se usa si la red falla o tarda más de 4 s.
   No hace falta tocar este archivo al subir de versión: la lista sale de index.html */
const NAME = 'pulso-app', FONTS = 'pulso-fonts';
const refs = html => [...html.matchAll(/(?:src|href)="(\.?\/?[^":#]+?\.(?:js|css|svg|webmanifest|png)(?:\?[^"]*)?)"/g)].map(m => new URL(m[1], self.registration.scope).href);

async function saveApp(res) {
  const html = await res.clone().text();
  if (!/app\.js\?v=/.test(html)) return;
  const c = await caches.open(NAME), list = refs(html);
  /* primero los archivos nuevos y al final la página: así la copia nunca queda a medias */
  await Promise.all(list.map(async u => { if (!(await c.match(u))) { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(u); await c.put(u, r); } }));
  await c.put(self.registration.scope, res.clone());
  for (const k of await c.keys()) if (/\?v=/.test(k.url) && !list.includes(k.url)) await c.delete(k);
}
self.addEventListener('install', e => e.waitUntil(fetch(self.registration.scope, { cache: 'no-cache' }).then(saveApp).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
/* la página avisa de las letras que ya ha cargado, para tenerlas también sin conexión */
self.addEventListener('message', e => {
  const u = (e.data && e.data.fonts || []).filter(x => /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(x));
  e.waitUntil(caches.open(FONTS).then(c => Promise.all(u.map(async x => { if (!(await c.match(x))) try { await c.put(x, await fetch(x, { mode: x.includes('gstatic') ? 'cors' : 'no-cors' })); } catch (err) {} }))));
});
const net = (req, ms) => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('lenta')), ms); fetch(req, { cache: 'no-cache' }).then(r => { clearTimeout(t); ok(r); }, x => { clearTimeout(t); no(x); }); });

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(FONTS).then(async c => { const h = await c.match(r.url); if (h) return h; const n = await fetch(r); c.put(r.url, n.clone()).catch(() => {}); return n; }));
    return;
  }
  if (u.origin !== self.location.origin || !u.href.startsWith(self.registration.scope)) return;
  const home = r.mode === 'navigate' && (u.pathname === new URL(self.registration.scope).pathname || /\/index\.html$/.test(u.pathname)), key = home ? self.registration.scope : u.href;
  e.respondWith((async () => {
    const c = await caches.open(NAME), old = await c.match(key);
    try {
      const n = await net(r.mode === 'navigate' ? r.url : r, old ? 4000 : 30000);
      if (n.ok) { const k = n.clone(); if (home) e.waitUntil(saveApp(k).catch(() => {})); else e.waitUntil(c.put(key, k).catch(() => {})); }
      return n;
    } catch (err) { if (old) return old; throw err; }
  })());
});

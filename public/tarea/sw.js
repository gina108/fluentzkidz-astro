/* CK Kids homework: keeps the app, pictures and voice on the phone so it opens fast,
   even with weak signal. Results and logins (/api) always go to the internet. */
const PAGES = 'tarea-pages', FILES = 'tarea-files', MAX_FILES = 600;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(PAGES).then(c => c.addAll(['/tarea/'])).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const isFile = u => u.origin === location.origin && u.pathname.startsWith('/tarea/') && /\.(png|jpe?g|webp|svg|gif|mp3|m4a|js|css)$/i.test(u.pathname);
const isFont = u => u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin && u.pathname.startsWith('/api/')) return;      // never cache results, codes or links
  if (req.mode === 'navigate' && /^\/tarea\/?(index\.html)?$/.test(u.pathname)) { e.respondWith(page(req)); return; }
  if (isFile(u)) { e.respondWith(file(req)); return; }
  if (isFont(u)) e.respondWith(file(req));
});

/* the page itself: try the internet first (so updates show up), use the saved copy when offline */
async function page(req) {
  const c = await caches.open(PAGES);
  try {
    const r = await fetch(req);
    if (r.ok && r.type === 'basic' && !r.redirected) c.put('/tarea/', r.clone());
    return r;
  } catch (err) {
    return (await c.match('/tarea/')) || Response.error();
  }
}

/* pictures, voice, scripts: use the saved copy right away and refresh it in the background.
   Scripts change name (?v=…) on every update, so an old copy is never used by mistake. */
async function file(req) {
  const c = await caches.open(FILES), key = req.url, hit = await c.match(key);
  const get = () => fetch(key, { credentials: 'same-origin' })
    .then(r => { if (r.ok) { c.put(key, r.clone()); trim(c); } return r; })
    .catch(() => null);
  let res = hit;
  if (!hit) res = await get();
  else if (!/[?&]v=/.test(key)) get();
  if (!res) return fetch(req);
  return req.headers.has('range') && res.status === 200 ? slice(req, res.clone()) : res;
}

/* audio players ask for byte ranges (Safari always does); answer from the full saved file */
async function slice(req, res) {
  const buf = await res.arrayBuffer(), n = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  let a = m && m[1] ? +m[1] : 0, b = m && m[2] ? +m[2] : n - 1;
  if (!m || !m[1] && m[2]) { a = Math.max(0, n - (+m[2] || n)); b = n - 1; }
  b = Math.min(b, n - 1);
  return new Response(buf.slice(a, b + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(b - a + 1),
    'Content-Range': `bytes ${a}-${b}/${n}`, 'Accept-Ranges': 'bytes' } });
}

let trimming = false;
async function trim(c) {
  if (trimming) return; trimming = true;
  try { const keys = await c.keys(); for (const k of keys.slice(0, Math.max(0, keys.length - MAX_FILES))) await c.delete(k); }
  finally { trimming = false; }
}

/* when a week opens, the app sends its pictures and voice so they are ready before the child taps */
self.addEventListener('message', e => {
  const list = e.data && e.data.warm; if (!Array.isArray(list)) return;
  e.waitUntil(caches.open(FILES).then(async c => {
    for (const p of list.slice(0, 200)) {
      const key = new URL(p, location.origin).href;
      if (new URL(key).origin !== location.origin || await c.match(key)) continue;
      try { const r = await fetch(key); if (r.ok) await c.put(key, r); } catch (err) {}
    }
    trim(c);
  }));
});

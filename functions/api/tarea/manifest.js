/* GET /api/tarea/manifest[?t=TOKEN]
   Web app manifest for "Agregar a la pantalla de inicio". With a personal link's token the
   home-screen icon opens that child's homework directly (an iPhone home-screen app keeps its
   own storage, so it would not remember the token otherwise). */
export async function onRequestGet({ request }) {
  const t = new URL(request.url).searchParams.get('t') || '';
  const tok = /^[a-z0-9]{12}$/.test(t) ? t : '';
  const c = (new URL(request.url).searchParams.get('c') || '').toUpperCase(), code = /^[A-Z0-9-]{4,20}$/.test(c) ? c : '';   // class link
  const m = {
    id: '/tarea/', name: 'CK Kids · Tarea de inglés', short_name: 'Tarea CK',
    start_url: '/tarea/' + (tok ? '#t=' + tok : code ? '#c=' + code : ''), scope: '/tarea/', display: 'standalone',
    background_color: '#02D176', theme_color: '#02D176', lang: 'es',
    icons: [
      { src: '/tarea/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
      { src: '/tarea/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
    ]
  };
  return new Response(JSON.stringify(m), { headers: { 'Content-Type': 'application/manifest+json', 'Cache-Control': 'no-store' } });
}

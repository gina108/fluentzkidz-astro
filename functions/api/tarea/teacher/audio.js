import { json } from '../../../../lib/tarea.js';

/* GET /api/teacher/audio?id=RECORDING_ID — streams one voice clip from R2 */
export async function onRequestGet({ request, env }) {
  const id = parseInt(new URL(request.url).searchParams.get('id'), 10);
  if (!id) return json({ error: 'id' }, 400);
  const row = await env.DB.prepare('SELECT r2_key, mime FROM recordings WHERE id = ?').bind(id).first();
  if (!row) return json({ error: 'not found' }, 404);
  const obj = await env.AUDIO.get(row.r2_key);
  if (!obj) return json({ error: 'missing file' }, 404);
  return new Response(obj.body, { headers: { 'Content-Type': row.mime || 'audio/webm', 'Cache-Control': 'private, max-age=3600' } });
}

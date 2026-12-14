import { json, intId, canSee, subjectOk } from '../../../../lib/tarea.js';

/* GET /api/tarea/teacher/audio?id=RECORDING_ID — one voice clip, only for that child's teachers */
export async function onRequestGet({ request, env, data }) {
  const id = intId(new URL(request.url).searchParams.get('id'));
  if (!id) return json({ error: 'id' }, 400);
  const row = await env.DB.prepare('SELECT r.r2_key, r.mime, r.week, s.class_id FROM recordings r JOIN students s ON s.id = r.student_id WHERE r.id = ?').bind(id).first();
  if (!row) return json({ error: 'not found' }, 404);
  if (!canSee(data.user, row.class_id) || !subjectOk(data.user, row.class_id, row.week)) return json({ error: 'forbidden' }, 403);
  const obj = await env.AUDIO.get(row.r2_key);
  if (!obj) return json({ error: 'missing file' }, 404);
  return new Response(obj.body, { headers: { 'Content-Type': row.mime || 'audio/webm', 'Cache-Control': 'private, max-age=3600' } });
}

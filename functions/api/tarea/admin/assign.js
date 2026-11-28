import { json, intId } from '../../../../lib/tarea.js';

/* POST /api/tarea/admin/assign {class_id, teacher_id, on} — give / take a class from a teacher */
export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const c = intId(b.class_id), t = intId(b.teacher_id);
  if (!c || !t) return json({ error: 'bad request' }, 400);
  await env.DB.prepare(b.on ? 'INSERT OR IGNORE INTO class_teachers (class_id, teacher_id) VALUES (?, ?)' : 'DELETE FROM class_teachers WHERE class_id = ? AND teacher_id = ?').bind(c, t).run();
  return json({ ok: true });
}

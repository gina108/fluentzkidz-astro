import { json, intId, cleanName, canSee } from '../../../../lib/tarea.js';

/* POST  /api/tarea/teacher/students {name, class_id} — add a student to a class
   PATCH /api/tarea/teacher/students {id, active}     — hide / show (results are kept) */
export async function onRequestPost({ request, env, data }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const name = cleanName(b.name), cls = intId(b.class_id);
  if (!name || !cls) return json({ error: 'bad request' }, 400);
  if (!canSee(data.user, cls)) return json({ error: 'forbidden' }, 403);
  const r = await env.DB.prepare('INSERT INTO students (name, class_id) VALUES (?, ?) RETURNING id, name, active').bind(name, cls).first();
  return json(r);
}
export async function onRequestPatch({ request, env, data }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const id = intId(b.id);
  if (!id) return json({ error: 'id' }, 400);
  const s = await env.DB.prepare('SELECT class_id FROM students WHERE id = ?').bind(id).first();
  if (!s || !canSee(data.user, s.class_id)) return json({ error: 'forbidden' }, 403);
  await env.DB.prepare('UPDATE students SET active = ? WHERE id = ?').bind(b.active ? 1 : 0, id).run();
  return json({ ok: true });
}

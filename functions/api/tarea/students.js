import { json, classFromCode, scheduleOf } from '../../../lib/tarea.js';

/* GET /api/tarea/students — the class for this code (or personal link) and its students.
   A personal link gets only its own child, plus `me` = that child's id. */
export async function onRequestGet({ request, env }) {
  const cls = await classFromCode(request, env);
  if (!cls) return json({ error: 'code' }, 401);
  const { results } = cls.only
    ? await env.DB.prepare('SELECT id, name FROM students WHERE id = ?').bind(cls.only).all()
    : await env.DB.prepare('SELECT id, name FROM students WHERE class_id = ? AND active = 1 ORDER BY name COLLATE NOCASE').bind(cls.id).all();
  const schedule = await scheduleOf(env, cls.id);
  return json({ class: { id: cls.id, name: cls.name, content: cls.content, schedule }, students: results, me: cls.only || null });
}

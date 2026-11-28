import { json, classFromCode } from '../../../lib/tarea.js';

/* GET /api/tarea/students — the class for this code, and its active students */
export async function onRequestGet({ request, env }) {
  const cls = await classFromCode(request, env);
  if (!cls) return json({ error: 'code' }, 401);
  const { results } = await env.DB.prepare('SELECT id, name FROM students WHERE class_id = ? AND active = 1 ORDER BY name COLLATE NOCASE').bind(cls.id).all();
  return json({ class: cls, students: results });
}

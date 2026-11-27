import { json, parentOk } from '../../../lib/tarea.js';

/* GET /api/students — active students (id + name) for the "Who are you?" screen */
export async function onRequestGet({ request, env }) {
  if (!parentOk(request, env)) return json({ error: 'code' }, 401);
  const { results } = await env.DB.prepare('SELECT id, name FROM students WHERE active = 1 ORDER BY name COLLATE NOCASE').all();
  return json(results);
}

import { json } from '../../../../lib/tarea.js';

/* POST /api/teacher/students {name} — add a student
   PATCH /api/teacher/students {id, active} — hide / show a student (results are kept) */
export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const name = String(b.name || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  if (!name) return json({ error: 'name' }, 400);
  const r = await env.DB.prepare('INSERT INTO students (name) VALUES (?) RETURNING id, name, active').bind(name).first();
  return json(r);
}

export async function onRequestPatch({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const id = Number(b.id);
  if (!Number.isInteger(id)) return json({ error: 'id' }, 400);
  await env.DB.prepare('UPDATE students SET active = ? WHERE id = ?').bind(b.active ? 1 : 0, id).run();
  return json({ ok: true });
}

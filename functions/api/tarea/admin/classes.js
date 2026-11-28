import { json, intId, cleanName, cleanCode, cleanSet } from '../../../../lib/tarea.js';

const taken = async (env, code, id = 0) => !!(await env.DB.prepare('SELECT id FROM classes WHERE code = ? AND id != ?').bind(code, id).first());

/* POST  /api/tarea/admin/classes {name, code, content}             — new class
   PATCH /api/tarea/admin/classes {id, name?, code?, content?, active?} — edit */
export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const name = cleanName(b.name), code = cleanCode(b.code), content = cleanSet(b.content) || 'K3';
  if (!name || !code) return json({ error: 'Nombre y código (4–20 letras o números) son obligatorios.' }, 400);
  if (await taken(env, code)) return json({ error: 'Ese código ya lo usa otra clase.' }, 409);
  const r = await env.DB.prepare('INSERT INTO classes (name, code, content) VALUES (?, ?, ?) RETURNING id').bind(name, code, content).first();
  return json(r);
}
export async function onRequestPatch({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const id = intId(b.id); if (!id) return json({ error: 'id' }, 400);
  const sets = [], vals = [];
  if ('name' in b) { const v = cleanName(b.name); if (!v) return json({ error: 'Nombre vacío.' }, 400); sets.push('name = ?'); vals.push(v); }
  if ('code' in b) { const v = cleanCode(b.code); if (!v) return json({ error: 'El código debe tener 4–20 letras o números.' }, 400);
    if (await taken(env, v, id)) return json({ error: 'Ese código ya lo usa otra clase.' }, 409); sets.push('code = ?'); vals.push(v); }
  if ('content' in b) { const v = cleanSet(b.content); if (!v) return json({ error: 'Tarea no válida.' }, 400); sets.push('content = ?'); vals.push(v); }
  if ('active' in b) { sets.push('active = ?'); vals.push(b.active ? 1 : 0); }
  if (!sets.length) return json({ ok: true });
  await env.DB.prepare(`UPDATE classes SET ${sets.join(', ')} WHERE id = ?`).bind(...vals, id).run();
  return json({ ok: true });
}

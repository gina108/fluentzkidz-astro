import { json, intId, cleanName, cleanUser, newSalt, hashPin } from '../../../../lib/tarea.js';

const okPin = p => typeof p === 'string' && p.length >= 4 && p.length <= 40;

/* POST  /api/tarea/admin/teachers {name, username, pin}       — new teacher
   PATCH /api/tarea/admin/teachers {id, name?, pin?, active?}  — edit, reset PIN, turn off */
export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const name = cleanName(b.name), username = cleanUser(b.username);
  if (!name || !username) return json({ error: 'Nombre y usuario (3–30 letras minúsculas, números, . _ -) son obligatorios.' }, 400);
  if (!okPin(b.pin)) return json({ error: 'El PIN debe tener al menos 4 caracteres.' }, 400);
  if (await env.DB.prepare('SELECT id FROM teachers WHERE username = ?').bind(username).first()) return json({ error: 'Ese usuario ya existe.' }, 409);
  const salt = newSalt(), hash = await hashPin(b.pin, salt);
  const r = await env.DB.prepare('INSERT INTO teachers (name, username, pin_hash, salt) VALUES (?, ?, ?, ?) RETURNING id').bind(name, username, hash, salt).first();
  return json(r);
}
export async function onRequestPatch({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const id = intId(b.id); if (!id) return json({ error: 'id' }, 400);
  const sets = [], vals = [];
  if ('name' in b) { const v = cleanName(b.name); if (!v) return json({ error: 'Nombre vacío.' }, 400); sets.push('name = ?'); vals.push(v); }
  if ('pin' in b) { if (!okPin(b.pin)) return json({ error: 'El PIN debe tener al menos 4 caracteres.' }, 400);
    const salt = newSalt(); sets.push('pin_hash = ?', 'salt = ?'); vals.push(await hashPin(b.pin, salt), salt); }
  if ('active' in b) { sets.push('active = ?'); vals.push(b.active ? 1 : 0); }
  if (!sets.length) return json({ ok: true });
  await env.DB.prepare(`UPDATE teachers SET ${sets.join(', ')} WHERE id = ?`).bind(...vals, id).run();
  return json({ ok: true });
}

import { json, intId, ensureSubject } from '../../../../lib/tarea.js';

/* POST /api/tarea/admin/assign {class_id, teacher_id, on, subject?} — give / take a class from a teacher.
   subject: 'en' = only English, 'es' = only Spanish, missing = everything */
export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const c = intId(b.class_id), t = intId(b.teacher_id);
  if (!c || !t) return json({ error: 'bad request' }, 400);
  if (!b.on) { await env.DB.prepare('DELETE FROM class_teachers WHERE class_id = ? AND teacher_id = ?').bind(c, t).run(); return json({ ok: true }); }
  const subject = b.subject === 'en' || b.subject === 'es' ? b.subject : null;
  await env.DB.prepare('INSERT OR IGNORE INTO class_teachers (class_id, teacher_id) VALUES (?, ?)').bind(c, t).run();
  if (subject || b.subject === null || b.subject === 'all') { await ensureSubject(env);
    await env.DB.prepare('UPDATE class_teachers SET subject = ? WHERE class_id = ? AND teacher_id = ?').bind(subject, c, t).run(); }
  return json({ ok: true });
}

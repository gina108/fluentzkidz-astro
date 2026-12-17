import { json, intId, canSee, cleanNotice, cleanDate, ensureNotices, MX_TODAY } from '../../../../lib/tarea.js';

/* GET    /api/tarea/teacher/notices?class=ID          -> { rows: [{ id, student_id, student, teacher_name, text, until, created_at }] } (current ones)
   POST   /api/tarea/teacher/notices { class, student, text, until }   student null = whole class
   DELETE /api/tarea/teacher/notices?id=ID */
async function list(env, cls) {
  try {
    const { results } = await env.DB.prepare(`SELECT n.id, n.student_id, s.name AS student, n.teacher_name, n.text, n.until, n.created_at
      FROM notices n LEFT JOIN students s ON s.id = n.student_id
      WHERE n.class_id = ? AND (n.until IS NULL OR n.until >= ${MX_TODAY}) ORDER BY n.created_at DESC`).bind(cls).all();
    return results;
  } catch (e) { return []; }   // table not created yet
}
export async function onRequestGet({ request, env, data }) {
  const cls = intId(new URL(request.url).searchParams.get('class'));
  if (!cls) return json({ error: 'bad request' }, 400);
  if (!canSee(data.user, cls)) return json({ error: 'forbidden' }, 403);
  return json({ rows: await list(env, cls) });
}
export async function onRequestPost({ request, env, data }) {
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'bad request' }, 400); }
  const cls = intId(b.class), text = cleanNotice(b.text), until = b.until ? cleanDate(b.until) : null;
  if (!cls || !text || (b.until && !until)) return json({ error: 'bad request' }, 400);
  if (!canSee(data.user, cls)) return json({ error: 'forbidden' }, 403);
  let student = null;
  if (b.student != null && b.student !== '') {
    student = intId(b.student);
    const ok = student && await env.DB.prepare('SELECT id FROM students WHERE id = ? AND class_id = ?').bind(student, cls).first();
    if (!ok) return json({ error: 'student' }, 400);
  }
  await ensureNotices(env);
  await env.DB.prepare('INSERT INTO notices (class_id, student_id, teacher_id, teacher_name, text, until) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(cls, student, data.user.id, data.user.name, text, until).run();
  return json({ ok: true, rows: await list(env, cls) });
}
export async function onRequestDelete({ request, env, data }) {
  const id = intId(new URL(request.url).searchParams.get('id'));
  if (!id) return json({ error: 'bad request' }, 400);
  const n = await env.DB.prepare('SELECT class_id FROM notices WHERE id = ?').bind(id).first().catch(() => null);
  if (!n) return json({ error: 'not found' }, 404);
  if (!canSee(data.user, n.class_id)) return json({ error: 'forbidden' }, 403);
  await env.DB.prepare('DELETE FROM notices WHERE id = ?').bind(id).run();
  return json({ ok: true, rows: await list(env, n.class_id) });
}

import { json, intId, canSee, subjectOk, cleanWeek, cleanDate, ensureSchedule, scheduleOf } from '../../../../lib/tarea.js';

/* GET  /api/tarea/teacher/schedule?class=ID            -> { rows: [{ lesson_id, start }] }
   PUT  /api/tarea/teacher/schedule { class, lesson, start }
        start 'YYYY-MM-DD' = show the lesson that week · null = hide it · 'default' = remove the row (back to its own date) */
export async function onRequestGet({ request, env, data }) {
  const cls = intId(new URL(request.url).searchParams.get('class'));
  if (!cls) return json({ error: 'bad request' }, 400);
  if (!canSee(data.user, cls)) return json({ error: 'forbidden' }, 403);
  return json({ rows: await scheduleOf(env, cls) });
}
export async function onRequestPut({ request, env, data }) {
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'bad request' }, 400); }
  const cls = intId(b.class), lesson = cleanWeek(b.lesson);
  if (!cls || !lesson) return json({ error: 'bad request' }, 400);
  if (!canSee(data.user, cls) || !subjectOk(data.user, cls, lesson)) return json({ error: 'forbidden' }, 403);
  await ensureSchedule(env);
  if (b.start === 'default') await env.DB.prepare('DELETE FROM class_lessons WHERE class_id = ? AND lesson_id = ?').bind(cls, lesson).run();
  else {
    const start = b.start === null ? null : cleanDate(b.start);
    if (b.start !== null && !start) return json({ error: 'bad date' }, 400);
    await env.DB.prepare('INSERT INTO class_lessons (class_id, lesson_id, start) VALUES (?, ?, ?) ON CONFLICT(class_id, lesson_id) DO UPDATE SET start = excluded.start')
      .bind(cls, lesson, start).run();
  }
  return json({ ok: true, rows: await scheduleOf(env, cls) });
}

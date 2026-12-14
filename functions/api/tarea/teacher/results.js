import { json, cleanWeek, intId, canSee, subjectOk } from '../../../../lib/tarea.js';

/* GET /api/tarea/teacher/results?class=ID&week=WEEK — one class, one week */
export async function onRequestGet({ request, env, data }) {
  const u = new URL(request.url), cls = intId(u.searchParams.get('class')), week = cleanWeek(u.searchParams.get('week'));
  if (!cls || !week) return json({ error: 'bad request' }, 400);
  if (!canSee(data.user, cls) || !subjectOk(data.user, cls, week)) return json({ error: 'forbidden' }, 403);
  const [students, results, recordings] = await env.DB.batch([
    env.DB.prepare('SELECT id, name, active, token FROM students WHERE class_id = ? ORDER BY name COLLATE NOCASE').bind(cls),
    env.DB.prepare(`SELECT r.student_id, r.activity, r.total, r.first_try, r.details, r.created_at FROM results r
      JOIN students s ON s.id = r.student_id WHERE s.class_id = ? AND r.week = ? ORDER BY r.created_at`).bind(cls, week),
    env.DB.prepare(`SELECT r.id, r.student_id, r.word, r.created_at FROM recordings r
      JOIN students s ON s.id = r.student_id WHERE s.class_id = ? AND r.week = ? ORDER BY r.created_at`).bind(cls, week)
  ]);
  return json({ students: students.results, results: results.results, recordings: recordings.results });
}

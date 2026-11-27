import { json, cleanWeek } from '../../../../lib/tarea.js';

/* GET /api/teacher/results?week=WEEK — everything the dashboard needs for one week */
export async function onRequestGet({ request, env }) {
  const week = cleanWeek(new URL(request.url).searchParams.get('week'));
  if (!week) return json({ error: 'week' }, 400);
  const [students, results, recordings] = await env.DB.batch([
    env.DB.prepare('SELECT id, name, active FROM students ORDER BY name COLLATE NOCASE'),
    env.DB.prepare('SELECT student_id, activity, total, first_try, details, created_at FROM results WHERE week = ? ORDER BY created_at').bind(week),
    env.DB.prepare('SELECT id, student_id, word, created_at FROM recordings WHERE week = ? ORDER BY created_at').bind(week)
  ]);
  return json({ students: students.results, results: results.results, recordings: recordings.results });
}

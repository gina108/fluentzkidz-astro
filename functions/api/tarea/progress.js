import { json, classFromCode, studentInClass, cleanWeek } from '../../../lib/tarea.js';

/* GET /api/tarea/progress?student=ID            -> { weeks: { weekId: [activities done] } }
   GET /api/tarea/progress?student=ID&week=WEEK  -> { done: [activities done] } */
export async function onRequestGet({ request, env }) {
  const cls = await classFromCode(request, env);
  if (!cls) return json({ error: 'code' }, 401);
  const u = new URL(request.url), student = parseInt(u.searchParams.get('student'), 10);
  if (!(await studentInClass(env, student, cls.id))) return json({ error: 'student' }, 400);
  if (u.searchParams.has('week')) {
    const week = cleanWeek(u.searchParams.get('week'));
    if (!week) return json({ error: 'bad request' }, 400);
    const { results } = await env.DB.prepare('SELECT DISTINCT activity FROM results WHERE student_id = ? AND week = ?').bind(student, week).all();
    return json({ done: results.map(r => r.activity) });
  }
  const { results } = await env.DB.prepare('SELECT DISTINCT week, activity FROM results WHERE student_id = ?').bind(student).all();
  const weeks = {};
  for (const r of results) (weeks[r.week] = weeks[r.week] || []).push(r.activity);
  return json({ weeks });
}

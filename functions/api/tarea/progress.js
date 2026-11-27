import { json, parentOk, cleanWeek } from '../../../lib/tarea.js';

/* GET /api/tarea/progress?student=ID            -> { weeks: { weekId: [activities done] } }  (calendar)
   GET /api/tarea/progress?student=ID&week=WEEK  -> { done: [activities done] }               (one week) */
export async function onRequestGet({ request, env }) {
  if (!parentOk(request, env)) return json({ error: 'code' }, 401);
  const u = new URL(request.url);
  const student = parseInt(u.searchParams.get('student'), 10);
  if (!student) return json({ error: 'bad request' }, 400);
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

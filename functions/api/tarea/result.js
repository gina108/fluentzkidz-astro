import { json, parentOk, cleanWeek, ACTIVITIES, studentExists } from '../../../lib/tarea.js';

/* POST /api/result — one finished activity
   body: { student_id, week, activity, total, first_try, details: [{item, tries|sent}] } */
export async function onRequestPost({ request, env }) {
  if (!parentOk(request, env)) return json({ error: 'code' }, 401);
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const sid = Number(b.student_id), week = cleanWeek(b.week), activity = String(b.activity || '');
  const total = Math.max(0, Math.min(50, b.total | 0)), first = Math.max(0, Math.min(total, b.first_try | 0));
  if (!week || !ACTIVITIES.includes(activity) || !(await studentExists(env, sid))) return json({ error: 'bad request' }, 400);
  const details = JSON.stringify(Array.isArray(b.details) ? b.details.slice(0, 50) : []).slice(0, 4000);
  await env.DB.prepare('INSERT INTO results (student_id, week, activity, total, first_try, details) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(sid, week, activity, total, first, details).run();
  return json({ ok: true });
}

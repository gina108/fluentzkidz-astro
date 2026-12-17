import { json, classFromCode, studentInClass, MX_TODAY } from '../../../lib/tarea.js';

/* GET /api/tarea/notices?student=ID -> { rows: [{ id, text, teacher_name, created_at, mine }] }
   Notices for the whole class plus the ones for this child, still within their date. */
export async function onRequestGet({ request, env }) {
  const cls = await classFromCode(request, env);
  if (!cls) return json({ error: 'code' }, 401);
  const student = parseInt(new URL(request.url).searchParams.get('student'), 10);
  if (!(await studentInClass(env, student, cls))) return json({ error: 'student' }, 400);
  try {
    const { results } = await env.DB.prepare(`SELECT id, text, teacher_name, created_at, student_id IS NOT NULL AS mine FROM notices
      WHERE class_id = ? AND (student_id IS NULL OR student_id = ?) AND (until IS NULL OR until >= ${MX_TODAY})
      ORDER BY created_at DESC LIMIT 5`).bind(cls.id, student).all();
    return json({ rows: results });
  } catch (e) { return json({ rows: [] }); }   // no notice yet: table not created
}

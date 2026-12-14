import { json } from '../../../../lib/tarea.js';

/* GET /api/tarea/admin/overview — classes, teachers and who teaches what */
export async function onRequestGet({ env }) {
  const [classes, teachers, links] = await env.DB.batch([
    env.DB.prepare(`SELECT c.id, c.name, c.code, c.content, c.active,
      (SELECT COUNT(*) FROM students s WHERE s.class_id = c.id AND s.active = 1) AS students
      FROM classes c ORDER BY c.active DESC, c.name COLLATE NOCASE`),
    env.DB.prepare('SELECT id, name, username, active FROM teachers ORDER BY active DESC, name COLLATE NOCASE'),
    env.DB.prepare('SELECT class_id, teacher_id FROM class_teachers')
  ]);
  try { links.results = (await env.DB.prepare('SELECT class_id, teacher_id, subject FROM class_teachers').all()).results; } catch (e) {}   // with the subject, once that column exists
  return json({ classes: classes.results, teachers: teachers.results, links: links.results });
}

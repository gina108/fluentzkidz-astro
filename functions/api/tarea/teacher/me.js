import { json } from '../../../../lib/tarea.js';

/* GET /api/tarea/teacher/me — who is signed in and which classes they can see */
export async function onRequestGet({ env, data }) {
  const u = data.user;
  const { results } = u.role === 'admin'
    ? await env.DB.prepare('SELECT id, name, code, content FROM classes WHERE active = 1 ORDER BY name COLLATE NOCASE').all()
    : await env.DB.prepare(`SELECT c.id, c.name, c.code, c.content FROM classes c JOIN class_teachers ct ON ct.class_id = c.id
        WHERE ct.teacher_id = ? AND c.active = 1 ORDER BY c.name COLLATE NOCASE`).bind(u.id).all();
  for (const c of results) c.subject = u.role === 'admin' ? null : ((u.subj || {})[c.id] || null);   // 'es' | 'en' | null (everything)
  return json({ name: u.name, role: u.role, classes: results });
}

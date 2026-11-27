import { json, teacherOk } from '../../../../lib/tarea.js';

/* Every /api/teacher/* route needs the teacher PIN (header X-Teacher-Pin). */
export async function onRequest({ request, env, next }) {
  if (!env.TEACHER_PIN) return json({ error: 'TEACHER_PIN not set' }, 500);
  if (!teacherOk(request, env)) return json({ error: 'pin' }, 401);
  return next();
}

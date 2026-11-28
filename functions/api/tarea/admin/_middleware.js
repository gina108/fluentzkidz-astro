import { json, staffFromRequest } from '../../../../lib/tarea.js';

/* Every /api/tarea/admin/* call needs the admin: X-User "admin" + the TEACHER_PIN secret */
export async function onRequest(ctx) {
  const s = await staffFromRequest(ctx.request, ctx.env);
  if (s.error === 429) return json({ error: 'locked' }, 429);
  if (s.error || s.user.role !== 'admin') return json({ error: 'pin' }, 401);
  ctx.data.user = s.user;
  return ctx.next();
}

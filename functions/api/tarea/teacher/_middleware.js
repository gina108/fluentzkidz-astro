import { json, staffFromRequest } from '../../../../lib/tarea.js';

/* Every /api/tarea/teacher/* call needs a teacher (or the admin): headers X-User + X-Pin */
export async function onRequest(ctx) {
  const s = await staffFromRequest(ctx.request, ctx.env);
  if (s.error === 429) return json({ error: 'locked' }, 429);
  if (s.error) return json({ error: 'pin' }, 401);
  ctx.data.user = s.user;
  return ctx.next();
}

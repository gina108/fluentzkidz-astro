export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const enc = new TextEncoder();
/* constant-time string compare */
export function same(a, b) {
  const x = enc.encode(String(a || '')), y = enc.encode(String(b || ''));
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0 && x.length > 0;
}

export const parentOk = (request, env) =>
  same((request.headers.get('X-Class-Code') || '').trim().toUpperCase(), String(env.CLASS_CODE || '').trim().toUpperCase());

export const teacherOk = (request, env) => same(request.headers.get('X-Teacher-Pin'), env.TEACHER_PIN);

export const ACTIVITIES = ['story', 'listen', 'quiz', 'count', 'tpr', 'memory', 'colors', 'say', 'trace'];
export const cleanWeek = w => /^[A-Za-z0-9_-]{1,40}$/.test(w || '') ? w : null;
export const cleanWord = w => /^[A-Za-z' -]{1,30}$/.test(w || '') ? w : null;

export async function studentExists(env, id) {
  if (!Number.isInteger(id) || id < 1) return false;
  const row = await env.DB.prepare('SELECT id FROM students WHERE id = ? AND active = 1').bind(id).first();
  return !!row;
}

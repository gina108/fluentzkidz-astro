import { json, staffFromRequest } from '../../../lib/tarea.js';

const DAYS = 19, START = Date.UTC(2026, 11, 22), MAX_ROWS = 10000;
const ensure = env => env.DB.prepare(`CREATE TABLE IF NOT EXISTS chloe_answers (
  id     TEXT PRIMARY KEY,      -- made by the browser, so a resend is never saved twice
  day    INTEGER NOT NULL,      -- 0 = December 22
  q      INTEGER NOT NULL,      -- question position in that day, from 0
  choice INTEGER NOT NULL,      -- answer position in questions.js; 0 is the correct one
  at     INTEGER NOT NULL       -- when she answered, ms
)`).run();
const inRange = (n, max) => Number.isInteger(n) && n >= 0 && n < max;

/* POST /api/chloe/answers — body { answers: [{ id, day, q, choice, at }] }. Numbers only, no text is accepted. */
export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const now = Date.now(), list = b && Array.isArray(b.answers) ? b.answers.slice(0, 50) : [];
  const ok = list.filter(a => a && /^[a-z0-9-]{8,40}$/.test(a.id) && inRange(a.day, DAYS) && inRange(a.q, 10) && inRange(a.choice, 4));
  if (!ok.length) return json({ ok: true, saved: 0 });
  await ensure(env);
  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM chloe_answers').first();
  if (n + ok.length > MAX_ROWS) return json({ error: 'full' }, 429);
  await env.DB.batch(ok.map(a => env.DB.prepare('INSERT OR IGNORE INTO chloe_answers (id, day, q, choice, at) VALUES (?, ?, ?, ?, ?)')
    .bind(a.id, a.day, a.q, a.choice, Number.isInteger(a.at) && a.at >= START - 864e5 && a.at <= now ? a.at : now)));
  return json({ ok: true, saved: ok.length });
}

/* GET /api/chloe/answers — admin only: X-User "admin" + X-Pin, the same PIN as the homework admin page */
export async function onRequestGet({ request, env }) {
  const s = await staffFromRequest(request, env);
  if (s.error === 429) return json({ error: 'locked' }, 429);
  if (s.error || s.user.role !== 'admin') return json({ error: 'pin' }, 401);
  await ensure(env);
  const { results } = await env.DB.prepare('SELECT day, q, choice, at FROM chloe_answers ORDER BY at, rowid').all();
  return json({ answers: results });
}

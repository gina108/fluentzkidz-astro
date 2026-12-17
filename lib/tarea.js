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
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
export const newSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));
export async function hashPin(pin, salt) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(`${salt}:${pin}`))); }

export const ACTIVITIES = ['story', 'listen', 'quiz', 'count', 'tpr', 'memory', 'bubble', 'dress', 'colors', 'say', 'trace', 'build', 'sort'];
export const cleanWeek = w => /^[A-Za-z0-9_-]{1,40}$/.test(w || '') ? w : null;
export const cleanWord = w => /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{1,30}$/.test(w || '') ? w : null;
export const cleanCode = c => { c = String(c || '').trim().toUpperCase(); return /^[A-Z0-9-]{4,20}$/.test(c) ? c : null; };
export const cleanSet = s => /^[A-Za-z0-9_-]{1,20}$/.test(s || '') ? s : null;
export const cleanName = n => String(n || '').trim().replace(/\s+/g, ' ').slice(0, 40) || null;
export const cleanUser = u => { u = String(u || '').trim().toLowerCase(); return /^[a-z0-9._-]{3,30}$/.test(u) && u !== 'admin' ? u : null; };
export const intId = v => { const n = Number(v); return Number.isInteger(n) && n > 0 ? n : null; };

/* ---------- parents ----------
   Either a personal link (X-Student-Token: opens one child) or a class code (X-Class-Code: opens a class).
   Returns the class {id, name, content} plus `only` = the one student a personal link may act for. */
export const newToken = () => { const a = 'abcdefghjkmnpqrstuvwxyz23456789', b = crypto.getRandomValues(new Uint8Array(12)); return [...b].map(x => a[x % a.length]).join(''); };
export async function classFromCode(request, env) {
  const token = (request.headers.get('X-Student-Token') || '').trim();
  if (token) {
    if (!/^[a-z0-9]{8,24}$/.test(token)) return null;
    const r = await env.DB.prepare(`SELECT s.id AS sid, c.id, c.name, c.content FROM students s JOIN classes c ON c.id = s.class_id
      WHERE s.token = ? AND s.active = 1 AND c.active = 1`).bind(token).first();
    return r ? { id: r.id, name: r.name, content: r.content, only: r.sid } : null;
  }
  const code = (request.headers.get('X-Class-Code') || '').trim().toUpperCase();
  if (!code) return null;
  const row = await env.DB.prepare('SELECT id, name, content FROM classes WHERE code = ? AND active = 1').bind(code).first();
  if (row) return row;
  // the original single-class code (CLASS_CODE secret) keeps opening the first class
  if (env.CLASS_CODE && same(code, String(env.CLASS_CODE).trim().toUpperCase()))
    return await env.DB.prepare('SELECT id, name, content FROM classes WHERE active = 1 ORDER BY id LIMIT 1').first();
  return null;
}
export async function studentInClass(env, id, cls) {
  if (!intId(id) || (cls.only && id !== cls.only)) return false;
  return !!(await env.DB.prepare('SELECT id FROM students WHERE id = ? AND class_id = ? AND active = 1').bind(id, cls.id).first());
}

/* ---------- staff: admin (TEACHER_PIN secret) or a teacher (username + PIN in the database) ---------- */
const LOCK_MAX = 8, LOCK_WINDOW = 15 * 60;   // 8 wrong PINs in 15 minutes locks that user for a while
const nowS = () => Math.floor(Date.now() / 1000);
async function locked(env, key) {
  const r = await env.DB.prepare('SELECT COUNT(*) AS n FROM auth_fails WHERE k = ? AND at > ?').bind(key, nowS() - LOCK_WINDOW).first();
  return (r && r.n) >= LOCK_MAX;
}
async function failed(env, key) {
  await env.DB.batch([
    env.DB.prepare('INSERT INTO auth_fails (k, at) VALUES (?, ?)').bind(key, nowS()),
    env.DB.prepare('DELETE FROM auth_fails WHERE at < ?').bind(nowS() - 86400)
  ]);
}
export async function staffFromRequest(request, env) {
  const user = (request.headers.get('X-User') || '').trim().toLowerCase(), pin = request.headers.get('X-Pin') || '';
  if (!user || !pin) return { error: 401 };
  if (await locked(env, user)) return { error: 429 };
  if (user === 'admin') {
    if (env.TEACHER_PIN && same(pin, env.TEACHER_PIN)) return { user: { id: 0, name: 'Admin', role: 'admin', classIds: [] } };
  } else {
    const t = await env.DB.prepare('SELECT id, name, pin_hash, salt FROM teachers WHERE username = ? AND active = 1').bind(user).first();
    if (t && same(await hashPin(pin, t.salt), t.pin_hash)) {
      let rows;
      try { rows = (await env.DB.prepare('SELECT class_id, subject FROM class_teachers WHERE teacher_id = ?').bind(t.id).all()).results; }
      catch (e) { rows = (await env.DB.prepare('SELECT class_id FROM class_teachers WHERE teacher_id = ?').bind(t.id).all()).results; }   // before the subject column exists
      const subj = {}; for (const r of rows) if (r.subject === 'en' || r.subject === 'es') subj[r.class_id] = r.subject;
      return { user: { id: t.id, name: t.name, role: 'teacher', classIds: rows.map(r => r.class_id), subj } };
    }
  }
  await failed(env, user);
  return { error: 401 };
}
export const canSee = (user, classId) => user.role === 'admin' || user.classIds.includes(classId);
/* A teacher can be given only one subject of a class (e.g. the Spanish teacher in K2).
   Spanish lessons are the ones whose id starts with "es-" (see weeks.js). */
export const isEsLesson = id => /^es-/.test(String(id || ''));
export const subjectOf = (user, classId) => (user.subj && user.subj[classId]) || null;   // null = everything
export const subjectOk = (user, classId, lessonId) => { const s = subjectOf(user, classId); return !s || (s === 'es') === isEsLesson(lessonId); };
/* the class_teachers.subject column is added the first time the admin uses it */
export const ensureSubject = env => env.DB.prepare('ALTER TABLE class_teachers ADD COLUMN subject TEXT').run().catch(() => {});

/* ---------- teacher lesson schedule (table created on first use) ---------- */
export const ensureSchedule = env => env.DB.prepare(
  'CREATE TABLE IF NOT EXISTS class_lessons (class_id INTEGER NOT NULL, lesson_id TEXT NOT NULL, start TEXT, PRIMARY KEY (class_id, lesson_id))').run();
export async function scheduleOf(env, classId) {
  try { const { results } = await env.DB.prepare('SELECT lesson_id, start FROM class_lessons WHERE class_id = ?').bind(classId).all(); return results; }
  catch (e) { return []; }   // table not created yet
}
export const cleanDate = s => (typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)) ? s : null;

/* ---------- notices for families (table created on first use) ----------
   student_id NULL = the whole class; `until` 'YYYY-MM-DD' = last day it shows (Mexico time) */
export const ensureNotices = env => env.DB.batch([
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS notices (id INTEGER PRIMARY KEY AUTOINCREMENT, class_id INTEGER NOT NULL, student_id INTEGER,
    teacher_id INTEGER NOT NULL DEFAULT 0, teacher_name TEXT, text TEXT NOT NULL, until TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
  env.DB.prepare('CREATE INDEX IF NOT EXISTS notices_class ON notices (class_id, student_id)')
]);
export const cleanNotice = t => { t = String(t || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(); return t && t.length <= 400 ? t : null; };
export const MX_TODAY = "date('now', '-6 hours')";

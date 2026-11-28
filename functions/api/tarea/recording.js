import { json, classFromCode, studentInClass, cleanWeek, cleanWord } from '../../../lib/tarea.js';

const MAX_BYTES = 2 * 1024 * 1024; // ~6 s of audio is far below this

/* POST /api/recording?student=ID&week=WEEK&word=WORD — raw audio body from MediaRecorder */
export async function onRequestPost({ request, env }) {
  const cls = await classFromCode(request, env);
  if (!cls) return json({ error: 'code' }, 401);
  const u = new URL(request.url);
  const sid = parseInt(u.searchParams.get('student'), 10), week = cleanWeek(u.searchParams.get('week')), word = cleanWord(u.searchParams.get('word'));
  const mime = (request.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
  if (!week || !word || !mime.startsWith('audio/') || !(await studentInClass(env, sid, cls.id))) return json({ error: 'bad request' }, 400);
  const len = parseInt(request.headers.get('Content-Length') || '0', 10);
  if (len > MAX_BYTES) return json({ error: 'too big' }, 413);
  const body = await request.arrayBuffer();
  if (!body.byteLength || body.byteLength > MAX_BYTES) return json({ error: 'size' }, 413);

  const ext = mime.includes('mp4') ? 'm4a' : mime.includes('ogg') ? 'ogg' : 'webm';
  const key = `rec/${week}/${sid}/${word.replace(/[^a-z0-9]/gi, '_')}-${Date.now()}.${ext}`;
  await env.AUDIO.put(key, body, { httpMetadata: { contentType: mime } });
  await env.DB.prepare('INSERT INTO recordings (student_id, week, word, r2_key, mime) VALUES (?, ?, ?, ?, ?)')
    .bind(sid, week, word, key, mime).run();
  return json({ ok: true });
}

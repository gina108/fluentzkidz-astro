{
let WEEKS = window.WEEKS || [];
/* Teacher preview: /tarea/#preview=LESSON_ID opens that lesson as a child would see it; nothing is saved */
const PREVIEW = (() => { const m = location.hash.match(/^#preview=([A-Za-z0-9_-]{1,40})$/);
  const w = m && window.ALL_LESSONS && window.ALL_LESSONS.find(x => x.id === m[1]); return w || null; })();
if (PREVIEW) WEEKS = [PREVIEW];
let klass = null;   // {id, name, content} — the class this code opens
/* Two subjects in one class (K2: English + Spanish lessons the Spanish teacher schedules): the home page shows
   English / Español tabs, each with its own calendar, homework of the week and stickers. ALLW = every lesson of the class. */
let ALLW = WEEKS, subj = 'en';
try { subj = JSON.parse(localStorage.getItem((window.STORE_NS || '') + 'k3:subj')) || 'en'; } catch (e) {}
const subjOf = w => (w.lang === 'es' || /^es-/.test(w.id)) ? 'es' : 'en';
function useClass(c) { klass = c || null; if (PREVIEW) return;
  ALLW = c && window.lessonsFor ? window.lessonsFor(c.content, c.schedule) : ((c && window.WEEK_SETS && window.WEEK_SETS[c.content]) || window.WEEKS || []);
  if (!ALLW.length && !(c && window.WEEK_SETS && window.WEEK_SETS[c.content])) ALLW = window.WEEKS || [];   // a known set may be empty (ES until lessons are assigned)
  applySubj(); }
function applySubj() {
  const has = s => ALLW.some(w => subjOf(w) === s), both = has('en') && has('es');
  if (!has(subj)) subj = has('es') && !has('en') ? 'es' : 'en';
  WEEKS = both ? ALLW.filter(w => subjOf(w) === subj) : ALLW;
  const tabs = document.getElementById('subjTabs');
  if (tabs) { tabs.hidden = !both; for (const b of tabs.querySelectorAll('button')) b.classList.toggle('on', b.dataset.s === subj); }
  const es = both ? subj === 'es' : !!(klass && /^ES/.test(klass.content || ''));
  for (const e of document.querySelectorAll('.kname')) e.textContent = (klass && klass.name ? klass.name + ' · ' : '') + (es ? 'Práctica de español' : 'English homework');   // Spanish is "practice", not homework
  const hi = document.querySelector('.ck-hi'); if (hi && hi.firstChild) hi.firstChild.textContent = es ? '¡Hola, ' : 'Hi, ';   // Spanish: Spanish greetings
  for (const e of document.querySelectorAll('.ab-txt b, #album h1')) e.textContent = es ? 'Mis stickers' : 'My stickers';
  const tag = document.getElementById('heroTag'); if (tag) tag.textContent = es ? 'Práctica de la semana' : 'Tarea de la semana';
  const note = document.getElementById('calNote'); if (note) note.textContent = `Toquen una semana del calendario para hacer o repetir esa ${es ? 'práctica' : 'tarea'}.`; }
const HEX = {red:'#e8322b',blue:'#2b5fe0',yellow:'#ffd21f',green:'#2fb36b',orange:'#ff8a1f',purple:'#8a3fd1',pink:'#ff7fb8',brown:'#8a5a2b',black:'#222',white:'#f4f4f4'};
const ACTS = [
  {k:'story', t:'Story',        s:'Cuento',         col:'#E5232A', fg:'#fff', sh:'#B3151B', ic:'<path d="M4 5c3-1 6-1 8 1v13c-2-2-5-2-8-1zM20 5c-3-1-6-1-8 1v13c2-2 5-2 8-1z"/>'},
  {k:'bubble',t:'Bubbles',      s:'Burbujas',       col:'#FF5FA2', fg:'#fff', sh:'#D13A7E', ic:'<circle cx="9" cy="14" r="5"/><circle cx="17" cy="7" r="3.5"/><circle cx="18" cy="17" r="2"/><path d="M7 12a2.5 2.5 0 0 1 2-1.5"/>'},
  {k:'memory',t:'Memory',       s:'Memorama',       col:'#F2C428', fg:'#10301F', sh:'#C99A0E', ic:'<rect x="3" y="5" width="8" height="12" rx="2"/><rect x="13" y="7" width="8" height="12" rx="2"/>'},
  {k:'listen',t:'Listen & tap', s:'Escucha y toca', col:'#0084C5', fg:'#fff', sh:'#006497', ic:'<path d="M9 18c0 2 2 3 4 2s2-4 4-6 2-4 2-6a6 6 0 0 0-12 0"/><path d="M10 9a2 2 0 1 1 3 2"/>'},
  {k:'count', t:'Count',        s:'Cuenta',         col:'#05C2DF', fg:'#10301F', sh:'#0496AD', ic:'<path d="M5 8h2v9M11 9a2 2 0 1 1 3 2l-3 6h4M17 8h3l-2 3a2.5 2.5 0 1 1-1.5 4.5"/>'},
  {k:'tpr',   t:'Directions',   s:'Instrucciones',  col:'#BCDBF0', fg:'#10301F', sh:'#8FB6D3', ic:'<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10a1.5 1.5 0 0 1 3 0v1M15 11a1.5 1.5 0 0 1 3 0v3a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.4-1.8L9 14"/>'},
  {k:'dress', t:'Dress up',     s:'Viste al muñeco', col:'#FF8A1F', fg:'#fff', sh:'#C25A08', ic:'<circle cx="12" cy="7" r="3.5"/><circle cx="12" cy="16" r="5.5"/><path d="M8.5 4.5h7M10 3.5h4"/>'},
  {k:'quiz',  t:'Questions',    s:'Preguntas',      col:'#FFFFFF', fg:'#10301F', sh:'#00A85C', ic:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7"/><path d="M12 17h.01"/>'},
  {k:'colors',t:'Colors',       s:'Colores',        col:'#E5232A', fg:'#fff', sh:'#B3151B', ic:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>'},
  {k:'say',   t:'Say it',       s:'Graba tu voz',   col:'#0084C5', fg:'#fff', sh:'#006497', ic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'},
  {k:'build', t:'Build the word', s:'Arma la palabra', es:'Arma la palabra', col:'#00B866', fg:'#fff', sh:'#008A4C', ic:'<rect x="3" y="13" width="8" height="7" rx="1.5"/><rect x="13" y="13" width="8" height="7" rx="1.5"/><rect x="8" y="4" width="8" height="7" rx="1.5"/>'},
  {k:'sort', t:'Sort', s:'Clasifica', es:'Clasifica', col:'#8A3FD1', fg:'#fff', sh:'#6A2BA6', ic:'<rect x="3" y="11" width="8" height="10" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><path d="M12 3v5M9.5 5.5L12 8l2.5-2.5"/>'},
  {k:'peek',  t:'Peekaboo',     s:'¿Dónde está?',   col:'#2FB36B', fg:'#fff', sh:'#1E8A50', ic:'<path d="M3 19c1-4 4-6 9-6s8 2 9 6z"/><circle cx="9" cy="9" r="1.6"/><circle cx="15" cy="9" r="1.6"/><path d="M6 11a6 6 0 0 1 12 0"/>'},
  {k:'card',  t:'Make a card',  s:'Haz una tarjeta', col:'#FF7FB8', fg:'#fff', sh:'#D1528C', ic:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 16s-4-2.5-4-5a2 2 0 0 1 4-.5 2 2 0 0 1 4 .5c0 2.5-4 5-4 5z"/>'},
  {k:'order', t:'Line them up', s:'Ordena',          col:'#F2C428', fg:'#10301F', sh:'#C99A0E', ic:'<rect x="3" y="14" width="4" height="6" rx="1"/><rect x="10" y="10" width="4" height="10" rx="1"/><rect x="17" y="5" width="4" height="15" rx="1"/>'},
  {k:'match', t:'Oops!',        s:'¿De quién es?',   col:'#FF8A1F', fg:'#fff', sh:'#C25A08', ic:'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9 16c2-1.5 4-1.5 6 0"/>'},
  {k:'riddle',t:'Who am I?',    s:'Adivinanzas',     col:'#8A3FD1', fg:'#fff', sh:'#6A2BA6', ic:'<path d="M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.7V15"/><path d="M12 19h.01"/><circle cx="12" cy="12" r="10"/>'},
  {k:'scene', t:'Make a picture', s:'Arma el dibujo', col:'#05C2DF', fg:'#10301F', sh:'#0496AD', ic:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="2"/><path d="M3 17l5-5 4 4 3-3 6 6"/>'},
  {k:'action',t:'Move!',        s:'¡A moverse!',     col:'#00B866', fg:'#fff', sh:'#008A4C', ic:'<circle cx="13" cy="4" r="2"/><path d="M8 21l3-6 3 2v4M6 12l4-4 3 2 3-1 2 3"/>'},
  {k:'album', t:'My year',      s:'Mis stickers del año', col:'#FF5FA2', fg:'#fff', sh:'#D13A7E', ic:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 8l1.2 2.5 2.8.4-2 2 .5 2.8L12 14.4 9.5 15.7l.5-2.8-2-2 2.8-.4z"/>'},
  {k:'trace', t:'Trace',        s:'Traza',          col:'#05C2DF', fg:'#10301F', sh:'#0496AD', ic:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>'}
];
const $ = id => document.getElementById(id);

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NEEDS = { story: 'story', quiz: 'questions', tpr: 'directions', dress: 'dress', build: 'build', sort: 'sort', card: 'card', order: 'order', match: 'match', riddle: 'riddles', scene: 'scene', action: 'actions' };
const DEFAULT_ACTS = ['story', 'listen', 'quiz', 'count', 'tpr', 'memory', 'dress'];   // colors, say, trace: only if a week lists them in `acts`
const actsOf = w => ACTS.filter(a => w && (!NEEDS[a.k] || w[NEEDS[a.k]]) && (w.acts || DEFAULT_ACTS).includes(a.k));
/* Spanish weeks (lang: 'es', e.g. the syllable weeks): Spanish titles, Spanish voice, Spanish praise */
const ES = () => !!(W && W.lang === 'es');
const L = (en, es) => ES() ? es : en;
const tOf = a => (a.k === 'dress' && W && W.dress && W.dress.t) || (ES() ? (a.es || a.s) : a.t), sOf = a => (a.k === 'dress' && W && W.dress && W.dress.es) || (ES() ? '' : a.s);
const isImg = p => /\.(png|jpe?g|webp|svg)(\?[^/]*)?$/i.test(p || '');
/* a picture can be an image file, an emoji (🐒) or a short piece of text such as a syllable ("mo") */
const nEmo = p => { try { return [...new Intl.Segmenter().segment(p)].length; } catch (e) { return 1; } };   // several emoji in one picture are drawn smaller
const EMO = /\p{Extended_Pictographic}/u, SYL = /^[a-záéíóúñü0-9 ,]{1,20}$/i;
const pic = (p, cls = '') => isImg(p) ? `<img class="pic-img ${cls}" src="${esc(p)}" alt="" draggable="false">`
  : EMO.test(p || '') ? `<span class="pic-emo${nEmo(p) > 1 ? ' multi' : ''} ${cls}">${esc(p)}</span>` : SYL.test(p || '') ? `<span class="pic-syl ${cls}">${esc(p)}</span>` : esc(p);
const icon = w => w.icon || w.words[0][1];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const SNS = window.STORE_NS || '';   // the demo page keeps its own saved data, apart from the real homework
const store = {
  get(k, d) { try { const v = localStorage.getItem(SNS + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(SNS + k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(SNS + k); } catch (e) {} }
};
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const STOP = '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>';
const STAR = 'M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 16.9 6.1 20l1.2-6.5L2.5 8.9 9.1 8z';
const star = (c, empty) => empty
  ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR}" fill="none" stroke="#D9CFC2" stroke-width="1.4" stroke-dasharray="2.5 2" stroke-linejoin="round"/></svg>`
  : `<svg viewBox="0 0 24 24" role="img" aria-label="sticker"><path d="${STAR}" fill="#FFD45E" stroke="#C99A1E" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const icSvg = a => `<svg viewBox="0 0 24 24" fill="none" stroke="${a.fg || '#fff'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a.ic}</svg>`;
const SEG = ['#E5232A', '#F2C428', '#0084C5', '#05C2DF', '#00B866', '#BCDBF0', '#E5232A', '#F2C428', '#0084C5'];
const segs = (n, tot) => [...Array(tot).keys()].map(i => `<i style="background:${i < n ? SEG[i % SEG.length] : ''}"></i>`).join('');
const coverOf = w => [w.cover, w.story && w.story.pages[0] && w.story.pages[0].img, icon(w)].find(x => x && isImg(x)) || '';
const MON = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function range(w) { if (!w.start) return ''; const a = parse(w.start), b = addDays(a, 6);
  return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${MON[b.getMonth()]}` : `${a.getDate()} ${MON[a.getMonth()]} – ${b.getDate()} ${MON[b.getMonth()]}`; }

/* ---------- speech ----------
   1) A recorded file (story page `audio`, or week `sounds[word]`) always wins: your own voice.
   2) Otherwise the device's best English voice: natural / neural / Google / enhanced voices
      rank first, novelty and old robotic voices last. Parents can pick another on the home page. */
let voices = [], voice = null, player = null;
const BAD = /david|zira|mark|fred|albert|bad news|bahh|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|superstar|wobble|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley|junior|ralph|kathy|good news/i;
function vScore(v) {
  if (!/^en/i.test(v.lang)) return -1;
  const n = v.name; let s = /^en[-_]US/i.test(v.lang) ? 20 : 10;
  if (/natural|neural/i.test(n)) s += 60; if (/premium|enhanced/i.test(n)) s += 45; if (/google/i.test(n)) s += 35;
  if (/online/i.test(n)) s += 15; if (/samantha|ava|aria|jenny|allison|susan|zoe|nicky|evan/i.test(n)) s += 12;
  if (BAD.test(n)) s -= 40; return s;
}
function loadVoice() {
  try {
    voices = speechSynthesis.getVoices().filter(v => vScore(v) >= 0).sort((a, b) => vScore(b) - vScore(a));
    const saved = store.get('k3:voice', '');
    voice = voices.find(v => v.name === saved) || voices[0] || null;
    renderVoices();
  } catch (e) {}
}
function renderVoices() {
  const sel = $('voiceSel'); if (!sel) return;
  if ($('voiceBox')) $('voiceBox').hidden = voices.length < 2;
  sel.innerHTML = voices.slice(0, 12).map(v => `<option value="${esc(v.name)}">${esc(v.name.replace(/^(Microsoft|Google|Apple)\s+/, '').replace(/\s*-\s*English.*$/, ''))}</option>`).join('');
  if (voice) sel.value = voice.name;
}
try { loadVoice(); speechSynthesis.onvoiceschanged = loadVoice; } catch (e) {}
/* Phones are picky about speech:
   - iOS only allows speech after a first tap → we "unlock" it with a silent utterance on the first touch.
   - Chrome sometimes drops an utterance spoken right after cancel() → we only cancel when needed, and retry once.
   - Some in-app browsers have no speech at all → we tell the parent how to fix it. */
const HAS_TTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let unlocked = false, heardOnce = false, hintTimer = null;
function unlockSpeech() {
  if (unlocked || !HAS_TTS) return; unlocked = true;
  try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) {}
}
document.addEventListener('pointerdown', unlockSpeech, { capture: true, once: true });
document.addEventListener('touchend', unlockSpeech, { capture: true, once: true });
function soundHint(show) {
  const h = $('soundHint'); if (!h) return;
  h.hidden = !show;
}
function esVoice() {
  try { const sc = v => (/^es[-_](MX|US|419)/i.test(v.lang) ? 20 : 10) + (/natural|neural/i.test(v.name) ? 60 : 0) + (/premium|enhanced/i.test(v.name) ? 45 : 0) + (/google/i.test(v.name) ? 35 : 0) + (/online/i.test(v.name) ? 15 : 0);
    return speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)).sort((a, b) => sc(b) - sc(a))[0] || null; } catch (e) { return null; }
}
function tts(text) {
  if (!HAS_TTS) { soundHint(true); return; }
  try {
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    const es = ES(), v = es ? esVoice() : voice;
    const mk = () => { const u = new SpeechSynthesisUtterance(text); u.lang = v ? v.lang : (es ? 'es-MX' : 'en-US'); u.rate = es ? .8 : .75; u.pitch = 1.05; if (v) u.voice = v;
      u.onstart = () => { heardOnce = true; clearTimeout(hintTimer); soundHint(false); }; return u; };
    speechSynthesis.resume(); speechSynthesis.speak(mk());
    setTimeout(() => { if (!speechSynthesis.speaking && !speechSynthesis.pending && !heardOnce) { try { speechSynthesis.speak(mk()); } catch (e) {} } }, 300);
    clearTimeout(hintTimer); hintTimer = setTimeout(() => { if (!heardOnce) soundHint(true); }, 2500);
  } catch (e) { soundHint(true); }
}
/* Recorded voice clips (voice/clips.js): window.VOICE = { 'give the snowman a red hat': '/tarea/voice/snowman/….mp3', … }.
   A sentence without its own clip is put together from shorter clips (sentences, then words);
   if a piece is missing, the device voice reads it. */
const fold = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const vkey = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
function clipsFor(text) {
  const V = (ES() ? window.VOICE_ES : window.VOICE) || {}, k = vkey(text); if (!k) return null; if (V[k]) return [V[k]];
  const out = [];
  for (const part of String(text).split(/(?<=[.!?])\s+/)) {
    const pk = vkey(part); if (!pk) continue;
    if (V[pk]) { out.push(V[pk]); continue; }
    for (const w of pk.split(' ')) { if (!V[w]) return null; out.push(V[w]); }
  }
  return out.length ? out : null;
}
let sayId = 0;
function say(text, src) {
  try { speechSynthesis.cancel(); } catch (e) {}
  if (player) { player.pause(); player = null; }
  if (sayDone) sayDone();   // anything waiting on the previous line can go on
  const list = src ? [src] : clipsFor(text);
  const id = ++sayId;
  return new Promise(res => {
    sayDone = () => { if (sayDone && id === sayId) sayDone = null; res(); };
    if (!list) { tts(text); setTimeout(res, Math.min(4500, 700 + text.length * 75)); return; }
    const play = i => { if (id !== sayId) return res(); if (i >= list.length) { if (id === sayId) sayDone = null; return res(); }
      player = new Audio(list[i]); player.playbackRate = OWN_VOICE.test(list[i]) ? 1 : VOICE_RATE; player.preservesPitch = true; player.onended = () => play(i + 1); player.onerror = () => play(i + 1);
      player.play().then(() => { heardOnce = true; soundHint(false); }).catch(() => { if (id === sayId) { tts(text); setTimeout(res, Math.min(4500, 700 + text.length * 75)); } else res(); }); };
    play(0);
  });
}
let sayDone = null;
const talking = () => !!sayDone;   // a recorded line is still playing
const VOICE_RATE = 0.9;   // the Pollo voice plays a little slower than recorded (1 = normal)
const OWN_VOICE = /(^|\/)voice\/(christmas|es|espanol)\//;   // own recordings and the Spanish voice (which already speaks slowly) play at normal speed
/* go on to the next question only after the voice finishes (at least `min` ms, at most 5 s) */
function sayThen(text, min, fn) {
  const g = actGen; let gone = false; const go = () => { if (!gone && g === actGen) { gone = true; fn(); } };
  Promise.all([say(text), new Promise(r => setTimeout(r, min))]).then(() => setTimeout(go, 250));
  setTimeout(go, 5000);
}
const soundOf = w => (W && W.sounds && W.sounds[w.toLowerCase()]) || null;

/* ---------- API ---------- */
let classCode = store.get('k3:code', '');
/* personal link: fluentzkidz.com/tarea/#t=TOKEN opens one child directly */
let token = store.get('k3:token', '');
{ const m = location.hash.match(/^#t=([a-z0-9]{8,24})$/);
  if (m) { if (m[1] !== token) { store.del('k3:kid'); store.del('k3:class'); } token = m[1]; store.set('k3:token', token);
    try { history.replaceState(null, '', location.pathname); } catch (e) {} } }
/* class link: fluentzkidz.com/tarea/#c=CODE opens the class list; the parent taps their child once and the phone remembers */
{ const m = location.hash.match(/^#c=([A-Za-z0-9-]{4,20})$/);
  if (m) { const c = m[1].toUpperCase();
    if (c !== classCode || token) { store.del('k3:kid'); store.del('k3:class'); store.del('k3:token'); token = ''; }
    classCode = c; store.set('k3:code', c);
    try { history.replaceState(null, '', location.pathname); } catch (e) {} } }
function forgetToken() { token = ''; store.del('k3:token'); store.del('k3:kid'); store.del('k3:class'); kid = null; setManifest(); }
/* the home-screen icon opens this child's personal link (see /api/tarea/manifest) */
function setManifest() { const l = document.getElementById('manifest'); if (l) l.href = '/api/tarea/manifest' + (token ? '?t=' + encodeURIComponent(token) : classCode ? '?c=' + encodeURIComponent(classCode) : ''); }
setManifest();
let kid = store.get('k3:kid', null);   // {id, name}
async function api(path, opts = {}) {
  const auth = token ? { 'X-Student-Token': token } : { 'X-Class-Code': classCode };
  const res = await fetch(path, { ...opts, headers: { ...auth, ...(opts.headers || {}) } });
  if (res.status === 401) {
    if (token) { forgetToken(); $('codeErr').textContent = 'Este enlace ya no funciona. Pidan uno nuevo a la maestra, o escriban el código de la clase.'; }
    else { store.del('k3:code'); classCode = ''; }
    show('code'); throw new Error('auth');
  }
  if (!res.ok) throw new Error('http ' + res.status);
  return res.json();
}
/* results that failed to send wait here and retry on next load / next success */
const queue = store.get('k3:queue', []);
async function flush() {
  while (queue.length) {
    try { await api('/api/tarea/result', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(queue[0]) }); queue.shift(); store.set('k3:queue', queue); }
    catch (e) { $('netErr').textContent = 'Sin internet: los resultados se enviarán después.'; return false; }
  }
  $('netErr').textContent = ''; return true;
}
function sendResult(r) { if (PREVIEW) return; queue.push(r); store.set('k3:queue', queue); flush(); }

/* ---------- navigation ---------- */
let W = WEEKS[0], done = {}, allDone = {}, calMonth = null, act = null, round = 0, rounds = [], cur = null, locked = false, log = [];
const VIEWS = ['code', 'who', 'home', 'wk', 'album', 'play', 'done'];
/* closing an activity (the back button) stops everything it was doing: its voice, repeating words, animation and pending "next" */
let actGen = 0, actStop = null;
function quietAll() {
  actGen++; if (actStop) { try { actStop(); } catch (e) {} actStop = null; }
  sayId++; try { speechSynthesis.cancel(); } catch (e) {} if (player) { player.pause(); player = null; } if (sayDone) sayDone();
}
function show(v) { for (const s of VIEWS) $(s).classList.toggle('on', s === v); window.scrollTo(0, 0); }

$('codeForm').addEventListener('submit', async e => {
  e.preventDefault(); forgetToken(); $('switch').hidden = false; classCode = $('codeIn').value.trim().toUpperCase(); $('codeErr').textContent = '';
  try { const r = await api('/api/tarea/students'); store.set('k3:code', classCode); setManifest(); useClass(r.class); store.set('k3:class', r.class); store.del('k3:kid'); kid = null; loadKids(); }
  catch (err) { $('codeErr').textContent = err.message === 'auth' ? 'Código incorrecto. Revisen el mensaje de la maestra.' : 'No hay conexión. Intenten otra vez.'; }
});
async function loadKids() {
  show('who'); $('kids').innerHTML = '<p class="sample">Cargando…</p>';
  try {
    const r = await api('/api/tarea/students'); useClass(r.class); store.set('k3:class', r.class);
    const list = r.students;
    $('kids').innerHTML = list.length ? list.map(s => `<button class="kid" data-id="${esc(s.id)}" data-n="${esc(s.name)}">${esc(s.name)}</button>`).join('') : '<p class="sample">La maestra todavía no agrega alumnos.</p>';
  } catch (e) { if (e.message !== 'auth') $('kids').innerHTML = '<p class="err">No hay conexión. Recarguen la página.</p>'; }
}
$('kids').addEventListener('click', e => { const b = e.target.closest('.kid'); if (!b) return; kid = { id: +b.dataset.id, name: b.dataset.n }; store.set('k3:kid', kid); openHome(); });
$('newCode').onclick = () => { store.del('k3:code'); store.del('k3:kid'); store.del('k3:class'); classCode = ''; kid = null; $('codeIn').value = ''; show('code'); };
$('switch').onclick = () => { store.del('k3:kid'); kid = null; loadKids(); };

/* ---------- dates & weeks ---------- */
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const TODAY = ymd(new Date());
const weekOf = day => { const k = ymd(day); return WEEKS.find(w => w.start && k >= w.start && k <= ymd(addDays(parse(w.start), 6))); };
const isOpen = w => !w.start || w.start <= TODAY || !!w.open;   // open: test class sees everything now
const latest = () => WEEKS.filter(isOpen).sort((a, b) => (b.start || '').localeCompare(a.start || ''))[0] || WEEKS[0];
const nDone = w => actsOf(w).filter(a => (allDone[w.id] || {})[a.k]).length;
const saveAll = () => { if (!PREVIEW) store.set(`k3:all:${kid.id}`, allDone); };

/* ---------- home: big button + calendar ---------- */
async function openHome() {
  $('hiName').textContent = kid.name; $('hiAva').textContent = (kid.name || '?').trim().charAt(0).toUpperCase();
  allDone = PREVIEW ? allDone : store.get(`k3:all:${kid.id}`, {});
  const L = latest(); calMonth = calMonth || (L.start ? parse(L.start) : new Date());
  renderHome(); show('home'); if (PREVIEW) { $('notices').innerHTML = ''; return; }
  loadNotices();
  const id = kid.id; await flush();
  try { const p = await api(`/api/tarea/progress?student=${id}`); if (!kid || kid.id !== id) return;
    /* the server's list is the truth (so a reset by the teacher also clears the phone); results still waiting to be sent count too */
    const fresh = {}, mark = (w, a) => { (fresh[w] = fresh[w] || {})[a] = true; };
    for (const [w, acts] of Object.entries(p.weeks || {})) for (const a of acts) mark(w, a);
    for (const r of queue) if (r.student_id === id) mark(r.week, r.activity);
    allDone = fresh; done = allDone[W.id] = allDone[W.id] || {};
    saveAll(); renderHome(); } catch (e) {}
}
/* ---------- notices from the teacher (whole class or just this family), shown above the homework ---------- */
let notices = [];
async function loadNotices() {
  if (PREVIEW || !kid) { $('notices').innerHTML = ''; return; }
  const id = kid.id;
  try { const r = await api(`/api/tarea/notices?student=${id}`); if (!kid || kid.id !== id) return; notices = r.rows || []; } catch (e) { return; }
  renderNotices();
}
function renderNotices() {
  const hide = store.get('k3:hiddenN', []);
  const list = notices.filter(n => !hide.includes(n.id));
  $('notices').innerHTML = list.map(n => {
    let when = ''; try { when = new Date(n.created_at.replace(' ', 'T') + 'Z').toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {}
    return `<div class="card notice-card${n.mine ? ' mine' : ''}" role="status">
      <span class="nc-ic" aria-hidden="true">📣</span>
      <div class="nc-body"><span class="eyebrow pink">${n.mine ? 'Aviso para su familia' : 'Aviso de la maestra'}</span>
        <p class="nc-text">${esc(n.text)}</p>
        <small class="note">${esc(n.teacher_name || 'La maestra')}${when ? ' · ' + esc(when) : ''}</small></div>
      <button class="nc-x" data-nid="${esc(n.id)}" type="button" aria-label="Ocultar aviso">✕</button></div>`;
  }).join('');
}
$('notices').addEventListener('click', e => {
  const b = e.target.closest('[data-nid]'); if (!b) return;
  const hide = store.get('k3:hiddenN', []), id = +b.dataset.nid;
  /* keep only ids that are still current, so the list doesn't grow forever */
  store.set('k3:hiddenN', [...hide.filter(x => notices.some(n => n.id === x)), id]); renderNotices();
});
function renderHome() {
  const L = latest(), n = nDone(L);
  $('hero').dataset.w = L.id;
  const cv = coverOf(L); $('heroImg').hidden = !cv; if (cv) $('heroImg').src = cv; $('heroEmo').hidden = !!cv; $('heroEmo').textContent = cv ? '' : icon(L);
  $('heroTitle').textContent = L.title; $('heroSub').textContent = [L.es, range(L)].filter(Boolean).join(' · ');
  const tot = actsOf(L).length; $('heroSegs').innerHTML = segs(n, tot);
  $('heroStat').textContent = n === tot ? '¡Terminada!' : `${n} de ${tot}`;
  const m0 = new Date(calMonth.getFullYear(), calMonth.getMonth(), 1);
  const label = m0.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });
  $('calMonth').textContent = label.charAt(0).toUpperCase() + label.slice(1);
  let d = addDays(m0, -((m0.getDay() + 6) % 7)), rows = '';
  while (d.getMonth() === m0.getMonth() || d < m0) {
    const w = weekOf(d) || weekOf(addDays(d, 4));
    const days = [...Array(7).keys()].map(i => { const x = addDays(d, i), k = ymd(x);
      return `<span class="cd${x.getMonth() !== m0.getMonth() ? ' out' : ''}${k === TODAY ? ' today' : ''}">${x.getDate()}</span>`; }).join('');
    if (w) {
      const c = nDone(w), tot = actsOf(w).length, open = isOpen(w), full = c === tot;
      const st = !open ? 'Pronto' : full ? star('', false) + '¡Lista!' : `${c}/${tot}`;
      rows += `<button class="cw hw${full ? ' full' : ''}${w === L ? ' now' : ''}" data-w="${esc(w.id)}" ${open ? '' : 'disabled'}>
        <span class="cdays">${days}</span><span class="cfoot"><span class="cname">${pic(icon(w), 'ico')} ${esc(w.title)}</span><span class="cst">${st}</span></span></button>`;
    } else rows += `<div class="cw"><span class="cdays">${days}</span></div>`;
    d = addDays(d, 7);
  }
  $('calRows').innerHTML = rows;
  renderAlbumBtn();
}
if ($('subjTabs')) $('subjTabs').addEventListener('click', e => { const b = e.target.closest('button[data-s]'); if (!b || b.dataset.s === subj) return;
  subj = b.dataset.s; try { localStorage.setItem((window.STORE_NS || '') + 'k3:subj', JSON.stringify(subj)); } catch (x) {}
  applySubj(); const L = latest(); calMonth = L && L.start ? parse(L.start) : new Date(); renderHome(); });
$('calPrev').onclick = () => { calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1); renderHome(); };
$('calNext').onclick = () => { calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1); renderHome(); };
$('calRows').addEventListener('click', e => { const b = e.target.closest('.cw.hw'); if (b && !b.disabled) openWeek(b.dataset.w); });
$('hero').onclick = () => openWeek($('hero').dataset.w);

/* ---------- one week's sticker book ---------- */
function openWeek(id) {
  W = WEEKS.find(w => w.id === id) || latest();
  $('wtitle').textContent = W.title;
  $('wkEyebrow').textContent = [`SEMANA ${WEEKS.indexOf(W) + 1}`, range(W).toUpperCase()].filter(Boolean).join(' · ');
  const cv = coverOf(W); $('wkImg').hidden = !cv; if (cv) $('wkImg').src = cv; $('wkEmo').hidden = !!cv; $('wkEmo').textContent = cv ? '' : icon(W);
  done = allDone[W.id] = allDone[W.id] || {};
  renderBook(); show('wk'); warm(W);
}
function renderBook() {
  $('printStory').hidden = !(W.story && W.story.pdf); if (W.story && W.story.pdf) $('printStory').href = W.story.pdf;
  const list = actsOf(W), n = list.filter(a => done[a.k]).length, nxt = list.find(a => !done[a.k]);
  $('wkSegs').innerHTML = segs(n, list.length);
  $('wkStat').textContent = `${n} de ${list.length} stickers`;
  $('book').innerHTML = list.map(a => `<button class="act${done[a.k] ? ' done' : ''}${a === nxt ? ' next' : ''}" data-k="${a.k}" style="background:${a.col};color:${a.fg};--sh:${a.sh}">${a === nxt ? '<span class="badge">¡Sigue!</span>' : ''}${done[a.k] ? `<span class="stk">${star('', false)}</span>` : ''}
    <span class="ic">${icSvg(a)}</span><span class="t">${esc(tOf(a))}</span><span class="s">${esc(sOf(a))}</span></button>`).join(''); }
$('book').addEventListener('click', e => { const b = e.target.closest('.act'); if (b) start(b.dataset.k); });
/* (the voice picker was removed: recorded clips cover the lessons, and the phone's best English voice is chosen automatically) */
$('toCal').onclick = () => openHome();
$('back').onclick = () => { stopRec(); quietAll(); renderBook(); show('wk'); };   // the child closed the activity: stop every sound now
$('home2').onclick = () => openHome();

/* ---------- activities ---------- */
function build(k) {
  if (k === 'listen') { const pool = W.listen ? W.listen.map(b => Array.isArray(b) ? b : W.words.find(w => w[0] === b)).filter(Boolean) : W.words;
    const k4 = pool.length >= 4 ? 3 : 2; return pick(pool, 6).map(w => ({ ans: w, opts: shuffle([w, ...pick(pool.filter(x => x !== w), k4)]) })); }
  if (k === 'count' && W.countScene) return W.countScene.questions.map(q => {
    const near = shuffle([q.a - 2, q.a - 1, q.a + 1, q.a + 2].filter(x => x > 0)).slice(0, 2);
    return { q, n: q.a, opts: shuffle([q.a, ...near]) }; });
  if (k === 'count') { const pool = W.count || W.words; return pick(pool, Math.min(5, pool.length)).map(w => {
    const n = 1 + (Math.random() * W.countMax | 0); const others = pick([...Array(W.countMax + 2).keys()].map(x => x + 1).filter(x => x !== n), 2);
    const items = [...Array(n).fill(w)]; for (const d of pick(pool.filter(x => x !== w), 3)) items.push(...Array(1 + (Math.random() * 4 | 0)).fill(d));
    const keep = items.slice(0, n).concat(shuffle(items.slice(n)).slice(0, 20 - n));   // never drop the things to count
    const cells = shuffle([...Array(20).keys()]);  // 5 x 4 grid, one thing per cell
    return { w, n, opts: shuffle([n, ...others]), scene: shuffle(keep).map((it, i) => ({ it, c: cells[i], r: (Math.random() * 40 - 20) | 0, s: .85 + Math.random() * .3 })) }; }); }
  if (k === 'quiz') return W.questions.map(q => q.record ? { q, opts: [] } : ({ q, opts: shuffle(q.names || q.colors ? q.opts.slice() : q.opts.map(o => Array.isArray(o) ? o : W.words.find(x => x[0] === o) || [o, '⭐', o])) }));
  if (k === 'tpr') return shuffle(W.directions).map(d => ({ d }));
  if (k === 'dress') return shuffle(W.dress.items).map(it => {
    if (!it.colors) return { it, c: '' };
    const all = Object.keys(it.colors), c = pick(all, 1)[0];
    return { it, c, shown: shuffle([c, ...pick(all.filter(x => x !== c), (W.dress.show || all.length) - 1)]) }; });
  if (k === 'memory' && W.memory) return pick(W.memory, Math.min(4, W.memory.length)).map(m => ({ w: [m[0], m[1]], w2: [m[0], m[2]] }));   // [key, card A, card B]: e.g. syllable + picture
  if (k === 'build') { const all = [...new Set(W.build.flatMap(b => b[2]))];
    return pick(W.build, Math.min(5, W.build.length)).map(b => ({ b, tiles: shuffle([...b[2], ...pick(all.filter(x => !b[2].some(y => fold(y) === fold(x))), 2)]) })); }
  if (k === 'sort') return shuffle(W.sort.items).map(it => ({ it }));   // one round per picture
  if (k === 'memory') return pick(W.words, Math.min(4, W.words.length)).map(w => ({ w }));
  if (k === 'bubble') { const pool = W.bubble ? W.bubble.map(b => Array.isArray(b) ? b : W.words.find(w => w[0] === b)).filter(Boolean) : W.words;
    return pick(pool, Math.min(4, pool.length)).map(w => ({ w })); }   // 4 rounds
  if (k === 'colors') { const pool = [...new Set([...W.colors, ...Object.keys(HEX)])]; return shuffle([...W.colors, ...pick(W.colors, 1)]).map(c => ({ c, opts: shuffle([c, ...pick(pool.filter(x => x !== c), 2)]) })); }
  if (k === 'say') return W.say.map(s => ({ w: Array.isArray(s) ? s : W.words.find(x => x[0] === s) || [s, '⭐', s] }));
  if (k === 'trace') return W.trace.map(g => ({ g }));
  if (k === 'peek') { const pool = W.peek && W.peek.words ? W.peek.words.map(b => W.words.find(w => w[0] === b)).filter(Boolean) : W.words;
    return pick(pool, Math.min(5, pool.length)).map(w => ({ w, pool })); }
  if (k === 'card') return [{ w: [W.card.word || 'card'] }];
  if (k === 'order') return W.order.sets.map(set => ({ set, tiles: shuffle(set.map((x, i) => ({ x, i }))) }));   // each set: smallest first
  if (k === 'match') return shuffle(W.match.items).map(m => ({ m, opts: shuffle([W.match.animals.find(a => a[0] === m[2]), ...pick(W.match.animals.filter(a => a[0] !== m[2]), 2)]) }));
  if (k === 'riddle') return shuffle(W.riddles).map(r => { const ans = W.words.find(w => w[0] === r[1]) || [r[1], '⭐'];
    return { r, ans, opts: shuffle([ans, ...pick(W.words.filter(w => w[0] !== r[1]), 2)]) }; });
  if (k === 'scene') return shuffle(W.scene.items).map(it => ({ it }));
  if (k === 'action') return W.actions.map(a => ({ a }));
  if (k === 'album') return [{}];
  if (k === 'story') { const rv = reviewOf(W); return (rv.length >= 2 ? [{ review: rv, p: {} }] : []).concat(W.story.pages.map((p, i) => ({ p, i }))); }
}
function start(k) { act = ACTS.find(a => a.k === k); rounds = build(k); round = 0; log = []; $('actName').textContent = tOf(act); show('play'); draw(); }
function dots() { $('actCount').textContent = act.k === 'story' ? '' : `${Math.min(round + 1, rounds.length)} / ${rounds.length}`; $('ptrackFill').style.width = (round / rounds.length * 100) + '%'; }
const promptHTML = (text, sub = '', row = true) => `<div class="ask${row ? ' row' : ''}"><button class="say pulse" id="say" aria-label="Escuchar otra vez">${SPK}</button><div class="ask-txt"><b>${esc(text)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div></div>`;
const balloon = c => `<svg viewBox="0 0 60 80" width="70%"><path d="M30 60q2 8-3 18" stroke="currentColor" stroke-width="2" fill="none" opacity=".5"/><ellipse cx="30" cy="30" rx="24" ry="28" fill="${c}" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/><path d="M26 58h8l-4 5z" fill="${c}"/><ellipse cx="21" cy="19" rx="5" ry="8" fill="#fff" opacity=".45"/></svg>`;
let tries = 0;
function draw() {
  dots(); locked = false; tries = 0; cur = rounds[round]; const st = $('stage'); let line = '';
  if (act.k === 'listen') { line = cur.ans[3] || (ES() ? `¿Dónde dice ${cur.ans[0]}?` : `${/[^s]s$/i.test(cur.ans[0]) ? 'Which are' : 'Which is'} the ${cur.ans[0]}?`); st.innerHTML = promptHTML(L('Listen!', '¡Escucha!'), L('Escucha la palabra y toca el dibujo.', 'Escucha y toca la tarjeta correcta.'), false) + `<div class="opts${cur.opts.length === 4 ? ' n4' : ''}">${cur.opts.map((o, i) => `<button class="opt" data-i="${i}" aria-label="${esc(o[0])}">${pic(o[1])}</button>`).join('')}</div>`; }
  if (act.k === 'count' && cur.q) { line = cur.q.q;
    st.innerHTML = promptHTML(line, 'Cuenta en el dibujo y toca el número.') + `<div class="cscene">${pic(W.countScene.img)}</div><div class="opts">${cur.opts.map((o, i) => `<button class="opt num" data-i="${i}">${o}</button>`).join('')}</div>`; }
  else if (act.k === 'count') { line = cur.w[3] || (ES() ? `¿Cuántos ${cur.w[2]} hay?` : `How many ${cur.w[2]}?`); st.innerHTML = promptHTML(line, 'Cuenta y toca el número.') + `<div class="scene" aria-hidden="true">${cur.scene.map(x => `<span class="thing" style="left:${(x.c % 5) * 20 + 2 + Math.random() * 4}%;top:${(x.c / 5 | 0) * 25 + 2 + Math.random() * 4}%;transform:rotate(${x.r}deg) scale(${x.s.toFixed(2)})">${pic(x.it[1], 'sm')}</span>`).join('')}</div><div class="opts">${cur.opts.map((o, i) => `<button class="opt num" data-i="${i}">${o}</button>`).join('')}</div>`; }
  if (act.k === 'quiz') { line = cur.q.q;
    const img = cur.q.img ? `<div class="qpic">${pic(cur.q.img)}</div>` : '';
    if (cur.q.record) {   // the child answers out loud: press the mic and say it
      st.innerHTML = promptHTML(line, 'Toquen el micrófono y su hijo/a contesta en voz alta.') + img +
        `<div class="rec" id="rec"></div><div class="recmsg" id="recmsg"></div>`;
      recUI('idle');
    } else
      st.innerHTML = promptHTML(line, cur.q.names ? 'Escucha los nombres y toca el correcto.' : cur.q.colors ? 'Escucha y toca el color.' : 'Escucha y toca la respuesta.') + img + (cur.q.colors
      ? `<div class="opts">${cur.opts.map((o, i) => `<button class="opt swatch" data-i="${i}" aria-label="${esc(o)}"><i style="background:${HEX[o] || o}"></i></button>`).join('')}</div>`
      : cur.q.names
      ? `<div class="names">${cur.opts.map((o, i) => `<div class="nrow"><button class="hear" data-w="${esc(o)}" aria-label="Escuchar ${esc(o)}">${SPK}</button><button class="opt name" data-i="${i}">${esc(o)}</button></div>`).join('')}</div>`
      : `<div class="opts">${cur.opts.map((o, i) => `<button class="opt" data-i="${i}" aria-label="${esc(o[0])}">${pic(o[1])}</button>`).join('')}</div>`); }
  if (act.k === 'build') { line = `Arma la palabra: ${cur.b[0]}.`; cur.got = 0;
    st.innerHTML = promptHTML(line, 'Toca las sílabas en orden para armar la palabra.') + `<div class="big" aria-hidden="true">${pic(cur.b[1])}</div>
      <div class="bslots">${cur.b[2].map(() => '<span class="bslot"></span>').join('')}</div>
      <div class="opts n4 btiles">${cur.tiles.map((t, i) => `<button class="opt btile" data-t="${i}">${pic(t)}</button>`).join('')}</div>`; }
  if (act.k === 'sort' && round === 0) {   // big boxes with a syllable on top; drag each picture into its box
    line = W.sort.say || 'Arrastra cada dibujo a su sílaba.';
    st.innerHTML = promptHTML(line, 'Toca un dibujo para escuchar la palabra y arrástralo a la caja correcta (o tócalo y luego toca la caja).') +
      `<div class="sboxes${W.sort.boxes.length === 3 ? ' n3' : ''}">${W.sort.boxes.map(b => Array.isArray(b) ? [b[0], `<span class="sbox-p">${pic(b[1])}</span><small class="sbox-w">${esc(b[0])}</small>`] : [b, `<b class="sbox-h">${esc(b)}</b>`])
        .map(([k, h]) => `<div class="zone sbox" data-z="${esc(k)}">${h}<div class="sbox-in"></div></div>`).join('')}</div>
      <div class="tray">${rounds.map(r => `<div class="drag" data-it="${esc(r.it[0])}" role="button" aria-label="${esc(r.it[0])}">${pic(r.it[1])}</div>`).join('')}</div>`;
    setupSort(); }
  if (act.k === 'bubble' && round === 0) { line = popLine(cur.w);
    st.innerHTML = `<div class="bp-ask">${promptHTML(line)}</div><div class="bubbles" id="bub"></div>`; setupBubbles(); }
  if (act.k === 'tpr') {
    line = cur.d.say; const zones = [...new Set(W.directions.map(d => d.to))], items = [...new Set(W.directions.map(d => d.item))];
    const P = w => (W.words.find(x => x[0] === w) || [w, '⭐'])[1];
    st.innerHTML = promptHTML(line, 'Arrastra el dibujo (o tócalo y luego toca el lugar).') + `<div class="zones">${zones.map(z => `<div class="zone" data-z="${esc(z)}">${pic(P(z))}<span>${esc(z)}</span></div>`).join('')}</div>
      <div class="tray">${shuffle(items).map(it => `<div class="drag" data-it="${esc(it)}" role="button" aria-label="${esc(it)}">${pic(P(it))}</div>`).join('')}</div>
`;
    setupDrag();
  }
  if (act.k === 'dress') {
    line = dressLine(cur);
    if (round === 0) {
      const D = W.dress, colored = D.items.some(it => it.colors);
      const tile = (it, c) => `<div class="drag dz" data-it="${esc(it.w)}" data-c="${esc(c)}" role="button" aria-label="${esc((c ? c + ' ' : '') + it.w)}">${pic(c ? it.colors[c] : it.img)}</div>`;
      st.innerHTML = promptHTML(line, colored ? 'Escucha el color y arrastra la cosa correcta al muñeco.' : 'Arrastra cada cosa al muñeco (o tócala y luego toca el muñeco).') + `<div class="dress${colored ? ' sm' : ''}" id="dress"><img class="dbase" src="${esc(D.base)}" alt="" draggable="false"></div>
        <div class="tray${colored ? ' rows' : ''}">${colored ? D.items.map(it => `<div class="trow">${(rounds.find(r => r.it === it).shown || ['']).map(c => tile(it, c)).join('')}</div>`).join('') : shuffle(D.items).map(it => tile(it, '')).join('')}</div>`;
      setupDress();
    } else st.querySelector('.ask-txt b').textContent = line;
  }
  if (act.k === 'memory' && round === 0) {
    line = L('Find the pairs!', '¡Encuentra las parejas!'); mem = { open: null, matched: 0, misses: 0, busy: false };
    const cards = shuffle([...rounds.map(r => r.w), ...rounds.map(r => r.w2 || r.w)]);
    st.innerHTML = promptHTML(line, 'Encuentra las parejas.') + `<div class="mem">${cards.map(w => `<button class="card-m" data-w="${esc(w[0])}" aria-label="carta"><span class="back"><svg viewBox="0 0 24 24" width="46%" aria-hidden="true"><path d="${STAR}" fill="#FFD45E"/></svg></span><span class="front">${pic(w[1])}</span></button>`).join('')}</div>`;
  }
  if (act.k === 'colors') { line = `Which one is ${cur.c}?`; st.innerHTML = promptHTML('Listen!', 'Toca el globo del color.', false) + `<div class="opts">${cur.opts.map((o, i) => `<button class="opt" data-i="${i}" aria-label="${esc(o)}">${balloon(HEX[o])}</button>`).join('')}</div>`; }
  if (act.k === 'say') { line = ES() ? `Lee en voz alta: ${cur.w[0]}.` : `Say: ${cur.w[0]}.`; st.innerHTML = promptHTML(cur.w[0], L('Escucha y graba tu voz diciendo la palabra.', 'Lee (o escucha) y graba tu voz.')) + `<div class="big" aria-hidden="true">${pic(cur.w[1])}</div><div class="rec" id="rec"></div><div class="recmsg" id="recmsg"></div>`; recUI('idle'); }
  if (act.k === 'story' && cur.review) {   // words page before the story
    line = cur.review.map(x => x[0]).join('. ') + '.';
    st.innerHTML = promptHTML(L('Words', 'Palabras'), 'Toca cada dibujo para escuchar la palabra.') +
      `<div class="rv-grid${cur.review.length === 4 ? ' n4' : ''}">${cur.review.map(x => `<button class="rv" data-w="${esc(x[0])}">${pic(x[1])}<b>${esc(x[0])}</b></button>`).join('')}</div>
      <div class="snav"><button class="circ white" id="sPrev" disabled aria-label="Página anterior"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
        <span class="sdots">${rounds.map((_, i) => `<i class="${i === round ? 'c' : ''}"></i>`).join('')}</span>
        <button class="btn pink" id="sNext">${L('Story', 'Empezar')}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>`;
    $('sNext').onclick = () => { log.push({ item: 'words', tries: 1 }); next(); };
  } else if (act.k === 'story') {
    line = cur.p.text.replace(/\*\*/g, '');
    const txt = esc(cur.p.text).replace(/\*\*(.+?)\*\*/g, (_, w) => `<button class="kw" data-w="${w}">${w}</button>`);
    const last = round === rounds.length - 1;
    st.innerHTML = `<div class="spic">${pic(cur.p.img)}</div>
      <div class="stext-card"><button class="say pulse" id="say" aria-label="Escuchar otra vez">${SPK}</button><p class="stext">${txt}</p></div>
      ${cur.p.text.includes('**') ? '<p class="note">Toca una palabra rosa para escucharla.</p>' : ''}
      <div class="snav"><button class="circ white" id="sPrev" ${round && !rounds[round - 1].review ? '' : 'disabled'} aria-label="Página anterior"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
        <span class="sdots" aria-label="Página ${round + 1} de ${rounds.length}">${rounds.map((_, i) => `<i class="${i < round ? 'd' : i === round ? 'c' : ''}"></i>`).join('')}</span>
        <button class="btn pink" id="sNext">${last ? L('The end!', '¡Fin!') : L('Next', 'Sigue')}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>`;
    $('sPrev').onclick = () => { if (round) { round--; log.pop(); draw(); } };
    $('sNext').onclick = () => { log.push({ item: 'page ' + (cur.i + 1), tries: 1 }); if (last) sayThen(L('The end!', '¡Fin!'), 900, next); else next(); };
  }
  if (act.k === 'peek') { line = (W.peek && W.peek.say || 'Find the {w}!').replace('{w}', cur.w[0]);
    st.innerHTML = promptHTML(line, 'Toca el animal cuando salga del arbusto.') + `<div class="peek" id="pk">${[0, 1, 2, 3, 4, 5].map(i => `<div class="hole" data-h="${i}"><div class="pk-an"></div><div class="pk-bush"></div></div>`).join('')}</div>`;
    setupPeek(); }
  if (act.k === 'card') { line = W.card.ask || `Make a card for ${W.card.to}!`;
    st.innerHTML = promptHTML(line, 'Toquen los stickers y dibujen con el dedo. Graben el mensaje y guarden la tarjeta antes de enviar.') +
      `<div class="cardbox"><canvas id="cardCv"></canvas></div><div class="ctray">${W.card.stickers.map(x => `<button class="ckst" data-s="${esc(x)}" aria-label="sticker">${pic(x)}</button>`).join('')}</div>
      <div class="tools"><button class="btn white sm" id="cardClr">Borrar</button><button class="btn teal sm" id="cardSave">Guardar tarjeta</button></div>
      <div class="card-say"><b>${esc(W.card.say)}</b></div><div class="rec" id="rec"></div><div class="recmsg" id="recmsg"></div>`;
    setupCard(); recUI('idle'); }
  if (act.k === 'order') { line = W.order.say || 'Small to big! Put them in order.'; cur.got = 0;
    st.innerHTML = promptHTML(line, 'Toquen los dibujos del más pequeño al más grande.') +
      `<div class="oslots">${cur.set.map((_, i) => `<div class="oslot" style="--z:${(0.5 + 0.5 * i / Math.max(1, cur.set.length - 1)).toFixed(2)}"></div>`).join('')}</div>
      <div class="opts">${cur.tiles.map((t, j) => `<button class="opt otile" data-t="${j}" aria-label="${esc(t.x[0])}">${pic(t.x[1])}</button>`).join('')}</div>`; }
  if (act.k === 'match') { line = (W.match.say || 'Oops! Who lost the {part}?').replace('{part}', cur.m[0]);
    st.innerHTML = promptHTML(line, 'Toquen el animal al que le pertenece.') + `<div class="qpic">${pic(cur.m[1])}</div><div class="opts">${cur.opts.map((o, i) => `<button class="opt" data-i="${i}" aria-label="${esc(o[0])}">${pic(o[1])}</button>`).join('')}</div>`; }
  if (act.k === 'riddle') { line = cur.r[0];
    st.innerHTML = promptHTML(line, 'Escuchen la adivinanza y toquen la respuesta.') + `<div class="opts">${cur.opts.map((o, i) => `<button class="opt" data-i="${i}" aria-label="${esc(o[0])}">${pic(o[1])}</button>`).join('')}</div>`; }
  if (act.k === 'scene') { line = (W.scene.say || 'Put the {w} in the picture!').replace('{w}', cur.it[0]);
    cur.opts = shuffle(rounds.slice(round).map(r => r.it)).slice(0, 4); if (!cur.opts.includes(cur.it)) cur.opts[0] = cur.it; cur.opts = shuffle(cur.opts);
    st.innerHTML = promptHTML(line, 'Escuchen y toquen el dibujo que va en la escena.') +
      `<div class="pscene ${esc(W.scene.bg || 'beach')}">${rounds.slice(0, round).map(r => `<span class="pin" style="left:${r.it[2]}%;top:${r.it[3]}%">${pic(r.it[1])}</span>`).join('')}</div>
      <div class="opts${cur.opts.length === 4 ? ' n4' : ''}">${cur.opts.map((o, i) => `<button class="opt" data-i="${i}" aria-label="${esc(o[0])}">${pic(o[1])}</button>`).join('')}</div>`; }
  if (act.k === 'action') { line = cur.a[2] || cur.a[0].charAt(0).toUpperCase() + cur.a[0].slice(1) + '!';
    st.innerHTML = promptHTML(line, 'Su hijo/a hace la acción. Cuando lo haga, toquen el botón verde.') + `<div class="action-big">${pic(cur.a[1])}</div><div class="tools"><button class="btn teal" id="didIt">✓ ¡Lo hizo!</button></div>`;
    $('didIt').onclick = () => { if (locked) return; locked = true; log.push({ item: cur.a[0], tries: 1 }); sfx('ding'); const m = L('Great job!', '¡Muy bien!'); yay(m); sayThen(m, 900, next); }; }
  if (act.k === 'album') { const all = []; for (const w of WEEKS) { const e = earned(w); if (e) all.push(...stickersOf(w).slice(0, e)); }
    line = all.length ? `Look! You have ${all.length} stickers! Great job this year!` : 'Great job this year!';
    st.innerHTML = promptHTML(line, 'Todos los stickers que ganaron este año.') + `<div class="yalbum">${all.map(x => stkPic(x, 'ya-stk')).join('')}</div><div class="tools"><button class="btn teal" id="albOk">¡Gracias!</button></div>`;
    $('albOk').onclick = () => { if (locked) return; locked = true; log.push({ item: 'album', tries: 1 }); sfx('ding'); next(); }; }
  if (act.k === 'trace') { line = ES() ? (cur.g.length > 1 && !/^\d+$/.test(cur.g) ? `Traza ${cur.g}.` : (/\d/.test(cur.g) ? `Traza el número ${cur.g}.` : `Traza la letra ${cur.g}.`)) : `Trace the ${/\d/.test(cur.g) ? 'number' : 'letter'} ${cur.g}.`; st.innerHTML = promptHTML(line) + `<div class="trace" id="tr"><canvas id="cv"></canvas></div><div class="tools"><button class="btn white sm" id="clr">Borrar</button></div>`; setupTrace(); }
  const src = act.k === 'story' ? cur.p.audio : null;
  if ((act.k === 'memory' || act.k === 'bubble' || act.k === 'sort') && round > 0) return;
  st.dataset.line = line; $('say').onclick = () => say(st.dataset.line, src); say(line, src);
}
$('stage').addEventListener('click', e => {
  const cd = e.target.closest('.card-m'); if (cd && act.k === 'memory') { flip(cd); return; }
  const hr = e.target.closest('.hear'); if (hr) { say(hr.dataset.w); return; }
  const rv = e.target.closest('.rv'); if (rv) { rv.classList.add('heard'); rv.classList.remove('wig'); void rv.offsetWidth; rv.classList.add('wig'); say(rv.dataset.w, soundOf(rv.dataset.w));
    if (!$('stage').querySelector('.rv:not(.heard)')) $('sNext').classList.add('pulse'); return; }
  const kw = e.target.closest('.kw'); if (kw) { say(kw.dataset.w, soundOf(kw.dataset.w)); return; }
  const bt = e.target.closest('.btile'); if (bt && act.k === 'build') { buildTap(bt); return; }
  const ot = e.target.closest('.otile'); if (ot && act.k === 'order') { orderTap(ot); return; }
  const b = e.target.closest('.opt'); if (!b || locked) return; const i = +b.dataset.i; let ok = false, item = '';
  if (act.k === 'listen') { ok = cur.opts[i] === cur.ans; item = cur.ans[0]; }
  if (act.k === 'quiz') { ok = (cur.q.names || cur.q.colors ? cur.opts[i] : cur.opts[i][0]) === cur.q.a; item = cur.q.a; }
  if (act.k === 'count') { ok = cur.opts[i] === cur.n; item = String(cur.n); }
  if (act.k === 'colors') { ok = cur.opts[i] === cur.c; item = cur.c; }
  if (act.k === 'match') { ok = cur.opts[i][0] === cur.m[2]; item = cur.m[2]; }
  if (act.k === 'riddle') { ok = cur.opts[i] === cur.ans; item = cur.ans[0]; }
  if (act.k === 'scene') { ok = cur.opts[i] === cur.it; item = cur.it[0]; }
  tries++;
  if (ok) { locked = true; b.classList.add('ok'); log.push({ item, tries }); const m = yesLine(item); yay(m); sayThen(m, 1200, next); }
  else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); say(L('Try again!', '¡Intenta otra vez!')); }
});
const yesLine = item => L(`Yes! ${item}! Great job!`, `¡Sí! ¡${item}! ¡Muy bien!`);
/* Line them up: tap the pictures from the smallest to the biggest */
function orderTap(bt) {
  if (locked || bt.disabled) return;
  const t = cur.tiles[+bt.dataset.t];
  if (t.i === cur.got) {
    bt.disabled = true; bt.classList.add('used');
    const slot = $('stage').querySelectorAll('.oslot')[cur.got]; slot.innerHTML = pic(t.x[1]); slot.classList.add('on'); cur.got++; say(t.x[0]);
    if (cur.got >= cur.set.length) { locked = true; log.push({ item: cur.set.map(x => x[0]).join(', '), tries: tries + 1 }); const m = L('Small, big, bigger! Great job!', '¡Muy bien!'); yay(m); sayThen(m, 1400, next); }
  } else { tries++; bt.classList.remove('no'); void bt.offsetWidth; bt.classList.add('no'); say(L('Try again!', '¡Intenta otra vez!')); }
}
/* Build the word: tap the syllables in order (me + sa = mesa) */
function buildTap(bt) {
  if (locked || bt.disabled) return;
  const want = cur.b[2][cur.got], s = cur.tiles[+bt.dataset.t];
  if (s === want) {
    bt.disabled = true; bt.classList.add('used');
    const slot = $('stage').querySelectorAll('.bslot')[cur.got]; slot.textContent = s; slot.classList.add('on'); cur.got++;
    if (cur.got >= cur.b[2].length) { locked = true; log.push({ item: cur.b[0], tries: tries + 1 }); const m = yesLine(cur.b[0]); yay(m); sayThen(m, 1400, next); }
    else say(s);
  } else { tries++; bt.classList.remove('no'); void bt.offsetWidth; bt.classList.add('no'); say(L('Try again!', '¡Intenta otra vez!')); }
}
/* ---------- Bubbles (like the Spanish-call Bubble Pop): picture bubbles drift and bounce;
   each round names one picture, the child pops as many of it as they can before time runs out ---------- */
const popLine = w => L('', '¡') + w[0].charAt(0).toUpperCase() + w[0].slice(1) + '!';   // just the word: "Butterfly!"
const BUB_ROUND_MS = 12000, BUB_REPEAT_MS = 3500, BUB_N = 6, BUB_R = 0.12;   // shorter rounds, fewer and smaller bubbles with room to move
let actx = null;
function sfx(kind) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const beep = (f, d, type, g, drop) => { const o = actx.createOscillator(), v = actx.createGain(), t = actx.currentTime;
      o.type = type; o.connect(v); v.connect(actx.destination);
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(40, f * drop), t + d);
      v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + d); o.start(t); o.stop(t + d); };
    if (kind === 'pop') beep(760, .14, 'triangle', .22, .5);
    if (kind === 'buzz') beep(150, .18, 'sawtooth', .12, .8);
    if (kind === 'ding') { beep(880, .15, 'sine', .2, 1.3); setTimeout(() => beep(1320, .18, 'sine', .18, 1.2), 90); }
  } catch (e) {}
}
function setupBubbles() {
  const area = $('bub'), st = $('stage'), words = rounds.map(r => r.w), bubs = new Map();
  let id = 1, score = 0, misses = 0, pops = 0, t0 = performance.now(), last = t0, raf = 0, speakT = 0, ended = false;
  const g = actGen; actStop = () => { ended = true; clearTimeout(speakT); cancelAnimationFrame(raf); };
  sfx('init');
  area.style.height = Math.round(Math.min(760, Math.max(400, innerHeight - area.getBoundingClientRect().top - 16))) + 'px';   // fill the rest of the screen
  const W0 = area.clientWidth || 1, H0 = area.clientHeight || 1;
  const spot = () => { let best = null, bd = -1;   // pick the emptiest of a few random places, so bubbles don't start on top of each other
    for (let t = 0; t < 24; t++) { const x = BUB_R + Math.random() * (1 - 2 * BUB_R), y = BUB_R + Math.random() * (1 - 2 * BUB_R);
      let d = 1e9; for (const o of bubs.values()) d = Math.min(d, Math.hypot((o.x - x) * W0, (o.y - y) * H0));
      if (d > bd) { bd = d; best = { x, y }; } }
    return best; };
  const spawn = w => { const p0 = spot(); const b = { id: id++, w, x: p0.x, y: p0.y,
      vx: (Math.random() * 2 - 1) * .16, vy: (Math.random() * 2 - 1) * .16 };
    b.el = document.createElement('div'); b.el.className = 'bubble'; b.el.dataset.id = b.id;
    b.el.innerHTML = `<div class="skin v${b.id % 3}" style="--bob:${(b.id % 5) * -.7}s">${pic(w[1])}</div>`;
    area.append(b.el); bubs.set(b.id, b); };
  area.innerHTML = '<div class="bp-fizz"></div><div class="bp-timer"><i id="bpT"></i></div><div class="bp-score" id="bpS">⭐ 0</div>';
  for (let i = 0; i < BUB_N; i++) spawn(words[i % words.length]);
  const target = () => rounds[round].w;
  const speakLoop = first => { clearTimeout(speakT); if (ended || !document.body.contains(area)) return;
    if (!first) say(target()[0]); speakT = setTimeout(() => speakLoop(false), BUB_REPEAT_MS); };
  const endRound = () => {
    log.push({ item: target()[0], tries: pops ? 1 + misses : 2 + misses, pops });
    pops = 0; misses = 0;
    if (round + 1 < rounds.length) { round++; dots(); t0 = performance.now(); const line = popLine(target());
      st.querySelector('.ask-txt b').textContent = line; st.dataset.line = line; say(line); speakLoop(true); return; }
    ended = true; clearTimeout(speakT); cancelAnimationFrame(raf); $('ptrackFill').style.width = '100%'; sfx('ding');
    const ban = document.createElement('div'); ban.className = 'bp-win'; ban.textContent = L(`🎉 ${score} ${score === 1 ? 'point' : 'points'}! Great job! 🎉`, `🎉 ¡${score} ${score === 1 ? 'punto' : 'puntos'}! ¡Muy bien! 🎉`); area.append(ban);
    const cf = document.createElement('div'); cf.className = 'bp-confetti'; const cols = ['#f472b6', '#facc15', '#4ade80', '#60a5fa', '#c084fc'];
    for (let i = 0; i < 40; i++) { const p = document.createElement('i'); p.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 5]};animation-duration:${2.4 + Math.random() * 1.8}s;animation-delay:${Math.random() * .9}s;--spin:${(Math.random() * 720 - 360) | 0}deg`; cf.append(p); }
    area.append(cf); say(L('Great job!', '¡Muy bien!')); setTimeout(() => { if (g === actGen) next(); }, 3200);
  };
  const tick = now => {
    if (!document.body.contains(area)) { clearTimeout(speakT); return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now; const W = area.clientWidth, H = area.clientHeight;
    for (const b of bubs.values()) {
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < BUB_R) { b.x = BUB_R; b.vx = Math.abs(b.vx); } if (b.x > 1 - BUB_R) { b.x = 1 - BUB_R; b.vx = -Math.abs(b.vx); }
      if (b.y < BUB_R) { b.y = BUB_R; b.vy = Math.abs(b.vy); } if (b.y > 1 - BUB_R) { b.y = 1 - BUB_R; b.vy = -Math.abs(b.vy); }
    }
    /* bubbles bounce off each other instead of piling up */
    const list = [...bubs.values()], D = ((list[0] && list[0].el.offsetWidth) || 100) * .92;
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], c = list[j], dx = (c.x - a.x) * W, dy = (c.y - a.y) * H, d = Math.hypot(dx, dy);
      if (d >= D || d === 0) continue;
      const nx = dx / d, ny = dy / d, push = (D - d) / 2;
      a.x -= nx * push / W; a.y -= ny * push / H; c.x += nx * push / W; c.y += ny * push / H;
      const va = a.vx * W * nx + a.vy * H * ny, vc = c.vx * W * nx + c.vy * H * ny;
      if (va - vc > 0) { const k = va - vc; a.vx -= k * nx / W; a.vy -= k * ny / H; c.vx += k * nx / W; c.vy += k * ny / H; }
    }
    for (const b of list) {
      b.x = Math.min(1 - BUB_R, Math.max(BUB_R, b.x)); b.y = Math.min(1 - BUB_R, Math.max(BUB_R, b.y));
      b.el.style.transform = `translate(${b.x * W}px,${b.y * H}px)`;
    }
    const left = 1 - (now - t0) / BUB_ROUND_MS; $('bpT').style.width = Math.max(0, left * 100) + '%';
    if (left <= 0) endRound();
    if (!ended) raf = requestAnimationFrame(tick);
  };
  area.onpointerdown = e => {
    const el = e.target.closest('.bubble'); if (!el || ended) return; sfx('init');
    const b = bubs.get(+el.dataset.id); if (!b) return;
    if (b.w !== target()) { misses++; el.classList.remove('wrong'); void el.offsetWidth; el.classList.add('wrong'); sfx('buzz'); return; }
    score++; pops++; sfx('pop'); $('bpS').textContent = '⭐ ' + score;
    const W = area.clientWidth, H = area.clientHeight, f = document.createElement('div');
    f.className = 'pop-plus'; f.textContent = '+1'; f.style.left = b.x * W + 'px'; f.style.top = b.y * H + 'px'; area.append(f); setTimeout(() => f.remove(), 700);
    bubs.delete(b.id); el.classList.add('pop'); setTimeout(() => el.remove(), 360);
    spawn(b.w);  // a new bubble of the same picture, so there is always one to find
  };
  speakLoop(true); raf = requestAnimationFrame(tick);
}

/* ---------- Memory ---------- */
let mem = null;
function flip(cd) {
  if (mem.busy || cd.classList.contains('up')) return;
  cd.classList.add('up'); say(cd.dataset.w);
  if (!mem.open) { mem.open = cd; return; }
  const a = mem.open; mem.open = null;
  if (a.dataset.w === cd.dataset.w) {
    a.classList.add('done'); cd.classList.add('done'); mem.matched++;
    log.push({ item: cd.dataset.w, tries: 1 + mem.misses }); mem.misses = 0;
    if (mem.matched < rounds.length) { round++; dots(); } else setTimeout(() => sayThen(L('Great job!', '¡Muy bien!'), 600, next), 600);
  } else { mem.misses++; mem.busy = true; setTimeout(() => { a.classList.remove('up'); cd.classList.remove('up'); mem.busy = false; }, 1100); }
}

/* ---------- Follow directions: drag (or tap, then tap the place) ---------- */
function setupDrag() {
  const st = $('stage'); let sel = null;
  const zoneAt = (x, y) => [...st.querySelectorAll('.zone')].find(z => { const r = z.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
  const drop = (d, z) => {
    d.style.transform = ''; d.classList.remove('sel'); sel = null;
    if (!z || locked) return; tries++;
    if (d.dataset.it === cur.d.item && z.dataset.z === cur.d.to) {
      locked = true; d.classList.add('gone'); z.classList.add('ok'); log.push({ item: cur.d.say, tries }); yay(L('Yes! Great job!', '¡Sí! ¡Muy bien!')); sayThen(L('Yes! Great job!', '¡Sí! ¡Muy bien!'), 1200, next);
    } else { d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); say(L('Try again!', '¡Intenta otra vez!')); }
  };
  for (const d of st.querySelectorAll('.drag')) {
    let sx = 0, sy = 0, down = false;
    d.onpointerdown = e => { if (locked) return; down = true; sx = e.clientX; sy = e.clientY; d.setPointerCapture(e.pointerId); d.classList.add('lift'); };
    d.onpointermove = e => { if (down) d.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px) scale(1.12)`; };
    d.onpointerup = e => {
      if (!down) return; down = false; d.classList.remove('lift');
      if (Math.hypot(e.clientX - sx, e.clientY - sy) < 10) { d.style.transform = ''; sel = d; for (const x of st.querySelectorAll('.drag')) x.classList.toggle('sel', x === d); say(d.dataset.it); return; }
      drop(d, zoneAt(e.clientX, e.clientY));
    };
    d.onpointercancel = () => { down = false; d.classList.remove('lift'); d.style.transform = ''; };
  }
  for (const z of st.querySelectorAll('.zone')) z.onclick = () => { if (sel) drop(sel, z); else say(z.dataset.z); };
}

/* ---------- Sort: drag each picture into the box of its syllable (mesa -> me, mango -> ma) ---------- */
function setupSort() {
  const st = $('stage'); let sel = null, placed = 0, misses = 0;
  const zoneAt = (x, y) => [...st.querySelectorAll('.zone')].find(z => { const r = z.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
  const drop = (d, z) => {
    d.style.transform = ''; d.classList.remove('sel'); sel = null;
    if (!z || locked) return;
    const r = rounds.find(x => x.it[0] === d.dataset.it);
    if (r.it[2] === z.dataset.z) {
      d.remove(); placed++; log.push({ item: r.it[0], tries: 1 + misses }); misses = 0;
      const t = document.createElement('span'); t.className = 'sbox-it'; t.innerHTML = pic(r.it[1]); z.querySelector('.sbox-in').append(t);
      z.classList.remove('ok'); void z.offsetWidth; z.classList.add('ok');
      if (placed < rounds.length) { round = placed; dots(); say(`¡Sí! ${r.it[0]}.`); }
      else { locked = true; const m = L('Great job!', '¡Muy bien!'); yay(m); sayThen(m, 1200, next); }
    } else { misses++; d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); say(L('Try again!', '¡Intenta otra vez!')); }
  };
  for (const d of st.querySelectorAll('.drag')) {
    let sx = 0, sy = 0, down = false;
    d.onpointerdown = e => { if (locked) return; down = true; sx = e.clientX; sy = e.clientY; try { d.setPointerCapture(e.pointerId); } catch (x) {} d.classList.add('lift'); };
    d.onpointermove = e => { if (down) d.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px) scale(1.12)`; };
    d.onpointerup = e => {
      if (!down) return; down = false; d.classList.remove('lift');
      if (Math.hypot(e.clientX - sx, e.clientY - sy) < 10) { d.style.transform = ''; sel = d; for (const x of st.querySelectorAll('.drag')) x.classList.toggle('sel', x === d); say(d.dataset.it); return; }
      drop(d, zoneAt(e.clientX, e.clientY));
    };
    d.onpointercancel = () => { down = false; d.classList.remove('lift'); d.style.transform = ''; };
  }
  for (const z of st.querySelectorAll('.zone')) z.onclick = () => { if (sel) drop(sel, z); else say(z.dataset.z); };
}

/* ---------- Dress up: drag the hat, scarf and nose onto the snowman ---------- */
const dressLine = r => r.c ? (W.dress.say || 'Give the snowman a {color} {thing}.').replace('{color}', r.c).replace('{thing}', r.it.w).replace(/\ba ([aeiou])/gi, 'an $1') : r.it.say;
function setupDress() {
  const st = $('stage'), box = $('dress'); let sel = null;
  const over = (x, y) => { const r = box.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; };
  const unsel = () => { sel = null; for (const x of st.querySelectorAll('.drag')) x.classList.remove('sel'); box.classList.remove('hot'); };
  const drop = d => {
    d.style.transform = ''; unsel(); if (locked) return; tries++;
    const it = W.dress.items.find(x => x.w === d.dataset.it);
    if (it === cur.it && (d.dataset.c || '') === cur.c) {
      locked = true; for (const x of st.querySelectorAll('.drag')) if (x.dataset.it === it.w) x.remove();
      const im = document.createElement('img'); im.className = 'worn'; im.src = cur.c ? it.colors[cur.c] : it.img; im.alt = ''; im.draggable = false;
      im.style.cssText = `left:${it.x}%;top:${it.y}%;width:${it.wd}%;z-index:${2 + W.dress.items.indexOf(it)}`;
      box.append(im); const name = (cur.c ? cur.c + ' ' : '') + it.w; log.push({ item: name, tries });
      const last = round === rounds.length - 1, msg = last ? (W.dress.done || 'Great job!') : `Yes! The ${name}!`;
      yay(msg); sayThen(msg, last ? 2200 : 1300, () => { const y = st.querySelector('.yay'); if (y) y.remove(); next(); });
    } else { d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); say('Try again! ' + dressLine(cur)); }
  };
  for (const d of st.querySelectorAll('.drag')) {
    let sx = 0, sy = 0, down = false;
    d.onpointerdown = e => { if (locked) return; down = true; sx = e.clientX; sy = e.clientY; d.setPointerCapture(e.pointerId); d.classList.add('lift'); };
    d.onpointermove = e => { if (!down) return; d.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px) scale(1.12)`; box.classList.toggle('hot', over(e.clientX, e.clientY)); };
    d.onpointerup = e => {
      if (!down) return; down = false; d.classList.remove('lift'); box.classList.remove('hot');
      if (Math.hypot(e.clientX - sx, e.clientY - sy) < 10) { d.style.transform = ''; unsel(); sel = d; d.classList.add('sel'); box.classList.add('hot'); if (!talking()) say(d.getAttribute('aria-label')); return; }   // don't cut off the instruction
      if (over(e.clientX, e.clientY)) drop(d); else d.style.transform = '';
    };
    d.onpointercancel = () => { down = false; d.classList.remove('lift'); d.style.transform = ''; box.classList.remove('hot'); };
  }
  box.onclick = () => { if (sel) drop(sel); };
}

function yay(t) { const y = document.createElement('div'); y.className = 'yay'; y.innerHTML = star('', false); y.append(t.charAt(0).toUpperCase() + t.slice(1)); $('stage').append(y); }

function next() {
  if (round >= rounds.length) return;   // already finished (e.g. "The end" tapped twice)
  round++; if (round < rounds.length) { draw(); return; }
  const had = earned(W); done[act.k] = true; saveAll(); const fresh = stickersOf(W).slice(had, earned(W));
  const firstTry = act.k === 'say' ? log.filter(l => l.sent).length : log.filter(l => l.tries === 1 || l.sent).length;
  sendResult({ student_id: kid.id, week: W.id, activity: act.k, total: rounds.length, first_try: firstTry, details: log });
  /* results card: stars, right on the first try, mistakes; Otra vez (try again) or Seguir (go on) */
  const scored = !['story', 'say', 'card', 'action', 'album'].includes(act.k), tot = rounds.length;
  const mistakes = log.reduce((n, l) => n + Math.max(0, (l.tries || 1) - 1), 0);
  const nStars = !tot || firstTry / tot >= .9 ? 3 : firstTry / tot >= .6 ? 2 : 1;
  const c = $('cheer'), k = act.k;
  c.innerHTML = `<div class="res">${fresh.length ? newStk(fresh) : `<div class="res-star">${star(act.col)}</div>`}
    ${scored ? `<div class="res-stars" aria-label="${nStars} de 3 estrellas">${[0, 1, 2].map(i => `<i class="${i < nStars ? 'on' : ''}">${star('', i >= nStars)}</i>`).join('')}</div>
      <b class="res-main">${firstTry} de ${tot} a la primera</b>
      <span class="res-sub">${mistakes ? (mistakes === 1 ? '1 error' : mistakes + ' errores') : '¡Sin errores!'}</span>` : ''}
    <div class="res-btns">${scored ? '<button class="btn white" id="resAgain">Otra vez</button>' : ''}<button class="btn pink" id="resGo">Seguir</button></div></div>`;
  c.classList.add('on', 'res-on');
  const close = () => { quietAll(); c.classList.remove('on', 'res-on'); c.innerHTML = ''; };
  if ($('resAgain')) $('resAgain').onclick = () => { close(); start(k); };
  $('resGo').onclick = () => { close(); renderBook(); if (actsOf(W).every(a => done[a.k])) finish(); else show('wk'); };
  say(fresh.length || !scored || nStars === 3 ? L('You did it! Here is your sticker!', '¡Lo lograste! ¡Aquí está tu sticker!') : L('Good job! Want to try again?', '¡Bien hecho! ¿Quieres intentarlo otra vez?'));
}

/* ---------- Peekaboo: animals peek out of bushes; tap the one the teacher names before it hides ---------- */
function setupPeek() {
  const g = actGen, holes = [...$('pk').querySelectorAll('.hole')]; let t = 0, n = 0, since = 0, ended = false;
  actStop = () => { ended = true; clearTimeout(t); };
  const pop = () => { if (ended || g !== actGen) return;
    const free = holes.filter(h => !h.classList.contains('up')); if (!free.length) { t = setTimeout(pop, 400); return; }
    const h = free[Math.random() * free.length | 0], others = cur.pool.filter(x => x !== cur.w);
    const w = (since >= 2 || !others.length || Math.random() < .4) ? cur.w : others[Math.random() * others.length | 0];
    since = w === cur.w ? 0 : since + 1;
    h.dataset.w = w[0]; h.querySelector('.pk-an').innerHTML = pic(w[1]); h.classList.add('up');
    const stay = Math.max(1200, 1900 - n * 40); n++;
    setTimeout(() => { if (!ended && h.dataset.w === w[0]) { h.classList.remove('up'); delete h.dataset.w; } }, stay);
    t = setTimeout(pop, 900); };
  t = setTimeout(pop, 1300);
  $('pk').onclick = e => { const h = e.target.closest('.hole'); if (!h || locked || !h.classList.contains('up')) return;
    tries++;
    if (h.dataset.w === cur.w[0]) { locked = true; ended = true; clearTimeout(t); h.classList.add('got'); sfx('ding');
      log.push({ item: cur.w[0], tries }); const m = yesLine(cur.w[0]); yay(m); sayThen(m, 1200, next); }
    else { sfx('buzz'); h.classList.remove('no'); void h.offsetWidth; h.classList.add('no'); say(L(`That's the ${h.dataset.w}! Try again!`, '¡Intenta otra vez!')); } };
}
/* ---------- Make a card (Mother's / Father's Day): stickers + finger drawing + the child's recorded message.
   "Guardar tarjeta" shares or downloads the picture (and the recording, where the phone can share both) ---------- */
function setupCard() {
  const box = $('cardCv').parentElement, cv = $('cardCv'), dpr = window.devicePixelRatio || 1, Wd = box.clientWidth, Ht = Math.round(Wd * .75);
  cv.width = Wd * dpr; cv.height = Ht * dpr; cv.style.height = Ht + 'px'; const c = cv.getContext('2d'); c.scale(dpr, dpr);
  const ink = document.createElement('canvas'); ink.width = Wd * dpr; ink.height = Ht * dpr; const ix = ink.getContext('2d'); ix.scale(dpr, dpr);
  ix.lineCap = ix.lineJoin = 'round'; ix.strokeStyle = ix.fillStyle = W.card.ink || '#E8322B'; ix.lineWidth = Wd * .03;
  let stk = [], imgs = {}; blob = null;   // a recording from another activity must not be shared with this card
  const EF = sz => `${sz}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  const paint = () => {
    const gr = c.createLinearGradient(0, 0, Wd, Ht); gr.addColorStop(0, W.card.bg1 || '#FFE3EF'); gr.addColorStop(1, W.card.bg2 || '#FFF4D6');
    c.fillStyle = gr; c.fillRect(0, 0, Wd, Ht); c.lineWidth = 6; c.strokeStyle = W.card.edge || '#FF7FB8'; c.strokeRect(6, 6, Wd - 12, Ht - 12);
    c.fillStyle = '#C2185B'; c.font = `700 ${Math.round(Wd * .085)}px Fredoka, "Comic Sans MS", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'top';
    c.fillText(W.card.title || W.card.say, Wd / 2, Ht * .06);
    for (const s of stk) { c.save(); c.translate(s.x, s.y); c.rotate(s.r);
      if (isImg(s.s)) { const im = imgs[s.s]; if (im && im.complete) c.drawImage(im, -s.z / 2, -s.z / 2, s.z, s.z); }
      else { c.font = EF(s.z); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.s, 0, 0); }
      c.restore(); }
    c.drawImage(ink, 0, 0, Wd, Ht); };
  paint();
  const place = s => { let best = null, bd = -1;
    for (let k = 0; k < 20; k++) { const x = Wd * (.12 + Math.random() * .76), y = Ht * (.32 + Math.random() * .58);
      let d = 1e9; for (const o of stk) d = Math.min(d, Math.hypot(o.x - x, o.y - y)); if (d > bd) { bd = d; best = { x, y }; } }
    stk.push({ s, x: best.x, y: best.y, z: Wd * (.13 + Math.random() * .06), r: (Math.random() - .5) * .5 });
    if (isImg(s) && !imgs[s]) { imgs[s] = new Image(); imgs[s].onload = paint; imgs[s].src = s; }
    sfx('pop'); paint(); };
  $('stage').querySelector('.ctray').onclick = e => { const b = e.target.closest(".ckst"); if (b) place(b.dataset.s); };
  let drawing = false, last = null;
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * Wd / r.width, (e.clientY - r.top) * Ht / r.height]; };
  cv.onpointerdown = e => { drawing = true; last = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (x) {} ix.beginPath(); ix.arc(last[0], last[1], ix.lineWidth / 2, 0, 7); ix.fill(); paint(); };
  cv.onpointermove = e => { if (!drawing) return; const p = pt(e); ix.beginPath(); ix.moveTo(last[0], last[1]); ix.lineTo(p[0], p[1]); ix.stroke(); last = p; paint(); };
  cv.onpointerup = cv.onpointercancel = () => { drawing = false; };
  $('cardClr').onclick = () => { stk = []; ix.clearRect(0, 0, Wd, Ht); paint(); };
  $('cardSave').onclick = () => { paint(); cv.toBlob(async png => { if (!png) return;
    const name = (W.card.file || 'tarjeta') + '.png', files = [new File([png], name, { type: 'image/png' })];
    if (blob) { const ext = /mp4/.test(blob.type) ? 'm4a' : /ogg/.test(blob.type) ? 'ogg' : 'webm'; files.push(new File([blob], (W.card.file || 'mensaje') + '.' + ext, { type: blob.type })); }
    try { for (const fs of [files, files.slice(0, 1)]) if (navigator.canShare && navigator.canShare({ files: fs })) { await navigator.share({ files: fs, title: W.card.title || W.card.say }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(png); a.download = name; document.body.append(a); a.click(); a.remove(); }, 'image/png'); };
}

/* ---------- Say it: record the child's voice ---------- */
let mr = null, chunks = [], blob = null, stream = null, recTimer = null, audioEl = null;
const MIME = (() => { try { return ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].find(m => MediaRecorder.isTypeSupported(m)) || ''; } catch (e) { return ''; } })();
function recUI(state) {
  const r = $('rec'), m = $('recmsg'); if (!r) return;
  if (state === 'idle') { r.innerHTML = `<button class="mic" id="micBtn" aria-label="Grabar">${MIC}</button>`; m.textContent = act.k === 'quiz' ? 'Toquen el micrófono y su hijo/a dice la respuesta.' : act.k === 'card' ? 'Toquen el micrófono y su hijo/a dice el mensaje.' : 'Toquen el micrófono y su hijo/a dice la palabra.'; $('micBtn').onclick = startRec; }
  if (state === 'live') { r.innerHTML = `<button class="mic live" id="stopBtn" aria-label="Detener">${STOP}</button>`; m.textContent = 'Grabando… toquen para terminar.'; $('stopBtn').onclick = stopRec; }
  if (state === 'review') { r.innerHTML = `<button class="btn white sm" id="playBtn">Escuchar</button><button class="btn white sm" id="againBtn">Otra vez</button><button class="btn teal sm" id="sendBtn">Enviar</button>`; m.textContent = '¿Se escucha bien? Envíen o graben otra vez.';
    $('playBtn').onclick = () => { try { audioEl && audioEl.pause(); audioEl = new Audio(URL.createObjectURL(blob)); audioEl.play(); } catch (e) {} };
    $('againBtn').onclick = () => recUI('idle'); $('sendBtn').onclick = sendRec; }
  if (state === 'sending') { r.innerHTML = '<button class="btn white sm" disabled>Enviando…</button>'; m.textContent = ''; }
  if (state === 'nomic') { r.innerHTML = `<button class="btn white sm" id="skipBtn">Saltar esta palabra</button>`; m.textContent = 'No se pudo usar el micrófono. Permitan el micrófono en el navegador, o salten esta palabra.'; $('skipBtn').onclick = () => { log.push({ item: recWord(), sent: false }); next(); }; }
}
const recWord = () => act.k === 'quiz' ? (cur.q.say || cur.q.a) : cur.w[0];
async function startRec() {
  try { speechSynthesis.cancel(); } catch (e) {}
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mr = new MediaRecorder(stream, MIME ? { mimeType: MIME } : undefined); chunks = [];
    mr.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); blob = new Blob(chunks, { type: mr.mimeType || MIME || 'audio/webm' }); if ($('rec')) recUI('review'); };
    mr.start(); recUI('live'); recTimer = setTimeout(stopRec, 6000);
  } catch (e) { recUI('nomic'); }
}
function stopRec() { clearTimeout(recTimer); try { if (mr && mr.state === 'recording') mr.stop(); } catch (e) {} }
async function sendRec() {
  recUI('sending');
  try {
    if (!PREVIEW) await api(`/api/tarea/recording?student=${kid.id}&week=${encodeURIComponent(W.id)}&word=${encodeURIComponent(recWord())}`, { method: 'POST', headers: { 'Content-Type': blob.type || 'audio/webm' }, body: blob });
    log.push({ item: recWord(), sent: true }); const gj = L('Great job!', '¡Muy bien!'); sayThen(act.k === 'quiz' && cur.q.after ? cur.q.after + ' ' + gj : gj, 900, next);
  } catch (e) { recUI('review'); $('recmsg').textContent = 'No se pudo enviar. Revisen el internet e intenten otra vez.'; }
}

/* ---------- Trace: finger strokes vs. the glyph's shape ---------- */
function setupTrace() {
  const box = $('tr'), cv = $('cv'), dpr = window.devicePixelRatio || 1, S = box.clientWidth;
  cv.width = S * dpr; cv.height = S * dpr; const tctx = cv.getContext('2d'); tctx.scale(dpr, dpr);
  const mask = document.createElement('canvas'), user = document.createElement('canvas'); mask.width = mask.height = user.width = user.height = S;
  const font = `600 ${S * (cur.g.length > 1 ? .5 : .78)}px Fredoka, "Comic Sans MS", sans-serif`; let targets = [], drawing = false, last = null, ok = false, strokes = 0;
  const redraw = () => { tctx.clearRect(0, 0, S, S); tctx.font = font; tctx.textAlign = 'center'; tctx.textBaseline = 'middle'; tctx.fillStyle = 'rgba(47,127,209,.13)'; tctx.fillText(cur.g, S / 2, S * .54); tctx.setLineDash([S * .02, S * .025]); tctx.lineWidth = 3; tctx.strokeStyle = 'rgba(47,127,209,.65)'; tctx.strokeText(cur.g, S / 2, S * .54); tctx.setLineDash([]); tctx.drawImage(user, 0, 0, S, S); };
  const paint = () => {
    const m = mask.getContext('2d'); m.clearRect(0, 0, S, S); m.font = font; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText(cur.g, S / 2, S * .54);
    targets = []; const d = m.getImageData(0, 0, S, S).data, step = Math.max(6, S / 45 | 0);
    for (let y = 0; y < S; y += step) for (let x = 0; x < S; x += step) if (d[(y * S + x) * 4 + 3] > 128) targets.push([x, y]);
    redraw();
  };
  try { document.fonts.load(font).then(paint, paint); } catch (e) { paint(); }
  const ux = user.getContext('2d'); ux.lineCap = ux.lineJoin = 'round'; ux.strokeStyle = ux.fillStyle = '#E8577F'; ux.lineWidth = S * .075;
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * S / r.width, (e.clientY - r.top) * S / r.height]; };
  /* finger or held mouse button: draw while pressing. Trackpad tap (click without dragging): the pen stays down
     and follows the pointer until the next click */
  let follow = false, moved = 0;
  const endStroke = () => { drawing = false; follow = false; strokes++; check(); };
  cv.onpointerdown = e => { if (ok) return; if (follow) { endStroke(); return; }
    drawing = true; moved = 0; last = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (x) {} ux.beginPath(); ux.arc(last[0], last[1], ux.lineWidth / 2, 0, 7); ux.fill(); redraw(); };
  cv.onpointermove = e => { if (!drawing) return; const p = pt(e); moved += Math.hypot(p[0] - last[0], p[1] - last[1]); ux.beginPath(); ux.moveTo(last[0], last[1]); ux.lineTo(p[0], p[1]); ux.stroke(); last = p; redraw(); };
  cv.onpointerup = e => { if (!drawing) return;
    if (e.pointerType !== 'touch' && moved < 4) { follow = true; try { cv.releasePointerCapture(e.pointerId); } catch (x) {} return; }   // a click: keep drawing until the next click
    endStroke(); };
  cv.onpointercancel = () => { if (drawing) endStroke(); };
  cv.onpointerleave = () => { if (follow) endStroke(); };
  $('clr').onclick = () => { ux.clearRect(0, 0, S, S); tries++; redraw(); };
  function check() {
    if (!targets.length) return; const d = ux.getImageData(0, 0, S, S).data; let hit = 0;
    /* lenient: a point of the letter counts as done if the child's line passes near it (not exactly on it),
       and about 6 out of 10 points are enough, so small children don't have to colour in every corner */
    const t = Math.round(S * .055), on = (x, y) => x >= 0 && y >= 0 && x < S && y < S && d[(y * S + x) * 4 + 3] > 0;
    for (const [x, y] of targets) if (on(x, y) || on(x + t, y) || on(x - t, y) || on(x, y + t) || on(x, y - t)) hit++;
    if (hit / targets.length >= .6) { ok = true; log.push({ item: cur.g, tries: tries + 1, strokes }); sayThen(ES() && /^[a-z]$/i.test(cur.g) ? '¡Sí! ¡Muy bien!' : yesLine(cur.g), 1200, next); }
  }
}

/* ---------- sticker album: every finished activity gives one of the week's word stickers ---------- */
/* the words page before a story: the week's pictures whose word is in the story (or story.review: ['boy','girl',...]) */
function reviewOf(w) {
  const pool = stickersOf(w), find = x => pool.find(p => p[0] === x);
  if (Array.isArray(w.story.review)) return w.story.review.map(x => Array.isArray(x) ? x : find(x)).filter(Boolean);
  const text = ' ' + w.story.pages.map(p => p.text || '').join(' ').toLowerCase().replace(/[^a-z']+/g, ' ') + ' ';
  return pool.filter(p => new RegExp(`\\b${p[0].toLowerCase().replace(/[^a-z ]/g, '')}(s|es)?\\b`).test(text)).slice(0, 8);
}
function stickersOf(w) {
  if (Array.isArray(w.stickers)) return w.stickers;
  const seen = new Set(), out = [];
  for (const x of [...(w.words || []), ...[w.bubble, w.listen].flat().filter(Array.isArray)])
    if (x && x[1] && !seen.has(x[1])) { seen.add(x[1]); out.push(x); }
  return out;
}
function earned(w) { const n = nDone(w), tot = actsOf(w).length, s = stickersOf(w).length; return tot && n >= tot ? s : Math.min(n, s); }
const albumWeeks = () => WEEKS.filter(isOpen).sort((a, b) => (a.start || '').localeCompare(b.start || ''));
const stkPic = (x, cls) => isImg(x[1]) ? `<img class="${cls}" src="${esc(x[1])}" alt="" draggable="false">` : `<span class="${cls} emo">${esc(x[1])}</span>`;
function newStk(list) {
  return `<div class="new-stk"><span class="ns-lbl">¡Nuevo sticker!</span><span class="ns-row">${list.slice(0, 3).map(x => `<span class="ns-card">${stkPic(x, 'ns-img')}<b>${esc(x[0])}</b></span>`).join('')}</span></div>`;
}
function renderAlbumBtn() {
  const ws = albumWeeks(); let got = 0, all = 0, last = [];
  for (const w of ws) { const s = stickersOf(w), e = earned(w); got += e; all += s.length; if (e) last = s.slice(0, e).concat(last); }
  $('albumStat').textContent = all ? `${got} de ${all} stickers` : 'Mi álbum de stickers';
  $('albumPeek').innerHTML = last.length ? last.slice(0, 3).map(x => stkPic(x, 'ab-stk')).join('') : `<span class="ab-stk emo">${star('', true)}</span>`;
}
function openAlbum() {
  const ws = albumWeeks(); let got = 0, all = 0;
  $('albumPages').innerHTML = ws.map(w => {
    const s = stickersOf(w), e = earned(w); got += e; all += s.length; if (!s.length) return '';
    return `<section class="album-page card"><div class="ap-head">${pic(icon(w), 'ico')}<b>${esc(w.title)}</b><span>${e}/${s.length}</span></div>
      <div class="ap-grid">${s.map((x, i) => i < e
        ? `<button class="slot got" data-say="${esc(x[0])}" aria-label="${esc(x[0])}">${stkPic(x, 'sl-img')}<small>${esc(x[0])}</small></button>`
        : `<button class="slot" data-w="${esc(w.id)}" aria-label="Sticker por ganar">${stkPic(x, 'sl-img')}<small>?</small></button>`).join('')}</div></section>`;
  }).join('') || '<p class="note center">Todavía no hay semanas abiertas.</p>';
  $('albumCount').textContent = `${got} de ${all}`; $('albumFill').style.width = (all ? got / all * 100 : 0) + '%';
  show('album');
}
$('albumBtn').onclick = openAlbum;
$('toAlbum').onclick = () => { renderHome(); openAlbum(); };
$('albumBack').onclick = () => openHome();
$('albumPages').addEventListener('click', e => {
  const b = e.target.closest('.slot'); if (!b) return;
  if (b.dataset.say) { b.classList.remove('wig'); void b.offsetWidth; b.classList.add('wig'); say(b.dataset.say); }
  else { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
});

/* ---------- faster loading: keep the app, pictures and voice on the phone ---------- */
let swReady = null;
try { if ('serviceWorker' in navigator && location.protocol === 'https:' && !PREVIEW) swReady = navigator.serviceWorker.register('sw.js', { scope: './' }).then(() => navigator.serviceWorker.ready).catch(() => null); } catch (e) {}
function warm(w) {
  if (!swReady) return;
  const urls = new Set(), walk = v => { if (typeof v === 'string') { if (/^\/tarea\/.+\.(png|jpe?g|webp|svg|mp3|m4a|pdf)(\?.*)?$/i.test(v) && !/\.pdf/i.test(v)) urls.add(v); }
    else if (v && typeof v === 'object') for (const k in v) walk(v[k]); };
  walk(w);
  const dirs = new Set([...urls].map(u => (u.match(/^\/tarea\/stories\/([^/]+)\//) || [])[1]).filter(Boolean));
  for (const p of Object.values(window.VOICE || {})) { const d = (p.match(/\/voice\/([^/]+)\//) || [])[1]; if (d === 'common' || dirs.has(d)) urls.add(p); }
  swReady.then(r => { if (r && r.active) r.active.postMessage({ warm: [...urls] }); });
}

function finish() {
  $('cwho').textContent = kid.name; $('cweek').textContent = W.title;
  $('cstk').innerHTML = actsOf(W).map(a => star(a.col)).join('');
  $('cdate').textContent = new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  show('done'); say(L('Homework complete! Great job!', '¡Terminaste la práctica! ¡Muy bien!'));
}

/* ---------- boot ---------- */
useClass(store.get('k3:class', null));
const sameClass = (a, b) => !!a && !!b && a.content === b.content && JSON.stringify(a.schedule || []) === JSON.stringify(b.schedule || []);
async function bootToken() {
  $('switch').hidden = true;
  if (kid && klass) openHome();
  try {
    const r = await api('/api/tarea/students'); const me = r.students.find(s => s.id === r.me) || r.students[0];
    const changed = !sameClass(klass, r.class) || !kid || kid.id !== me.id;
    useClass(r.class); store.set('k3:class', r.class); kid = { id: me.id, name: me.name }; store.set('k3:kid', kid);
    if (changed || !$('home').classList.contains('on')) openHome();
  } catch (e) { if (e.message !== 'auth' && !(kid && klass)) { show('code'); $('codeErr').textContent = 'No hay conexión. Intenten otra vez.'; } }
}
if (PREVIEW) {
  kid = { id: 0, name: 'Vista previa' }; $('switch').hidden = true;
  const bar = document.createElement('div'); bar.className = 'preview-bar'; bar.textContent = 'Vista previa de la maestra · no se guardan resultados'; document.body.append(bar);
  openHome(); openWeek(PREVIEW.id);
}
else if (token) bootToken();
else if (!classCode) show('code'); else if (!kid) loadKids(); else {
  openHome();
  /* refresh the class in the background (a teacher may have changed its homework set) */
  api('/api/tarea/students').then(r => { const changed = !sameClass(klass, r.class); useClass(r.class); store.set('k3:class', r.class);
    if (!r.students.some(s => s.id === kid.id)) { store.del('k3:kid'); kid = null; loadKids(); } else if (changed) openHome(); }).catch(() => {});
}
/* ---------- "Agregar a la pantalla de inicio" ---------- */
(() => {
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const iosOther = iOS && /CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|Line\//.test(ua);   // not Safari
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let deferred = null;
  const btn = $('a2hs'), sheet = $('a2hsSheet');
  const update = () => { btn.hidden = standalone || !!PREVIEW || !(iOS || android || deferred); };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; update(); });
  addEventListener('appinstalled', () => { btn.hidden = true; });
  update();
  const share = '<svg class="ic-inline" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-label="Compartir"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>';
  const link = () => location.origin + '/tarea/' + (token ? '#t=' + token : classCode ? '#c=' + classCode : '');
  const steps = () => {
    if (iosOther) return `<li>Este navegador no puede agregar íconos en iPhone. Copien el enlace y ábranlo en <b>Safari</b>.</li>
      <li><button class="btn white sm" id="a2hsCopy" type="button">Copiar enlace</button></li>
      <li>En Safari, sigan los pasos de este mismo botón.</li>`;
    if (iOS) return `<li>Toquen el botón <b>Compartir</b> ${share} (el cuadro con una flecha hacia arriba), abajo en Safari. En iPad está arriba.</li>
      <li>Bajen un poco y elijan <b>«Agregar a inicio»</b> <span aria-hidden="true">➕</span>.</li>
      <li>Toquen <b>«Agregar»</b>. ¡Listo! Busquen el ícono <b>«Tarea CK»</b> en su pantalla.</li>`;
    if (android) return `<li>Toquen el menú <b>⋮</b> (tres puntitos) arriba a la derecha en Chrome.</li>
      <li>Elijan <b>«Agregar a la pantalla principal»</b> o <b>«Instalar aplicación»</b>.</li>
      <li>Toquen <b>«Agregar»</b> o <b>«Instalar»</b>. ¡Listo! Busquen el ícono <b>«Tarea CK»</b>.</li>
      <li class="muted">Si abrieron el enlace dentro de WhatsApp, primero toquen ⋮ y <b>«Abrir en Chrome»</b>.</li>`;
    return `<li>En el menú del navegador elijan <b>«Instalar»</b> o <b>«Agregar a la pantalla de inicio»</b>.</li>`;
  };
  btn.onclick = async () => {
    if (deferred) {
      deferred.prompt();
      const r = await deferred.userChoice.catch(() => null); deferred = null;
      if (r && r.outcome === 'accepted') { btn.hidden = true; return; }
      update(); return;
    }
    $('a2hsSteps').innerHTML = steps(); sheet.hidden = false;
    const c = document.getElementById('a2hsCopy');
    if (c) c.onclick = () => { navigator.clipboard.writeText(link()).then(() => { c.textContent = '¡Copiado!'; }, () => { prompt('Copien este enlace:', link()); }); };
  };
  $('a2hsOk').onclick = () => { sheet.hidden = true; };
  sheet.onclick = e => { if (e.target === sheet) sheet.hidden = true; };
})();
}

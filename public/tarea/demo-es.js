/* Demo of the Spanish class for teachers: fluentzkidz.com/tarea/demo-es.html
   Fake class (K2A Español, content ES) with four made-up students. Nothing is sent to the server:
   progress stays on this phone only, apart from the real homework. */
window.STORE_NS = 'esdemo:';
{
  const kids = [{ id: 1, name: 'Ana G.' }, { id: 2, name: 'Diego M.' }, { id: 3, name: 'Mateo R.' }, { id: 4, name: 'Sofía L.' }];
  let done; try { done = JSON.parse(localStorage.getItem('esdemo:done')); } catch (e) {} done = done || {};
  const keep = () => { try { localStorage.setItem('esdemo:done', JSON.stringify(done)); } catch (e) {} };
  const ok = b => new Response(JSON.stringify(b), { status: 200, headers: { 'Content-Type': 'application/json' } });
  const real = window.fetch.bind(window);
  window.fetch = async (url, opts = {}) => {
    const u = new URL(url, location.href);
    if (!u.pathname.startsWith('/api/tarea/')) return real(url, opts);
    const p = u.pathname.slice(11);
    if (p === 'students') return ok({ class: { id: 1, name: 'K2A Español', content: 'ES' }, students: kids });
    if (p === 'progress') { const st = u.searchParams.get('student'), weeks = {}; for (const k in done) { const [s2, w] = k.split(':'); if (s2 === st) weeks[w] = Object.keys(done[k]); } return ok({ weeks }); }
    if (p === 'result') { const b = JSON.parse(opts.body); (done[b.student_id + ':' + b.week] ??= {})[b.activity] = 1; keep(); return ok({ ok: true }); }
    if (p === 'recording') return ok({ ok: true });
    return new Response('{}', { status: 404 });
  };
  try { localStorage.setItem('esdemo:k3:code', JSON.stringify('DEMO')); } catch (e) {}
}

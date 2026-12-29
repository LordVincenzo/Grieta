// Tablas de puntuación. Solo guarda apodo, puntaje y con qué se jugó.
import { put, get } from '@vercel/blob';
import { createHash } from 'node:crypto';
import { getCache } from '@vercel/functions';

const TOPE = 200, FEAS = /put[ao]|mier|verg|culo|cag[ao]|maric|gonorr|malpar|hijuep|pendej|pene(?!l)|vagin|sex|nazi|hitl|fuck|shit|bitch|nigg|cunt|dick|porn|rape/i;
const hue = s => createHash('sha256').update('grieta-jug:' + s).digest('hex').slice(0, 16);
const ent = (v, a, b) => { v = Math.round(+v); return Number.isFinite(v) && v >= a && v <= b ? v : null; };
const pal = v => (/^[a-z0-9_]{1,24}$/.test(String(v || '')) ? String(v) : '');
export const apodo = n => { const s = String(n || '').normalize('NFC').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim(), p = s.normalize('NFD').replace(/[^a-z0-9]/gi, '').replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a'); return [...s].length >= 3 && [...s].length <= 12 && !FEAS.test(p) ? s : null; };
export const CLAVE = /^[A-HJKMNP-Z2-9]{5}$/;

// cada tabla dice qué llaves acepta, qué puntajes son posibles y si gana el menor
function tabla(t, k, ver) {
  const dia = Math.floor(Date.now() / 864e5), sem = Math.floor((dia + 3) / 7); k = String(k ?? '');
  if (t === 'dia') { const d = ent(k, 1, 1e6); return d && (ver ? d <= dia + 1 : Math.abs(d - dia) <= 1) ? { r: `t/dia-${d}`, va: q => ent(q.p, 1, 60000) } : null; }
  if (t === 'sf') { const m = /^([0-2])-(\d{3,5})$/.exec(k); return m && (ver ? +m[2] <= sem + 1 : Math.abs(m[2] - sem) <= 1) ? { r: `t/sf-${m[1]}-${+m[2]}`, va: q => { const o = ent(q.x?.o, 1, 200); return o && ent(q.p, 1, 3000 + 3000 * o * (1 + o * 0.1)); } } : null; }
  if (t === 'car') { const s = /^s(\d{3,5})$/.exec(k), v = q => ent(q.p, 45000, 36e5); if (s) return (ver ? +s[1] <= sem + 1 : Math.abs(s[1] - sem) <= 1) ? { r: `t/car-s${+s[1]}`, va: v, men: 1 } : null; return CLAVE.test(k) ? { r: `t/car-${k}`, va: v, men: 1 } : null; }
  return null;
}
async function lee(r) { const b = await get(r + '.json', { access: 'private', useCache: false }); return !b || b.statusCode === 404 || !b.stream ? { v: null, e: null } : { v: JSON.parse(await new Response(b.stream).text()), e: String(b.blob.etag || '').replace(/^W\//, '') }; }
const pon = (r, v, e) => put(r + '.json', JSON.stringify(v), { access: 'private', contentType: 'application/json', addRandomSuffix: false, ...(e ? { allowOverwrite: true, ifMatch: e } : { allowOverwrite: false }) });
const lim = ({ i, ...o }) => o;
function vista(L, yo) { const i = L.findIndex(a => a.i === yo); return { l: L.slice(0, 50).map((a, j) => ({ ...lim(a), ...(j === i ? { yo: 1 } : {}) })), pos: i + 1, tot: L.length, mio: i < 0 ? null : lim(L[i]), sig: i > 0 ? lim(L[i - 1]) : i < 0 && L.length ? lim(L[L.length - 1]) : null }; }
// guarda con marca de versión: si dos personas escriben a la vez, la segunda vuelve a leer
async function cambia(r, f) { for (let n = 0; ; n++) { const { v, e } = await lee(r), x = f(v); if (x.v === undefined) return x; try { await pon(r, x.v, e); return x; } catch (z) { if (n > 5) throw z; await new Promise(k => setTimeout(k, 60 + Math.random() * 240 * (n + 1))); } } }

export async function torneo(q, res) {
  const J = String(q.j || ''), yo = /^[A-HJKMNP-Z2-9]{16}$/.test(J) ? hue(J) : null, ok = o => res.status(200).json(o), mal = m => res.status(400).json({ mal: m });
  if (q.op === 'apodo') { const n = apodo(q.n); return n ? ok({ n }) : mal('apodo'); }
  if (q.op === 'tabla') { const T = tabla(q.t, q.k, 1); if (!T) return mal('tabla'); return ok(vista((await lee(T.r)).v || [], yo)); }
  if (!yo) return mal('jugador');
  // quién está jugando: se borra solo al minuto de no saber de alguien
  if (q.op === 'gente') {
    const C = getCache(), h = Date.now(), n = apodo(q.n), L = ((await C.get('gente-1')) || []).filter(a => a && h - a.t < 65000 && a.i !== yo), sala = CLAVE.test(String(q.s || '')) ? String(q.s) : '', e = /^[a-z]{2,5}(:[0-9]{1,2}){0,2}$/.test(String(q.e || '')) ? String(q.e) : 'camp';
    if (n && !q.fuera) L.push({ i: yo, n, nv: ent(q.nv, 1, 60) || 1, c: pal(q.c), e, s: sala, ab: sala && q.ab ? 1 : 0, oc: q.oc ? 1 : 0, t: h });
    if (n) await C.set('gente-1', L.slice(-120), { ttl: 120 });
    const inv = n ? await C.get('inv-' + yo) : null; if (inv) await C.delete('inv-' + yo);
    return ok({ yo, inv: inv && h - inv.t < 60000 ? { n: inv.n, s: inv.s } : null, l: L.filter(a => a.i !== yo).map(({ t, ...a }) => (a.ab ? a : { ...a, s: a.s ? 1 : '' })) });
  }
  if (q.op === 'invita') { const n = apodo(q.n); if (!n || !CLAVE.test(String(q.s || '')) || !/^[0-9a-f]{16}$/.test(String(q.a || ''))) return mal('datos'); await getCache().set('inv-' + q.a, { n, s: q.s, t: Date.now() }, { ttl: 60 }); return ok({ ok: 1 }); }
  if (q.op === 'anota') {
    const T = tabla(q.t, q.k), n = apodo(q.n); if (!T) return mal('tabla'); if (!n) return mal('apodo'); const p = T.va(q); if (!p) return mal('puntaje');
    const x = q.x && typeof q.x === 'object' ? q.x : {}, a = { i: yo, n, p, t: Date.now(), nv: ent(x.nv, 1, 60) || 1, c: pal(x.c), a: pal(x.a), r: pal(x.r), o: ent(x.o, 0, 999) || 0 };
    const s = await cambia(T.r, v => { const L = v || [], y = L.find(b => b.i === yo), mejor = !y || (T.men ? p < y.p : p > y.p); if (!mejor && y.n === n) return { L, antes: L.indexOf(y) + 1 }; const antes = y ? L.indexOf(y) + 1 : 0, N = [...L.filter(b => b.i !== yo), mejor ? a : { ...y, n }].sort((b, c) => (T.men ? b.p - c.p : c.p - b.p) || b.t - c.t).slice(0, TOPE); return { v: N, L: N, antes, mejor: 1 }; });
    return ok({ ...vista(s.L, yo), antes: s.antes, mejor: s.mejor || 0 });
  }
  return mal('op');
}

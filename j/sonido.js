// Sonido: tomas grabadas en dos archivos, música en bucles que se cruzan sin perder el compás y un ambiente por mundo.
// Cada perilla va de 0 a 100; CAN dice de fábrica cuánto trae y qué abarca.
export const CAN = { ge: [80, 'Volumen general', 'Todo a la vez'], mu: [70, 'Música', 'Canciones de cada mundo y del jefe'], am: [70, 'Ambiente', 'Fogata, viento, pájaros, lava y pasos'], go: [70, 'Golpes y habilidades', 'Tus armas, el fuego, el hielo y los poderes'], en: [70, 'Enemigos', 'Gruñidos, disparos y caídas'], av: [70, 'Avisos y botones', 'Monedas, cofres, niveles y menús'] };
const DE = { am: ['paso', 'paso_n', 'paso_p'], en: ['alza', 'muerte', 'disparo', 'aviso', 'oleada', 'invoca', 'r_raigon', 'r_ymbar', 'r_cenizal', 'f_raigon', 'f_ymbar', 'f_cenizal', 'm_raigon', 'm_ymbar', 'm_cenizal', 'g_raigon', 'g_ymbar', 'g_cenizal', 'pisoton', 'muerde', 'soplo_h', 'soplo_f', 'aleteo', 'r_velmora', 'f_velmora', 'm_velmora', 'g_velmora', 'rasga9', 'hilo9', 'aguja9', 'r_lumbra', 'f_lumbra', 'm_lumbra', 'g_lumbra', 'r_bordon', 'f_bordon', 'm_bordon', 'g_bordon', 'hielo9', 'nada9', 'luz9', 'campana9', 'campanita9', 'cadena9'], av: ['listo', 'orbe', 'moneda', 'pocion', 'mejora', 'victoria', 'cambia', 'cofre', 'portal', 'toque', 'latido', 'nivel', 'secreto', 'despeja', 'derrota', 'compra'] }, CDE = {}; for (const c in DE) for (const k of DE[c]) CDE[k] = c;
const lee = (() => { try { return JSON.parse(localStorage.getItem('grieta-sonido')) || {}; } catch (e) { return {}; } })();
export const son = { ac: null, v: {}, an: lee.an || {}, ix: null, b: {}, pi: {}, c: {}, n: 0, est: 'nada', log: null };
for (const c in CAN) { const q = lee.v && lee.v[c]; son.v[c] = q >= 0 && q <= 100 ? q : lee.mu === 0 && c === 'mu' || lee.fx === 0 && c !== 'mu' && c !== 'ge' ? 0 : CAN[c][0]; }
const nivel = c => (son.v[c] / CAN[c][0]) ** 1.7 * ({ ge: 0.9, mu: 0.75, am: 0.26 }[c] || 1);
const PISTA = { base: ['campamento', null, 48], 0: ['pradera', 'pradera_c', 38.4], 1: ['cumbre', 'cumbre_c', 64 * 60 / 88], 2: ['forja', 'forja_c', 64 * 60 / 92], 3: ['reverso', 'reverso_c', 64 * 60 / 78], jefe: ['jefe', null, 96 * 60 / 140] };
const DUR = {}; for (const k in PISTA) { const [a, b, d] = PISTA[k]; DUR[a] = d; if (b) DUR[b] = d; } for (let i = 0; i < 4; i++) DUR['amb_' + i] = 18;
const guarda = () => { try { localStorage.setItem('grieta-sonido', JSON.stringify({ v: son.v, an: son.an })); } catch (e) { } };
const baja = (n, k = 3) => fetch('s/' + n + '.ogg').then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => new Promise((s, n) => { const p = son.ac.decodeAudioData(b, s, n); p && p.catch && p.catch(n); })).catch(e => k > 0 ? new Promise(s => setTimeout(s, 1500)).then(() => baja(n, k - 1)) : null);
export function audio() {
  if (son.ac) { if (son.ac.state !== 'running' && !document.hidden) son.ac.resume(); return; }
  try {
    const ac = son.ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }), g = (v, a) => { const q = ac.createGain(); q.gain.value = v; q.connect(a); return q; };
    const lim = ac.createDynamicsCompressor(); Object.entries({ threshold: -9, knee: 6, ratio: 9, attack: 0.002, release: 0.14 }).forEach(([k, v]) => { lim[k].value = v; }); lim.connect(ac.destination);
    son.m = son.c.ge = g(nivel('ge'), lim); for (const c of ['mu', 'am', 'go', 'en', 'av']) son.c[c] = g(nivel(c), son.m); son.gp = g(4, son.c.am); son.lp = ac.createBiquadFilter(); son.lp.type = 'lowpass'; son.lp.frequency.value = 20000; son.lp.Q.value = 0.4; son.du = g(1, son.lp); son.lp.connect(son.c.mu);
    fetch('s/efectos.json').then(r => r.json()).then(j => { son.ix = j; }); baja('efectos_g').then(b => { son.b.g = b; baja('efectos_e').then(q => { son.b.e = q; }); baja('efectos_j').then(q => { son.b.j = q; }); baja('efectos_v').then(q => { son.b.v = q; }); baja('efectos_n').then(q => { son.b.n = q; }); });
  } catch (e) { son.ac = null; }
}
const ult = {}, toma = {};
// k: cuál, v: fuerza, x: de qué lado suena (-1 a 1), r: grave o agudo
export function suena(k, v = 1, x = 0, r = 1, en = 0) { if (k.endsWith('_vorago')) { const q = k[0]; suena(q + '_velmora', v * 0.8, x, r * 0.62, en); k = q + '_bordon'; r *= 0.74; }
  const a = son.ac, q = son.ix && son.ix[k]; if (son.log) son.log.push(k); if (!a || !q || !son.b[q.a] || a.state !== 'running') return; const ca = CDE[k] || 'go', sal = ca === 'am' ? son.gp : son.c[ca]; if (!son.v[ca] || !son.v.ge) return; const t = a.currentTime;
  if (t - (ult[k] || -1) < (q.a === 'g' ? 0.045 : 0.12) || son.n > 26 && v < 1.1) return; ult[k] = t;
  let i = Math.floor(Math.random() * q.t.length); if (i === toma[k] && q.t.length > 1) i = (i + 1) % q.t.length; toma[k] = i; const [o, d] = q.t[i], s = a.createBufferSource(), g = a.createGain(); s.buffer = son.b[q.a]; s.playbackRate.value = r * (q.a === 'g' ? 0.95 + Math.random() * 0.1 : 1); g.gain.value = q.g * v * (0.9 + Math.random() * 0.1); s.connect(g);
  if (x && a.createStereoPanner) { const p = a.createStereoPanner(); p.pan.value = Math.max(-0.75, Math.min(0.75, x)); g.connect(p); p.connect(sal); } else g.connect(sal);
  son.n++; s.onended = () => { son.n--; g.disconnect(); }; s.start(t + en, o, d);
  if (v >= 1.2) { const p = son.du.gain; p.cancelScheduledValues(t); p.setTargetAtTime(0.45, t, 0.03); p.setTargetAtTime(1, t + 0.7, 0.5); }
}
function pista(n, sal) { const p = son.pi[n]; if (p) return p; const q = son.pi[n] = { n, g: son.ac.createGain(), q: 0, u: son.ac.currentTime }; q.g.gain.value = 0; q.g.connect(sal); baja(n).then(b => { if (!b || son.pi[n] !== q) { if (son.pi[n] === q) q.mal = 1; return; } q.b = b; toca(q); }); return q; }
function toca(q, t0) { if (!q.b || q.s) return; const a = son.ac, s = q.s = a.createBufferSource(), D = Math.min(DUR[q.n], q.b.duration), h = son.pi[q.par], t = a.currentTime + 0.05; s.buffer = q.b; s.loop = true; s.loopStart = 0; s.loopEnd = D; s.connect(q.g); q.t0 = h && h.s ? h.t0 : t; s.start(t, h && h.s ? (t - h.t0) % D : 0); }
function calla(q) { if (q.s) { try { q.s.stop(); } catch (e) { } q.s.disconnect(); q.s = null; } }
const sube = (q, v, seg) => { if (q.q === v) return; q.q = v; q.u = son.ac.currentTime; q.g.gain.cancelScheduledValues(q.u); q.g.gain.setTargetAtTime(v, q.u, seg / 3); };
let cad = 0;
// se llama en cada cuadro: decide qué música toca según dónde está Iria y qué pasa alrededor
export function musica(dt, donde, pelea, jefe, tapado) {
  const a = son.ac; if (!a || a.state !== 'running' || (cad -= dt) > 0) return; cad = 0.12; const t = a.currentTime, P = PISTA[donde], q = {}; son.est = donde + (jefe ? ':jefe' : pelea ? ':pelea' : '');
  if (!son.v.mu) { for (const k in son.pi) if (!k.startsWith('amb')) { calla(son.pi[k]); son.pi[k].g.disconnect(); delete son.pi[k]; } }
  else {
    const c = pista(P[0], son.du); q[P[0]] = !jefe && (!pelea || !P[1]) ? 1 : 0;
    if (P[1]) { const d = pista(P[1], son.du); c.par = P[1]; d.par = P[0]; q[P[1]] = !jefe && pelea ? 0.95 : 0; if (c.b && d.b || jefe) { const j = pista('jefe', son.du); if (jefe && j.b && !j.s) toca(j); q.jefe = jefe ? 1 : 0; } }
  }
  const am = 'amb_' + (donde === 'base' ? 3 : donde); pista(am, son.c.am); q[am] = 1;
  for (const k in son.pi) { const p = son.pi[k], v = q[k] || 0; sube(p, v, k === 'jefe' ? v ? 0.25 : 2.5 : v ? pelea ? 0.5 : 2.2 : jefe ? 0.5 : pelea ? 0.9 : 2.6); if (!v && p.s && k === 'jefe' && t - p.u > 4) calla(p); if (!(k in q) && t - p.u > 5) { calla(p); p.g.disconnect(); delete son.pi[k]; } }
  if (son.tap !== tapado) { son.tap = tapado; son.lp.frequency.setTargetAtTime(tapado ? 700 : 20000, t, 0.12); }
}
export function pon(c, v) { v = Math.max(0, Math.min(100, Math.round(v))); if (v) delete son.an[c]; son.v[c] = v; guarda(); audio(); if (son.ac) son.c[c].gain.setTargetAtTime(nivel(c), son.ac.currentTime, 0.03); }
export function calla1(c) { if (son.v[c]) { const a = son.v[c]; pon(c, 0); son.an[c] = a; guarda(); } else pon(c, son.an[c] || CAN[c][0]); }
const duerme = () => { if (son.ac && son.ac.state === 'running') son.ac.suspend(); }, vuelve = () => { if (son.ac && !document.hidden) son.ac.resume(); };
document.addEventListener('visibilitychange', () => document.hidden ? duerme() : vuelve()); if (location.hostname === 'grieta.local') addEventListener('blur', duerme); addEventListener('focus', vuelve); for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, audio, true);
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && !b.closest('#hud,.hud')) suena('toque'); }, true);

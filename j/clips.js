// Esqueletos y animaciones. Ángulos en grados; +z es el frente, x<0 su mano derecha.
import * as THREE from './three.module.js';
const S = Math.sin, PI = Math.PI, W = (t, f, d = 0) => S((t * f + d) * 2 * PI), cl = x => Math.max(0, Math.min(1, x));
const EA = { s: x => x * x * (3 - 2 * x), i: x => x * x * x, o: x => 1 - (1 - x) ** 3, l: x => x, b: x => { const c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; } };
// k(t, [tiempo, valor, curva], …)
export const k = (t, ...K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const [a, x] = K[i - 1], [b, y, e] = K[i], u = EA[e || 's']((t - a) / (b - a)); return Array.isArray(x) ? x.map((v, j) => v + (y[j] - v) * u) : x + (y - x) * u; } return K[K.length - 1][1]; };
// Curva que pasa por todas las claves sin frenar en ninguna.
export const cr = (t, ...K) => { const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 1; while (t > K[i][0]) i++; const T = j => K[j][0], g = (f) => { const v = j => f(K[j][1]), m = j => { if (!j || j === n - 1) return 0; const a = (v(j) - v(j - 1)) / (T(j) - T(j - 1)), b = (v(j + 1) - v(j)) / (T(j + 1) - T(j)), u = (T(j) - T(j - 1)) / (T(j + 1) - T(j - 1)); if (a * b <= 0) return 0; const m = a * (1 - u) + b * u, l = 3 * Math.min(Math.abs(a), Math.abs(b)); return Math.max(-l, Math.min(l, m)); }, h = T(i) - T(i - 1), s = (t - T(i - 1)) / h, s2 = s * s, s3 = s2 * s; return (2 * s3 - 3 * s2 + 1) * v(i - 1) + (s3 - 2 * s2 + s) * h * m(i - 1) + (3 * s2 - 2 * s3) * v(i) + (s3 - s2) * h * m(i); }; return Array.isArray(K[0][1]) ? K[0][1].map((_, q) => g(x => x[q])) : g(x => x); };
const ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const hum = { 0: [[0, 38, 0]], 1: [[0, 66, 0], 0], 2: [[-14, 60, 0], 0], 3: [[-21, 48, 1], 2], 4: [[14, 60, 0], 0], 5: [[21, 48, 1], 4], 6: [[-7, 34, 0]], 7: [[7, 34, 0]], 8: [[0, 82, -14], 1], 9: [[-22, 36, 5], 3], 10: [[22, 36, 5], 5], 11: [[-7.2, 20, 4], 6], 12: [[7.2, 20, 4], 7], 13: [[-7.7, 6.5, 0], 11], 14: [[7.7, 6.5, 0], 12] };
export const RIG = {
  iria: { ...hum, 15: [[0, 62, -10], 0], 16: [[0, 38, -15], 15] },
  paladina: { 0: [[0, 38, 0]], 1: [[0, 68, 0], 0], 2: [[-18, 62, 0], 0], 3: [[18, 62, 0], 0], 19: [[-25, 46, 3], 2], 20: [[25, 46, 3], 3], 14: [[30, 40, 15], 20], 4: [[-7, 36, 0]], 5: [[7, 36, 0]], 15: [[-7.8, 21, 2], 4], 16: [[7.8, 21, 2], 5], 17: [[-8.3, 7.5, 0], 15], 18: [[8.3, 7.5, 0], 16], 6: [[0, 63, -12], 0], 7: [[-6, 62, -17], 0], 8: [[6, 62, -17], 0], 9: [[-13, 84, -37], 7], 10: [[13, 84, -37], 8], 11: [[-7, 53, -28], 7], 12: [[7, 53, -28], 8], 13: [[0, 106, -10], 1] },
  verduga: { 0: [[0, 42, -10]], 1: [[0, 76, 8], 0], 7: [[0, 79, 18], 1], 2: [[-27, 69, 2], 0], 3: [[27, 69, 2], 0], 12: [[-40, 46, 8], 2], 13: [[40, 46, 8], 3], 14: [[-37, 19, 20], 12], 15: [[37, 19, 20], 13], 4: [[-12, 40, -8]], 5: [[12, 40, -8]], 8: [[-19, 27, 5], 4], 9: [[19, 27, 5], 5], 10: [[-17, 12, -8], 8], 11: [[17, 12, -8], 9], 6: [[0, 38, -22], 0] },
  cazadora: { 0: [[0, 42, 0]], 1: [[0, 70, 0], 0], 2: [[-13, 62, 0], 0], 3: [[13, 62, 0], 0], 10: [[-26, 60, 8], 2], 11: [[24, 54, -5], 3], 12: [[-38, 61, 14], 10], 7: [[17, 62, 15], 12], 8: [[-35, 105, 11], 12], 9: [[-35, 17, 11], 12], 4: [[-7, 40, 0]], 5: [[7, 40, 0]], 13: [[-8.5, 27, 5], 4], 14: [[8.5, 27, 5], 5], 15: [[-8.5, 12, -5], 13], 16: [[8.5, 12, -5], 14], 6: [[0, 68, -9], 0] },
  arcanista: { 0: [[0, 46, 0]], 1: [[0, 70, 0], 0], 4: [[-17, 63, 0], 0], 5: [[17, 63, 0], 0], 2: [[-47, 45, 24], 0], 3: [[47, 45, 24], 0], 6: [[0, 52, 0], 0], 7: [[0, 28, 0], 0], 8: [[0, 82, 0], 0] },
  sombra: hum, eco: { 0: [[0, 0, 0]], 1: [[0, 54, 0], 0], 2: [[-15, 46, 1], 0], 3: [[15, 46, 1], 0] }, fenix: { 0: [[0, 0, 0]], 1: [[-6, 4, 2], 0], 2: [[6, 4, 2], 0], 3: [[0, 16, 20], 0], 4: [[0, -1, -16], 0] }, segador: { 1: [[0, 74, 0]], 2: [[0, 98, -2], 1] },
  arco: { 1: [[-29, 70, 0]], 2: [[-29, -70, 0]], 3: [[-29, 0, 3]] }, ballesta: { 1: [[-57, 15, 2]], 2: [[57, 15, 2]], 3: [[0, -12, 8.6]] },
};
export const esquirla = i => { const j = Math.floor((i - 1) / 3), c = (i - 1) % 3; return [c === 1 ? -7 : c === 2 ? 7 : 0, 8 + j * 13.9, 0]; };
for (const f of ['fuego', 'hielo', 'rayo', 'veneno']) RIG['segador_' + f] = RIG.segador;
RIG.forma_garra = { 1: [[0, 2, 16]], 2: [[-20, -2, 2]] };
RIG.forma_ciervo = { 0: [[0, 66, 0]], 1: [[0, 74, 28], 0], 2: [[-9, 60, 24], 0], 3: [[9, 60, 24], 0], 4: [[-9, 64, -24], 0], 5: [[9, 64, -24], 0], 6: [[-10, 34, 26], 2], 7: [[10, 34, 26], 3], 8: [[-10, 34, -29], 4], 9: [[10, 34, -29], 5] };
RIG.forma_lobo = { 0: [[0, 34, 0]], 1: [[0, 40, 22], 0], 2: [[-6, 32, 20], 0], 3: [[6, 32, 20], 0], 4: [[-6, 32, -20], 0], 5: [[6, 32, -20], 0], 6: [[0, 38, -26], 0] };
for (const e of ['acero', 'forja', 'loba', 'cuervo', 'setas', 'vacio', 'cuero', 'malla', 'placas']) RIG['iria_' + e] = { ...hum, 15: [[0, 62, -10], 0], 16: [[0, 38, -15], 15] };
RIG.vibora = { 1: [[0, -2, -2]] };
RIG.grieta = Object.fromEntries(Array.from({ length: 33 }, (_, i) => [i + 1, [esquirla(i + 1)]]));
export const eje = (ax, a) => new THREE.Quaternion().setFromAxisAngle(ax, a), N0 = new THREE.Vector3(0, 1, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), 11 * PI / 180).applyAxisAngle(new THREE.Vector3(0, 0, 1), -13 * PI / 180), N1 = new THREE.Vector3(0, 1, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), -9 * PI / 180).applyAxisAngle(new THREE.Vector3(0, 0, 1), 15 * PI / 180);
// Las tres alas de cada lado comparten bisagra (barrido y aleteo) y solo se abanican dentro de su plano: así nunca se cruzan.
const BA = 36 * PI / 180, EI = new THREE.Vector3(-S(BA), 0, Math.cos(BA)), ED = new THREE.Vector3(S(BA), 0, Math.cos(BA)), alas0 = (a, b, z = 0) => { a = Math.max(-10, Math.min(12, a)); b = Math.max(-26, Math.min(22, b)); const g = z * PI / 180, h = (Math.max(-3, Math.min(5, b + z)) - b) * PI / 180, x = Math.max(0, b) * .5 + Math.max(0, a) * .45; return { 7: { r: [0, -a, -b] }, 8: { r: [0, a, b] }, 9: { q: eje(EI, -h), p: [-x * .81, 0, -x * .59] }, 10: { q: eje(ED, h), p: [x * .81, 0, -x * .59] }, 11: { q: eje(EI, g) }, 12: { q: eje(ED, -g) } }; };
export const alas = alas0, EJE0 = N0, EJE1 = N1, suave = ss;

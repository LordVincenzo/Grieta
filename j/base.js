// Piezas comunes: ruido, constructor de bloques biselados y material con metal, brillo y luz de borde.
import * as THREE from './three.module.js';
export { THREE };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, smooth = k => { k = clamp(k); return k * k * (3 - 2 * k); };
export const damp = (a, b, r, dt) => a + (b - a) * (1 - Math.exp(-r * dt));
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function hash(i, j, k = 0) { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
export function noise(x, y, s = 0) { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j); return lerp(lerp(hash(i, j, s), hash(i + 1, j, s), u), lerp(hash(i, j + 1, s), hash(i + 1, j + 1, s), u), v) * 2 - 1; }

// luces fijas de la sala: se hornean en los vértices del mundo y se muestrean para los personajes
export const LUCES = [];
export function luzEn(x, y, z, nx, ny, nz, out) {
  let r = 0, g = 0, b = 0;
  for (const l of LUCES) { const dx = l.x - x, dy = l.y - y, dz = l.z - z, d = Math.sqrt(dx * dx + dy * dy + dz * dz); if (d > l.r) continue;
    const f = (1 - d / l.r) ** 2 * (nx === undefined ? 0.8 : 0.25 + 0.75 * Math.max(0, (dx * nx + dy * ny + dz * nz) / (d + 0.01))) * l.k; r += l.c.r * f; g += l.c.g * f; b += l.c.b * f; }
  out[0] = r; out[1] = g; out[2] = b; return out;
}

// topología de una caja con los cantos biselados: 24 vértices, normales de cara (el bisel queda suave y atrapa la luz)
const BV = [], BI = [];
{ const id = (a, s, p, q) => a * 8 + (s > 0 ? 4 : 0) + (p > 0 ? 2 : 0) + (q > 0 ? 1 : 0);
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) for (const p of [-1, 1]) for (const q of [-1, 1]) { const v = [0, 0, 0], n = [0, 0, 0]; v[a] = s; v[(a + 1) % 3] = p; v[(a + 2) % 3] = q; n[a] = s; BV.push({ a, s: v, n }); }
  const pos = v => v.s.map((x, i) => x * (i === v.a ? 1 : 0.8));
  const tri = (i, j, k) => { const A = pos(BV[i]), B = pos(BV[j]), C = pos(BV[k]), u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; (n[0] * (A[0] + B[0] + C[0]) + n[1] * (A[1] + B[1] + C[1]) + n[2] * (A[2] + B[2] + C[2]) > 0) ? BI.push(i, j, k) : BI.push(i, k, j); };
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) { const q = [id(a, s, -1, -1), id(a, s, 1, -1), id(a, s, 1, 1), id(a, s, -1, 1)]; tri(q[0], q[1], q[2]); tri(q[0], q[2], q[3]); }
  const find = (a, sx) => BV.findIndex(v => v.a === a && v.s[0] === sx[0] && v.s[1] === sx[1] && v.s[2] === sx[2]);
  for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, c = (a + 2) % 3; for (const s of [-1, 1]) for (const t of [-1, 1]) { const e = w => { const v = [0, 0, 0]; v[a] = s; v[b] = t; v[c] = w; return v; }; const q = [find(a, e(-1)), find(a, e(1)), find(b, e(1)), find(b, e(-1))]; tri(q[0], q[1], q[2]); tri(q[0], q[2], q[3]); } }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri(find(0, [x, y, z]), find(1, [x, y, z]), find(2, [x, y, z])); }

const col = new THREE.Color(), eu = new THREE.Euler(), mt = new THREE.Matrix4(), v3 = new THREE.Vector3(), n3 = new THREE.Vector3();
export class Bloques {
  constructor(esc = 1, seed = 1) { this.e = esc; this.p = []; this.n = []; this.c = []; this.m = []; this.i = []; this.r = rng(seed); this.M = null; }
  // x,y,z = centro. o: m metal, r aspereza, e emisión, rx/ry/rz en grados, t = cuánto se cierra arriba, b bisel, j variación de tono
  b(x, y, z, w, h, d, color, o = {}) {
    const base = this.p.length / 3, bv = Math.min(o.b === undefined ? 0.45 : o.b, w * 0.3, h * 0.3, d * 0.3), H = [w / 2, h / 2, d / 2], t = o.t === undefined ? 1 : o.t, tz = o.tz === undefined ? t : o.tz, j = 1 + (this.r() - 0.5) * (o.j === undefined ? 0.1 : o.j);
    col.set(color); const D = Math.PI / 180; eu.set((o.rx || 0) * D, (o.ry || 0) * D, (o.rz || 0) * D); mt.makeRotationFromEuler(eu); mt.setPosition(x, y, z); if (this.M) mt.premultiply(this.M);
    for (const v of BV) {
      v3.set(...v.s.map((s, k) => s * (k === v.a ? H[k] : H[k] - bv))); const up = (v3.y + H[1]) / h; v3.x *= lerp(1, t, up); v3.z *= lerp(1, tz, up); v3.applyMatrix4(mt); n3.set(...v.n).transformDirection(mt);
      this.p.push(v3.x * this.e, v3.y * this.e, v3.z * this.e); this.n.push(n3.x, n3.y, n3.z); const g = j * (o.e ? 1 : lerp(0.8, 1.06, up)); this.c.push(col.r * g, col.g * g, col.b * g); this.m.push(o.m || 0, o.r === undefined ? 0.85 : o.r, o.e || 0);
    }
    for (const k of BI) this.i.push(base + k); return this;
  }
  en(x, y, z, ry, fn, s = 1) { const old = this.M; const m = new THREE.Matrix4().makeRotationY(ry || 0).scale(new THREE.Vector3(s, s, s)); m.setPosition(x, y, z); this.M = old ? old.clone().multiply(m) : m; fn(this); this.M = old; return this; }
  geo(luz) {
    const g = new THREE.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); F('position', this.p, 3); F('normal', this.n, 3); F('color', this.c, 3); F('aM', this.m, 3);
    if (luz) { const L = [], o = [0, 0, 0]; for (let i = 0; i < this.p.length; i += 3) { luzEn(this.p[i], this.p[i + 1], this.p[i + 2], this.n[i], this.n[i + 1], this.n[i + 2], o); L.push(o[0], o[1], o[2]); } F('aL', L, 3); }
    g.setIndex(this.i); return g;
  }
}
export const G = { t: { value: 0 }, flama: { value: 1 }, heroe: { value: new THREE.Vector3() }, borde: { value: new THREE.Color(1.0, 0.62, 0.38) } };
export function matBloque(estatico) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 0.9 }); const U = m.userData = { flash: { value: new THREE.Color(0, 0, 0) }, local: { value: new THREE.Color(0, 0, 0) }, brillo: { value: 1 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uFlash: U.flash, uLocal: U.local, uBri: U.brillo, uFl: G.flama, uBorde: G.borde });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aM; varying vec3 vM; ' + (estatico ? 'attribute vec3 aL; varying vec3 vL;' : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvM = aM; ' + (estatico ? 'vL = aL;' : ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vM; uniform vec3 uFlash, uLocal, uBorde; uniform float uFl, uBri; ' + (estatico ? 'varying vec3 vL;' : ''))
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vM.y;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vM.x;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vM.z * uBri + diffuseColor.rgb * ' + (estatico ? 'vL * uFl' : 'uLocal * uFl') + ' + uFlash;' + (estatico ? '' : ' float rimF = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6); totalEmissiveRadiance += uBorde * rimF * (0.35 + diffuseColor.rgb) * (0.35 + 0.65 * saturate(normal.y + 0.35));'));
  };
  m.customProgramCacheKey = () => estatico ? 'bloqueE' : 'bloqueD'; return m;
}

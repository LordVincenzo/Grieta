// Lo que salta al pegar, según de qué está hecho lo que golpeas, y la marca breve de cada arma (Arte). Solo se ve: no toca daño, tiempos ni empujones. Un solo dibujo para todo, con tope de pedazos.
import { THREE } from './base.js'; import { suelo } from './mundo.js';
const S = Math.sin, C = Math.cos, PI = Math.PI, hy = Math.hypot;
let se = 31; const r0 = () => (se = se * 16807 % 2147483647) / 2147483647, az = (a = 1, b = 0) => b + (a - b) * r0(); // azar propio: no mueve la suerte de la pelea
// c: colores · s: ancho, alto, fondo · v: fuerza · g: peso · d: cuánto dura · b: rebote · l: brillo · est: se estira hacia donde va · ala: cae planeando
export const MAT9 = {
  carne:  { c: [0x5d4690, 0x8a68cc, 0xcdb6f4], s: [.1, .1, .1], v: 4.2, g: 13, d: .55, b: 0, l: .15 },
  piedra: { c: [0x77706c, 0xa19a92, 0x4e4a4c], s: [.15, .11, .13], v: 4.6, g: 20, d: .8, b: .36, l: 0, chi: 2 },
  hielo:  { c: [0x8fdcff, 0xdff6ff, 0x4fa8ea], s: [.06, .25, .06], v: 5.2, g: 17, d: .75, b: .3, l: .45 },
  metal:  { c: [0xffe9a0, 0xffb038, 0xff7a18], s: [.032, .032, .2], v: 9.5, g: 15, d: .42, b: .45, l: 1, est: 1, mas: 1.5 },
  madera: { c: [0xb98a50, 0x7a5430, 0xe0bd84], s: [.05, .26, .05], v: 4.8, g: 15, d: .8, b: .2, l: 0 },
  tela:   { c: [0x7d52d2, 0xefe4ff, 0xffb454], s: [.19, .012, .13], v: 3.4, g: 4.5, d: 1, b: 0, l: .1, ala: 1 } };
const JEFE = { raigon: [0x8a6236, 0x5c4026, 0x6fae3a], lumbra: [0x2f86a8, 0x8fe2f4, 0x1f5878], bordon: [0xffdf90, 0xe09a34, 0xfff4cc], vorago: [0x4a3a66, 0x8f6ad0, 0x2c2440] };
// hacia dónde salta con cada arma · a: abanico, arriba: cuánto sube, f: fuerza, n: cuántos de más · m: la marca del golpe, barras [x, y, giro, largo, grueso]
const X = [[0, 0, .78, .9, .07], [0, 0, -.78, .9, .07]];
const ARM = {
  espada:   { lado: 1, a: .7, sube: .5, f: 1, m: [[0, 0, .7, 1.25, .08]] },
  sable:    { lado: 1, a: .35, sube: .25, f: 1.25, m: [[0, 0, .12, 1.7, .035], [0, .12, .12, .9, .025]] },
  dagas:    { a: .8, sube: .6, f: .85, n: -1, m: X.map(b => [b[0], b[1], b[2], .62, .05]) },
  guadana:  { lado: 1, a: 1, sube: .35, f: 1.05, m: [[-.36, .1, .55, .5, .07], [0, .2, 0, .5, .09], [.36, .1, -.55, .5, .07]] },
  mandoble: { a: 1.2, sube: 1, f: 1.1, n: 1, m: [[0, 0, 1.45, 1.6, .13]] },
  hacha:    { a: 1, sube: .9, f: 1.1, n: 1, m: [[-.17, .05, 1.1, .8, .12], [.17, .05, -1.1, .8, .12]] },
  mazo:     { a: PI, sube: 1.15, f: 1.05, n: 2, m: [0, 1, 2, 3, 4, 5].map(i => [C(i * 1.047) * .42, S(i * 1.047) * .42, i * 1.047, .34, .12]) },
  guantes:  { a: .9, sube: .45, f: 1.2, m: [0, 1, 2, 3].map(i => [C(i * 1.571 + .4) * .32, S(i * 1.571 + .4) * .32, i * 1.571 + .4, .28, .1]) },
  lanza:    { a: .28, sube: .2, f: 1.5, m: [[0, 0, 1.571, .5, .05], [0, 0, 0, .95, .05]] },
  arco:     { a: .4, sube: .35, f: 1.2, n: -1, m: [[0, 0, .78, .42, .05], [0, 0, -.78, .42, .05]] },
  ballesta: { a: .5, sube: .3, f: 1.35, m: [[0, 0, 0, .55, .07], [0, 0, 1.047, .55, .07], [0, 0, -1.047, .55, .07]] },
  baston:   { a: PI, sube: .7, f: .9, m: [0, 1, 2, 3, 4].map(i => [C(i * 1.257) * .36, S(i * 1.257) * .36, i * 1.257 + 1.571, .3, .06]) } };
export function creaGM9(sc, cam, poco = () => false) {
  const N = 150, geo = new THREE.BoxGeometry(1, 1, 1, 2, 1, 1), cc = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); geo.setAttribute('cc', cc); cc.setUsage(THREE.DynamicDrawUsage);
  const m = new THREE.InstancedMesh(geo, new THREE.ShaderMaterial({ vertexShader: 'attribute vec4 cc;varying vec4 c;varying vec3 n;void main(){c=cc;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x,position.y*(cc.w>1.5?1.-abs(position.x)*1.9:1.),position.z,1.);c.a=min(c.a,.75);if(cc.w<1.)c.a=cc.w;}', fragmentShader: 'precision highp float;varying vec4 c;varying vec3 n;void main(){float l=.68+.34*n.y+.14*n.x;gl_FragColor=vec4(c.rgb*mix(l,1.+c.a*.9,c.a),1.);}' }), N); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.visible = false; sc.add(m);
  const L = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), d = new THREE.Vector3(), E = new THREE.Euler(), Z = new THREE.Vector3(0, 0, 1), co = new THREE.Color(), pal = new Map(), color = h => { let c = pal.get(h); if (!c) { co.set(h); pal.set(h, c = [co.r, co.g, co.b]); } return c; }, fuerte = h => { const c = color(h), M = Math.max(...c), m2 = Math.min(...c); return M - m2 < M * .45 ? 0 : c.map(v => (v - m2 * .8) * 1.1); }; // las armas pálidas marcan en azul acero: lo blanco se pierde contra el destello del golpe
  let cu = 0, go = 0, mano = 1; // pedazos y golpes de este cuadro
  const tope = () => poco() ? 64 : N, pon = o => { if (L.length >= tope()) return false; L.push(o); return true; };
  // e: a quién · dx, dz: hacia dónde va el golpe · tp: arma · o.fin: cierra el combo · o.solo: sin marca (habilidades y cargado)
  function pega(e, mat, dx, dz, tp, c2, o = {}) { const T = MAT9[mat] || MAT9.carne, A = ARM[tp] || ARM.espada, l = hy(dx, dz) || 1, X0 = dx / l, Z0 = dz / l, gr = e.jefe ? Math.min(1.5, l * .5) : .4, x = e.x - X0 * gr, z = e.z - Z0 * gr, y = (e.gy || 0) + (e.jefe ? 1.5 : e.cap ? 1.35 : .95), J = JEFE[e.jefe], K = J || T.c, po = poco(), fin = o.fin ? 1 : 0;
    if (!go) mano = -mano; go++; let n = ((fin ? 11 : 5) + (A.n || 0) * (fin ? 2 : 1)) * (T.mas || 1) * (o.solo ? .6 : 1) * (po ? .6 : 1) / (1 + (go - 1) * .45); n = Math.min(Math.max(2, Math.round(n)), (po ? 16 : 40) - cu); cu += Math.max(0, n);
    const a0 = Math.atan2(X0, Z0) + (A.lado ? mano * .75 : 0), F = A.f * (fin ? 1.3 : 1);
    for (let i = 0; i < n; i++) { const a = a0 + az(A.a, -A.a), v = T.v * F * az(1.15, .45), k = az(1.4, .8) * (fin ? 1.2 : 1.05), h = color(K[i % 3]); if (!pon({ x: x + S(a) * .12, y: y + az(.22, -.22), z: z + C(a) * .12, vx: S(a) * v, vy: T.v * A.sube * az(1.1, .35) + (T.ala ? 1.6 : .8), vz: C(a) * v, sx: T.s[0] * k, sy: T.s[1] * k, sz: T.s[2] * k, r: h[0], gg: h[1], b: h[2], l: T.l, g: T.g, t: 0, d: T.d * az(1.15, .7), re: T.b, e: T.est, ala: T.ala, rx: az(6), ry: az(6), w: az(15, -15) })) break; }
    if (T.chi && !po) for (let i = 0; i < T.chi + fin; i++) { const a = a0 + az(.9, -.9), h = color(0xffd890); pon({ x, y, z, vx: S(a) * 7, vy: az(4, 1), vz: C(a) * 7, sx: .03, sy: .03, sz: .16, r: h[0], gg: h[1], b: h[2], l: 1, g: 14, t: 0, d: .24, re: 0, e: 1, rx: 0, ry: 0, w: 0 }); }
    if (o.solo || go > (po ? 2 : 4)) return; const h = fuerte(c2 ?? 0xffc04a) || fuerte(o.col ?? 0xffffff) || [.07, .36, .95], W = .06, G = az(.3, -.3) + (mano > 0 && A.lado ? PI : 0), g = e.jefe || fin ? 1.3 : 1;
    for (const b of A.m) { const cG = C(G), sG = S(G); pon({ x: x - X0 * .25, y: y + .1, z: z - Z0 * .25, mx: (b[0] * cG - b[1] * sG) * g, my: (b[0] * sG + b[1] * cG) * g, mg: b[2] + G, sx: b[3] * g, sy: b[4] * g, sz: .03, r: h[0] + (1 - h[0]) * W, gg: h[1] + (1 - h[1]) * W, b: h[2] + (1 - h[2]) * W, l: 2, t: 0, d: fin ? .2 : .13, marca: 1, ab: A.n > 1 || tp === 'guantes' || tp === 'baston' ? .7 : .12 }); } }
  const ri = new THREE.Vector3(), up = new THREE.Vector3(), fr = new THREE.Vector3();
  function paso(dt) { cu = go = 0; if (!L.length) { m.visible = false; return; } ri.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1); fr.setFromMatrixColumn(cam.matrixWorld, 2); /* un paso hacia la cámara, para que el cuerpo no la tape */ let j = 0;
    for (let i = L.length - 1; i >= 0; i--) { const o = L[i]; o.t += dt; const k = o.t / o.d; if (k >= 1) { L[i] = L[L.length - 1]; L.pop(); continue; }
      if (o.marca) { const e = 1 + o.ab * k, f = 1 - k * k; p.set(o.x, o.y, o.z).addScaledVector(ri, o.mx * e).addScaledVector(up, o.my * e).addScaledVector(fr, 1.1); q.copy(cam.quaternion).multiply(q2.setFromAxisAngle(Z, o.mg)); s.set(o.sx * Math.min(1, .45 + k * 3), o.sy * f, .02); }
      else { o.vy -= o.g * dt; if (o.ala) { const f = Math.exp(-3 * dt); o.vx *= f; o.vz *= f; o.vy = Math.max(o.vy, -1.5); o.x += S(o.t * 9 + o.rx) * dt * .8; } o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const h = o.vy < 0 && o.y < 2.5 ? suelo(o.x, o.z) : -99; if (h > -50 && o.y < h + .05) { o.y = h + .05; if (o.re) { o.vy *= -o.re; o.vx *= .55; o.vz *= .55; o.w *= .5; } else o.vy = o.vx = o.vz = o.w = 0; }
        p.set(o.x, o.y, o.z); const f = k > .6 ? 1 - (k - .6) / .4 : 1; if (o.e) { d.set(o.vx, o.vy, o.vz); const v = d.length(); q.setFromUnitVectors(Z, v > .01 ? d.divideScalar(v) : Z); s.set(o.sx * f, o.sy * f, o.sz * Math.min(1.8, .4 + v * .14)); } else { o.rx += o.w * dt; o.ry += o.w * .7 * dt; q.setFromEuler(E.set(o.rx, o.ry, 0)); s.set(o.sx * f, o.sy * f, o.sz * f); } }
      m.setMatrixAt(j, M.compose(p, q, s)); cc.setXYZW(j++, o.r, o.gg, o.b, o.l); }
    m.count = j; m.visible = j > 0; for (const a of [m.instanceMatrix, cc]) { a.clearUpdateRanges(); a.addUpdateRange(0, j * a.itemSize); a.needsUpdate = true; } }
  return { pega, paso, cuenta: () => L.length, limpia() { L.length = 0; m.visible = false; }, color: (e, mat, i) => ((JEFE[e.jefe] || (MAT9[mat] || MAT9.carne).c)[i ? 0 : 1]) };
}

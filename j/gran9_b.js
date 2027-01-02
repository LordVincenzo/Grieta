// Los cuatro árboles de la orilla del claro de Raigón, que pierden las hojas. El color, las hojas que vuelan y la noche los pone hojas9_j.js (Arte).
// creaBosque9({ THREE, g, poco }) devuelve: pon(b) cuánto se han secado, de 0 a 1 · quita()
import { Bloques, matBloque, G } from './base.js';
import { raiz9, curva9 } from './gran9_m.js';
const S = Math.sin, C = Math.cos, PI = Math.PI, h1 = (i, j = 0) => { const q = S(i * 127.1 + j * 311.7) * 43758.5453; return q - Math.floor(q); };
const COR = [0x5a3c28, 0x6e4c30, 0x47301f, 0x644229], VER = [0x3f8a24, 0x56a02c, 0x2f7420, 0x6fb034];
export function creaBosque9({ THREE, g, poco = 0 }) {
  const AR = { uQ: { value: 0 } }, todo = new THREE.Group(); todo.name = 'bosque9'; g.add(todo); const suyo = [];
  /* ---------- cuatro árboles en la orilla, fuera de donde se camina. Las hojas van sueltas para irse de a una ---------- */
  const mat = matBloque(false), mh = new THREE.MeshLambertMaterial(), HO = []; suyo.push(mat, mh); mh.customProgramCacheKey = () => 'hojaG9';
  mh.onBeforeCompile = s => { s.uniforms.uQ = AR.uQ; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uQ;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvec3 i9 = instanceMatrix[3].xyz; float d9 = fract(sin(dot(i9, vec3(12.9, 78.2, 37.7))) * 43758.5) * .62; transformed *= 1. - smoothstep(d9, d9 + .3, uQ);`); };
  const B = new Bloques(1, 31);
  for (const [x, z, e, ry, sem] of [[-16.5, 18, .86, 0, 31], [17, 18.2, .9, 1, 47], [-33.5, 27, .95, 2, 12], [34.5, 28, .92, 3.4, 77]]) B.en(x, 0, z, ry, b => { const P = curva9([[0, -1, 0, 1.5], [.2, 1.5, .1, 1.1], [-.2, 4, .3, .9], [.3, 6.6, 0, .7], [.1, 9, -.2, .35]], 12), PT = []; raiz9(b, P, COR, 1);
    for (let i = 0; i < 9; i++) { const a = i * 2.4 + h1(i, sem), y = 3.6 + i * .6, l = 3.4 - .18 * i + h1(i, 2), Q = []; for (let k = 0; k <= 4; k++) { const u = k / 4; Q.push([C(a + u * .5 * (h1(i, 5) - .5)) * l * u * 1.15, y + u * (1.1 + h1(i, 3) * 1.8) + .3 * S(u * 5), S(a + u * .4) * l * u * 1.15, .46 * (1 - u * .8)]); } raiz9(b, curva9(Q, 8), COR, 1); PT.push(Q[2], Q[3], Q[4]); for (const s of [-1, 1]) { const q = Q[2 + (s > 0)], w = a + s * .9; raiz9(b, curva9([[q[0], q[1], q[2], .24], [q[0] + C(w) * .9, q[1] + .6, q[2] + S(w) * .9, .16], [q[0] + C(w) * 1.7, q[1] + 1.5, q[2] + S(w) * 1.7, .05]], 5), COR, 1); PT.push([q[0] + C(w) * 1.5, q[1] + 1.3, q[2] + S(w) * 1.5]); } }
    const K = poco ? 3 : 5; PT.forEach((p, i) => { for (let k = 0; k < K; k++) { const s = (.55 + .75 * h1(i * 7 + k, sem)) * (poco ? 1.2 : 1), q = [p[0] + (h1(i, k + 1) - .5) * 1.9, p[1] + (h1(k, i + 2) - .3) * 1.3, p[2] + (h1(k + 5, i) - .5) * 1.9]; HO.push([x + (q[0] * C(ry) + q[2] * S(ry)) * e, q[1] * e, z + (q[2] * C(ry) - q[0] * S(ry)) * e, s * 1.2 * e, s * .7 * e, s * 1.15 * e, VER[Math.floor(h1(i + k * 5, sem) * 4)], 1.57 * h1(i, k), .42 * (h1(k, i) - .5), .42 * (h1(i + 3, k) - .5)]); } }); }, e);
  { const e = B.geo(); suyo.push(e); const m = new THREE.Mesh(e, mat); m.castShadow = false; m.receiveShadow = true; m.name = 'ramas9'; todo.add(m); }
  const cubo = new THREE.BoxGeometry(1, 1, 1), im = new THREE.InstancedMesh(cubo, mh, HO.length), c = new THREE.Color(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(); suyo.push(cubo); HO.forEach((o, i) => { im.setMatrixAt(i, M.compose(new THREE.Vector3(o[0], o[1], o[2]), q.setFromEuler(eu.set(o[8], o[7], o[9])), new THREE.Vector3(o[3], o[4], o[5]))); im.setColorAt(i, c.set(o[6]).multiplyScalar(.85 + .3 * h1(i, 3))); }); im.receiveShadow = true; im.name = 'hojas9'; todo.add(im);
  const o = { todo, n: 0, pon(b) { o.n = b; AR.uQ.value = b; im.visible = b < 1; }, // b: cuánto se han secado, de 0 a 1
    quita() { todo.parent?.remove(todo); for (const e of suyo) e.dispose(); } };
  return o; }

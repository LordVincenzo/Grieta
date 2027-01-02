// El gran árbol de Raigón: por dónde se camina. Medidas: arenas/raigon/construccion/MEDIDAS.md
// Marco propio: x derecha, b fondo, y alto; tronco en (0, 10) y copa en (0, 22). En el mundo va girado 45 grados con el origen en 51, 51
const Q = Math.SQRT1_2, G = Math.PI / 180, O = 51;
export const aMun = (x, b) => [O + (x - b) * Q, O - (x + b) * Q], deMun = (X, Z) => [(X - Z) * Q, (2 * O - X - Z) * Q];
// c: grados contra la cámara desde la puerta hacia la izquierda. i: rampa de adentro · o: rampa de afuera · des y copa: centro y radio
// des y copa: centro y radio
export const TR = { b: 10, y1: 5, y2: 13, copa: 33, cb: 22, des: [-44, -4, 18], cla: [0, -38, 36, 21], rama: [[28, 25], [86, 36], 2.5, 7] };
export const pol = (a, r) => [Math.cos(a * G) * r, TR.b + Math.sin(a * G) * r];
// por dónde entran: el borde que se parte al llegar. [x, b, radio]. El trono cae al fondo del descanso
export const BOCG9 = [[-30.5, -15, 4.6], [-27.5, 6, 6]], TROG9 = [-44, 9.2];
const enBoc = (x, b, k) => Math.hypot(x - BOCG9[k][0], b - BOCG9[k][1]) < BOCG9[k][2];
// qué se pisa: 1 el claro · 3 el descanso · 5 copa y ramas
export function alto9(x, b, k) {
  if (k < 3) return ((x - TR.cla[0]) / TR.cla[2]) ** 2 + ((b - TR.cla[1]) / TR.cla[3]) ** 2 < 1 ? 0 : -99;
  if (k < 5) return Math.hypot(x - TR.des[0], b - TR.des[1]) < TR.des[2] && !enBoc(x, b, 0) ? TR.y1 : -99;
  if (Math.hypot(x, b - TR.cb) < TR.copa) return enBoc(x, b, 1) ? -99 : TR.y2;
  const [[x0, b0], [x1, b1], w, h] = TR.rama, X = Math.abs(x), L = Math.hypot(x1 - x0, b1 - b0), u = ((X - x0) * (x1 - x0) + (b - b0) * (b1 - b0)) / L, v = ((X - x0) * (b1 - b0) - (b - b0) * (x1 - x0)) / L; if (Math.abs(v) < w && u > 0 && u < L) return TR.y2 + h * Math.max(0, u - 5) / (L - 5);
  return -99; }
// orilla abierta: por ahí se cae esquivando
export const bordeG9 = (x, b, k) => k > 1 && alto9(x, b, k) < -50;
/* ---------- dibujo: pisos lisos con el detalle pintado ---------- */
// una tela de (ns + 1) x (nt + 1) puntos. f(i/ns, j/nt) da [x, y, b, pintura u, pintura v]
function tela(D, ns, nt, tipo, f) { const b0 = D.P.length / 3; for (let i = 0; i <= ns; i++) for (let j = 0; j <= nt; j++) { const [x, y, b, u, v] = f(i / ns, j / nt); D.P.push(x, y, -b); D.U.push(u, v, tipo); } for (let i = 0; i < ns; i++) for (let j = 0; j < nt; j++) { const a = b0 + i * (nt + 1) + j, c = a + nt + 1; D.I.push(a, a + 1, c + 1, a, c + 1, c); } }
// la pintura usa las mismas texturas del mapa (atlas de 16 x 16): 0 pasto, 2 tierra, 6 y 7 losa, 8 tronco, 9 hoja de ámbar, 10 hoja verde, 12 roca en capas, 15 tabla
/* ---------- penumbra del bosque: la sombra de las ramas del gran árbol cae en el claro; la luz entra por huecos y sale de la savia. Una imagen chica, calculada al entrar ---------- */
export const SOMG9 = `uniform sampler2D uSo; vec3 som9(vec3 p){ vec2 s = texture2D(uSo, (p.xy + vec2(60., 80.)) / 120.).rg; float al = smoothstep(4., 8., p.z), k = mix(s.r, .34 + .66 * texture2D(uSo, fract((p.xy * .55 + vec2(40., 28.)) / 120.)).r, al); return mix(vec3(.30, .41, .36), vec3(1.16, 1.06, .86), k) + vec3(.95, .55, .14) * s.g * (1. - al); }
`;
export function sombraG9(THREE) { const N = 240, d = new Uint8Array(N * N * 4), h = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }, n = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let a = x - i, b = y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; }, sm = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
  // ramas: [x, b, rumbo, largo, grueso], salen del tronco hacia la cámara y se abren
  const RA = []; for (const [x, b, a, l, w] of [[-6, -10, -128, 46, 2.6], [7, -10, -58, 48, 2.8], [-14, -6, -158, 40, 2.2], [15, -6, -26, 38, 2.2]]) { const c = Math.cos(a * G), s = Math.sin(a * G); RA.push([x, b, c, s, l, w]); for (const [u, g] of [[.35, 34], [.5, -38], [.68, 30], [.8, -28]]) RA.push([x + c * l * u, b + s * l * u, Math.cos((a + g) * G), Math.sin((a + g) * G), l * (1.05 - u) * .7, w * .5]); }
  const LU = [[-5, -14, 9, .5], [5, -14, 9, .5], [-22, -17, 9, .45], [25, -19, 9, .45], [-36, -30, 9, .5], [36, -32, 9, .5], [-27, -55, 8, .4], [26, -56, 8, .4], [-9, -36, 6, .22], [8, -39, 6, .22]];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / 2 - 60, b = j / 2 - 80; let k = .34 + .5 * sm(.46, .64, n(x * .13 + 3, b * .13) * .62 + n(x * .36, b * .36 + 9) * .38); k = Math.max(k, .8 * Math.exp(-((x + 1) ** 2 / 190 + (b + 37) ** 2 / 90))); let s = 1; for (const [X, B, c, e, l, w] of RA) { const p = (x - X) * c + (b - B) * e, v = Math.abs((b - B) * c - (x - X) * e + Math.sin(p * .3) * .8); if (p > 0 && p < l) s = Math.min(s, .52 + .48 * sm(w * (1 - .7 * p / l) * .55, w * (1 - .7 * p / l) + .5, v)); } k *= s; let g = 0; for (const [X, B, r, f] of LU) { const q = Math.hypot(x - X, b - B) / r; if (q < 1) g += f * (1 - q) ** 2; } const o = (j * N + i) * 4; d[o] = Math.min(255, k * 255); d[o + 1] = Math.min(255, g * 255); d[o + 3] = 255; }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
// uHu: los cuatro rotos del piso [x, b, radio del hueco, alto del piso]; uGi: hasta dónde corren sus grietas
export const ROTV9 = { uHu: { value: Array.from({ length: 4 }, () => [0, 0, 0, -50]).flat() }, uGi: { value: [0, 0, 0, 0] } };
const PINTA = `uniform vec4 uHu[4]; uniform float uGi[4];
precision mediump sampler2DArray; uniform sampler2DArray uTex; uniform highp sampler2D uMap, uPal; uniform vec4 uMa; uniform float uT, uFl; varying vec3 vA9, vW9; float amb9 = 0.;
float h9(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n9(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h9(i), h9(i + vec2(1, 0)), f.x), mix(h9(i + vec2(0, 1)), h9(i + vec2(1, 1)), f.x), f.y); }
// lo que se quebró: x oscurece, y brilla; en el hueco no hay piso
vec2 roto9(){ vec2 o = vec2(1., 0.); for (int i = 0; i < 4; i++) { float R = uGi[i]; if (R < .1 || abs(vW9.y - uHu[i].w) > .6) continue; vec2 p = (floor(vec2(vW9.x, -vW9.z) * 16.) + .5) / 16. - uHu[i].xy; float d = length(p); if (d > R + 1.) continue; vec2 u = p / max(d, .01); float h = uHu[i].z, a = atan(p.y, p.x), bo = h * (.86 + .3 * n9(u * 2.6 + float(i) * 7.)); if (d < bo) discard; if (h > .1 && d < bo + .3) o.x = min(o.x, .3); else if (h > .1 && d < bo + 1.6) o.x = min(o.x, .62 + .2 * n9(p * 3.));
  float s = (a + .5 * (n9(vec2(d * .42, 3.)) - .5) + .22 * (n9(vec2(d * 1.5, 9.)) - .5)) * 1.7507, k = floor(s), la = R * (.55 + .45 * h9(vec2(mod(k, 11.), 5. + float(i)))), w = .46 * (1. - d / la), c = abs(fract(s) - .5 + .3 * (h9(vec2(mod(k, 11.), 2.)) - .5)) * d / 1.7507;
  if (d < la) { if (c < w) o = vec2(.16, c < w * .34 ? 1.5 * (1. - d / la) : o.y); else if (c < w + .14) o.x = min(o.x, .55); }
  float r2 = abs(d - R * .52 - 1.3 * (n9(u * 4. + 2.) - .5)); if (r2 < .09 && n9(u * 5.) > .46) o.x = min(o.x, .25); } return o; }
vec3 pinta9(vec3 A){ if (A.z > 8.5) { ivec2 px = ivec2(floor((A.xy - uMa.xy) * uMa.z)); ivec2 sz = textureSize(uMap, 0); if (px.x < 0 || px.y < 0 || px.x >= sz.x || px.y >= sz.y) discard; int n = int(texelFetch(uMap, px, 0).r * 255. + .5); vec4 P = texelFetch(uPal, ivec2(n, 0), 0) * 2.55; float la = texelFetch(uPal, ivec2(n, 1), 0).r * 255.; amb9 = P.a * (.8 + .2 * sin(uT * 1.7 + A.x * .5 + A.y * .35)); vec2 ce = floor(A.xy), f9 = A.xy - ce; if (la < 2.5 || la > 9.5 && la < 11.5) { float ho = floor(h9(ce) * 8.); if (mod(ho, 2.) > .5) f9.x = 1. - f9.x; if (mod(floor(ho / 2.), 2.) > .5) f9.y = 1. - f9.y; if (ho > 3.5) f9 = f9.yx; } return textureGrad(uTex, vec3(f9, floor(la + .5)), dFdx(A.xy) * .7, dFdy(A.xy) * .7).rgb * P.rgb * (.95 + .1 * h9(ce + 7.)); }
 vec2 q = (floor(A.xy * 8.) + .5) / 8., uv = A.yx; float L = 8., br = 1., lod = log2(max(1., 16. * max(length(dFdx(A.xy)), length(dFdy(A.xy)))));
  { float z = q.x + .6 * sin(q.y * .22 + q.x * .1), f = fract(z / 2.2); br = f < .14 ? .5 : .8 + .2 * f; if (n9(floor(q) * vec2(.3, .16)) > .7) { L = 10.; br = .8; } } // corteza
  vec3 c = textureLod(uTex, vec3(uv, L), max(0., lod - .4)).rgb * br; return c; }`;
export function dibuja9(THREE, tex, T0, M9) { const D = () => ({ P: [], U: [], I: [] }), g = new THREE.Group(), mt = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  mt.onBeforeCompile = s => { Object.assign(s.uniforms, ROTV9, { uTex: { value: tex }, uMap: { value: M9.mapa }, uPal: { value: M9.pal }, uSo: { value: M9.sombra }, uMa: { value: M9.sitio }, uT: T0.t, uFl: T0.flama }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 a9; varying vec3 vA9, vW9;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA9 = a9; vW9 = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + SOMG9 + PINTA).replace('#include <color_fragment>', '#include <color_fragment>\nvec2 ro9 = roto9(); diffuseColor.rgb *= pinta9(vA9) * ro9.x; amb9 *= step(.9, ro9.x);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * amb9 + vec3(1., .52, .1) * ro9.y; amb9 += ro9.y;').replace('#include <opaque_fragment>', 'outgoingLight *= max(som9(vec3(vW9.x, -vW9.z, vW9.y)), vec3(step(.05, amb9)));\n#include <opaque_fragment>'); };
  const sube = (d, n, sombra = true) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(d.P, 3)); q.setAttribute('a9', new THREE.Float32BufferAttribute(d.U, 3)); q.setIndex(d.I); q.computeVertexNormals(); const m = new THREE.Mesh(q, mt); m.name = n; m.receiveShadow = sombra; g.add(m); return m; };
  const pi2 = Math.PI * 2, T = TR, P2 = (a, r, y, u, v) => { const [x, b] = pol(a, r); return [x, y, b, u, v]; };
  // cada piso tiene su pedazo en el mapa (M9.sitios: esquina en metros). uv = metros dentro del mapa
  const SI = M9.sitios, en = (n, x, b) => { const q = SI[n]; return [q[0] + x - q[2], q[1] + b - q[3]]; }, falda = (d, n, y0, f) => tela(d, n, 1, 5, (i, j) => { const [x, y, b, l] = f(i); return [x, j ? y : y0 === null ? y - 3 : y0, b, l, j ? 3 : 0]; });
  { const d = D(), [x0, x1, b0, b1] = M9.caja, R = (a, b, c, e, f) => tela(d, 1, 1, 9, (i, j) => { const x = a + (b - a) * i, q = c + (e - c) * j; return [x, f, q, ...en('claro', x, q)]; }); R(x0, x1, b0, -3, 0);
    sube(d, 'claro'); }
  return { g, mt, quita() { g.parent?.remove(g); g.traverse(o => o.geometry?.dispose()); mt.dispose(); } }; }

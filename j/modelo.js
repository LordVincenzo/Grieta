// Carga y dibuja los modelos de cubitos con la luz ya calculada en cada cara.
import * as THREE from './three.module.js';
export const LUZ = { key: new THREE.Vector3(-.5, .8, .75).normalize(), kc: new THREE.Vector3(1.75, 1.6, 1.42), rim: new THREE.Vector3(.75, .35, -.75).normalize(), rc: new THREE.Vector3(1, 1, 1), cie: new THREE.Vector3(.36, .37, .5), sue: new THREE.Vector3(.11, .08, .15), cam: new THREE.Vector3() };
export const MAXH = 40;
const quad = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; })();
const VS = `precision highp float; attribute vec4 a, b, c; uniform mat4 H[${MAXH}]; uniform vec3 org; uniform float esc, dis, bajo, nocapa; uniform vec4 tin, tela; uniform sampler2D pal;
varying vec3 vN, vG, vP, vC, vA; varying vec4 vL; varying vec2 vU; varying float vE, vM, vY;
float h1(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main(){ float r3 = a.w, d = mod(r3, 8.), ou = floor(r3 / 8.), ov = mod(c.w, 32.), ri = floor(c.w / 32.); vec3 n = d < .5 ? vec3(1,0,0) : d < 1.5 ? vec3(-1,0,0) : d < 2.5 ? vec3(0,1,0) : d < 3.5 ? vec3(0,-1,0) : d < 4.5 ? vec3(0,0,1) : vec3(0,0,-1);
 vec3 u = abs(n.y) > .5 ? vec3(1,0,0) : vec3(0,1,0), v = cross(n, u); vec3 p = (org + a.xyz + .5 + n * .5 + u * position.x + v * position.y) / esc;
 vec3 dn = vec3(0.); if (tela.y > 0. && b.y > 14.5 && b.y < 16.5) { float s9 = clamp(63. - p.y, 0., 60.), k9 = pow(s9 / 57., 1.15), f1 = s9 * .15 + p.x * .055 - tela.x, f2 = s9 * .07 - p.x * .2 - tela.x * .63; float A = tela.y * k9; p.z -= A * (.75 + sin(f1) + .45 * sin(f2)); p.x += A * (.4 * sin(f1 * .7 + 1.) + tela.z); p.y += A * .16 * (1. + cos(f1)); dn = vec3(-A * .09 * cos(f2), -A * .15 * cos(f1), 0.); }
 vec2 o = vec2(ou, ov) / 15.5 - 1.; vec3 s = vec3(o, 1. - abs(o.x) - abs(o.y)); if (s.z < 0.) s.xy = (1. - abs(s.yx)) * vec2(s.x >= 0. ? 1. : -1., s.y >= 0. ? 1. : -1.); s = normalize(s); s = normalize(s + vec3(dn.x, dn.y, 0.) * 1.6 * abs(s.z)); n = normalize(n + dn * 1.6 * abs(n.z));
 mat4 B = H[int(b.y + .5)]; mat3 R = mat3(modelMatrix) * mat3(B); vG = normalize(R * n); vN = normalize(R * (n * .55 + s * .45)); vec4 wl = B * vec4(p, 1.), w = modelMatrix * wl; vP = w.xyz; vY = wl.y;
 vec4 q = texture2D(pal, vec2((b.x + .5) / 256., .25)); vE = q.w; vM = texture2D(pal, vec2((b.x + .5) / 256., .75)).x; vC = q.rgb * (vE > 0. ? 1. : .9 + .2 * h1(a.xyz));
 if (tin.w > .5) { float hu = floor(b.y + .5), L = dot(q.rgb, vec3(.3, .55, .15)), mx = max(q.r, max(q.g, q.b)), sa = mx > 0. ? (mx - min(q.r, min(q.g, q.b))) / mx : 0.; bool piel = q.r > .5 && sa > .5 && sa < .78 && q.r > q.g * 1.35 && q.g > q.b * 1.2, oro = vM > .5 && sa > .5 && q.r > q.b * 2.; if (hu != 1. && hu != 8. && vE < .05 && !piel && !oro) { bool cuero = vM < .5 && sa > .5 && q.r > q.g * 1.3 && q.g > q.b; float k = vM > .5 ? .7 : cuero ? .62 : 1.; vec3 t = tin.rgb * (.05 + 2.1 * pow(L, .7)) * (cuero ? .55 : 1.) + vec3(.1) * L * L; vC = mix(vC, t * (.9 + .2 * h1(a.xyz)), k); } }
 vL = vec4(b.z / 255., b.w / 255., ri / 7., 0.); vA = pow(c.xyz / 255., vec3(2.2)); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * w; if (nocapa > .5 && b.y > 14.5 && b.y < 16.5) gl_Position = vec4(2., 2., 2., 1.); if (dis > 0. || bajo > -900.) { float hh = h1(floor(a.xyz / 2.) + 7.); if (hh < dis || wl.y < bajo + 24. * hh - 2.) gl_Position = vec4(2., 2., 2., 1.); } }`;
const FS = `precision highp float; varying vec3 vN, vG, vP, vC, vA; varying vec4 vL; varying vec2 vU; varying float vE, vM, vY; uniform vec3 key, kc, rim, rc, cie, sue, ojo, tinte; uniform float bri, flash, corta; uniform vec4 tono;
vec3 cielo(vec3 d){ vec3 c = mix(sue, cie, d.y * .5 + .5); return c + kc * smoothstep(.8, .95, dot(d, normalize(vec3(-.6,.5,.7)))) * 1.1 + rc * (smoothstep(.84, .96, dot(d, normalize(vec3(.9,.2,.25)))) * .9 + smoothstep(.88, .97, dot(d, normalize(vec3(-.95,-.1,.1)))) * .5); }
void main(){ if (vY < corta) discard; vec3 n = normalize(vN), v = normalize(ojo - vP); vec2 f = abs(vU); float an = max(fwidth(vU.x), fwidth(vU.y)); float bo = smoothstep(.41, .47, max(f.x, f.y)) * (1. - smoothstep(.1, .3, an)); vec3 al = vC * (1. - .2 * bo);
 vec3 l = kc * max(dot(n, key), 0.) * vL.y + rc * max(dot(n, rim), 0.) * vL.z * .9; vec3 amb = mix(sue, cie, n.y * .5 + .5) * vL.x * 1.25 + (kc * .1 + rc * .07) * vL.x; vec3 o = al * (l + amb + vA * 1.5 * bri);
 if (vM > .5) { vec3 r = reflect(-v, normalize(mix(n, vG, .25))); float oc = mix(.25, 1., vL.x); if (vM < 1.5) o = mix(o, al * 1.25 * cielo(r) * oc + al * vA * bri, .55); else o += vec3(.8,.85,1.) * (smoothstep(.86, .97, dot(r, normalize(vec3(-.5,.6,.6)))) * 1.1 + .12 * pow(1. - max(dot(n, v), 0.), 3.)); }
 if (vE > 0.) { float fa = max(dot(n, v), 0.); vec3 em = al * vE * bri * (.34 + .72 * fa * fa + .25 * max(n.y, 0.)); o = vE > .9 ? em + (vM > 1.5 ? vec3(1.5) * smoothstep(.88, .97, dot(reflect(-v, n), normalize(vec3(-.5,.6,.6)))) : vec3(0.)) : o + em; }
 o = mix(o, tono.rgb * (.12 + 2.4 * dot(o, vec3(.35, .45, .2))), tono.a); o = mix(o, tinte * 3., flash); gl_FragColor = vec4(o, 1.); }`;
const cache = new Map(), pack = new Map(), JUNTOS = /^(ala|capa|art|sable|dagas|guantes|mandoble|hacha|lanza|arco|ballesta|baston|forma)_.+_([jd])$/;
const baja = async u => { const r = await fetch(u); if (!r.ok) throw new Error('No se pudo leer ' + u); return r.json(); };
const lee = async id => { const q = /_velmora_/.test(id) ? null : JUNTOS.exec(id); if (!q) return baja(`m/${id}.json`); const k = q[1] + '_' + q[2]; if (!pack.has(k)) { const p = baja(`m/${k}.json`); pack.set(k, p); p.catch(() => pack.delete(k)); } const j = (await pack.get(k))[id]; if (!j) throw new Error('Falta ' + id); return j; };
export async function carga(id) {
  if (cache.has(id)) return cache.get(id);
  const pr = (async () => {
    const j = await lee(id);
    const bin = Uint8Array.from(atob(j.d), c => c.charCodeAt(0)); const P = new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), n = j.n;
    const A = [0, 4, 8].map(k => { const o = new Uint8Array(n * 4); for (let q = 0; q < 4; q++) { const b = (k + q) * n; for (let i = 0; i < n; i++) o[i * 4 + q] = P[b + i]; } return o; });
    const pal = new Float32Array(256 * 2 * 4); j.pal.forEach((c, i) => { for (let q = 0; q < 3; q++) pal[i * 4 + q] = Math.pow(c[q] / 255, 2.2); pal[i * 4 + 3] = c[3] / 80; pal[(256 + i) * 4] = c[4]; });
    const t = new THREE.DataTexture(pal, 256, 2, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true;
    const g = new THREE.InstancedBufferGeometry(); g.index = quad.index; g.setAttribute('position', quad.attributes.position); 'abc'.split('').forEach((k, i) => g.setAttribute(k, new THREE.InstancedBufferAttribute(A[i], 4, false))); g.instanceCount = n;
    let y0 = 1e9, y1 = -1e9; for (let i = 0; i < n; i++) { const y = P[n + i]; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return { id, n, g, pal: t, org: j.o, esc: j.s, y0: (j.o[1] + y0) / j.s, y1: (j.o[1] + y1 + 1) / j.s };
  })(); cache.set(id, pr); pr.catch(() => cache.delete(id)); return pr;
}
export class Modelo {
  constructor(D, rig = {}) { this.D = D; this.rig = rig; this.M = Array.from({ length: MAXH }, () => new THREE.Matrix4()); this.raiz = new THREE.Matrix4();
    this.mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { H: { value: this.M }, org: { value: new THREE.Vector3(...D.org) }, esc: { value: D.esc }, pal: { value: D.pal }, key: { value: LUZ.key }, kc: { value: LUZ.kc }, rim: { value: LUZ.rim }, rc: { value: LUZ.rc }, cie: { value: LUZ.cie }, sue: { value: LUZ.sue }, ojo: { value: LUZ.cam }, bri: { value: 1 }, flash: { value: 0 }, tono: { value: new THREE.Vector4(0, 0, 0, 0) }, dis: { value: 0 }, nocapa: { value: 0 }, tela: { value: new THREE.Vector4(0, 0, 0, 0) }, tin: { value: new THREE.Vector4(0, 0, 0, 0) }, bajo: { value: -999 }, corta: { value: -999 }, tinte: { value: new THREE.Vector3(1, 1, 1) } } });
    this.malla = new THREE.Mesh(D.g, this.mat); this.malla.frustumCulled = false; if (Modelo.sombra) { this.malla.castShadow = true; this.malla.customDepthMaterial = new THREE.ShaderMaterial({ uniforms: this.mat.uniforms, vertexShader: VS, fragmentShader: 'precision highp float; varying float vY; uniform float corta; void main(){ if (vY < corta) discard; gl_FragColor = vec4(gl_FragCoord.z, 0., 0., 1.); }', side: 2 }); } this.orden = []; const pon = i => { if (this.orden.includes(i)) return; if (rig[i][1] != null) pon(rig[i][1]); this.orden.push(i); }; Object.keys(rig).forEach(i => pon(+i)); }
  // pose: {raiz:{p,r}, [hueso]:{r:[x,y,z] grados, p:[x,y,z], q:Quaternion, s}}
  posa(P) { const f = (o, piv, out) => { const q = o.q || _q.setFromEuler(_e.set((o.r?.[0] || 0) * D2, (o.r?.[1] || 0) * D2, (o.r?.[2] || 0) * D2, 'YXZ')); const s = o.s ?? 1; out.compose(_v.set(piv[0] + (o.p?.[0] || 0), piv[1] + (o.p?.[1] || 0), piv[2] + (o.p?.[2] || 0)), q, _s.set(s, s, s)); return out.multiply(_t.makeTranslation(-piv[0], -piv[1], -piv[2])); };
    f(P.raiz || {}, P.raiz?.piv || [0, 0, 0], this.raiz); for (let i = 0; i < MAXH; i++) if (!this.rig[i]) this.M[i].copy(this.raiz);
    for (const i of this.orden) { const [piv, padre] = this.rig[i]; f(P[i] || {}, piv, _m); this.M[i].multiplyMatrices(padre == null ? this.raiz : this.M[padre], _m); } }
}
const D2 = Math.PI / 180, _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _t = new THREE.Matrix4(), _m = new THREE.Matrix4();

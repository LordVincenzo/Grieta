/* Por donde el cuerpo de la víbora entra al agua: anillo de espuma y ondas que van con él, la sombra del cuerpo que sigue hacia abajo, la piel mojada que se oscurece, y gotas que le escurren.
   creaAgua9(THREE, sc, { poco }) -> { moja(material), paso(dt, R, radio(i), ver), quita() }
   R: puntos del eje del cuerpo en el mundo, de la nuca hacia abajo. radio(i): grueso ahí, en metros. ver: si el cuerpo se dibuja. El agua está en y = AC9.y */
export const AC9 = { y: 0, lado: 21, gotas: 90 };
const RUI = `uniform sampler2D uR; float n2(vec2 p){ vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return texture2D(uR, (i + f + .5) / 64.).r; }
float fb(vec2 p){ return n2(p) * .55 + n2(p * 2.1 + 7.) * .3 + n2(p * 4.3 + 3.) * .15; }
float red(vec2 p){ return 1. - abs(2. * n2(p) - 1.); }
float espuma9(vec2 p, float c){ float u = mix(1.02, .12, clamp(c, 0., 1.)); return smoothstep(u, u + .1, max(red(p), .92 * red(p * 2.17 + 5.)) * .8 + .2 * n2(p * 4.6)) * step(.02, c); }
vec3 tono9(vec2 p, float l){ float g = floor((n2(p) * .55 + n2(p * 2.7 + 3.) * .45) * 4.4 + l - .5) / 3.; return mix(vec3(.13, .33, .46), vec3(.60, .80, .90), clamp(g, 0., 1.)); }
`;
export function creaAgua9(THREE, sc, { poco = 0 } = {}) {
  const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, t = { value: 0 }, raiz = new THREE.Group(); raiz.name = 'agua9v'; sc.add(raiz);
  const az = new Uint8Array(4096); { let s = 9127; for (let i = 0; i < 4096; i++) { s = s * 16807 % 2147483647; az[i] = s % 256; } } const uR = new THREE.DataTexture(az, 64, 64, THREE.RedFormat); uR.wrapS = uR.wrapT = THREE.RepeatWrapping; uR.magFilter = uR.minFilter = THREE.LinearFilter; uR.needsUpdate = true;
  /* ---- anillo, ondas y sombra: un cuadro por cada sitio donde cruza el agua (dos como mucho: al saltar sale por uno y entra por otro) ---- */
  const geo = new THREE.PlaneGeometry(AC9.lado, AC9.lado).rotateX(-Math.PI / 2), AN = [0, 1].map(() => { const u = { t, uR: { value: uR }, c: { value: new THREE.Vector4() }, ej: { value: new THREE.Vector4(1, 0, 3, 3) }, va: { value: new THREE.Vector3() }, k: { value: 0 } };
    const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: u, vertexShader: 'varying vec2 P; void main(){ vec4 w = modelMatrix * vec4(position, 1.); P = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
      // c: centro (x, z) y hacia dónde se hunde el cuerpo (x, z). ej: eje largo del corte (x, z), medio largo, medio ancho. va: velocidad (x, z) y cuánto agita
      fragmentShader: RUI + `varying vec2 P; uniform float t, k; uniform vec4 c, ej; uniform vec3 va; float corte(vec2 q){ vec2 e = vec2(dot(q, ej.xy), dot(q, vec2(-ej.y, ej.x))) / ej.zw; float l = length(e); return (l - 1.) * mix(ej.w, ej.z, l > .001 ? abs(e.x) / l : 0.); }
void main(){ vec2 p = (floor(P * 6.) + .5) / 6., q = p - c.xy; float d = corte(q), on = (fb(p * .8 + t * .35) - .5), da = d + on * 1.1;
 // estela: la espuma se queda atrás cuando el cuerpo corre
 float es = corte(q + va.xy * .32), ag = va.z;
 // el cuerpo sigue bajo el agua: mancha honda que se alarga hacia donde va y se pierde
 vec2 h = c.zw; float L = max(length(h), .01), s = clamp(dot(q, h) / (L * L), 0., 1.), so = corte(q - h * s) + on * 1.3; float ho = smoothstep(1.6, -.9, so) * (1. - s * .75); ho = max(ho, .86 * smoothstep(3.6, .2, d + on * 1.6)); ho = floor(ho * 5. + n2(p * 2.3) * .8) / 5.;
 // espuma pegada al cuerpo, calada hacia afuera
 float z = .55 + .9 * fb(p * .9 + t * .25) + ag * .45, fo = espuma9(p * 1.35 + vec2(t * .25, -t * .2), smoothstep(z * 1.6, -.6, min(da, es + .25)) * .78); fo = max(fo, step(d, .10 + .42 * n2(p * 2.1 + t * .9)));
 // ondas que se abren
 float fa = smoothstep(6.2, .8, d) * step(0., d), w = sin(d * 3.1 - t * 3.4 + on * 2.4); float on9 = smoothstep(.80, .97, w * (.55 + .5 * fa) + (n2(p * 1.9) - .5) * .7) * fa * (.55 + .3 * ag);
 float f = max(fo, on9 * .75), a = max(ho * .88, f); vec3 co = mix(vec3(.001, .010, .020), tono9(p * 1.9, fo > .5 ? .75 : .2), f / max(f + ho * (1. - f), .001));
 gl_FragColor = vec4(co, clamp(a, 0., 1.) * k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); m.frustumCulled = false; m.renderOrder = 1; m.visible = false; raiz.add(m); return { m, u, p: V(), v: V(), k: 0, hay: 0 }; });
  /* ---- gotas: resbalan por la piel, se juntan abajo y caen ---- */
  const N = poco ? AC9.gotas >> 1 : AC9.gotas, go = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xa9dbe6, transparent: true, opacity: .85 }), N), G = Array.from({ length: N }, (_, i) => ({ e: 0, t: -i * .05, s: 0, a: 0, p: V(), v: V(), g: .1 })), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = V(), AB = V(0, -1, 0), T = V(), A = V(), B = V(), UP = V(0, 1, 0); go.frustumCulled = false; go.visible = false; raiz.add(go);
  const eje = (R, s, p) => { const i = Math.min(R.length - 2, Math.floor(s)); p.lerpVectors(R[i], R[i + 1], s - i); T.subVectors(R[i + 1], R[i]).normalize(); A.copy(AB).addScaledVector(T, -AB.dot(T)); if (A.lengthSq() < .02) A.set(1, 0, 0).addScaledVector(T, -T.x); A.normalize(); B.crossVectors(T, A); return i; };
  let ult = 0, sube = 0; const nuca = V();
  return { raiz, t,
    /* la piel: se oscurece al acercarse al agua, queda mojada, y la espuma le trepa un poco */
    moja(mat) { if (mat.userData.moja9) return; mat.userData.moja9 = 1; mat.uniforms.uR = { value: uR }; mat.uniforms.tA = t; mat.fragmentShader = mat.fragmentShader.replace('void main(){', 'uniform float tA; ' + RUI + 'void main(){').replace(/gl_FragColor\s*=\s*vec4\(\s*o\s*,\s*1\.\s*\)\s*;/, `{ vec3 q9 = (floor(vP * 6.) + .5) / 6.; q9.y -= ${AC9.y.toFixed(2)}; float an9 = q9.x * .9 + q9.z * .7, no9 = n2(vec2(an9, tA * .5)) * .7 + n2(vec2(an9 * 2.7, tA * .8 + 9.)) * .3, h9 = q9.y - no9 * 1.1, mo = smoothstep(3.6, .5, h9);
 o = mix(o, o * vec3(.07, .18, .25) + vec3(.0, .010, .018), mo); float hi9 = smoothstep(.80, .93, n2(vec2(an9 * 2.2, q9.y * .35 + tA * 1.6))) * smoothstep(5.5, 1., q9.y); o += vec3(.10, .24, .28) * hi9; float fo9 = step(q9.y, .18 + .75 * no9 * no9); o = mix(o, tono9(vec2(an9, q9.y * 1.4) * 1.9, .7), fo9 * .95); }
gl_FragColor = vec4(o, 1.);`); mat.needsUpdate = true; },
    paso(dt, R, radio, ver) { t.value += dt; dt = Math.min(dt, .05); const y = AC9.y, C = []; if (ver) for (let i = 0; i + 1 < R.length && C.length < 2; i++) { const a = R[i].y - y, b = R[i + 1].y - y; if (a > 0 !== b > 0) C.push([i, a / (a - b), a > 0]); }
      if (ver && R[0]) { const v = dt > 0 ? (R[0].y - nuca.y) / dt : 0; sube += (cl(v * .25, 0, 1) - sube) * (1 - Math.exp(-6 * dt)); nuca.copy(R[0]); }
      AN.forEach((n, j) => { const c = C[j]; n.k += ((c ? 1 : 0) - n.k) * (1 - Math.exp(-(c ? 9 : 3) * dt)); n.m.visible = n.k > .02; n.u.k.value = n.k; if (!c) { n.hay = 0; return; } const [i, f, baja] = c, a = R[i], b = R[i + 1], r = radio(i + f), x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f, l = a.distanceTo(b) || 1, hx = (b.x - a.x) * (baja ? 1 : -1), hz = (b.z - a.z) * (baja ? 1 : -1), h = Math.hypot(hx, hz), se = Math.max(.42, Math.abs(b.y - a.y) / l);
        if (n.hay && dt > 0) { const q = 1 - Math.exp(-5 * dt); n.v.x += (cl((x - n.p.x) / dt, -9, 9) - n.v.x) * q; n.v.z += (cl((z - n.p.z) / dt, -9, 9) - n.v.z) * q; } else n.v.set(0, 0, 0); n.p.set(x, y, z); n.hay = 1; n.m.position.set(x, y + .03, z); const ux = h > .01 ? hx / h : 1, uz = h > .01 ? hz / h : 0, lar = Math.min(4.5, 1.6 + h / l * 5);
        n.u.c.value.set(x, z, ux * lar * (h > .01 ? 1 : 0), uz * lar * (h > .01 ? 1 : 0)); n.u.ej.value.set(ux, uz, r / se, r); n.u.va.value.set(n.v.x, n.v.z, cl(Math.hypot(n.v.x, n.v.z) * .16 + sube * .6)); });
      go.visible = !!ver || G.some(g => g.e === 2); if (!go.visible) return; const fin = C[0] ? C[0][0] + C[0][1] : 0;
      for (let i = 0; i < N; i++) { const g = G[i]; g.t += dt; if (g.e === 0) { if (g.t > 0 && ver && fin > .6) { g.e = 1; g.s = Math.random() * (fin - .3); g.a = (Math.random() - .5) * 3.6; g.g = .12 + Math.random() * .15; g.t = 0; g.l = .25 + Math.random() * .9; } }
        if (g.e === 1) { if (!ver || g.s >= R.length - 1) { g.e = 0; g.t = -.3; } else { eje(R, g.s, g.p); const cae = Math.abs(T.y); g.s += dt * (T.y < 0 ? 1 : -1) * cae * 1.9; if (g.s < 0) g.s = 0; g.a *= Math.exp(-dt * 2.6 * (1 - cae)); const r = radio(g.s) + .06; g.p.addScaledVector(A, Math.cos(g.a) * r).addScaledVector(B, Math.sin(g.a) * r); if (g.t > g.l && (cae < .8 || g.t > g.l + .9)) { g.e = 2; g.v.set((Math.random() - .5) * .5, -.4, (Math.random() - .5) * .5); } } }
        if (g.e === 2) { g.v.y -= 15 * dt; g.p.addScaledVector(g.v, dt); }
        if (g.e && g.p.y < y) { g.e = 0; g.t = -(.05 + Math.random() * (.9 - .8 * sube)); }
        if (!g.e) M.makeScale(0, 0, 0); else M.compose(g.p, Q, S.set(g.g, g.g * (g.e === 2 ? 1 + Math.min(2.2, -g.v.y * .22) : 1.7), g.g)); go.setMatrixAt(i, M); } go.instanceMatrix.needsUpdate = true; },
    quita() { sc.remove(raiz); geo.dispose(); uR.dispose(); for (const n of AN) n.m.material.dispose(); go.geometry.dispose(); go.material.dispose(); go.dispose(); } };
}

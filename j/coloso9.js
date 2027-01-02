// Golpes de las manos gigantes de Vórago (Arte): palmada, barrida, mordisco, herida en la mano y niebla del borde. Solo se ve: no toca daño, avisos ni la altura del piso.
// Lo suyo es el hueco y el polvo que se queda; ni estrella en el piso ni piel rajada, que son de Raigón. Nada en rojo.
const S = Math.sin, C = Math.cos, PI = Math.PI, hy = Math.hypot;
/* ---------- huellas con fondo para rotos9.js: 3 mano abierta, 4 mordisco, 5 cuatro dedos que arrastran (a lo largo de x), 9 la cara de frente (barbilla hacia +z), 10 cuatro yemas. q(x, y, w, p): pinta un punto hondo; van de 0 a T ---------- */
export function hondoCO9(tipo, n, T, q, az) {
  const H = T / 2, tr = (x0, y0, x1, y1, w0, w1, p) => { const l = hy(x1 - x0, y1 - y0), m = Math.ceil(l); for (let i = 0; i <= m; i++) { const k = i / m; q(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, w0 + (w1 - w0) * k, p); } };
  if (tipo === 3) { // palma ancha atrás y cinco dedos de tres falanges; entre falange y falange queda piso
    const D = [[-1.28, .66, 7.5], [-.44, .96, 6.6], [-.13, 1.03, 7], [.19, .98, 6.6], [.52, .85, 5.8]], px = H, py = H * .66;
    for (let i = 0; i < 260; i++) { const a = az(6.28), r = Math.sqrt(az(1)); q(px + S(a) * r * 17, py + C(a) * r * 13, 9, .8 + .2 * S(a * 3)); }
    for (const [a0, l, w] of D) { const a = a0 + az(.05, -.05), L = H * 1.2 * l, b0 = a < -1 ? 13 : 20; let x = px + S(a) * b0, y = py + C(a) * b0, g = a; for (let f = 0; f < 3; f++) { const s = (L - b0) * [.4, .32, .28][f], X = x + S(g) * s, Y = y + C(g) * s; tr(x + S(g) * 3, y + C(g) * 3, X - S(g) * 2, Y - C(g) * 2, w * (1 - f * .14), w * (.92 - f * .14), 1); if (f === 2) tr(X, Y, X + S(g) * 7, Y + C(g) * 7, w * .42, 1, 1); x = X; y = Y; g *= .9; } }
  } else if (tipo === 4) { // hueco de bordes mordidos: cuatro dientes de un lado, el pulgar del otro
    for (let i = 0; i < 620; i++) { const a = az(6.28), r = Math.sqrt(az(1)) * H * .56; q(H + S(a) * r, H + C(a) * r, 8, 1); }
    for (let i = 0; i < 4; i++) { const a = (i - 1.5) * .5 + n * .1; q(H + S(a) * H * .68, H + C(a) * H * .68, 11.5, 1); tr(H + S(a) * H * .7, H + C(a) * H * .7, H + S(a) * H * .93, H + C(a) * H * .93, 7, 1.5, .9); } q(H, H * .36, 15, 1);
    for (let i = 0; i < 9; i++) { const a = az(6.28); q(H + S(a) * H * .7, H + C(a) * H * .7, az(9, 5), .6); }
  } else if (tipo === 9) { // máscara: contorno hundido, cejas y cuencas muy hondas; las mejillas quedan altas
    const el = (cx, cy, rx, ry, w, p, m) => { for (let i = 0; i < m; i++) { const a = az(6.28), r = Math.sqrt(az(1)); q(cx + S(a) * r * rx, cy + C(a) * r * ry, w, p); } };
    for (let a = 0; a < 6.28; a += .02) { const k = C(a), r = 1 - .16 * Math.max(0, k) * Math.abs(S(a)), w = H * .68 * (k > 0 ? 1 - .28 * k : 1); q(H + S(a) * w * r, H + k * H * .9, 5 + 1.6 * S(a * 7 + n), .62); q(H + S(a) * w * .86, H + k * H * .78, 4, .34); }
    for (const l of [-1, 1]) { el(H + l * 22, H - 9, 11, 7.5, 6, 1, 170); tr(H + l * 8, H - 21, H + l * 38, H - 29, 4, 2, .7); tr(H + l * 9, H + 4, H + l * 13, H + 16, 2.6, 1.4, .55); }
    el(H, H + 9, 3.5, 10, 4, .8, 60); for (let i = -4; i <= 4; i++) tr(H + i * 6, H + 27 + i * i * .22, H + i * 6.4, H + 38 - i * i * .35, 2.9, 1.8, .9);
  } else if (tipo === 10) { for (let d = 0; d < 4; d++) { const x = H + (d - 1.5) * 27, y = H + [6, -10, -6, 8][d] + n * 3; for (let i = 0; i < 26; i++) { const a = az(6.28), r = az(5); q(x + S(a) * r, y + C(a) * r * 1.5, 6, 1); } tr(x, y, x, y + 22, 5, 1, .6); }
  } else for (let d = 0; d < 4; d++) { const y0 = H + (d - 1.5) * 27, w = [7.5, 9.5, 9, 7][d], i0 = [10, 3, 5, 14][d]; for (let x = i0; x < T - 2; x++) { const k = (x - i0) / (T - i0), e = Math.min(1, k * 9) * Math.min(1, (1 - k) * 6 + .15); q(x, y0 + S(x * .09 + d) * 2.2 + S(x * .31 + d * 2) * .9, w * e * (.86 + .2 * S(x * .5 + d)), .72 + .28 * S(x * .21 + d * 1.7)); } }
}
/* ---------- piezas: astilla de hueso con tuétano morado, y nube que no se corta contra el piso ---------- */
export function catCO9(a, p, { h3, ru }) {
  const v = p ? .1 : .07;
  for (const n of [0, 1, 2]) a('hueso', [-.28, -.1, -.28, .28, 1.05 + n * .14, .28], v, (x, y, z) => { const L = .95 + n * .16, k = y / L; if (k < 0 || k > 1) return null; const gx = .16 * S(k * 2.6 + n), R = .2 * (1 - k) ** .7 * (1 + .25 * S(y * 9 + n * 2)) + .02, X = x - gx, r = hy(X, z * (1.25 + n * .2)); if (r > R) return null; if (k < .2 && r < R * .55) return [0x7a3cf0, 1.3, 2]; return [k < .1 ? 0xb8a2d8 : ru(x * 6, y * 3, z * 6) > .62 ? 0xd9cfe2 : 0xfaf4ea, 0, 2, .45]; }, 46);
}
export function creaCO9(K) {
  const { THREE, G, sc, fx, poco, az, clamp, smooth, TEM, col, firme, salta, esquirlas, losa, grieta, vivo, gr, arma } = K;
  const PO = [0xb4a8d6, 0x9488bc, 0xcfc6e6], MO = [0xa64dff, 0x6a2be0, 0xd6b4ff, 0x8a5cff], tar = [], mor = [], taj = [], cu = c => new THREE.Color(c), co = PO.map(cu); let ori = null, nie = 0, nm = 0, acu = 0, vivas = 0;
  // en: dentro de t segundos. Con esto la barrida suelta lo suyo a su paso
  const en = (t, f) => tar.push({ t, f }), mota = (x, y, z, v, o = {}) => fx.parte(x, y, z, MO[Math.floor(az(4))], { vx: v[0], vy: v[1], vz: v[2], g: 0, tam: az(.17, .07), vida: az(.9, .45), luz: 1, roce: 1.2, ...o });
  /* polvo pesado: sale parejo, frena, y se queda flotando bajito hasta deshacerse. Nunca más alto que la cintura */
  const nube = (x, y, z, a, v, s, d, o = {}) => { const A = co[Math.floor(az(3))].clone().multiplyScalar(az(1.05, .8)), al = o.al ?? 1; vivas++; vivo(gr('nub')[0], { x, y, z, s: .01, sy: o.sy ?? .62, ry: az(6.28), rx: az(.25, -.25), A }, (q, dt) => { const u = q.t / d; if (u >= 1) { vivas--; return false; } const f = Math.exp(-2.6 * q.t); q.x += S(a) * (v * f + .16) * dt; q.z += C(a) * (v * f + .16) * dt; q.y += (o.vy ?? .5) * (f + .22) * dt; q.ry += dt * .35; q.s = s * (.3 + .7 * (1 - (1 - clamp(q.t * 2.6)) ** 3) + .25 * u); q.d = Math.max(1 - al, clamp((u - .28) / .72) ** 1.2); return true; }); };
  const anillo = (x, z, r, n, v, s, d) => { const g = az(6.28); for (let i = 0; i < n; i++) { const a = g + i / n * 2 * PI, X = x + S(a) * r, Z = z + C(a) * r, y = firme(X, Z); if (y !== null) nube(X, y + .18, Z, a, v, s * az(1.15, .85), d * az(1.1, .85)); } };
  /* ---------- tajo de vacío: se abre de un tirón donde le pegas, se ve la noche por dentro y se cierra ---------- */
  const gT = new THREE.PlaneGeometry(2, 2), FT = `uniform float k, n, t; varying vec2 u; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec2 p = (floor(u * 17.) + .5) / 17.; float a = p.y + .0, w = (1. - a * a) * (.05 + .17 * k) * (.75 + .5 * h(vec2(floor(p.y * 17.), n))) , x = p.x + .07 * (abs(fract(a * 2.2 + n) - .5) * 4. - 1.), d = abs(x) / max(w, .001); if (abs(a) > .2 + .8 * k || d > 1.5) discard; float e = h(p * 37. + floor(t * 12.)); if (d > 1.) { if (e > .55) discard; gl_FragColor = vec4(vec3(.62, .22, 2.1) * (1.6 - .6 * d), 1.); return; }
 vec3 c = d > .68 ? vec3(1.9, 1.5, 2.6) : d > .42 ? vec3(.75, .2, 2.3) : vec3(.02, .0, .06) + step(.93, e) * vec3(1.6, 1.2, 2.4); gl_FragColor = vec4(c, 1.); }`;
  const tajM9 = r => new THREE.ShaderMaterial({ uniforms: { k: { value: 0 }, n: { value: az(9) }, t: G.t, gi: { value: az(.9, -.9) + (az() < .5 ? .6 : -.6) }, r: { value: r } }, vertexShader: 'uniform float gi, r; varying vec2 u; void main(){ u = uv * 2. - 1.; float c = cos(gi), s = sin(gi); vec2 q = mat2(c, s, -s, c) * position.xy * r; vec4 v = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.); v.xy += q; v.z += 1.1; gl_Position = projectionMatrix * v; }', fragmentShader: FT, transparent: true, depthWrite: false });
  const tajo = (x, y, z, r, d) => { const m = new THREE.Mesh(gT, tajM9(r)); m.position.set(x, y, z); m.frustumCulled = false; m.renderOrder = 6; sc.add(m); taj.push({ m, t: 0, d }); if (taj.length > 5) { const q = taj.shift(); sc.remove(q.m); q.m.material.dispose(); } };
  const api = {
    tajo9m: () => new THREE.Mesh(gT, tajM9(.01)),
    /* la mano aplasta. yaw: a dónde apuntan los dedos; sin él, hacia la cámara */
    palmada9(x, z, r = 4.6, yaw = PI / 4) {
      arma('vorago'); const y = firme(x, z); if (y === null) return; const p = poco(), c = col(x, z, TEM.vorago), R = r * 1.12, g = grieta(x, z, R, R, yaw, 3, TEM.vorago, { hon: .85, abre: .1, dur: 6.5 }); if (g) g.luz = .55;
      const n = p ? 8 : 15; for (let i = 0; i < n; i++) { const a = yaw + (i + az(.3, -.3)) / n * 2 * PI, d = r * az(1.04, .9); losa(x + S(a) * d, z + C(a) * d, a, az(1.35, .8) * (.6 + r * .1), TEM.vorago, { esp: .03 + d * .01, in: az(.7, .3), al: az(.3, .12), dur: az(4.5, 2.8) }); }
      anillo(x, z, r * .62, p ? 13 : 26, r * 2.7, 1.5 + r * .1, 2.9); anillo(x, z, r * .25, p ? 5 : 9, r * 1.1, 1.3, 2.3);
      esquirlas(x, y, z, p ? 9 : 18, 4 + r, c, { r: r * .8, vy: 8, s: .75, vida: 2.2 }); for (let i = 0; i < (p ? 10 : 26); i++) { const a = az(6.28), d = r * az(.9, .1); mota(x + S(a) * d, .2, z + C(a) * d, [0, az(3.4, 1.2), 0], { vida: az(1.5, .7) }); }
      fx.destello(x, 1.6, z, 0xb48cff, 46, .35); return g; },
    /* lo que deja la mano al barrer: los cuatro surcos se abren a su paso, de (x0, z0) a (x1, z1) en dur segundos */
    surco9(x0, z0, x1, z1, ancho = 3, dur = .8) {
      arma('vorago'); const dx = x1 - x0, dz = z1 - z0, L = hy(dx, dz) || 1, A = Math.atan2(dx, dz), p = poco(), g = grieta((x0 + x1) / 2, (z0 + z1) / 2, L / 2, ancho * .62, Math.atan2(-dz, dx), 5, TEM.vorago, { hon: .6, abre: dur, dur: dur + 4.2 }); if (g) { g.luz = .5; g.max = 1.08; }
      const n = Math.max(3, Math.round(L / (p ? 1.9 : 1))); for (let i = 0; i < n; i++) { const k = (i + .5) / n, X = x0 + dx * k, Z = z0 + dz * k; en(k * dur, () => { const y = firme(X, Z); if (y === null) return; for (const l of i % 2 && p ? [1] : [-1, 1]) { const a = A + l * 1.15, w = ancho * .5; nube(X + S(A + l * PI / 2) * w, y + .18, Z + C(A + l * PI / 2) * w, a, az(3.4, 2.4), az(1.5, 1.1), az(2.5, 1.8)); }
        const l = i % 2 ? 1 : -1, P = A + l * PI / 2; if (i % (p ? 3 : 2) === 0) losa(X + S(P) * ancho * .6, Z + C(P) * ancho * .6, P, az(1.2, .75), TEM.vorago, { in: az(.9, .5), al: .18, dur: az(3.4, 2.2) }); salta('troz', X + S(P) * ancho * .3, y + .2, Z + C(P) * ancho * .3, A + l * az(.8, .2), az(8, 4), az(6, 3), az(.8, .4), col(X, Z, TEM.vorago)); if (i % 2) mota(X, .2, Z, [0, az(3, 1), 0]); }); } return g; },
    /* hueco donde arrancó el pedazo de suelo: se queda toda la pelea (los cinco últimos) */
    mordisco9(x, z, r = 2.6, yaw = PI / 4) {
      arma('vorago'); const y = firme(x, z); if (y === null) return; const p = poco(), c = col(x, z, TEM.vorago), g = grieta(x, z, r * 1.25, r * 1.25, yaw, 4, TEM.vorago, { hon: 1.5, abre: .14, dur: 1e9 }); if (!g) return; g.luz = .9; g.fija = 1; mor.push(g); if (mor.length > 5) { const v = mor.shift(); v.dur = v.t + .9; }
      const n = p ? 6 : 11; for (let i = 0; i < n; i++) { const a = az(.4) + i / n * 2 * PI; losa(x + S(a) * r, z + C(a) * r, a, az(1.15, .7), TEM.vorago, { in: -az(.5, .2), al: .05, esp: .05, dur: az(5, 3.4) }); }
      esquirlas(x, y + .3, z, p ? 10 : 20, 3.4, c, { r: r * .8, vy: 11, s: 1, vida: 2.4 }); anillo(x, z, r * .9, p ? 9 : 16, r * 1.5, 1.35, 2.4); for (let i = 0; i < (p ? 10 : 24); i++) { const a = az(6.28), d = r * az(.8); mota(x + S(a) * d, -.3, z + C(a) * d, [S(a) * .4, az(4.6, 1.6), C(a) * .4], { vida: az(1.6, .8) }); } return g; },
    /* aplauso: las palmas chocan en (x, z). yaw: la línea por donde vinieron las manos. El aire sale prensado por los dos lados libres y el piso queda corrido hacia la junta */
    aplauso9(x, z, yaw, l = 6) {
      arma('vorago'); const y = firme(x, z), p = poco(); if (y === null) return; const q = yaw + PI / 2;
      for (const s of [-1, 1]) { const A = q + (s < 0 ? PI : 0), n = p ? 6 : 12; for (let i = 0; i < n; i++) { const k = i / n, a = A + az(.38, -.38) * (1 + k * .6); nube(x + S(A) * (.6 + k * 1.6), y + .25, z + C(A) * (.6 + k * 1.6), a, l * az(3.2, 2.1) * (1 - k * .35), az(1.7, 1.15), az(2.1, 1.4), { sy: .75 }); }
        for (let i = 0; i < (p ? 3 : 5); i++) { const d = (i + .6) * l / (p ? 3.4 : 5.4); for (const w of [-1, 1]) { const P = yaw + (w < 0 ? PI : 0); losa(x + S(A) * d + S(P) * (1.5 + d * .12), z + C(A) * d + C(P) * (1.5 + d * .12), P, az(1.35, .95) * (1 - d / l * .35), TEM.vorago, { in: az(1.05, .7), al: .32 * (1 - d / l * .5), esp: d * .012, dur: az(3.2, 2.2) }); } }
        for (let i = 0; i < (p ? 7 : 16); i++) { const a = A + az(.3, -.3), v = az(17, 7); mota(x, y + az(2.4, .3), z, [S(a) * v, az(2.5, -.5), C(a) * v], { roce: 2.4, vida: az(.9, .45), tam: az(.22, .1) }); } }
      fx.destello(x, 2.4, z, 0xb48cff, 60, .28); },
    /* cae de cara: la máscara queda estampada en el piso, con la barbilla hacia yaw. r: media altura de la cara */
    cara9(x, z, r = 8, yaw = PI / 4, dur = 6) {
      arma('vorago'); const p = poco(), g = grieta(x, z, r * .98, r, yaw, 9, TEM.vorago, { hon: 1.25, abre: .12, dur }); if (g) g.luz = .5;
      const n = p ? 11 : 22; for (let i = 0; i < n; i++) { const a = yaw + (i + az(.3, -.3)) / n * 2 * PI, X = C(yaw) * S(a - yaw) * r * .76 + S(yaw) * C(a - yaw) * r, Z = -S(yaw) * S(a - yaw) * r * .76 + C(yaw) * C(a - yaw) * r; losa(x + X, z + Z, Math.atan2(X, Z), az(2.1, 1.2), TEM.vorago, { in: az(.95, .5), al: az(.5, .2), esp: .02, dur: az(dur * .8, dur * .5) }); }
      anillo(x, z, r * .8, p ? 14 : 30, r * 2, 2.4, 3); for (let i = 0; i < (p ? 16 : 44); i++) { const a = az(6.28), d = r * az(1.05, .3); en(az(.5), () => mota(x + S(a) * d, .2, z + C(a) * d, [0, az(5, 1.6), 0], { vida: az(1.9, .8), tam: az(.24, .1) })); } return g; },
    /* dedos que caminan: deja las cuatro yemas marcadas. Llámala por paso */
    yemas9(x, z, yaw, an = 2) { arma('vorago'); const y = firme(x, z), g = grieta(x, z, an, an * .9, yaw, 10, TEM.vorago, { hon: .5, abre: .06, dur: 2.6 }); if (g) g.luz = .45; if (y !== null) for (const l of [-1, 1]) nube(x + C(yaw) * l * an * .6, y + .15, z - S(yaw) * l * an * .6, yaw + PI + l * .6, 2, .85, 1.1); },
    /* le pegaste a la mano: se le abre un tajo de vacío y saltan astillas blancas. k 0 a 1: fuerza del golpe */
    herida9(x, y, z, k = .4) {
      arma('vorago'); k = clamp(k); const p = poco(), n = Math.round((p ? 3 : 5) + k * (p ? 7 : 15)), g = az(6.28); tajo(x, y, z, .95 + k * 1.75, .26 + k * .3);
      for (let i = 0; i < n; i++) { const a = g + i / n * 2 * PI + az(.5); salta('hueso', x + S(a) * .25, y + az(.3, -.3), z + C(a) * .25, a, az(5.5, 2.5) * (.7 + k * .7), az(7, 2.5) * (.7 + k * .5), az(.8, .4) * (.7 + k * .85), {}, { vida: az(1.5, .8) }); }
      for (let i = 0; i < (p ? 7 : 12) + k * (p ? 12 : 30); i++) { const a = az(6.28), e = az(1.3, -.5), v = az(7, 2) * (.6 + k * .7); mota(x, y, z, [S(a) * C(e) * v, S(e) * v + 1, C(a) * C(e) * v], { roce: 3, vida: az(.75, .3), tam: az(.2, .08) * (1 + k * .5) }); }
      fx.chispas(x, y, z, 0xf4ecff, Math.round(5 + k * 10), 5 + k * 5); fx.destello(x, y, z, 0xa066ff, 22 + k * 50, .14 + k * .16);
      if (k > .55) for (let i = 0; i < (p ? 5 : 11); i++) en(.06 + i * .05, () => mota(x + az(.5, -.5), y + az(.4, -.4), z + az(.5, -.5), [az(.6, -.6), az(-.4, -2), az(.6, -.6)], { g: 5, vida: az(.9, .5) })); },
    /* niebla que trepa por la orilla cuando él se mueve. k 0 a 1; llámala cada cuadro o solo cuando cambie, baja sola poco a poco hasta ahí */
    nieblaB9(k = 0) { nie = clamp(k); },
    orilla9(f) { ori = f; } }; // f() da [x, z, radio] de la arena, o null
  return { api, paso(dt) {
      for (let i = tar.length - 1; i >= 0; i--) if ((tar[i].t -= dt) <= 0) tar.splice(i, 1)[0].f();
      for (let i = taj.length - 1; i >= 0; i--) { const q = taj[i], u = (q.t += dt) / q.d; if (u >= 1) { sc.remove(q.m); q.m.material.dispose(); taj.splice(i, 1); } else q.m.material.uniforms.k.value = u < .18 ? u / .18 : (1 - (u - .18) / .82) ** .8; }
      nm += (nie - nm) * Math.min(1, dt * (nie > nm ? 5 : 1.1)); if (nm < .02) { acu = 0; return; } const c = ori?.(); if (!c) return; acu += dt * nm * (poco() ? 13 : 30); const tope = poco() ? 42 : 95;
      while (acu > 1) { acu--; if (vivas > tope) continue; const a = az(6.28), r = c[2] + az(.9, -.2); nube(c[0] + C(a) * r, -1.7, c[1] + S(a) * r, Math.atan2(-C(a), -S(a)), az(1.1, .4), az(2.3, 1.5) * (.75 + nm * .35), az(3.2, 2.2), { vy: 2.5 + nm * 1.6, sy: .75 }); if (az() < .3) mota(c[0] + C(a) * r, -.8, c[1] + S(a) * r, [0, az(2.4, .8), 0], { vida: az(1.6, .9) }); } },
    limpia() { tar.length = 0; mor.length = 0; vivas = 0; nie = nm = acu = 0; for (const q of taj) { sc.remove(q.m); q.m.material.dispose(); } taj.length = 0; } };
}

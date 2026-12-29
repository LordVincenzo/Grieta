// Lo que se ve de una armadura mejorada: el modelo cambia en los niveles 2 y 3, y el 3 trae aura.
export const FORMAN = { velmora: [['Bordada', 'Segundo cuello de alas, crestas en los hombros y filigrana de oro'], ['Coronada', 'Halo de medio sol y media luna, aura de hilos y la grieta se cierra cosida']] };
export const ropaN = { v: 1 };
export const sufijo = ropa => FORMAN[ropa] && ropaN.v > 1 ? '_' + Math.min(3, ropaN.v) : '';
export const auras = T => { const { E, H, V3, S, C, PI, az, PAL, raya, con, parte } = T; let t = 0; const LU = PAL.luz;
  const AU = { velmora: (dt, n) => { const A = E.A, v = A.vel || 0, q = 1 - .55 * Math.min(1, v / 160);
    // polvo de luz de los dos lados
    if (Math.random() < dt * (n > 2 ? 13 : 4)) { const g = az(6.28), r = az(34, 16); con(null, () => parte(new V3(A.x + S(g) * r, az(60, 4), A.z + C(g) * r), new V3(az(8, -8), az(34, 14), az(8, -8)), 0, { d: az(1.3, .7), s: az(4.2, 2), pal: az() < .5 ? PAL.fuego : PAL.alma, fr: .8 })); }
    if (n < 3) return;
    // dos hilos que la rodean, uno de cada lado, a ras de cadera
    for (const s of [0, 1]) { const P = s ? PAL.alma : PAL.fuego; let an = null; for (let i = 0; i < 12; i++) { const g = t * 1.9 + s * PI - i * .15, r = 38 + 3 * S(t * 2 + i * .4), p = new V3(A.x + S(g) * r, 20 + 9 * S(g * 2 + t) + (A.alt || 0), A.z + C(g) * r), e = (1 - i / 12) * q; if (an) { raya(an, p, 3.6 * e, P[6], .9); raya(an, p, 1.3 * e, LU[1], 1.3); } an = p; } } } };
  return dt => { t += dt; const n = Math.min(3, E.rn || 1), f = AU[E.ropa]; if (f && n > 1 && !H.oculta && E.A) f(dt, n); }; };

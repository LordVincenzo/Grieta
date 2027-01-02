/* ================= cansado pero vivo: el jefe jadea, cabecea y prueba a levantarse una vez, sin que le alcance =================
   Solo suma movimiento encima del gesto 'cansa' de cada forma: no toca cuánto dura, ni dónde está el jefe, ni cuánto daño recibe. Se apaga con JAD9.on = 0.
   De cada hueso: a = cuánto lo mueve la respiración, e = cuánto en el intento de levantarse (giros), y = subida [respira, intento], s = vaivén de lado a lado. */
export const JAD9 = window.JAD9 = { on: 1, r: 1.05, ya: 1.5, arriba: 2.05, cae: 2.19 };
const FJ9 = { // por cantidad de piezas: cada forma tiene la suya
  velmora22: { 0: { y: [3, 20], e: [-5, 0, 0] }, 1: { a: [6, 0, 0], e: [-26, 0, 5] }, 2: { a: [-9, 0, 0], e: [-34, 0, 0], s: [0, 9, 7] }, 4: { a: [5, 0, 3], e: [26, 0, 22] }, 5: { a: [5, 0, -3], e: [22, 0, -22] }, 12: { a: [0, 7, 0], e: [0, -20, 12] }, 13: { a: [0, -7, 0], e: [0, 20, -12] }, 16: { a: [6, 0, 0], e: [14, 0, 0] } },
  velmora16: { 0: { y: [3, 13] }, 1: { a: [5, 0, 0], e: [-14, 0, 0] }, 2: { a: [-7, 0, 0], e: [-32, 0, 0], s: [0, 8, 8] }, 3: { a: [0, -6, 0], e: [0, -20, 0] }, 4: { a: [0, 6, 0], e: [0, 20, 0] }, 14: { a: [5, 0, 0], e: [-20, 0, 0], s: [0, 14, 0] } },
  velmora13: { 0: { y: [5, 30], e: [-14, 0, 0] }, 1: { a: [6, 0, 0], e: [-28, 0, 0], s: [0, 8, 6] }, 2: { a: [10, 0, 0], e: [-20, 0, 0], s: [0, 0, 8] }, 3: { a: [0, 12, 5], e: [0, -46, 14] }, 4: { a: [0, 10, 4], e: [0, -40, 12] }, 7: { a: [4, 0, 0], e: [16, 0, 0], s: [0, 0, 5] }, 8: { a: [6, 0, 0], e: [20, 0, 0], s: [0, 0, 8] }, 9: { a: [8, 0, 0], e: [24, 0, 0], s: [0, 0, 11] }, 10: { a: [9, 0, 0], e: [26, 0, 0], s: [0, 0, 14] } },
  velmora25: { 0: { y: [7, 60], e: [-9, 0, 0], s: [0, 5, 5] }, 3: { y: [3, 38], a: [0, 0, 3], e: [-6, 0, -15], s: [0, 6, 4] }, 1: { a: [6, 0, 0], e: [-16, 0, 0], s: [0, 7, 0] }, 2: { a: [-12, 0, 0], e: [-44, 0, 0], s: [0, 15, 15] }, 22: { a: [5, 0, 0], e: [14, 0, 0], s: [0, 0, 5] }, 23: { a: [7, 0, 0], e: [20, 0, 0], s: [0, 0, 9] }, 24: { a: [9, 0, 0], e: [24, 0, 0], s: [0, 0, 13] } },
  ymbar16: { 0: { y: [5, 30], e: [-12, 0, 0] }, 1: { a: [6, 0, 0], e: [-22, 0, 4] }, 2: { a: [-8, 0, 0], e: [-28, 0, 0], s: [0, 14, 8] }, 3: { a: [9, 0, 0], e: [22, 0, 0] }, 13: { a: [0, 0, 0], e: [-20, 0, 0], s: [0, 12, 0] } },
  ymbar3: { 0: { y: [5, 34], e: [-6, 0, 0] }, 1: { a: [6, 0, 0], e: [-26, 0, 6] }, 2: { a: [-4, 0, 0], e: [-14, 0, 0], s: [0, 6, 0] }, 3: { a: [-6, 0, 0], e: [-16, 0, 0], s: [0, 8, 8] }, 4: { a: [9, 0, 0], e: [20, 0, 0] } } };
export function jadea9(A, R, Q) {
  if (!JAD9.on) return; const id = A.id, F = FJ9[id === 'ymbar' ? (A.f9?.n === 3 || A.D.rig[25] ? 'ymbar3' : 'ymbar16') : id + A.D.nb]; if (!F) return;
  const t = A.ct, d = A.D.C.cansa?.d || 3.4, J = JAD9, cl = x => x < 0 ? 0 : x > 1 ? 1 : x, su = x => (x = cl(x), x * x * (3 - 2 * x));
  const w = su((t - .55) / .35) * (1 - su((t - d + .7) / .35)), f = t / J.r % 1, b = f < .36 ? su(f / .36) : 1 - su((f - .36) / .64); // toma el aire rápido y lo suelta despacio
  let u = 0; if (t > J.ya && t < J.arriba) { u = su((t - J.ya) / (J.arriba - J.ya)); u += .09 * u * Math.sin(t * 46); } else if (t >= J.arriba) u = t < J.cae ? 1 - Math.pow((t - J.arriba) / (J.cae - J.arriba), 2) : -.42 * Math.exp(-(t - J.cae) * 6.5) * Math.cos((t - J.cae) * 17) * cl((t - J.cae) / .03); // sube temblando, se le acaba la fuerza, cae y rebota
  for (const i in F) { const q = F[i], a = q.a, e = q.e, s = q.s, r = R[i], p = Q[i], v = Math.sin(t * 2.7 - i * .12); if (!r) continue;
    if (a || e || s) R[i] = [0, 1, 2].map(j => r[j] + w * ((a ? a[j] * (b * 2 - 1) : 0) + (e ? e[j] * u : 0) + (s ? s[j] * v : 0)));
    if (q.y) Q[i] = [p[0], p[1] + w * (q.y[0] * (b * 2 - 1) + q.y[1] * u), p[2]]; } }

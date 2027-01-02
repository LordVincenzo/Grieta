/* La cueva de hielo (arena de Ymbar): dónde se camina. x y z del mundo, metros. MAM9.usa = 0 deja la arena de antes.
   Un solo sitio para toda la pelea: el hielo del fondo, alto 0. Lo demás es pared. Lo que se ve lo dibuja cueva9_a.js */
export const MAM9 = { usa: 1, on: 0, lago: [94, 97, 32, 24], ray: [] };
const Q = Math.SQRT1_2, M = MAM9;
/* u va a la derecha de la pantalla, v hacia la cámara */
export const puM9 = (u, v) => [M.lago[0] + (u + v) * Q, M.lago[1] + (v - u) * Q];
/* menos de 1 es adentro */
export const enLago9 = (x, z) => { const a = x - M.lago[0], b = z - M.lago[1]; return (Math.abs((a - b) * Q / M.lago[2]) ** 2.4 + Math.abs((a + b) * Q / M.lago[3]) ** 2.4) ** (1 / 2.4); };
export function hazCueva({ put, ALT, ISLA, ix, hash }, k) { for (let x = 30; x < 150; x++) for (let z = 30; z < 150; z++) { const e = enLago9(x + .5, z + .5), q = ix(x, z); if (e > 1.9) continue; ISLA[q] = k + 1; if (e < 1.005) { ALT[q] = 0; for (let y = -3; y < 0; y++) put(x, y, z, 12); } else ALT[q] = e < 1.14 ? 2 : e < 1.35 ? 3 : 9; } }

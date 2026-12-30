import { planoPiso } from './pisos.js';
// Plano de la mazmorra: islas, camino principal, puentes y zonas. Aquí solo hay datos.
export const X0 = -50, X1 = 152, Z0 = -50, Z1 = 152;
// De principio a fin. rx/rz = medio ancho de la isla.
const B_ISLAS = [
  { id: 'inicio', n: 'Muelle del gremio', cx: 101, cz: 58, rx: 12.5, rz: 12.5, s: 3 },
  { id: 'aldea', n: 'Pueblo caído', cx: 101, cz: 97, rx: 21, rz: 18.5, s: 11, olas: ['eeeee', 'eeeevv', 'eeeevvb'] },
  { id: 'bosque', n: 'Bosque de ámbar', cx: 48, cz: 98, rx: 22, rz: 21, s: 23, olas: ['eeeevv', 'eeeevvb', 'eeeeevvb'] },
  { id: 'patio', n: 'Patio de los guardianes', cx: 48, cz: 3.5, rx: 18, rz: 18, s: 37, olas: ['G'] },
  { id: 'arco', n: 'El arco de la Grieta', cx: 3, cz: 3, rx: 17, rz: 17, s: 1, olas: ['eeeevvb', 'eeeeevvbb', 'eeevvbJ'], final: 1 },
  { id: 'sec1', n: 'Mirador olvidado', cx: 77, cz: 59.5, rx: 6, rz: 6, s: 51, secreto: 1 },
  { id: 'sec2', n: 'Jardín de las runas', cx: 13.5, cz: 98.5, rx: 6.5, rz: 6.5, s: 63, secreto: 1 },
  { id: 'ruinas', n: 'Ruinas hundidas', cx: 48, cz: 50, rx: 20, rz: 18.5, s: 71, olas: ['eeeevv', 'eeevvbb', 'eeeeevvvb'] },
  { id: 'cripta', n: 'Cripta sellada', cx: 101, cz: 128.5, rx: 10.5, rz: 9.8, s: 81, olas: ['M'], evento: 'cripta' },
  { id: 'prueba', n: 'Altar de las pruebas', cx: 9.5, cz: 50, rx: 11, rz: 10.5, s: 91, evento: 'prueba' },
  { id: 'tesoro', n: 'Bóveda del gremio', cx: 85, cz: 3.5, rx: 8.5, rz: 8.5, s: 97, evento: 'tesoro' },
  { id: 'maldito', n: 'Santuario maldito', cx: 48, cz: 131, rx: 8.5, rz: 7.8, s: 103, evento: 'maldito' }];
export const RUTA = [1, 2, 7, 3, 4];
// El plano viejo de cada isla: lo que se colocó a mano se mueve con ella.
const VIEJO = { inicio: [68.5, 8, 12], aldea: [68, 36.5, 14], bosque: [35.5, 38, 14.5], patio: [36, 4, 14], arco: [1, 0, 26], sec1: [51, 9.5, 6], sec2: [14.5, 38.5, 6] };
export function mv(x, z) { let m = 9, r = [0, 0]; for (const k in VIEJO) { const [a, b, q] = VIEJO[k], d = Math.max(Math.abs(x - a), Math.abs(z - b)) / q; if (d < m) { m = d; const I = B_ISLAS.find(i => i.id === k); r = k === 'arco' ? [0, 0] : [I.cx - a, I.cz - b]; } } return [x + r[0], z + r[1]]; }
export const desfase = id => { const [a, b] = VIEJO[id], I = B_ISLAS.find(i => i.id === id); return [I.cx - a, I.cz - b]; };
const B_CAMINO = [[101, 56], [101, 74], [101, 93], [97, 97], [80, 97], [54, 97], [48, 92], [48, 74], [48, 50], [48, 28], [48, 6], [44, 3.5], [26, 3.5], [16, 3.4], [6, 1.6], [1, 1], [0, -4], [0, -9]];
// a→b en línea recta sobre un eje; w = ancho en bloques; sec = aparece al resolver el secreto
const B_PUENTES = [
  { a: [101, 66], b: [101, 84], w: 3, de: 0, a_: 1 }, { a: [84, 97], b: [65, 97], w: 3, de: 1, a_: 2 },
  { a: [48, 82], b: [48, 62], w: 3, de: 2, a_: 7 }, { a: [35, 3.5], b: [15, 3.5], w: 3, de: 3, a_: 4 },
  { a: [98, 59.5], b: [78, 59.5], w: 3, de: 0, a_: 5, sec: 1 }, { a: [34, 98.5], b: [14, 98.5], w: 3, de: 2, a_: 6, sec: 2 },
  { a: [48, 36], b: [48, 16], w: 3, de: 7, a_: 3 }, { a: [101, 110], b: [101, 126], w: 3, de: 1, a_: 8 }, { a: [34, 50], b: [12, 50], w: 3, de: 7, a_: 9 },
  { a: [61, 3.5], b: [83, 3.5], w: 3, de: 3, a_: 10, llave: 1 }, { a: [48, 113], b: [48, 129], w: 3, de: 2, a_: 11 }];
const B_RUNAS = [[38, 88], [60.5, 88.5], [38.5, 109]];   // monolitos del bosque
const B_MURO = [91.6, 59.5];                                // muro agrietado del muelle

// Los tres mundos. gira = el plano se refleja; s = semilla del terreno; el resto son colores y luz.
export const MUNDOS = [
  { id: 'pradera', n: 'Pradera de la Grieta', txt: 'Ruinas al atardecer. Aquí empieza todo.', gira: false, s: 0, agua: 0, isla: {}, pasto: [0.285, 0.34, 0.26], cesped: [0x35593a, 0x3e663c, 0x47733f, 0x528045, 0x638f4c], borde: 0x2f5530, tierra: [0x5a3b28, 0x6d4931, 0x7d563a, 0x8d6546], roca: [0x4a4456, 0x5a5264, 0x6a6171, 0x7c717c], h9: [0x8a2f33, 0xab4237, 0xc65a3e, 0xd97a4a, 0xe69c60], h10: [0x2c5a34, 0x38713a, 0x4a8b41, 0x63a549, 0x83bf55], h14: [0x8a5426, 0xa86e2c, 0xc08a36, 0xd3a244, 0xe3bb5e], mus: 0x628a3e, flor: [0xf7f0dc, 0xf5c84c, 0xe87f9f, 0x86b3ff], nube: [[0.055, 0.075, 0.16], [0.36, 0.24, 0.34], [0.95, 0.55, 0.40]], mota: [[0.85, 0.25, 0.14], [1.1, 0.6, 0.22], [1.9, 1.35, 0.55]], sube: 1, rayo: [1, 0.66, 0.36], fondo: 0x141a30, niebla: 0x3a3558, sol: [0xffc186, 3.7], cielo: [0x8fa6e8, 0x5a4a58, 1.25], filo: [1.0, 0.62, 0.38] },
  { id: 'cumbre', n: 'Cumbre helada', txt: 'Nieve, viento y hielo que cae del cielo.', gira: true, s: 100, agua: 1, isla: { aldea: 'Caserío sepultado', bosque: 'Pinar escarchado', patio: 'Patio de hielo', arco: 'El arco de la ventisca', sec1: 'Mirador de la aurora', sec2: 'Jardín congelado', ruinas: 'Glaciar hundido', cripta: 'Cripta de escarcha', maldito: 'Santuario helado' }, pasto: [0.58, 0.22, 0.40], cesped: [0x8196b3, 0x8fa4c0, 0x9db2cc, 0xacc0d8, 0xc3d4e6], borde: 0x9db4cf, tierra: [0x4c5670, 0x59647f, 0x66728d, 0x76839d], roca: [0x3a4766, 0x485779, 0x586a8d, 0x6c80a3], h9: [0x6488b2, 0x7d9fc6, 0x98b7d8, 0xb3cde8, 0xd0e4f5], h10: [0x1f4650, 0x2b5a62, 0x3a7076, 0x8fb3bd, 0xe3f0f5], h14: [0x4f4a92, 0x6460ac, 0x7d79c4, 0x9a97d8, 0xb9b7ea], mus: 0xb4c6da, flor: [0xdff2ff, 0x9fd8ff, 0xc9b8ff, 0xffffff], nube: [[0.02, 0.05, 0.13], [0.10, 0.24, 0.40], [0.40, 0.72, 0.86]], mota: [[1.0, 1.1, 1.25], [0.85, 1.0, 1.2], [0.7, 1.3, 1.9]], sube: 1.6, rayo: [0.5, 0.8, 1], fondo: 0x0a1430, niebla: 0x2a4068, sol: [0xd6e4ff, 2.7], cielo: [0x7fa8f0, 0x4a5a86, 1.35], filo: [0.5, 0.78, 1.15] },
  { id: 'forja', n: 'Forja de ceniza', txt: 'Lava viva. El suelo revienta bajo tus pies.', gira: false, s: 200, agua: 2, isla: { aldea: 'Barrio de los herreros', bosque: 'Bosque quemado', patio: 'Yunque del guardián', arco: 'El arco de la caldera', sec1: 'Mirador de brasas', sec2: 'Jardín de obsidiana', ruinas: 'Fundición hundida', cripta: 'Cripta ardiente', maldito: 'Santuario de ascuas' }, pasto: [0.04, 0.28, 0.16], cesped: [0x3a3236, 0x443a3d, 0x4e4344, 0x5a4c49, 0x6d5548], borde: 0x2a2226, tierra: [0x33211f, 0x432a25, 0x54332b, 0x693e30], roca: [0x2c2630, 0x39313c, 0x473d47, 0x5a4a50], h9: [0x7a1d12, 0xb0330f, 0xe0560f, 0xff8420, 0xffc04a], h10: [0x261f22, 0x332a2c, 0x423537, 0x554244, 0x7a4a38], h14: [0x5a1518, 0x7a1f1c, 0x9c3020, 0xc24a25, 0xf07a30], mus: 0x6d4438, flor: [0xff8a3a, 0xffc04a, 0xff5a3a, 0xffe08a], nube: [[0.10, 0.015, 0.02], [0.38, 0.07, 0.03], [1.5, 0.42, 0.08]], mota: [[2.2, 0.6, 0.12], [2.6, 1.0, 0.25], [2.4, 0.8, 0.2]], sube: -1, rayo: [1, 0.35, 0.12], fondo: 0x1a0a0e, niebla: 0x3a1a1c, sol: [0xff9a5a, 3.3], cielo: [0x9a7a96, 0x7a3420, 1.2], filo: [1.25, 0.42, 0.16] },
  { id: 'reverso', n: 'El Reverso', txt: 'Lo que hay detrás del cielo.', gira: false, s: 300, agua: 0, isla: {}, pasto: [0.68, 0.26, 0.42], cesped: [0x38365c, 0x42406a, 0x4e4c7a, 0x5d5a8c, 0x7672a6], borde: 0x2a2458, tierra: [0x1c1638, 0x282048, 0x362c5e, 0x483c78], roca: [0x8a86a4, 0xa09cb8, 0xb8b4cc, 0xd4d0e0], h9: [0xb4541e, 0xd06c26, 0xe88a38, 0xf8a850, 0xffcc80], h10: [0x2a6a7a, 0x34808e, 0x44989f, 0x60b4b4, 0x8cd0c8], h14: [0x8a3a7a, 0xa84c90, 0xc464a6, 0xdc84be, 0xf0acd6], mus: 0x9a8ad8, flor: [0xffc060, 0xffffff, 0xb0a0ff, 0xff8ac0], nube: [[0.02, 0.01, 0.07], [0.18, 0.08, 0.34], [1.25, 0.62, 0.3]], mota: [[1.9, 1.1, 0.4], [1.3, 0.8, 2.0], [2.2, 1.6, 0.8]], sube: 1.3, rayo: [1.1, 0.7, 0.45], fondo: 0x0a0620, niebla: 0x34245e, sol: [0xffd0a0, 3.3], cielo: [0x9a84f4, 0x4a3060, 1.3], filo: [1.1, 0.7, 0.55] }];
export const ISLAS = [], CAMINO = [], PUENTES = [], RUNAS = [], MURO = [0, 0];
const copia = o => JSON.parse(JSON.stringify(o));
export function plano(W) { if (W.piso) return planoPiso(W, { ISLAS, CAMINO, PUENTES, RUNAS, MURO, RUTA }); RUTA.splice(0, 99); ISLAS.splice(0, 99, ...copia(B_ISLAS)); for (const I of ISLAS) { I.s += W.s; if (W.isla[I.id]) I.n = W.isla[I.id]; } CAMINO.splice(0, 99, ...copia(B_CAMINO)); PUENTES.splice(0, 99, ...copia(B_PUENTES)); RUNAS.splice(0, 99, ...copia(B_RUNAS)); MURO[0] = B_MURO[0]; MURO[1] = B_MURO[1]; }
export function reflejar() { for (const I of ISLAS) { [I.cx, I.cz] = [I.cz, I.cx]; [I.rx, I.rz] = [I.rz, I.rx]; } for (const L of [CAMINO, RUNAS]) for (const p of L) p.reverse(); for (const p of PUENTES) { p.a.reverse(); p.b.reverse(); p.ho = !p.ho; } MURO.reverse(); }
plano(MUNDOS[0]);

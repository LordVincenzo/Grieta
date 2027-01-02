/* El cementerio de barcos de Lumbra: la forma del sitio (alturas, orillas y lago). Sin dibujo: el dibujo va en barcos9_m.js (Arte) y la pelea en barcos9_j.js.
   Ejes de la pantalla desde el centro de la arena: r a la derecha, b hacia el fondo. Fase 1: hielo cerrado por tres cascos. Fase 2: caen los barandales y se sube a las cubiertas. Fase 3: el barco del fondo se parte, se abre el lago y dos mástiles caen de pasarela */
const Q = Math.SQRT1_2, S8 = Math.sin(8 * Math.PI / 180), C8 = Math.cos(8 * Math.PI / 180), cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const MEBA9 = { cub: 1.5, r: 21, b: 1, largo: 17, ancho: 5, tabB: -5, tabL: 3, mas: [18.6, 6, 13.2, -3.5], lago: [0, 5, 12, 8], frente: -13, fondo: 11.3, lado: 17.9, bocas: [[0, 2], [-8, 3], [8, 3]] };
export const FOR9 = { usa: 1, on: 0, cx: 0, cz: 0, fase: 1, lago: 0, mas: 0, rueda: 0,
  rb(x, z) { const a = x - this.cx, c = z - this.cz; return [(a - c) * Q, (-a - c) * Q]; },
  xz(r, b) { return [this.cx + (r - b) * Q, this.cz + (-r - b) * Q]; },
  // dentro del lago: menor que 1. m corre la orilla hacia afuera (en metros)
  enLago(r, b, m = 0) { const [x, y, w, h] = MEBA9.lago; return Math.pow(Math.abs((r - x) / (w + m)), 3) + Math.pow(Math.abs((b - y) / (h + m)), 3); },
  // en el barco de un lado: u a lo largo, v a lo ancho (negativo, hacia el centro)
  barco(r, b) { const a = Math.abs(r) - MEBA9.r, c = b - MEBA9.b; return [-a * S8 + c * C8, a * C8 + c * S8]; },
  // 0 no hay piso; 1 hielo; 2 cubierta; 3 tabla; 4 mástil
  que(r, b) { const R = Math.abs(r); if (this.fase > 1) { const [u, v] = this.barco(r, b), M = MEBA9; if (Math.abs(u) < M.largo / 2 && Math.abs(v) < M.ancho / 2) return 2; if (v <= -M.ancho / 2 + .01 && v > -M.ancho / 2 - M.tabL && Math.abs(u - (M.tabB - M.b)) < 1.05) return 3; if (this.mas && this.fase > 2 && v <= -M.ancho / 2 + .01) { const t = this.enMas(R, b); if (t > -99) return 4; } } return this.hielo(r, b) ? 1 : 0; },
  enMas(R, b) { const [x0, y0, x1, y1] = MEBA9.mas, dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy, t = ((R - x0) * dx + (b - y0) * dy) / L, d = Math.abs((R - x0) * dy - (b - y0) * dx) / Math.sqrt(L); return d < 1.05 && t > -.12 && t < 1.02 ? t : -100; },
  hielo(r, b, n = 0) { const R = Math.abs(r), M = MEBA9; if (b < M.frente + .35 * Math.sin(r * 1.1) + n * .6 || b > M.fondo || R > M.lado) return false; const [u, v] = this.barco(r, b); if (Math.abs(u) < M.largo / 2 + .6 && v > -M.ancho / 2 - .5) return false; if (R + Math.max(0, -b - 7) * .55 > 17.9 + .3 * Math.sin(b * 1.7)) return false; return !(this.lago && !this.rueda && this.enLago(r, b) < 1); },
  alto(r, b) { const k = this.que(r, b), M = MEBA9; if (!k) return -99; if (k === 2) return M.cub; if (k === 3) { const v = this.barco(r, b)[1]; return M.cub * cl(1 + (v + M.ancho / 2) / M.tabL); } if (k === 4) return M.cub * cl(1 - this.enMas(Math.abs(r), b)); return 0; },
  h(x, z) { const [r, b] = this.rb(x, z); return this.alto(r, b); },
  // qué pisa Iria, para los sonidos: 'm' madera, 'h' hielo, '' nada
  piso(x, z) { if (!this.on) return ''; const [r, b] = this.rb(x, z), k = this.que(r, b); return k > 1 ? 'm' : k ? 'h' : ''; },
  // el punto seco más cercano
  seco(x, z, m = .5) { const r0 = this.rueda; this.rueda = 0; let B = 1e9, o = null; const bien = (X, Z) => this.h(X, Z) > -50 && [[m, 0], [-m, 0], [0, m], [0, -m]].every(([a, c]) => Math.abs(this.h(X + a, Z + c) - this.h(X, Z)) < .6); for (let d = 0; d < 16 && !o; d += .35) for (let i = 0; i < 24; i++) { const a = i * .2618, X = x + Math.sin(a) * d, Z = z + Math.cos(a) * d; if (!bien(X, Z)) continue; const q = -this.rb(X, Z)[1]; if (o && q <= B) continue; B = q; o = [X, Z]; if (!d) break; } this.rueda = r0; return o || this.xz(0, -7); } };

/* Suelo natural de las plazas finales de la Pradera (0 a 4) y la Cumbre (5 a 9), y de la cantera del Mar congelado. Pintor y piezas comunes: plazas9.js (Arte). Solo se ve. */
import { sumaP9 } from './plazas9.js';
const S = Math.sin, C = Math.cos, PI = Math.PI, E = {};
/* la pieza k que recibe cada función es la del pintor, tomada al pintar el primer punto */
let K = null; const ve = f => (k, a) => { K = k; f(k, a); };
/* roca con algo encima (musgo o nieve): d más bajo, más tapada */
const tapa = (k, a, L, d) => { if (k.r && k.w1 * .7 + k.w2 * .6 > d) a.pon(k, a.pal(L, .5 + k.w3 * .3 + (k.q - .5) * .6), .92); };
/* raya corta pintada */
const raya = (a, x, z, l, w, an, h, m = .9) => a.ell(x, z, l, l, an, (e, X, Z, u, v) => { if (Math.abs(u) < l && Math.abs(v) < w * (1 - Math.abs(u) / l * .6)) a.pon(K, h, m); });
/* pajas, agujas de pino o juncos caídos: an0 es hacia dónde los tumbó el paso o el viento */
E.pajas = (a, n, L, l0, l1, w, an0 = null, r1 = 15) => { for (let i = 0; i < n; i++) { const an = an0 === null ? a.rg(0, PI) : an0 + a.rg(-.45, .45), r = Math.sqrt(a.rg(0, 1)) * r1, t = a.rg(0, 2 * PI), x = a.cx + C(t) * r, z = a.cz + S(t) * r, l = a.rg(l0, l1); if (!a.libre(x, z, .05)) continue; raya(a, x + .03, z + .04, l, w, an, 0x000000, .26); raya(a, x, z, l, w, an, a.un(L)); } };
/* tronco caído, con anillos en la punta y musgo por encima */
E.troncos = (a, n, L, mus) => { for (let i = 0; i < n; i++) { const s = a.sitio(10.4, 13.6, 1.1, 2.9); if (!s) continue; const an = a.rg(-.5, .5) + (i % 2 ? 1.2 : 0), l = a.rg(1.8, 2.6); a.sombra(s[0], s[1], 1.5, .66); a.caja(s[0], -.04, s[1], l, .5, .44, L[0], an); a.caja(s[0], .02, s[1], l * .96, .36, .56, L[1], an); for (const q of [-1, 1]) a.caja(s[0] + C(an) * q * (l / 2), .05, s[1] - S(an) * q * (l / 2), .05, .3, .3, 0xa88458, an); for (let j = 0; j < 4; j++) { const u = a.rg(-.42, .42) * l; a.caja(s[0] + C(an) * u, .44, s[1] - S(an) * u, a.rg(.2, .42), .07, .36, a.un(mus), an); } } };
/* dos ruedas de carreta que pasaron por el sendero */
E.ruedas = (a, h, b) => { const va = (x0, z0, x1, z1, f) => { const l = Math.hypot(x1 - x0, z1 - z0), ux = (z1 - z0) / l, uz = -(x1 - x0) / l; for (let d = 0; d < l; d += .16) { const t = d / l, o = S(t * 4 + f) * .7 * S(t * PI), an = Math.atan2(z1 - z0, x1 - x0); for (const s of [-.62, .62]) { const x = x0 + (x1 - x0) * t + ux * (o + s), z = z0 + (z1 - z0) * t + uz * (o + s); if (!a.libre(x, z, .05)) continue; a.ell(x, z, .17, .13, an, (e, X, Z) => { if (e < 1) a.pon(K, h, .3); else if (e < 1.35 && X + Z > 0) a.pon(K, b, .16); }); } } }; va(a.cx - 12, a.cz + 1, a.cx + 1, a.cz - .5, 1); va(a.cx - 2, a.cz + 12, a.cx + .5, a.cz, 2); };
/* lo que el viento arrima contra las piedras: hojas o paja sueltas, más juntas al centro, casi sin altura */
E.arrimadas = (a, n, L, lg, an0 = null) => { for (let i = 0; i < n; i++) { const s = a.sitio(8.6, 13.8, .6, 2.2); if (!s) continue; const r = a.rg(.8, 1.35), g = a.rg(0, 3); a.sombra(s[0], s[1], r * .9, .8); for (let j = 0; j < 95 * r; j++) { const d = Math.sqrt(a.rg(0, 1)) * a.rg(.5, 1) * r, t = a.rg(0, 2 * PI), x = s[0] + C(t) * d * 1.4 * C(g) - S(t) * d * S(g), z = s[1] + C(t) * d * 1.4 * S(g) + S(t) * d * C(g), an = an0 === null ? a.rg(0, PI) : an0 + a.rg(-.6, .6), h = a.un(L); if (!a.libre(x, z, .05)) continue; if (lg) { raya(a, x + .02, z + .04, lg, .035, an, 0x000000, .3); raya(a, x, z, lg, .035, an, h); } else { raya(a, x + .03, z + .05, .15, .075, an, 0x000000, .3); raya(a, x, z, .15, .07, an, h); } if (j % 11 === 0 && d < r * .6) a.caja(x, a.rg(.01, .07), z, lg ? lg * 1.5 : .24, .03, lg ? .06 : .13, h, an, a.rg(-.3, .3)); } } };
/* hongos bajitos en corro, con la luz de las setas del lugar */
E.hongos = (a, n, L, pie) => { for (let i = 0; i < n; i++) { const s = a.sitio(9.8, 14, .5, 2.4); if (!s) continue; const c = a.un(L); a.ell(s[0], s[1], 1.3, 1.3, 0, e => { if (e < 1) a.pon(K, c, .2 * (1 - e)); }); for (let j = 0; j < 5; j++) { const t = a.rg(0, 2 * PI), d = a.rg(.15, .6), h = a.rg(.12, .34), x = s[0] + C(t) * d, z = s[1] + S(t) * d, w = a.rg(.16, .3); a.caja(x, 0, z, .07, h, .07, pie); a.caja(x, h, z, w, .09, w, c, t); } } };
/* hilos de luz bajo la tierra, que se parten como raíces finas */
E.hilos = (a, n, h) => { const va = (x, z, an, l, g) => { for (let d = 0; d < l; d += .1) { an += a.rg(-.22, .22); x += C(an) * .1; z += S(an) * .1; if (!a.libre(x, z, .05)) return; a.ell(x, z, .15, .15, 0, e => { if (e < .34) a.pon(K, h, .62); else if (e < 1) a.pon(K, h, .07); }); if (g && a.rg(0, 1) < .045) va(x, z, an + (a.rg(0, 1) < .5 ? -.8 : .8), l * .45, g - 1); } }; for (let i = 0; i < n; i++) { const s = a.sitio(6.5, 12.5, .3, 1.6); if (s) va(s[0], s[1], a.rg(0, 2 * PI), a.rg(2.5, 4.5), 2); } };
/* burbujas de aire atrapadas en el hielo */
E.burbujas = (a, n, h) => { for (let i = 0; i < n; i++) { const s = a.sitio(1, 14.5, .4); if (!s) continue; for (let j = 0; j < 7; j++) { const r = a.rg(.04, .12), x = s[0] + a.rg(-.55, .55), z = s[1] + a.rg(-.45, .45); a.ell(x, z, r, r * .9, 0, (e, X, Z) => { if (e < 1) a.pon(K, h, e > .62 ? .75 : X + Z < 0 ? .5 : .22); }); } } };
/* bloques de hielo cortados y el hueco cuadrado que dejaron, con marcas de pico */
E.bloques = (a, n, L, hondo) => { for (let i = 0; i < n; i++) { const s = a.sitio(7.5, 13.5, 1, 2.4); if (!s) continue; const an = a.rg(-.4, .4), c = C(an), q = S(an); a.sombra(s[0], s[1], 1.2, .75); const w = a.rg(.62, .85); a.caja(s[0], 0, s[1], w * 1.25, w * .7, w, L[1], an); a.caja(s[0] + c * .1, w * .7, s[1] - q * .1, w * 1.1, .05, w * .86, L[3], an); if (i % 2) a.caja(s[0] + c * 1, 0, s[1] - q * 1, w * .8, w * .46, w * .76, L[2], an + .35); const x = s[0] - c * 1.5 + q, z = s[1] + q * 1.5 + c; if (a.libre(x, z, .5)) a.ell(x, z, .62, .62, an, (e, X, Z, u, v) => { const m = Math.max(Math.abs(u), Math.abs(v) * 1.25); if (m < .5) a.pon(K, hondo, .5 + (u + v < -.45 ? .3 : 0)); else if (m < .58) a.pon(K, L[3], .7); }); for (let j = 0; j < 9; j++) { const X = s[0] + a.rg(-1.5, 1.5), Z = s[1] + a.rg(-1.3, 1.3); if (a.libre(X, Z, .05)) raya(a, X, Z, a.rg(.1, .22), .035, an + a.rg(-.2, .2) + .8, L[3], .8); } } };
/* hielo raspado por donde se arrastró el casco del barco: una banda pálida y rayones sueltos */
E.casco = (a, h, b) => { const s = [a.cx + 12, a.cz - 9], d = [a.cx - 11, a.cz + 7], l = Math.hypot(d[0] - s[0], d[1] - s[1]), an = Math.atan2(d[1] - s[1], d[0] - s[0]); for (let i = 0; i < 230; i++) { const t = a.rg(0, 1) ** 1.4, o = S(t * 3) * 1.2 + a.rg(-.95, .95) * (1 - t * .6), x = s[0] + (d[0] - s[0]) * t - S(an) * o, z = s[1] + (d[1] - s[1]) * t + C(an) * o; if (a.libre(x, z, .05)) raya(a, x, z, a.rg(.25, .8), a.rg(.02, .05), an + C(t * 3) * .16 + a.rg(-.05, .05), i % 3 ? b : h, .55 * (1 - t * .5)); } };
const NIE = [0x8ea2c0, 0xa2b6d2, 0xbacbe2, 0xd6e4f2];
/* hielo de mar: placas grandes, grieta honda azul, canto blanco */
const HIELO = { base: [0xafc5cd, 0xbed1d7, 0xcddde1, 0xdfeaec], ro: [0x56889a, 0x6697a8, 0x79a8b7, 0x92bbc7], u: -.12, t: 2.9, ab: .045, g: () => .5, borde: 0xd6eef5 };
const PC9 = {
  /* Pradera de la Grieta: sendero de tierra, raíces, hojas caídas y piedra con musgo */
  0: { ca: 3.6, base: [0x4d7750, 0x5a8654, 0x689559, 0x76a45f, 0x8ab56f], via: [0x84704f, 0x927e5b, 0xa08b68, 0xae9a76], ro: [0x6c766f, 0x7a857c, 0x899389, 0x9aa399], u: .4, t: 1.15, g: () => .58, tierra: [0x4b3a28, 0x57442e, 0x644f35, 0x705a3d],
    pinta: ve((k, a) => tapa(k, a, [0x4d6b3c, 0x5a7a44, 0x688a4c], .3)),
    cosas(a) { a.pisadas(0x57472f, 0xa08c6c); a.sueltas(100, [0x9a9482, 0xa8a290, 0x7f7a6c], .05, .12); a.raices(5, [0x4a3524, 0x5a412b, 0x6b4f34, 0x7d5f40]); a.hojas(200, [0x8a6a34, 0xa07c3a, 0xb08d44, 0x6f8a42, 0x7c5a30]); a.rocas(6, [0x667068, 0x78827a, 0x8a948a], .5); } },
  /* Pantano: barro mojado, troncos podridos, lentejas de agua y juncos tumbados */
  1: { ca: 'roto', base: [0x42604a, 0x4c6e4f, 0x587d54, 0x668d5b], via: [0x66563f, 0x746349, 0x827054, 0x917f61], ro: [0x5d503b, 0x6a5c44, 0x776850, 0x85765c], u: .34, t: .8, g: () => .72, tierra: [0x53553f, 0x5f6148, 0x6b6d52, 0x787a5d],
    pinta: ve((k, a) => { if ((k.v || k.r) && k.w1 * .8 + k.w2 * .25 > .3) { a.por(k, .78); if (k.w2 > .22 && k.w2 < .3) a.pon(k, 0x93a594, .42); } else if (!k.v && !k.r && k.w3 * .6 + k.w1 * .6 > .24 && k.q > .8) a.pon(k, a.pal([0x5f8038, 0x78993f, 0x8fae4c], k.w2 + .5), .8); }),
    cosas(a) { a.pisadas(0x40352a, 0xa39272); E.pajas(a, 130, [0x6f7a3c, 0x8a8f4c, 0x565f30], .25, .6, .035); E.troncos(a, 4, [0x33271d, 0x43332a], [0x55803a, 0x668f42, 0x46702f]); a.raices(4, [0x2e2219, 0x3b2c20, 0x4a3828, 0x5a4532]); a.rocas(4, [0x3c4440, 0x4b544e, 0x5c665e], .48); } },
  /* Valle dorado: hojas doradas que el viento junta, ramitas, piedra lisa de río */
  2: { ca: 'anillo', via: [0x8c7350, 0x9a805a, 0xa88d65, 0xb69b72], ro: [0x7c8480, 0x8a928c, 0x99a19a, 0xa9b0a8], u: .5, t: .95, g: () => .62, tierra: [0x7a6442, 0x88704a, 0x967d54, 0xa48a5f],
    pinta: ve((k, a) => { tapa(k, a, [0x6f9a50, 0x7fa85a, 0x90b666], .34); const o = S((k.X * .5 - k.Z * .9) * 1.7 + k.w3 * 4 + k.w1 * 1.4); if (!k.v && o > .74 && k.q > .5) a.pon(k, a.pal([0xc8922c, 0xdca83e, 0xeec05c], k.w2 + k.q * .8), .85); }),
    cosas(a) { a.pisadas(0x735b3a, 0xcfb58a); a.sueltas(70, [0xa9a596, 0xbab6a6, 0x8d897c], .05, .12); a.hojas(420, [0xd09b31, 0xe0af4e, 0xeec36d, 0xc47f26, 0xb98a2c]); E.pajas(a, 46, [0x6a4c30, 0x7d5b3a], .2, .5, .04); E.arrimadas(a, 9, [0xd09b31, 0xe0af4e, 0xeec36d, 0xc47f26, 0xb98a2c], 0); a.rocas(6, [0x858c86, 0x969d96, 0xa8aea6], .46); } },
  /* Campos dorados: trigo tumbado, ruedas de carreta y terrones */
  3: { ca: 'dos', via: [0x80592f, 0x8e6537, 0x9c7240, 0xaa7f4b], ro: [0x7d5a34, 0x8a653c, 0x977145, 0xa47d4f], u: .5, t: .5, g: () => .76, tierra: [0x7d5a30, 0x8b6637, 0x99733f, 0xa78049],
    pinta: ve((k, a) => { if (k.v || k.r) return; const d = .5 + k.w3 * 1.6, o = S((k.X * S(d) - k.Z * C(d)) * 17 + S((k.X * C(d) + k.Z * S(d)) * 1.9) * 1.6 + k.w2 * 1.5); if (o > .5) a.por(k, 1.13); else if (o < -.55) a.por(k, .88); if (k.w1 * .7 + k.w3 * .6 > .3) a.por(k, 1.1); }),
    cosas(a) { E.ruedas(a, 0x4f3418, 0xd0a468); a.pisadas(0x5c3d1e, 0xc79a5e); E.pajas(a, 520, [0xd6bc6a, 0xe8d28a, 0xb89850, 0xf0e0a4], .2, .5, .035, .5); a.sueltas(110, [0x6a4424, 0x7d522c, 0xa27444], .06, .15); E.arrimadas(a, 9, [0xd6bc6a, 0xe8d28a, 0xb89850, 0xf0e0a4], .3, .5); a.rocas(4, [0x8a7a5c, 0x9c8c6c, 0xae9e7c], .46); } },
  /* Bosque profundo: musgo oscuro, raíces, hongos bajitos e hilos de luz en la tierra */
  4: { ca: -4, base: [0x35635e, 0x3e716a, 0x488078, 0x559187, 0x67a598], via: [0x6a6c58, 0x787a64, 0x868871, 0x969880], ro: [0x4a5268, 0x586178, 0x677188, 0x788299], u: .42, t: 1.2, g: () => .55, tierra: [0x4f5548, 0x5b6153, 0x686e5f, 0x767c6b],
    pinta: ve((k, a) => tapa(k, a, [0x3f7d6c, 0x4c917c, 0x5ca68e], .12)),
    cosas(a) { E.hilos(a, 7, 0x4fd6c4); a.pisadas(0x3d3a47, 0x9f9aaa); a.raices(6, [0x2b2028, 0x392b33, 0x493840, 0x5b474e]); E.pajas(a, 150, [0x1d3a36, 0x5a4a48, 0x3e6a5c], .12, .26, .03); E.hongos(a, 7, [0x59d8d0, 0x49b8d8, 0x7fe6c8], 0xb9cfd0); a.rocas(6, [0x3a4156, 0x4b536a, 0x5f6780], .52); } },
  /* Cumbre helada: nieve pisada con huellas, lomos de viento, roca asomada */
  5: { ca: 'roto', base: [0x8b9bac, 0x99a8b8, 0xa7b6c4, 0xb6c4d0, 0xcbd7e0], via: [0x9199a4, 0x9ea5ae, 0xaab1b9, 0xb7bdc4], ro: [0x46536c, 0x525f79, 0x606e89, 0x717f9a], u: .42, t: 1.2, g: () => .6,
    pinta: ve((k, a) => { tapa(k, a, NIE, .2); if (k.v || k.r) return; const o = S((k.X * .55 + k.Z) * 2.3 + k.w1 * 3); if (o > .84) a.pon(k, 0xd6e4f2, .45); else if (o < -.88) a.por(k, .92); }),
    cosas(a) { a.pisadas(0x68768f, 0xdce7f3); a.sueltas(60, [0x5c6a84, 0x74829c, 0xe2ecf6], .05, .12); a.montones(5, .56, [0xa9bcd6, 0xb9cbe0, 0xc9d8ea, 0xdbe7f4]); a.rocas(6, [0x4c5972, 0x5f6c86, 0x76849e], .55); } },
  /* Aurora eterna: hielo oscuro bajo la nieve, con la luz del cielo metida en las grietas */
  6: { ca: 'no', base: [0x4a7088, 0x587f96, 0x688fa5, 0x7ba1b5], via: [0x6a8298, 0x788fa4, 0x879db0, 0x97acbd], ro: [0x1f3f5c, 0x28506d, 0x33627e, 0x417690], u: .04, t: 2.2, g: (k, a) => { if (k.e < .028) a.pon(k, k.w1 > 0 ? 0x5ad8b4 : 0x6f8fe0, .7); return k.e < .028 ? 0 : .6; },
    pinta: ve((k, a) => { tapa(k, a, [0x6f93a8, 0x84a6b9, 0x9bbaca], .36); if (!k.v && !k.r) { const o = S((k.X * .8 - k.Z * .7) * 2 + k.w1 * 3.4); if (o > .82) a.pon(k, 0xa9cbd8, .45); } }),
    cosas(a) { a.pisadas(0x46607a, 0xb7d0dc); a.astillas(70, [0x6fdcc0, 0x9fd8e4, 0x8ab0e8]); a.montones(4, .44, [0x6c8fa6, 0x80a3b8, 0x96b8ca, 0xb0cfdc]); a.puntas(7, [0x3aa890, 0x57c8ac, 0x86e2cc], .42); a.rocas(5, [0x2b3a5c, 0x3a4b70, 0x4d6086], .5); } },
  /* Mar congelado: placas de hielo, burbujas atrapadas, el surco del barco y nieve arrimada */
  7: { ca: 'dos', ...HIELO, otra: (W, I) => I.tema === 'cantera' ? CANTERA9 : null, via: [0x98b4c2, 0xa6c0cc, 0xb4ccd6, 0xc4d8e0],
    pinta: ve((k, a) => tapa(k, a, [0xb0ccd8, 0xc2d9e2, 0xd6e7ed], .42)),
    cosas(a) { E.casco(a, 0x6f9db2, 0xe6f4f8); E.burbujas(a, 26, 0xe2f6fb); a.pisadas(0x7595a6, 0xeef7fa); a.montones(4, .42, [0xa4c0ce, 0xb6cfda, 0xcadee6, 0xe2eff4]); a.puntas(6, [0x7fbcd4, 0xa4d4e4, 0xd0eef5], .4); } },
  /* Taiga del alba: la nieve se derrite y deja ver agujas de pino, piñas y astillas de leña */
  8: { ca: -4, base: [0xa9aea4, 0xbabfb4, 0xcacec4, 0xdcdfd6], via: [0x6a5f44, 0x786c4e, 0x867a59, 0x958866], ro: [0x5c5a62, 0x6b6971, 0x7b7981, 0x8d8b92], u: .5, t: 1.1, g: () => .6, tierra: [0x6f6448, 0x7c7052, 0x8a7d5d, 0x988b6a],
    pinta: ve((k, a) => { tapa(k, a, [0xbcc0b8, 0xced1ca, 0xe2e4de], .2); if (k.v && k.w1 * .7 + k.w2 * .5 > .44) a.pon(k, a.pal([0xb4b7ae, 0xc8cac2, 0xdadcd5], k.q), .9); }),
    cosas(a) { a.pisadas(0x4c422e, 0xb5a884); E.pajas(a, 460, [0x8a5c2c, 0x9c6c34, 0x3f6440, 0x5f4526], .13, .27, .035); a.sueltas(60, [0x5a3a24, 0x6e492e, 0x86603e], .07, .13); a.astillas(70, [0xd0a470, 0xb98a56, 0xe0bc8c]); a.montones(4, .42, [0xb0b4ac, 0xc2c6be, 0xd4d7d0, 0xe8eae4]); E.troncos(a, 2, [0x553a28, 0x6a4a34], [0xdfe2dc, 0xcfd3cb]); a.rocas(5, [0x5c5a62, 0x706e76, 0x86848c], .5); } },
  /* Cañón de cristal: roca azul en caras, polvo que brilla y astillas al pie de las paredes */
  9: { ca: 'no', base: [0x5b688f, 0x68769c, 0x7685aa, 0x8696b8], via: [0x7f889e, 0x8c95aa, 0x9aa3b5, 0xa9b1c1], ro: [0x343f66, 0x404c75, 0x4e5b85, 0x5f6e98], u: .1, t: 1.5, g: () => .55, borde: 0x7f9ad8,
    pinta: ve((k, a) => { if (!k.v && k.q > .9945) a.pon(k, 0xcfe6ff, .9); }),
    cosas(a) { a.pisadas(0x525e88, 0xbcc8e2); a.astillas(150, [0x8fc4ff, 0xbfe6ff, 0x5f8fe8, 0x2c3a78]); a.sueltas(60, [0x2c3a78, 0x465898, 0x8ea4d8], .05, .13); a.puntas(13, [0x4f7fe0, 0x77b0f4, 0xa8dcff], .55); a.rocas(8, [0x28357a, 0x364890, 0x4a60a8], .58); } },
};
const CANTERA9 = { ...HIELO, isla: (W, I) => I.tema === 'cantera', via: [0x8fa9b6, 0x9cb5c1, 0xaac2cc, 0xbacfd8],
  pinta: ve((k, a) => tapa(k, a, [0xb0ccd8, 0xc2d9e2, 0xd6e7ed], .36)),
  cosas(a) { E.bloques(a, 7, [0x6aa6c2, 0x86bcd2, 0xa2d0e0, 0xd4eef5], 0x1f5f80); a.sueltas(150, [0x4b6878, 0x6d8c9c, 0xe4f3f8], .05, .14); a.astillas(70, [0xd4eef5, 0x9fd0e2]); E.burbujas(a, 12, 0xe2f6fb); a.montones(3, .4, [0xa4c0ce, 0xb6cfda, 0xcadee6, 0xe2eff4]); a.rocas(5, [0x3f5a6a, 0x54707f, 0x6c8896], .5); } };
/* lejos: más allá de donde llega el dibujo, el cubo de arriba es el suelo del lugar y no la piedra morada */
for (const R of [...Object.values(PC9), CANTERA9]) R.lejos = 1;
/* más claro donde los enemigos se perdían */
const cla = (h, f) => [16, 8, 0].reduce((v, d) => v | Math.min(255, Math.round((h >> d & 255) * f)) << d, 0);
for (const [q, f] of [[1, 1.17], [4, 1.14], [6, 1.12], [9, 1.24]]) for (const c of ['base', 'via', 'ro', 'tierra']) if (PC9[q][c]) PC9[q][c] = PC9[q][c].map(h => cla(h, f));
sumaP9(PC9);

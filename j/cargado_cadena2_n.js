// Combos cargados de las otras nueve armas: los números. Mismos campos que cargado_cadena_n.js, y además g: lo que hace cada impacto, en orden:
//  a: 'cono' al frente (r alcance, ab medio ángulo) · 'todos' alrededor (r) · 'linea' (l largo, w ancho) · 'punto' donde está el enemigo (r) · f: parte de la fuerza · k: peso
//  v: [adelante, arriba] con qué lo lanza (al lado o en redondo lanza hacia afuera) · j: lo jala hacia adelante de Iria con esa fuerza · p: cuánto se siente la pausa · s: sonidos de paso, mientras Música no ponga los suyos
const T = (a, r, f, o = {}) => ({ a, r, f, ...o }), TA = ['tajo', 1.1, 1.2], AI = ['mazoAire', 1.1, 1], PI_ = ['pisoton', 1.2, .9], RO = ['rompe', .9, .9], IM = ['impactoG', 1, 1];
export const CADENA2 = {
  sable: {
    r: { tp: .46, dano: 5.6, otros: .45, k: 1.25, radio: 104, g: [T('todos', 96, .4, { s: [TA] }), T('todos', 110, .6, { v: [120, 130], p: 1, s: [['tajo', 1.2, .95]] })] },
    2: { tp: .42, dano: 5.3, otros: .5, k: 1.2, radio: 124, paso: 74, g: [T('cono', 104, .3, { ab: 1.3, s: [['tajo', 1, 1.4]] }), T('cono', 110, .3, { ab: 1.3, s: [['tajo', 1, 1.25]] }), T('todos', 124, .4, { v: [130, 130], p: 1, s: [['tajo', 1.2, 1]] })] },
    3: { tp: .48, dano: 6.1, otros: .5, k: 1.45, radio: 152, paso: 72, g: [T('todos', 118, .25, { v: [0, 200], s: [['tajo', 1, 1.3]] }), T('todos', 124, .25, { s: [['tajo', 1, 1.5]] }), T('todos', 152, .5, { v: [170, 190], p: 1.1, s: [['tajo', 1.3, .8], RO] })] } },
  mandoble: {
    r: { tp: .85, dano: 5, otros: .5, fila: 0, k: 1.5, radio: 122, ancho: 0, paso: 46, g: [T('cono', 122, 1, { ab: 1.1, v: [60, 320], p: 1, s: [AI, IM] })] },
    2: { tp: .85, dano: 4.7, otros: .55, fila: 0, k: 1.4, radio: 158, ancho: 0, paso: 78, g: [T('todos', 134, .45, { s: [AI] }), T('todos', 158, .55, { v: [200, 130], p: 1, s: [['mazoAire', 1.3, .8]] })] },
    3: { tp: .95, dano: 5.6, otros: .5, fila: 0, k: 1.7, radio: 190, ancho: 0, paso: 66, tiembla: 2.6, g: [T('cono', 130, .4, { ab: 1.2, p: .8, s: [PI_] }), T('cono', 190, .6, { ab: .75, v: [150, 280], p: 1.2, s: [RO, ['pisoton', 1.4, .75]] })] } },
  lanza: {
    r: { tp: .6, dano: 3.5, otros: .6, k: 1.35, radio: 186, paso: 78, g: [T('linea', 104, .25, { w: 30, s: [['tajo', .9, 1.5]] }), T('linea', 124, .25, { w: 30, s: [['tajo', .9, 1.35]] }), T('linea', 186, .5, { w: 36, v: [200, 110], p: 1, s: [['tajo', 1.2, 1]] })] },
    2: { tp: .55, dano: 3.3, otros: .6, fila: 0, k: 1.3, radio: 146, paso: 42, g: [T('todos', 122, .45, { s: [AI] }), T('todos', 146, .55, { v: [170, 130], p: 1, s: [['mazoAire', 1.1, 1.2]] })] },
    3: { tp: .62, dano: 4.2, otros: .55, fila: 0, k: 1.6, radio: 112, paso: 120, g: [T('todos', 112, 1, { ad: 52, v: [140, 260], p: 1.2, s: [PI_, RO] })] } },
  hacha: {
    r: { tp: .8, dano: 6.2, otros: .45, k: 1.45, radio: 116, paso: 90, g: [T('cono', 112, .45, { ab: 1.2, s: [AI, TA] }), T('cono', 116, .55, { ab: 1.2, v: [90, 240], p: 1, s: [['mazoAire', 1.2, .85], IM] })] },
    2: { tp: .8, dano: 5.7, otros: .55, k: 1.5, radio: 140, paso: 90, g: [T('cono', 140, .45, { ab: 1.4, j: 5, s: [AI] }), T('cono', 92, .55, { ab: 1.3, v: [230, 120], p: 1.2, s: [IM, ['golpe', 1.2, .7]] })] },
    3: { tp: .9, dano: 7.2, otros: .5, k: 1.8, radio: 170, paso: 120, tiembla: 2.8, g: [T('todos', 104, .2, { s: [AI] }), T('todos', 104, .2, { s: [['mazoAire', 1.1, 1.2]] }), T('cono', 170, .6, { ab: .9, v: [130, 300], p: 1.3, s: [PI_, IM, RO] })] } },
  guadana: {
    r: { tp: .75, dano: 4.3, otros: .6, k: 1.25, radio: 152, paso: 50, g: [T('cono', 146, .4, { ab: 1.5, s: [TA] }), T('todos', 152, .6, { j: 4.6, p: 1, s: [AI, ['tajo', 1.2, .85]] })] },
    2: { tp: .7, dano: 4, otros: .6, k: 1.25, radio: 136, paso: 80, g: [T('cono', 126, .3, { ab: 1, s: [TA] }), T('cono', 130, .3, { ab: 1, s: [['tajo', 1.1, 1.3]] }), T('cono', 136, .4, { ab: 1.1, v: [60, 320], p: 1, s: [['tajo', 1.3, .85]] })] },
    3: { tp: .8, dano: 5.2, otros: .6, k: 1.5, radio: 168, paso: 90, g: [T('cono', 150, .5, { ab: 1.2, p: 1, s: [PI_, TA] }), T('todos', 176, .5, { j: 5.4, p: 1.1, s: [RO, ['soplo_f', 1, .8]] })] } },
  guantes: {
    r: { tp: .42, dano: 4.8, otros: .35, k: 1.4, radio: 104, paso: 100, g: [T('cono', 100, .4, { ab: 1, s: [['golpe', 1.1, 1.1]] }), T('cono', 104, .6, { ab: 1, v: [40, 330], p: 1, s: [['golpe', 1.3, .8], IM] })] },
    2: { tp: .4, dano: 4.9, otros: .4, k: 1.4, radio: 118, paso: 100, g: [T('cono', 104, .18, { ab: 1, s: [['golpe', 1, 1.3]] }), T('cono', 104, .18, { ab: 1, s: [['golpe', 1, 1.4]] }), T('cono', 104, .18, { ab: 1, s: [['golpe', 1, 1.5]] }), T('cono', 118, .46, { ab: 1, v: [260, 120], p: 1.1, s: [['golpe', 1.4, .75], IM] })] },
    3: { tp: .45, dano: 6, otros: .5, k: 1.6, radio: 140, paso: 110, g: [T('todos', 104, .2, { s: [['golpe', 1, 1.2]] }), T('todos', 104, .2, { s: [['golpe', 1, 1.1]] }), T('todos', 140, .6, { v: [150, 260], p: 1.3, s: [PI_, IM, RO] })] } },
  arco: {
    r: { tp: .85, dano: 5.6, otros: .5, fila: 0, k: 1.15, ancho: 0, largo: 420, mira: 360, g: [T('abanico', 420, .5, { w: 26, s: [['flecha', 1.3, 1.1]] }), T('linea', 460, .5, { w: 30, v: [170, 60], p: .6, s: [['flecha', 1.4, .85]] })] },
    2: { tp: .85, dano: 5.2, otros: .55, fila: 0, k: 1.2, ancho: 0, radio: 92, mira: 420, punto: 1, g: [T('cono', 130, .5, { ab: 1.2, v: [170, 90], s: [['flecha', 1.1, .8], ['impacto', 1, 1]] }), T('punto', 92, .5, { v: [40, 90], p: .6, s: [['flecha', 1.3, .95], ['impacto', 1, 1.2]] })] },
    3: { tp: .95, dano: 6, otros: .6, fila: 0, k: 1.4, ancho: 0, radio: 120, mira: 460, punto: 1, g: [T('punto', 1, 0, { s: [['flecha', 1.5, .7]] }), T('punto', 110, .3, { s: [['impacto', 1, 1.2]] }), T('punto', 110, .3, { s: [['impacto', 1, 1.1]] }), T('punto', 120, .4, { v: [140, 220], p: .8, s: [['impacto', 1.2, .9], RO] })] } },
  ballesta: {
    r: { tp: .65, dano: 7.2, otros: .5, k: 1.4, radio: 150, largo: 420, mira: 260, g: [T('cono', 150, .55, { ab: .6, v: [150, 90], s: [['disparo', 1.4, .8]] }), T('linea', 420, .45, { w: 30, v: [190, 70], p: .7, s: [['disparo', 1.2, 1]] })] },
    2: { tp: .65, dano: 6.9, otros: .5, k: 1.3, largo: 420, mira: 380, g: [1.1, 1.15, 1.2, 1.25].map(r => T('linea', 420, .17, { w: 28, s: [['disparo', 1, r]] })).concat(T('linea', 420, .32, { w: 32, v: [200, 80], p: .7, s: [['disparo', 1.4, .85]] })) },
    3: { tp: .75, dano: 7.9, otros: .55, k: 1.7, radio: 112, mira: 420, punto: 1, g: [T('todos', 104, .35, { v: [170, 160], s: [['disparo', 1.2, .8], RO] }), T('punto', 112, .65, { v: [160, 260], p: 1, s: [['disparo', 1.5, .55], IM, RO] })] } },
  baston: {
    r: { tp: .7, dano: 3.5, otros: .5, k: 1.3, radio: 120, mira: 260, g: [T('todos', 120, .45, { s: [['orbe', 1, 1.1]] }), T('linea', 200, .55, { w: 44, v: [200, 110], p: .8, s: [['orbe', 1.2, .8], ['soplo_f', .9, 1]] })] },
    2: { tp: .7, dano: 3.3, otros: .55, k: 1.35, radio: 148, mira: 260, g: [T('todos', 130, .45, { s: [['orbe', 1.1, .9], PI_] }), T('todos', 148, .55, { v: [200, 130], p: .8, s: [['soplo_f', 1.1, .8], IM] })] },
    3: { tp: .8, dano: 3.8, otros: .55, k: 1.5, radio: 120, mira: 360, punto: 1, g: [T('punto', 84, .25, { s: [['orbe', 1.1, 1]] }), T('punto', 96, .25, { s: [['orbe', 1.1, .9]] }), T('punto', 120, .5, { v: [150, 240], p: 1, s: [['orbe', 1.3, .6], IM, RO] })] } },
};

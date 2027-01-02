// Golpe cargado: todos los números en un solo lugar.
// tp: segundos para llenarlo · dano: fuerza lleno (1 = golpe normal del combo, 1.6 = el último) · flojo: si se suelta apenas empieza; entre uno y otro sube parejo con lo que llevaba cargado
// otros: cuánto de esa fuerza le llega a los demás · fila: 1, baja así con cada uno que atraviesa
// La regla (Briand, 2027-01-01, daño proporcional): lleno y a uno solo pega lo que haría el combo en ese mismo tiempo, o un poco más, y nunca menos de 2,5 básicos; a los demás les llega bastante menos; la E pega de 1,7 veces para arriba. Lleno también suelta el remate del arma (ley, maestría, mejoras), para que crezca igual que el combo. Medido con tj/cg_dano9.py
// empuje: empujón de más; el peso ya lanza al enemigo, y con más choca contra la pared y el mazo pasa a su Q
// k: peso del golpe (1.5 o más rompe el escudo del Bastión) · mov: qué tan rápido camina mientras carga (1 = normal)
// Distancias en el tamaño de Iria: 43 = un cuadro del mapa. radio: alcance · largo y ancho: del camino · mira: desde dónde busca a quién
export const CARGADO = {
  mazo: { tp: 1, dano: 3.2, otros: 0.5, flojo: 1.1, k: 1.6, mov: .34, radio: 118, empuje: 0, tiembla: 2.6 },
  lanza: { tp: .65, dano: 2.9, otros: 0.6, fila: 1, flojo: 1.05, k: 1.35, mov: .46, largo: 250, ancho: 36 },
  dagas: { tp: .35, dano: 3.4, otros: 0.4, flojo: .7, k: 1.3, mov: .62, salto: 200, detras: 46 },
  // levanta: los livianos suben por el aire (alto: con qué fuerza)
  espada: { tp: .6, dano: 4.5, otros: 0.4, flojo: 1, k: 1.3, mov: .5, radio: 112, alto: 330 },
  // cortes callados: un círculo a distancia que se abre al guardar la hoja
  sable: { tp: .5, dano: 5.3, otros: 0.35, flojo: .9, k: 1.1, mov: .55, radio: 98, mira: 230 },
  // parte el piso al frente
  mandoble: { tp: .9, dano: 4.35, otros: 0.5, fila: 1, flojo: 1.1, k: 1.5, mov: .36, largo: 320, ancho: 44 },
  // salta (salto: hasta dónde), se clava y arranca: la fuerza se reparte en los dos golpes
  hacha: { tp: .85, dano: 5.3, otros: 0.4, flojo: 1.1, k: 1.5, mov: .38, radio: 104, salto: 190, mira: 240 },
  // vuelta entera que los trae al frente
  guadana: { tp: .8, dano: 2.55, otros: 0.55, flojo: 1, k: 1.2, mov: .4, radio: 152 },
  // un puño a uno solo; vuelo: con qué fuerza sale
  guantes: { tp: .45, dano: 4.5, otros: 0.3, flojo: .9, k: 1.4, mov: .6, radio: 104, largo: 190, vuelo: 270, mira: 200 },
  // atraviesa todo el camino
  arco: { tp: .75, dano: 6.6, otros: 0.55, fila: 1, flojo: .9, k: 1.1, mov: .5, largo: 540, ancho: 30, mira: 480 },
  // abanico corto
  ballesta: { tp: .7, dano: 7, otros: 0.5, flojo: .9, k: 1.3, mov: .45, radio: 176, mira: 220 },
  // esfera: junta: cuánto los jala antes de reventar
  // ---- transformaciones. La misma regla: proporcional a su propio golpe normal y por debajo de su E
  // alas: se abren y se cierran al frente · fuera: qué tan lejos llega el barrido
  paladina: { tp: .8, dano: 2.7, otros: .55, flojo: 1, k: 1.3, mov: .55, radio: 176, mira: 230 },
  // salta sobre la presa y la desgarra: cuatro golpes se reparten la fuerza
  verduga: { tp: .6, dano: 4, otros: .4, flojo: 1, k: 1.25, mov: .6, radio: 92, salto: 250, mira: 300, cae: .32 },
  // el tronco se clava en uno y le crecen ramas que alcanzan a los de al lado
  cazadora: { tp: .85, dano: 9.4, otros: .45, flojo: .9, k: 1.3, mov: .45, radio: 104, largo: 480, mira: 480 },
  // rayo seguido de fuego y hielo: seis golpes se reparten la fuerza
  arcanista: { tp: .9, dano: 8.6, otros: .5, flojo: .9, k: .8, mov: .5, largo: 330, ancho: 34, mira: 320 },
  baston: { tp: .75, dano: 3.1, otros: 0.45, flojo: .9, k: 1.2, mov: .45, radio: 92, junta: .42, mira: 280 },
};
// el punto justo: segundos después de llenarse en que soltar pega más, y cuánto más
export const JUSTO = { dura: .28, mas: 1.15 };

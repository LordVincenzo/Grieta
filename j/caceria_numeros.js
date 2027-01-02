// Números de la Cacería. Se cambian aquí y en ningún otro lado. (0.07 = 7 %)
export const CAZA = {
  // Vida que le falta al jefe al empezar la pelea final, con 0, 1, 2 y 3 trampas acertadas
  heridas: [0, 0.07, 0.14, 0.20],

  // Lo que cae. Parte de la vida TOTAL que le quita a cada quien, y el golpe a Iria (un puño de Raigón es 24)
  //   comun: enemigo normal · marcado: los que brillan · capitan: capitanes y guardián de piedra
  //   aturde: segundos sin moverse · cansa: 1 si cansa al jefe
  cae: {
    columna: { comun: 0.75, marcado: 0.45, capitan: 0.12, iria: 26, aturde: 1.6, cansa: 1 },
    arbol:   { comun: 0.65, marcado: 0.40, capitan: 0.10, iria: 22, aturde: 1.4, cansa: 1 },
    muro:    { comun: 0.55, marcado: 0.35, capitan: 0.08, iria: 18, aturde: 1.2, cansa: 1 },
    farol:   { comun: 0.20, marcado: 0.10, capitan: 0.02, iria: 8,  aturde: 0.5, cansa: 0 },
  },
  descanso: 20, // segundos que pasan antes de poder cansar otra vez al jefe tumbándole algo

  // Fuego del farol: cada medio segundo. Al jefe no le hace nada
  fuego: { dura: 5, comun: 0.05, marcado: 0.03, capitan: 0.006, iria: 6 },

  // Cofre del final: cuántas de las tres piezas para escoger son del jefe, con 0, 1, 2 y 3 trampas (la Clásica da 1)
  piezas: [2, 2, 2, 3],

  // Además del cofre: la primera vez que ganas esta Cacería, y las siguientes
  primera: { coronas: 200, nucleos: 2 },
  otras: { coronas: 60, nucleos: 0 },
};

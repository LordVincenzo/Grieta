// Números de Robo y escape. Se cambian aquí y en ningún otro lado. (0.08 = 8 %)
// Las coronas de esta tabla se multiplican solas por el peligro elegido, igual que en la partida normal.
export const ROBO = {
  // Por salir con la reliquia: la primera vez, y las siguientes
  primera: { coronas: 100, nucleos: 3 },
  otras: { coronas: 20, nucleos: 0 },

  // Por cada uno de los 3 cofres de la huida, al cruzar la salida. "todos" es el extra por llevarse los tres
  porCofre: { coronas: 15 },
  todos: { coronas: 15, nucleos: 1 },

  // Por tomar la reliquia sin que nadie te viera
  callado: { coronas: 30, nucleos: 1 },
  calladoOtras: { coronas: 10, nucleos: 0 }, // desde el segundo robo

  // 1 = ganar un robo cuenta como una salida completa: abre peligros, duelos y vecinos. 0 = solo da sus premios
  abre: 0,

  // Lo que suelta cada cofre al abrirlo, en orden: el último queda más lejos o más tarde y da más
  cofres: [
    { coronas: 6, esencia: 5, pociones: 0 },
    { coronas: 9, esencia: 7, pociones: 1 },
    { coronas: 14, esencia: 10, pociones: 0 },
  ],

  // Lava: parte de la vida TOTAL que quita cada vez, y cada cuántos segundos. Dos segundos dentro quitan cerca de un tercio
  lava: { cada: 0.6, parte: 0.08 },

  // Cada cofre de la huida de la Forja frena la lava estos segundos (va a la quinta parte). 0 lo quita. La Cumbre no lo usa
  frenaCofre: 5,
};

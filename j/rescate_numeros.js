// Números del Rescate. Se cambian aquí y en ningún otro lado. (0.35 = 35 %)
export const RESC = {
  // Cuánto aguanta Trazo. Un golpe común es de 10 a 20; uno de jefe, de 24 a 32
  aguanta: 95,       // daño que soporta antes de caer, si Iria está lejos
  conIria: 9,        // a esta distancia o menos, Iria lo cuida
  cuidado: 0.5,      // parte del golpe que recibe cuando Iria lo cuida
  tope: 0.25,        // lo más que le quita un solo golpe, de toda su vida
  // Según el peligro (1, 2, 3, 4): cuánto le duelen los golpes, segundos sin recibir otro, y cazadores de más al cambiar de fase
  // Con esto cae casi nunca en Peligro 1 y cerca de una vez en Peligro 3. Se mide con tj/durtz9.py
  hoy: { duele: [0.4, 0.75, 1.15, 1.45], respiro: [6, 5.3, 4.4, 3.8], mas: [0, 0, 0, 1] },     // con la Velmora de siempre, que pega seguido
  nueva: { duele: [1, 2.1, 3.2, 4.3], respiro: [5, 3.5, 2, 1.5], mas: [0, 1, 2, 2] }, // con la Velmora nueva, que pega menos veces
  sana: { tras: 6, porSegundo: 0.03 }, // segundos sin golpes para empezar a recuperarse, y cuánto recupera

  // Pelea final: al cambiar de fase, salen cazadores que van por Trazo. 0 los quita
  manda: { fase2: 1, fase3: 2, tras: 3.5, lejos: 9 }, // cuántos, segundos después del cambio, distancia mínima a Trazo al salir

  // Cuando cae
  cerca: 2.6,        // distancia para levantarlo
  levanta: 2.2,      // segundos que hay que quedarse
  espera: 25,        // segundos antes de perderlo. Mientras lo levantas no debería correr
  vuelve: 0.85,      // vida con la que se pone de pie

  // Su ayuda, una vez por zona: un círculo en el piso. A los jefes no los frena
  ayuda: { radio: 4.5, dura: 6, comun: 0.5, capitan: 0.75, cura: 0.02, trazo: 0.25 }, // velocidad que les queda; vida que recupera Iria por segundo adentro; vida que recupera Trazo

  // Premio, además del cofre del jefe. Las coronas se multiplican solas por el peligro
  primera: { coronas: 150, nucleos: 3 },  // la primera vez que lo salvas
  otras: { coronas: 60, nucleos: 1 },     // las siguientes
  sinTrazo: { coronas: 30, nucleos: 0 },  // ganaste, pero lo perdiste
  porPista: { coronas: 12 },              // por cada una de las tres pistas
};

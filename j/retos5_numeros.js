// Retos para salir. Todos los números en un solo lugar
// n nombre · s qué cambia (en el botón) · l lo mismo con detalle (al tocarlo) · c color · premio lo que se gana la primera vez
export const RETOS = {
  arma: { n: 'Arma prestada', s: 'Otra arma en cada zona', c: '#ffc46a', premio: 'La prestada pega con tu rango. Al ganar te quedas con una, que empieza sin rango', rareza: 2 },
  cristal: { n: 'Filo de cristal', s: 'Pegas y recibes el doble', c: '#8fe4ff', premio: 'Ganas tres núcleos', da: 2, recibe: 2, nucleos: 3 },

  manos: { n: 'Solo tus manos', s: 'Sin Q, sin E, sin transformarte', l: 'Solo combo, golpe cargado y esquive. Pegar seguido sube tu ritmo y pegas más duro', c: '#ffcf4a', premio: 'Un rastro dorado para tus armas', cos: 'estela_oro', tuyo: 'El rastro dorado es tuyo',
    golpes: [8, 20, 40],        // golpes seguidos para subir a ritmo 1, 2 y 3
    sube: [0.2, 0.4, 0.65],     // cuánto más daño en cada ritmo
    aguanta: 4,                 // segundos sin pegar, en plena pelea, antes de que empiece a bajar
    baja: 7 },                  // golpes que se pierden por segundo cuando baja

  vida: { n: 'Una sola vida', s: 'Si caes, se acabó', l: 'Hoy tienes tres. Aquí, si caes, se acabó. Limpia una zona sin que te toquen y te curas y pegas más', c: '#ff8a6a', premio: 'Una capa rasgada de la Grieta', cos: 'capa_grieta', tuyo: 'La capa rasgada es tuya',
    vidas: 1,
    cura: 0.35,                 // parte de la vida que vuelve al limpiar una zona sin que te toquen
    fuerza: 0.08, tope: 5 },    // daño de más por cada zona así, y cuántas se suman

  aliento: { n: 'Último aliento', s: 'Lo que derrotas revienta', l: 'Lo que derrotas revienta un segundo después. Pega y quítate: también revienta a los demás', c: '#ff9a3a', premio: 'Un trofeo para tu campamento', trofeo: 1, tuyo: 'El trofeo te espera en la sala',
    espera: 1,                  // segundos entre la caída y el estallido
    radio: 2.6, radioElite: 3.5,
    duele: 20, dueleElite: 30,  // a Iria
    pega: 42 },                 // a los demás enemigos (se multiplica por tu fuerza)

  sigue: { n: 'La Grieta te sigue', s: 'No puedes quedarte quieto', l: 'Una pared morada avanza detrás de ti y no puedes quedarte quieto. Cada derrotado la hace retroceder', c: '#9a86ff', premio: 'Un casco con cuernos de la Grieta', cos: 'casco_grieta', tuyo: 'El casco con cuernos es tuyo',
    ventaja: 15,                // pasos que te da al empezar cada mundo y al volver de una caída
    espera: 3.5,                // segundos quieta al empezar
    paso: 3.2, hueco: 9, empuje: 0.45, min: 2, max: 11, // camina a "paso"; si te alejas más de "hueco" corre, si estás cerca afloja
    pelea: 1, orilla: 13,       // mientras peleas corre hasta la orilla de la zona (a "orilla" pasos de donde se detiene) y de ahí entra despacio
    centro: 2, jefe: 4,         // en pelea se detiene a estos pasos antes del centro (con jefe, más atrás)
    cuida: 4,                   // y a estos del faro, los sellos o los tótems que haya que atender
    retrocede: 1.3, elite: 2.5,   // pasos que pierde por cada derrotado
    golpeJefe: 24,              // pasos que pierde, repartidos, mientras le bajas toda la vida a un jefe
    limpia: 6, aturde: 2.5,     // al limpiar una zona retrocede estos pasos y se queda quieta estos segundos
    quema: 0.07, cada: 0.6,     // parte de la vida que quita por toque y cada cuánto; rodando no quema
    zarpa: { cada: [7, 10], aviso: 1.05, radio: 2.1, duele: 15, alcance: 13 } }, // el zarpazo que lanza cuando la tienes cerca
};
export const OTRAS = 0.5; // desde la segunda vez: coronas de más (0.5 = 50 %)
export const OTRASN = 1; // y núcleos

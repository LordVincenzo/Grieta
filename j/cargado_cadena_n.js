// Combos cargados: los números. 'r' = remate (sostener después del 2.º básico o más), 2 y 3 = segundo y tercer cargado seguido. El suelto (1) no está aquí: no cambia.
// Lo que no se pone se toma del cargado suelto del arma. tp: segundos para llenarlo · dano: fuerza lleno, repartida entre sus golpes · paso: hasta dónde se lanza para alcanzar al que tiene delante
export const CADENA = {
  espada: { r: { tp: .55, dano: 5.4, otros: .45, k: 1.35, radio: 118, paso: 70 }, 2: { tp: .48, dano: 4.3, otros: .6, k: 1.3, radio: 128, paso: 60 }, 3: { tp: .52, dano: 5.8, otros: .5, k: 1.55, radio: 126, paso: 90 } },
  mazo: { r: { tp: .95, dano: 3.9, otros: .5, k: 1.5, radio: 136, paso: 60 }, 2: { tp: 1, dano: 3, otros: .65, k: 1.5, radio: 112, paso: 60 }, 3: { tp: 1.15, dano: 3.5, otros: .6, k: 1.8, radio: 158, paso: 110, tiembla: 3.4 } },
  dagas: { r: { tp: .32, dano: 3.7, otros: .45, k: 1.25, radio: 92, paso: 90 }, 2: { tp: .28, dano: 3.8, otros: .5, k: 1.2, radio: 96 }, 3: { tp: .3, dano: 6.2, otros: .5, k: 1.4, radio: 104, paso: 90 } },
};
// ventana: cuánto hay para encadenar desde que el golpe ya deja · justo: el momento premiado (desde, hasta) · llena: cuánto menos tarda en llenarse · mas: cuánto más pega · avisa: con cuánta anticipación se anuncia
export const ENCADENA = { ventana: .5, justo: [-.06, .25], llena: .7, mas: 1.1, avisa: .45 };
// para la tarjeta del patio: b = básico, C = cargado
export const COMBC9 = Object.fromEntries(Object.keys(CADENA).map(k => [k, [{ n: 'Remate', p: 'bbC' }, { n: 'Cadena', p: 'CCC' }, { n: 'Completo', p: 'bbCCC' }]]));

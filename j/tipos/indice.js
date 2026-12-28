// Una línea por tipo de arma: su módulo y sus recorridos horneados.
import * as sable from './sable.js'; import { P as sableP } from './sable.p.js';
import * as dagas from './dagas.js'; import { P as dagasP } from './dagas.p.js';
import * as guantes from './guantes.js'; import { P as guantesP } from './guantes.p.js';
import * as mandoble from './mandoble.js'; import { P as mandobleP } from './mandoble.p.js';
import * as hacha from './hacha.js'; import { P as hachaP } from './hacha.p.js';
import * as lanza from './lanza.js'; import { P as lanzaP } from './lanza.p.js';
import * as arco from './arco.js'; import { P as arcoP } from './arco.p.js';
import * as ballesta from './ballesta.js'; import { P as ballestaP } from './ballesta.p.js';
import * as baston from './baston.js'; import { P as bastonP } from './baston.p.js';
export const TIPOS = [sable, dagas, guantes, mandoble, hacha, lanza, baston, arco, ballesta];
export const PIS = { ...sableP, ...dagasP, ...guantesP, ...mandobleP, ...hachaP, ...lanzaP, ...arcoP, ...ballestaP, ...bastonP };

/** Matériel des ateliers de physique-chimie de 3e, une ligne par objet, regroupé par atelier. */
import { equiper, type GroupeMateriel } from '../core/atelier';

const GROUPES: GroupeMateriel[] = [
];

export const EQUIPEMENTS_PC_3E = equiper('physique', GROUPES);

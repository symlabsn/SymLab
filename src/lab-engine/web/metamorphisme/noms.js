// Matériel de l'atelier « Des roches transformées sans fondre » : nom affiché et sélection ; aspect d'un bloc cuit et pressé.
import * as THREE from 'three';
import { ASPECTS, meler } from '../svt3d/roche-solide';

export const NOMS = {
  'coffret-roches': 'Coffret de roches',
  'marteau-geologue': 'Marteau de géologue',
  'lames-minces-roches': 'Microscope et lames minces',
  'acide-roches': 'Acide dilué',
  'plaque-verre-roches': 'Plaque de verre',
  'presse-chauffante': 'Presse chauffante',
  'diagramme-pression-temperature': 'Écran température et pression',
  'coupe-terrain-roches': 'Tranche de croûte',
  carotteuse: 'Carotteuse',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
/** Couleur de chaque roche, la même sur l'écran, en 2D et dans les légendes. */
export const COULEURS = { argile: '#a7a497', ardoise: '#53627a', micaschiste: '#a9aeb4', gneiss: '#8c6f5c', granite: '#d9a58e', 'gneiss-oeille': '#b98a70', gres: '#d8a56c', quartzite: '#ece2cf', calcaire: '#e3d6b0', marbre: '#f3f1ee', 'schiste-tachete': '#7f786c', corneenne: '#4a474a', migmatite: '#e8643a' };

const FROID = {
  argile: [[230, 'argile'], [320, 'schiste-tachete'], [400, 'schiste-tachete'], [470, 'corneenne'], [740, 'corneenne'], [790, 'migmatite']],
  gres: [[280, 'gres'], [400, 'quartzite'], [740, 'quartzite'], [790, 'migmatite']],
  calcaire: [[280, 'calcaire'], [420, 'marbre']],
  granite: [[740, 'granite'], [790, 'migmatite']],
};
const SERRE = {
  argile: [[170, 'argile'], [260, 'ardoise'], [380, 'ardoise'], [470, 'micaschiste'], [580, 'micaschiste'], [660, 'gneiss'], [740, 'gneiss'], [790, 'migmatite']],
  gres: FROID.gres,
  calcaire: FROID.calcaire,
  granite: [[380, 'granite'], [470, 'gneiss-oeille'], [580, 'gneiss-oeille'], [670, 'gneiss'], [740, 'gneiss'], [790, 'migmatite']],
};
const lire = (l, T, o) => { let i = 0; while (i < l.length && T > l[i][0]) i++; if (i === 0) return meler(ASPECTS[l[0][1]], ASPECTS[l[0][1]], 0, o); if (i === l.length) return meler(ASPECTS[l[i - 1][1]], ASPECTS[l[i - 1][1]], 0, o); return meler(ASPECTS[l[i - 1][1]], ASPECTS[l[i][1]], (T - l[i - 1][0]) / (l[i][0] - l[i - 1][0]), o); };
const [A, B] = [{}, {}];
/** Aspect continu d'un bloc qui a connu T (°C) et P (MPa). */
export function aspectDe(depart, T, P, o = {}) {
  return meler(lire(FROID[depart], T, A), lire(SERRE[depart], T, B), THREE.MathUtils.smoothstep(P, 110, 165), o);
}

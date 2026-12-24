// Matériel de l'atelier « Le rein, station d'épuration » : noms affichés, sélection, couleurs, trajet du tube du néphron.
import * as THREE from 'three';
import { REPERES } from '@/lab-engine/models/rein/modele';

export const NOMS = {
  'torse-urinaire': 'Torse transparent',
  'rein-ouvert': 'Rein gauche, ouvert',
  'traceur-urinaire': 'Traceur',
  'nephron-geant': 'Néphron',
  'sonde-nephron': 'Micropipette',
  'tubes-analyse': 'Plasma et urine',
  'bandelettes-urine': 'Bandelettes',
  'colonnes-eau': 'Colonnes d’eau',
  'rein-artificiel': 'Rein artificiel',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const COULEUR = { eau: '#58b7ee', sels: '#9a6bd0', glucose: '#2f6fd0', uree: '#e6b21c', proteines: '#e2702a' };
export const NOM = { eau: 'eau', sels: 'sels', glucose: 'glucose', uree: 'urée', proteines: 'protéines' };
/** Couleur de l'urine : de très claire à foncée. */
export const couleurUrine = (k) => `#${new THREE.Color('#f8ec9c').lerp(new THREE.Color('#f2c21e'), Math.min(1, k * 2)).lerp(new THREE.Color('#b5600a'), Math.max(0, k * 2 - 1)).getHexString()}`;

// ——— Tube du néphron, déroulé. Unités de la scène, origine au milieu du panneau.
const PTS = [
  [[-1.38, 1.3, 0], [-1.12, 1.22, 0.04], [-0.98, 1.46, 0.12], [-0.76, 1.52, 0.02], [-0.72, 1.2, -0.06], [-0.92, 1.0, 0.06], [-0.66, 0.86, 0.14], [-0.42, 1.06, 0.04], [-0.36, 1.4, -0.04], [-0.1, 1.44, 0.08], [0.0, 1.14, 0.06], [0.0, 0.84, 0]],
  [[0.0, 0.84, 0], [0.0, 0.3, 0], [0.0, -0.5, 0], [0.02, -1.06, 0], [0.19, -1.26, 0], [0.36, -1.06, 0], [0.38, -0.5, 0], [0.38, 0.3, 0], [0.38, 0.84, 0]],
  [[0.38, 0.84, 0], [0.42, 1.12, 0.06], [0.62, 1.42, 0.02], [0.84, 1.34, 0.12], [0.78, 1.06, 0.1], [0.98, 0.9, 0], [1.2, 1.1, 0.04], [1.34, 1.36, 0.02], [1.6, 1.28, 0]],
  [[1.6, 1.28, 0], [1.72, 1.06, 0], [1.74, 0.6, 0], [1.74, -0.2, 0], [1.74, -0.8, 0], [1.74, -1.14, 0]],
];
export const PORTIONS = PTS.map((l) => new THREE.CatmullRomCurve3(l.map((p) => new THREE.Vector3(...p)), false, 'centripetal'));
const BORNES = [REPERES.capsule, REPERES.tube, REPERES.anse, REPERES.distal, REPERES.fin];
/** Point du tube à la position s (0 : capsule, 1 : sortie). */
export function pointTube(s, v = new THREE.Vector3()) {
  const i = Math.max(0, Math.min(3, BORNES.findIndex((b, k) => k > 0 && s <= b) - 1));
  return PORTIONS[i].getPointAt(Math.min(1, Math.max(0, (s - BORNES[i]) / (BORNES[i + 1] - BORNES[i]))), v);
}
/** Position la plus proche d'un point touché. */
export function plusProche(p) { let [m, d] = [0, 9]; const v = new THREE.Vector3(); for (let i = 0; i <= 200; i++) { const e = pointTube(i / 200, v).distanceTo(p); if (e < d) [m, d] = [i / 200, e]; } return Math.round(m * 100) / 100; }
/** Rayon du tube. */
export const rayonTube = (s) => (s < 0.32 ? 0.118 : s < 0.38 ? 0.118 - ((s - 0.32) / 0.06) * 0.05 : s < 0.62 ? 0.068 : s < 0.68 ? 0.068 + ((s - 0.62) / 0.06) * 0.032 : s < 0.8 ? 0.1 : 0.13);

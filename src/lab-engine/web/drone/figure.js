// Repère partagé entre la vue 3D et la vue 2D, et écriture courte d'un déplacement.
import { TERRAIN } from '@/lab-engine/models/drone/modele';
import { fr } from '@/lab-engine/core/atelier';

/** Point du terrain (cases) vers la position au sol [x, z] de la scène. */
export const auSol = ([x, y]) => [x - TERRAIN[0] / 2, TERRAIN[1] / 2 - y];
export const court = ([a, b]) => (Math.abs(a) < 1e-9 && Math.abs(b) < 1e-9 ? '0' : [Math.abs(a) > 1e-9 && `${a > 0 ? '→' : '←'} ${fr(Math.abs(a))}`, Math.abs(b) > 1e-9 && `${b > 0 ? '↑' : '↓'} ${fr(Math.abs(b))}`].filter(Boolean).join('  '));
export const COULEURS = ['#2f7de0', '#f07a1f', '#a855c9', '#d9483b'];

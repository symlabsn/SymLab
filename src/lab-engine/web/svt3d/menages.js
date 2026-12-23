// Familles et couchages du quartier : données sans 3D, lues aussi par le plan en 2D.
import { alea } from './bruit';

/** Places de couchage dans la maison : [x, y, z, rotation]. Deux adultes au lit, enfants au matelas. */
export const COUCHAGES = [
  [0.62, 0.45, -0.05, -Math.PI / 2],
  [1.15, 0.45, -0.05, -Math.PI / 2],
  [-1.18, 0.17, -0.18, -Math.PI / 2],
  [-0.72, 0.17, -0.18, -Math.PI / 2],
  [-0.95, 0.17, -0.18, -Math.PI / 2],
];

/** Tire au sort (graine fixe) une famille de cinq personnes. */
export function famille(graine) {
  const r = alea(900 + graine * 17);
  const pick = (n) => Math.floor(r() * n);
  return ['femme', 'homme', 'enfant', 'enfant', graine % 3 === 0 ? 'homme' : graine % 3 === 1 ? 'femme' : 'enfant'].map((qui) => ({ qui, allure: pick(6), teint: pick(5), taille: qui === 'enfant' ? 0.82 + r() * 0.3 : 0.96 + r() * 0.08, phase: r() * 6 }));
}

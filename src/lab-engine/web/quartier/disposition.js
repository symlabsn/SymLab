// Plan du quartier fictif (mètres) : 12 maisons en trois rangs, une place centrale avec le puits,
// le poste de santé au fond. La 3D et le plan 2D lisent les mêmes positions.
import { COUCHAGES, famille } from '../svt3d/menages';
import { TYPES_GITE } from '../svt3d/noms-gites';

const COLONNES = [-8.9, -4.25, 4.25, 8.9];
const RANGS = [-6.1, -0.6, 4.9];
export const MAISONS = Array.from({ length: 12 }, (_, i) => ({ x: COLONNES[i % 4] + [0.15, -0.1, 0.1, -0.15][Math.floor(i / 4)], z: RANGS[Math.floor(i / 4)] + [0, 0.25, -0.1, 0.15][i % 4] }));
/** Point de la cour (devant la façade), dans le repère de la maison. */
export const COUR = 1.35;
export const PUITS = { x: 0, z: 0.9 };
export const POSTE = { x: 0, z: -7 };
export const ETENDUE = { x: 11.7, z: 8.8 };

/** Huit petits gîtes que l'on peut vider (rangs 0 à 7), deux mares (8 et 9) qui restent. */
export const GITES = [
  [-6.6, 2.3],
  [6.6, -3.1],
  [-2.2, -4.4],
  [1.75, 1.9],
  [2.3, -2.6],
  [-6.55, 7.0],
  [6.6, 6.4],
  [-1.4, 6.6],
  [-12.6, 1.6],
  [12.5, 4.2],
].map(([x, z], i) => ({ x, z, type: TYPES_GITE[i] }));

export const FAMILLES = MAISONS.map((_, i) => famille(i + 1));
export const habitant = (i) => FAMILLES[Math.floor(i / 5)][i % 5];

const cote = (m) => (m % 2 ? -1 : 1);
/**
 * Place et attitude d'un habitant : { x, z, y, r (rotation), pose, marche, dedans }.
 * De jour, la famille est dans la cour ; un malade se repose. La nuit, chacun est couché.
 */
export function place(i, etat, { nuit = false, repos = true } = {}) {
  const m = Math.floor(i / 5);
  const k = i % 5;
  const M = MAISONS[m];
  if (nuit) {
    const [x, y, z, r] = COUCHAGES[k];
    // Trois au matelas des enfants : le cinquième dort de l'autre côté.
    return { x: M.x + x, y, z: M.z + z, r, pose: 'couche', dedans: true };
  }
  const s = cote(m);
  const p = (x, z, r, pose, plus = {}) => ({ x: M.x + x * s, y: 0, z: M.z + COUR + z, r, pose, ...plus });
  const avant = -Math.PI / 2;
  if (etat === 'malade' && repos)
    return [
      p(0.75, 1.35, avant - 0.5 * s, 'las'),
      p(0.98, 0.28, avant, 'las'),
      p(-0.75, 1.5, s > 0 ? Math.PI : 0, 'couche', { y: 0.02 }),
      p(-0.55, 1.05, avant - 0.4 * s, 'sol'),
      p(-0.1, 0.38, avant - 0.3 * s, 'las'),
    ][k];
  return [
    p(0.98, 1.15, s > 0 ? 0.3 : Math.PI - 0.3, 'accroupi'),
    m % 3 === 1 ? p(0.35, 1.95, avant + 0.7 * s, 'montrer') : p(0.55, 0.28, avant, 'assis'),
    p(0, 2.35, 0, 'marche', { marche: { x: M.x, z: M.z + COUR + 2.3, a: 1.5, b: 0.42, v: 0.75 + (m % 4) * 0.08, d: m * 1.3 } }),
    p(-0.7, 1.2, avant + 0.5 * s, 'sol'),
    m === 5 ? { x: PUITS.x - 1.25, y: 0, z: PUITS.z + 0.35, r: 0.25, pose: 'puiser' } : m === 6 ? { x: PUITS.x + 1.7, y: 0, z: PUITS.z + 0.6, r: 2.6, pose: 'debout' } : p(-1.0, 0.45, avant + (m % 3) * 0.5, m % 2 ? 'debout' : 'laver'),
  ][k];
}
export const COULEUR = { sain: '#f4f6fb', malade: '#e2572b', gueri: '#2f9e5b' };

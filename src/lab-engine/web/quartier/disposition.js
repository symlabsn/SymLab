// Plan du quartier fictif : 12 maisons, 5 habitants par maison, gîtes, puits (unités de scène).
import { alea } from '@/lab-engine/models/choix/modele';

export const MAISONS = Array.from({ length: 12 }, (_, i) => ({ x: ((i % 4) - 1.5) * 1.9, z: (Math.floor(i / 4) - 1) * 1.7 }));
export const HABITANT = (i) => {
  const m = MAISONS[Math.floor(i / 5)];
  const a = ((i % 5) / 5) * Math.PI * 2 + 0.4;
  return { x: m.x + Math.cos(a) * 0.55, z: m.z + Math.sin(a) * 0.5 + 0.15 };
};
export const GITES = Array.from({ length: 10 }, (_, k) => {
  const r = alea(500 + k);
  return { x: (r() - 0.5) * 7.6, z: (r() - 0.5) * 4.6 };
});
export const PUITS = { x: 0, z: 0 };
export const COULEUR = { sain: '#f4f6fb', malade: '#d64545', gueri: '#3aa76d' };

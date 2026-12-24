// Zones coloriées et frontières des contraintes, pour le tableau 3D et la vue 2D.
import { CADRE, MAX, contraintes, couper, frontiere } from '@/lab-engine/models/demiplans/modele';

export const AXE = { min: 0, max: MAX, pas: 2 };
export const COULEURS = ['#1553c1', '#d2622f'];
export function figureDe(m) {
  const c = contraintes(m);
  const zones = c.flatMap((k, i) => (m.cotes[i] ? [{ points: couper(CADRE, k, m.cotes[i]), couleur: COULEURS[i], opacite: 0.2 }] : []));
  if (c.length > 1 && m.cotes.every(Boolean)) zones.push({ points: c.reduce((p, k, i) => couper(p, k, m.cotes[i]), CADRE), couleur: '#17823b', opacite: 0.5 });
  const droites = c.map((k, i) => ({ s: frontiere(k), couleur: COULEURS[i], rayon: 0.02, pointille: m.frontieres[i] === false })).filter((d) => d.s).map(({ s, ...d }) => ({ de: s[0], vers: s[1], ...d }));
  const points = m.essais.map((e) => ({ x: e.x, y: e.y, couleur: e.ok ? '#1f9d4d' : '#d2422f', r: 0.045 }));
  return { zones: zones.filter((z) => z.points.length > 2), droites, points };
}

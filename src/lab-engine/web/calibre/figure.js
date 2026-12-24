// Données du tableau (histogramme ou effectifs cumulés), pour la scène 3D et la vue 2D.
import { MAX, MIN, classes, cumulEn, masses } from '@/lab-engine/models/calibre/modele';

export const AXE_X = { min: MIN, max: MAX, pas: 50 };
export function graphe(m, r) {
  const c = classes(m.amplitude);
  if (m.vue === 'histogramme') {
    const haut = m.amplitude === 100 ? 30 : 20;
    return {
      axeY: { min: 0, max: haut, pas: m.amplitude === 100 ? 10 : 5 },
      titreY: 'effectif',
      zones: c.flatMap(([a, b], i) => (r.effectifs[i] ? [{ points: [[a, 0], [b, 0], [b, r.effectifs[i]], [a, r.effectifs[i]]], couleur: '#f0932b', opacite: 0.75 }] : [])),
      droites: c.flatMap(([a, b], i) => {
        const n = r.effectifs[i];
        return n ? [[[a, 0], [a, n]], [[a, n], [b, n]], [[b, n], [b, 0]]].map(([de, vers]) => ({ de, vers, couleur: '#8a4b12', rayon: 0.01 })) : [];
      }),
      courbes: [],
      points: [],
    };
  }
  const N = masses(m).length;
  const pas = N > 24 ? 10 : 5;
  const y = Math.max(0, cumulEn(m, m.curseur));
  return {
    axeY: { min: 0, max: Math.max(pas, Math.ceil(N / pas) * pas), pas },
    titreY: 'effectif cumulé croissant',
    zones: [],
    droites: [{ de: [MIN, y], vers: [m.curseur, y], couleur: '#d2622f', rayon: 0.009, pointille: true }, { de: [m.curseur, y], vers: [m.curseur, 0], couleur: '#d2622f', rayon: 0.009, pointille: true }],
    courbes: [{ points: [[MIN, 0], ...c.map(([, b], i) => [b, r.cumules[i]])], couleur: '#1553c1' }],
    points: c.map(([, b], i) => ({ x: b, y: r.cumules[i], couleur: '#1553c1', r: 0.035 })),
    poignee: { x: m.curseur, y, couleur: '#f0a51e' },
  };
}

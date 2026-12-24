// Données du tableau (volume en fonction du temps, ou prix), pour la scène 3D et la vue 2D.
import { CUVE, DUREE, TARIFS, morceaux, prix, valeurEn } from '@/lab-engine/models/chateau/modele';

export const COULEURS = ['#1553c1', '#d2622f', '#1f8a4d', '#7b3fb0', '#b0851a'];
export function graphe(m, r) {
  if (m.mode === 'tarifs')
    return {
      axeX: { min: 0, max: 20, pas: 5 },
      axeY: { min: 0, max: 10000, pas: 2000 },
      titreX: 'volume (m³)',
      titreY: 'prix (F)',
      droites: [],
      courbes: TARIFS.map((t, i) => ({ points: [[0, t.b], [20, prix(i, 20)]], couleur: COULEURS[i] })),
      points: [{ x: m.achat, y: r.prix[1], couleur: COULEURS[1], r: 0.05 }],
      poignee: { x: m.achat, y: r.prix[0], couleur: COULEURS[0] },
    };
  const l = morceaux(m);
  const v = r.volume;
  const cache = m.mode === 'mystere';
  return {
    axeX: { min: 0, max: DUREE, pas: 2 },
    axeY: { min: 0, max: CUVE, pas: 10 },
    titreX: 'x : temps (h)',
    titreY: 'V(x) : volume (m³)',
    droites: m.t > 0 ? [{ de: [m.t, 0], vers: [m.t, v], couleur: '#d2622f', rayon: 0.009, pointille: true }, { de: [0, v], vers: [m.t, v], couleur: '#d2622f', rayon: 0.009, pointille: true }] : [],
    courbes: cache ? [] : l.map((k, i) => ({ points: [[k.de, valeurEn(l.slice(i, i + 1), k.de)], [k.jusqua, valeurEn(l.slice(i, i + 1), k.jusqua)]], couleur: COULEURS[i % 5] })),
    points: m.releves.map(([x, y]) => ({ x, y, couleur: '#c8261e', r: 0.045 })),
    poignee: { x: m.t, y: v, couleur: '#f0a51e' },
  };
}

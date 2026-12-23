// Taureau zébu gobra, sur les mêmes os que la vache (vache.js) : encolure épaisse, bosse haute,
// poitrail large, cornes courtes et fortes, pas de mamelle. Robe plus grise au cou et à la bosse.
import { OS, couleur as robeVache, formes } from './vache.js';
import { lisse } from '../bruit.js';

const OMBRE = [0.36, 0.33, 0.3];
function couleur(p, mat) {
  const c = robeVache(p, mat);
  const t = 0.55 * Math.max(lisse(1.12, 1.4, p[1]) * lisse(0.72, 0.5, p[0]) * lisse(0, 0.25, p[0]), lisse(0.4, 0.7, p[0]) * lisse(1.2, 0.85, p[1]) * lisse(0.5, 0.7, p[1])) * (1 - (mat.corne ?? 0)) * (1 - (mat.pis ?? 0));
  return c.map((v, i) => v + (OMBRE[i] - v) * t);
}
const TAUREAU = {
  nom: 'taureau',
  pas: 8,
  triangles: 56000,
  erreur: 0.0008,
  os: OS,
  matieres: ['robe', 'corne', 'pis'],
  occlusion: { pas: 0.032, n: 5, force: 1.3, sol: 0 },
  influences: { douceur: 0.02 },
  formes: () => formes({ taureau: true }),
  couleur,
};
export default TAUREAU;

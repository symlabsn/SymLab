// Anophèle femelle sculptée (Anopheles gambiae, vecteur du paludisme en Afrique) : petite tête
// ronde presque couverte par deux grands yeux, thorax bossu gris-brun à bandes claires, abdomen
// étroit à huit anneaux. Les pièces fines (trompe, palpes, antennes, pattes, ailes tachetées,
// balanciers) sont posées sur le site. AGRANDIE 50 FOIS : 1 mm vaut 0,05 m. Corps allongé le long
// de x, tête vers +x, origine au centre du thorax.
import { cone, ellipsoide, scene, tube } from './sdf.js';
import { lisse, perlin3 } from '../bruit.js';

/** 1 mm réel dans le modèle agrandi. */
export const MM = 0.05;
export const v = (x, y, z) => [x * MM, y * MM, z * MM];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
export const OS_MOUSTIQUE = { thorax: v(0, 0, 0), tete: v(0.62, -0.05, 0), abdomen: v(-0.5, -0.02, 0) };
/** Anneaux de l'abdomen : [x, rayon] en mm. */
const ANNEAUX = [
  [-0.62, 0.24],
  [-1.0, 0.31],
  [-1.42, 0.33],
  [-1.86, 0.33],
  [-2.3, 0.32],
  [-2.72, 0.29],
  [-3.1, 0.24],
  [-3.42, 0.17],
];
export const FIN_ABDOMEN = -3.75;

function formes() {
  const th = (e) => ({ os: 'thorax', ...e });
  const t = (e) => ({ os: 'tete', ...e });
  const a = (e) => ({ os: 'abdomen', matiere: 'abdomen', ...e });
  return [
    // Thorax : dos bossu, flancs, scutellum arrondi, base des pattes.
    ellipsoide(v(0.05, 0.12, 0), v(0.62, 0.5, 0.43), th({ k: 0.012 })),
    ellipsoide(v(-0.05, -0.22, 0), v(0.46, 0.4, 0.34), th({ k: 0.014 })),
    ellipsoide(v(-0.46, 0.3, 0), v(0.17, 0.11, 0.27), th({ k: 0.004 })),
    ellipsoide(v(-0.52, 0.06, 0), v(0.18, 0.2, 0.22), th({ k: 0.008 })),
    COTES.map(([s]) => [
      ellipsoide(v(0.4, 0.05, 0.27 * s), v(0.14, 0.12, 0.1), th({ k: 0.006 })),
      cone(v(0.3, -0.4, 0.17 * s), v(0.36, -0.66, 0.22 * s), 0.13 * MM, 0.085 * MM, th({ k: 0.004 })),
      cone(v(0.02, -0.46, 0.19 * s), v(0.02, -0.72, 0.25 * s), 0.13 * MM, 0.085 * MM, th({ k: 0.004 })),
      cone(v(-0.26, -0.42, 0.18 * s), v(-0.32, -0.68, 0.23 * s), 0.13 * MM, 0.085 * MM, th({ k: 0.004 })),
    ]),
    // Cou mince, tête ronde, yeux composés qui se rejoignent presque, base des antennes, clypéus.
    cone(v(0.5, -0.02, 0), v(0.72, -0.08, 0), 0.13 * MM, 0.12 * MM, t({ k: 0.006 })),
    ellipsoide(v(0.92, -0.12, 0), v(0.29, 0.3, 0.29), t({ k: 0.004 })),
    COTES.map(([s]) => [
      ellipsoide(v(0.97, -0.14, 0.13 * s), v(0.25, 0.29, 0.21), t({ matiere: 'oeil', k: 0.0012 })),
      ellipsoide(v(1.2, -0.02, 0.075 * s), v(0.075, 0.08, 0.075), t({ matiere: 'pedicelle', k: 0.001 })),
    ]),
    cone(v(1.12, -0.2, 0), v(1.32, -0.3, 0), 0.09 * MM, 0.05 * MM, t({ k: 0.004 })),
    // Abdomen : huit anneaux séparés par des plis, cerques au bout.
    cone(v(-0.42, -0.04, 0), v(-0.7, -0.03, 0), 0.17 * MM, 0.22 * MM, a({ k: 0.006 })),
    ANNEAUX.map(([x, r], i) => ellipsoide(v(x, -0.02 - 0.03 * i * 0.3, 0), v(0.285, r, r * 1.06), a({ k: 0.0032 }))),
    tube([v(-0.6, -0.03, 0), v(-2, -0.06, 0), v(-3.4, -0.09, 0)], [0.21 * MM, 0.27 * MM, 0.13 * MM], a({ k: 0.004 })),
    COTES.map(([s]) => cone(v(-3.55, -0.09, 0.06 * s), v(FIN_ABDOMEN, -0.1, 0.075 * s), 0.055 * MM, 0.03 * MM, a({ k: 0.002 }))),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
const T = { gris: hex('#8a7a66'), brun: hex('#4b3a2b'), clair: hex('#c9b99c'), sombre: hex('#2b2018'), abdomen: hex('#6d5741'), pli: hex('#a58c6e'), oeil: hex('#17100d'), pedicelle: hex('#7b6248') };
function couleur([X, Y, Z], mat, n) {
  const [x, y, z] = [X / MM, Y / MM, Z / MM];
  // Thorax : large bande gris clair au milieu du dos, côtés sombres, écailles pâles.
  let c = mix(T.brun, T.gris, lisse(0.24, 0.14, Math.abs(z)) * lisse(0.2, 0.7, n[1]));
  c = mix(c, T.sombre, lisse(0.02, 0.0, Math.abs(Math.abs(z) - 0.09)) * lisse(0.4, 0.8, n[1]) * 0.5);
  c = mix(c, T.clair, lisse(0.32, 0.5, perlin3(x * 14, y * 14, z * 14)) * 0.55);
  // Touffe d'écailles blanches sur le sommet de la tête.
  c = mix(c, T.clair, (mat.oeil || mat.abdomen ? 0 : 1) * lisse(0.75, 0.85, x) * lisse(0.1, 0.17, y) * 0.8);
  if (mat.abdomen) {
    const pli = ANNEAUX.reduce((m, [ax], i) => (i ? Math.max(m, lisse(0.07, 0.02, Math.abs(x - (ax + ANNEAUX[i - 1][0]) / 2))) : m), 0);
    let a = mix(T.abdomen, T.sombre, lisse(-0.2, 0.6, n[1]) * 0.45);
    a = mix(a, T.pli, pli * 0.8 + lisse(-0.4, -0.9, n[1]) * 0.35);
    c = mix(c, a, mat.abdomen);
  }
  if (mat.pedicelle) c = mix(c, T.pedicelle, mat.pedicelle);
  if (mat.oeil) c = mix(c, T.oeil, mat.oeil);
  return c;
}
const MOUSTIQUE = {
  nom: 'moustique',
  pas: 0.55,
  triangles: 16000,
  erreur: 0.0015,
  poidsCouleur: 0.25,
  os: Object.keys(OS_MOUSTIQUE),
  matieres: ['cuticule', 'abdomen', 'oeil', 'pedicelle'],
  occlusion: { pas: 0.002, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.002 },
  formes,
  couleur,
};
export default MOUSTIQUE;
export { formes };
export const champ = () => scene(formes());

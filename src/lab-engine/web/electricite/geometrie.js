// Places des appareils sur la table et trajet des fils, partagés par la 3D et le schéma 2D.
// Plan : x vers la droite, z vers l'élève. Une unité vaut ici environ 5 cm.
import { bancDe, bornesDe, dipoleDe } from '@/lab-engine/models/electricite/modele';

export const PLACES = { P: [-2.2, 1.05], K: [-2.2, -1.05], L1: [1.9, -1.05], M: [1.9, -1.05], L2: [1.9, 1.05], X: [1.9, 1.05], D: [1.9, 1.05] };
/** Bornes dans le repère de chaque appareil : [demi-écart, hauteur, avancée]. */
const BORNES = { P: [0.3, 1.3, 0], K: [0.72, 0.36, 0], L1: [0.62, 0.3, 0], L2: [0.62, 0.3, 0], X: [0.95, 0.62, 0], M: [0.62, 0.3, 0], D: [0.62, 0.3, 0] };
export const estGauche = (b) => /[ag]$/.test(b);
export function borne3D(b) {
  const d = dipoleDe(b);
  const [dx, y, dz] = BORNES[d];
  return [PLACES[d][0] + (estGauche(b) ? -dx : dx), y, PLACES[d][1] + dz];
}
/** Trajet d'un fil dans le plan : liste de [x, z], bornes comprises. `demi` : demi-longueur des symboles. */
export function trajet(fil, banc, demi = null) {
  const pt = (b) => {
    const d = dipoleDe(b);
    const e = demi ?? BORNES[d][0];
    return [PLACES[d][0] + (estGauche(b) ? -e : e), PLACES[d][1]];
  };
  const A = pt(fil.a);
  const B = pt(fil.b);
  const autres = bancDe(banc).dipoles.flatMap(bornesDe).filter((b) => b !== fil.a && b !== fil.b).map(pt);
  const libre = (z, x1, x2) => !autres.some(([x, y]) => Math.abs(y - z) < 0.2 && x > Math.min(x1, x2) + 0.01 && x < Math.max(x1, x2) - 0.01) && !memeDipole;
  const memeDipole = dipoleDe(fil.a) === dipoleDe(fil.b);
  const sortie = ([x], b) => x + (estGauche(b) ? -0.5 : 0.5);
  const meme = Math.abs(A[1] - B[1]) < 0.2;
  if (meme && libre(A[1], A[0], B[0])) return [A, B];
  if (!meme && estGauche(fil.a) === estGauche(fil.b) && Math.abs(A[0] - B[0]) < 0.6) return [A, B];
  const [xa, xb] = [sortie(A, fil.a), sortie(B, fil.b)];
  const file = (z) => z + (z > 0 ? 0.95 : -0.85);
  if (meme) return [A, [xa, A[1]], [xa, file(A[1])], [xb, file(A[1])], [xb, B[1]], B];
  if (libre(B[1], xa, B[0])) return [A, [xa, A[1]], [xa, B[1]], B];
  if (libre(A[1], A[0], xb)) return [A, [xb, A[1]], [xb, B[1]], B];
  return [A, [xa, A[1]], [xa, file(B[1])], [xb, file(B[1])], [xb, B[1]], B];
}
/** Couleur d'un fil : rouge au départ de la borne +, noir au retour à la borne −. */
export function couleurFil(f, i, inverse) {
  const plus = inverse ? 'Pd' : 'Pg';
  const moins = inverse ? 'Pg' : 'Pd';
  if (f.a === plus || f.b === plus) return '#d23a2e';
  if (f.a === moins || f.b === moins) return '#23282f';
  return ['#1f6fe0', '#e0a21c', '#2b9a56', '#7a4fc0'][i % 4];
}

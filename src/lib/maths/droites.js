// Applications affines et droites du plan (3e) : images, intersection, demi-plans, morceaux.
// Une droite est { a, b } pour y = ax + b. Aucun rendu ici.
import { ecrireAffine } from './equations.js';
import { ecrireFr } from './nombres.js';

const EPS = 1e-9;

export const image = ({ a, b }, x) => a * x + b;

/** Antécédent de y : un nombre, 'tous' (constante égale à y) ou null (aucun). */
export function antecedent({ a, b }, y) {
  if (Math.abs(a) < EPS) return Math.abs(b - y) < EPS ? 'tous' : null;
  return (y - b) / a;
}

/** Intersection de deux droites : { type: 'secantes', x, y } | { type: 'paralleles' } | { type: 'confondues' }. */
export function intersection(d1, d2) {
  if (Math.abs(d1.a - d2.a) < EPS) return { type: Math.abs(d1.b - d2.b) < EPS ? 'confondues' : 'paralleles' };
  const x = (d2.b - d1.b) / (d1.a - d2.a);
  return { type: 'secantes', x, y: image(d1, x) };
}

export const RELATIONS = {
  '<': { texte: '<', vrai: (u, v) => u < v - EPS },
  '<=': { texte: '≤', vrai: (u, v) => u <= v + EPS },
  '>': { texte: '>', vrai: (u, v) => u > v + EPS },
  '>=': { texte: '≥', vrai: (u, v) => u >= v - EPS },
};

/** Le point (x ; y) vérifie-t-il l'inéquation « y signe ax + b » ? */
export const verifieDemiPlan = (d, x, y) => RELATIONS[d.signe].vrai(y, image(d, x));

/** Morceau d'une application affine par intervalles qui sert pour x : `morceaux` = [{ jusqua, a, b }], le dernier sans `jusqua`. */
export const morceauDe = (morceaux, x) => morceaux.find((m) => m.jusqua === undefined || x <= m.jusqua + EPS) || morceaux[morceaux.length - 1];

/** Droite passant par deux points : { a, b }, ou { verticale: x } si les abscisses sont égales. */
export function droiteParDeuxPoints([x1, y1], [x2, y2]) {
  if (Math.abs(x1 - x2) < EPS) return { verticale: x1 };
  const a = (y2 - y1) / (x2 - x1);
  return { a, b: y1 - a * x1 };
}

/** « y = 2x + 1 » ; un coefficient décimal est écrit à la française. */
export const ecrireDroite = ({ a, b }) => `y = ${ecrireAffine(a, b)}`;

/** « = 2,5 » si l'écriture au centième est exacte, « ≈ 2,33 » sinon. */
export function valeurFr(x, d = 2) {
  const r = Math.round(x * 10 ** d) / 10 ** d;
  return `${Math.abs(r - x) < EPS ? '=' : '≈'} ${ecrireFr(r)}`;
}

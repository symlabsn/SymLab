// Géométrie plane et dans l'espace de 4e : cercle et droite (distance), centres d'un triangle
// (droites remarquables), triangle rectangle (Pythagore), translation et vecteurs, rotation
// et polygones réguliers, section d'une sphère. Fonctions pures, testées dans
// tests/unit/maths-4e.test.js. Un point est un couple [x, y] en centimètres.
import { TOLERANCE_LONGUEUR, airePolygone, distance, distancePointDroite, projete } from './geometrie';
import { arrondi } from './nombres';

const DEG = Math.PI / 180;

// --- Droite et cercle (Distance) ---------------------------------------------------------------

/**
 * Position d'une droite (AB) et d'un cercle de centre O et de rayon r, d'après la distance d
 * de O à la droite : 'secante' (d < r), 'tangente' (d = r) ou 'exterieure' (d > r).
 */
export function positionDroiteCercle(A, B, O, r, tol = TOLERANCE_LONGUEUR) {
  const d = distancePointDroite(O, A, B);
  if (Math.abs(d - r) <= tol) return 'tangente';
  return d < r ? 'secante' : 'exterieure';
}

/** Points communs à la droite (AB) et au cercle (O, r) : 0, 1 ou 2 points. */
export function intersectionsDroiteCercle(A, B, O, r) {
  const H = projete(O, A, B);
  const d = distance(O, H);
  if (d > r + 1e-9) return [];
  const h = Math.sqrt(Math.max(0, r * r - d * d));
  if (h < 1e-9) return [H];
  const l = distance(A, B) || 1;
  const u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l];
  return [
    [H[0] - h * u[0], H[1] - h * u[1]],
    [H[0] + h * u[0], H[1] + h * u[1]],
  ];
}

// --- Centres d'un triangle (droites remarquables) -----------------------------------------------

/** Centre du cercle circonscrit : point de concours des médiatrices ; null si A, B, C sont alignés. */
export function centreCirconscrit(A, B, C) {
  const [ax, ay] = A;
  const [bx, by] = B;
  const [cx, cy] = C;
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  if (Math.abs(d) < 1e-9) return null;
  const a2 = ax * ax + ay * ay;
  const b2 = bx * bx + by * by;
  const c2 = cx * cx + cy * cy;
  return [(a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d, (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d];
}

/** Orthocentre : point de concours des hauteurs (H = A + B + C − 2O, O centre du cercle circonscrit). */
export function orthocentre(A, B, C) {
  const O = centreCirconscrit(A, B, C);
  return O ? [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]] : null;
}

/** Centre de gravité : point de concours des médianes, aux deux tiers de chaque médiane à partir du sommet. */
export const centreGravite = (A, B, C) => [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];

/** Centre du cercle inscrit : point de concours des bissectrices ; null si le triangle est aplati. */
export function centreInscrit(A, B, C) {
  const a = distance(B, C);
  const b = distance(C, A);
  const c = distance(A, B);
  const p = a + b + c;
  if (p < 1e-9 || airePolygone([A, B, C]) < 1e-9) return null;
  return [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p];
}

/** Rayon du cercle inscrit : r = 2 × aire ÷ périmètre. */
export function rayonInscrit(A, B, C) {
  const p = distance(A, B) + distance(B, C) + distance(C, A);
  return p < 1e-9 ? 0 : (2 * airePolygone([A, B, C])) / p;
}

// --- Triangle rectangle (Pythagore) -------------------------------------------------------------

/**
 * Vérifie l'égalité de Pythagore pour trois longueurs : le plus grand côté au carré est-il égal à
 * la somme des carrés des deux autres ? { grand, petits, carreGrand, sommeCarres, rectangle }.
 */
export function verifierPythagore(x, y, z, tol = 1e-9) {
  const [p, q, grand] = [x, y, z].sort((a, b) => a - b);
  const carreGrand = arrondi(grand * grand, 9);
  const sommeCarres = arrondi(p * p + q * q, 9);
  return { grand, petits: [p, q], carreGrand, sommeCarres, rectangle: Math.abs(carreGrand - sommeCarres) <= tol * Math.max(1, carreGrand) };
}

/** Hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent a et b. */
export const hypotenuse = (a, b) => Math.sqrt(a * a + b * b);

/** Côté de l'angle droit, connaissant l'hypoténuse c et l'autre côté a (null si c ≤ a). */
export const autreCote = (c, a) => (c > a ? Math.sqrt(c * c - a * a) : null);

// --- Translation et vecteurs ------------------------------------------------------------------------

/** Image de M par la translation qui transforme A en B (vecteur AB). */
export const translation = (M, A, B) => [M[0] + B[0] - A[0], M[1] + B[1] - A[1]];

/** Somme de deux vecteurs (coordonnées). */
export const sommeVecteurs = (u, w) => [u[0] + w[0], u[1] + w[1]];

/** Les vecteurs AB et CD sont-ils égaux (même direction, même sens, même longueur) ? */
export const vecteursEgaux = (A, B, C, D, tol = 1e-9) => Math.abs(B[0] - A[0] - (D[0] - C[0])) <= tol && Math.abs(B[1] - A[1] - (D[1] - C[1])) <= tol;

// --- Rotation et polygones réguliers ----------------------------------------------------------------

/**
 * Image de M par la rotation de centre O et d'angle `deg` degrés. Un angle positif tourne dans le
 * sens contraire des aiguilles d'une montre (sens direct), un angle négatif dans l'autre sens.
 */
export function rotation(M, O, deg) {
  const c = Math.cos(deg * DEG);
  const s = Math.sin(deg * DEG);
  const dx = M[0] - O[0];
  const dy = M[1] - O[1];
  return [O[0] + c * dx - s * dy, O[1] + s * dx + c * dy];
}

/** Sommets du polygone régulier à n côtés de centre O dont A est un sommet (sens direct). */
export const polygoneRegulier = (O, A, n) => Array.from({ length: n }, (_, k) => rotation(A, O, (360 * k) / n));

/** Angle au centre d'un polygone régulier à n côtés : 360° ÷ n. */
export const angleAuCentre = (n) => 360 / n;

/** Mesure de chaque angle d'un polygone régulier à n côtés : 180° − 360° ÷ n. */
export const angleInterieur = (n) => 180 - 360 / n;

/** Longueur d'un arc de cercle de rayon R et d'angle au centre α degrés : π × R × α ÷ 180. */
export const longueurArc = (R, alpha) => (Math.PI * R * alpha) / 180;

// --- Géométrie dans l'espace : section d'une sphère ---------------------------------------------------

/**
 * Rayon du cercle de section d'une sphère de rayon R par un plan situé à la distance d du centre
 * (Pythagore dans le triangle rectangle centre – centre de la section – point du cercle) ; null si d > R.
 */
export const rayonSection = (R, d) => (d > R ? null : Math.sqrt(R * R - d * d));

// Calculs de géométrie plane de la planche de géométrie (6e) : distances, angles, droites,
// symétrie orthogonale, natures des triangles et des quadrilatères, aires, cercle.
// Fonctions pures, sans rendu : testées dans tests/unit/maths-geometrie.test.js.
// Un point est un couple [x, y] en centimètres (origine en bas à gauche, y vers le haut).
import { arrondi, ecrireFr, surGraduation } from './nombres';

/** Planche : 12 cm sur 8 cm, points accrochés tous les 0,5 cm. */
export const PLANCHE = { xmin: 0, xmax: 12, ymin: 0, ymax: 8, pas: 0.5 };
/** Tolérances des natures : 0,05 cm pour les longueurs, 0,5° pour les angles. */
export const TOLERANCE_LONGUEUR = 0.05;
export const TOLERANCE_ANGLE = 0.5;
// Tolérances « exactes » : seules les erreurs d'arrondi du calcul sont acceptées.
const EPS = 1e-9;
const STRICT = { tolLongueur: 1e-9, tolAngle: 1e-7 };
const DEG = 180 / Math.PI;

export const vecteur = (A, B) => [B[0] - A[0], B[1] - A[1]];
const scalaire = (u, v) => u[0] * v[0] + u[1] * v[1];
const determinant = (u, v) => u[0] * v[1] - u[1] * v[0];
const norme = (u) => Math.hypot(u[0], u[1]);
const translate = (A, u, t) => [A[0] + t * u[0], A[1] + t * u[1]];

/** Longueur AB. */
export function distance(A, B) {
  return Math.hypot(B[0] - A[0], B[1] - A[1]);
}

/** Milieu du segment [AB]. */
export function milieu(A, B) {
  return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
}

/** Vrai si A et B sont le même point (à `tol` près). */
export function memePoint(A, B, tol = EPS) {
  return distance(A, B) <= tol;
}

/** Angle AÔB (sommet O) en degrés, de 0 à 180 ; NaN si A ou B est confondu avec O. */
export function angleSommet(A, O, B) {
  const u = vecteur(O, A);
  const v = vecteur(O, B);
  if (norme(u) < EPS || norme(v) < EPS) return NaN;
  return Math.abs(Math.atan2(determinant(u, v), scalaire(u, v))) * DEG;
}

/** Direction de la demi-droite [OA) en degrés, de 0 (vers la droite) à 360, sens inverse des aiguilles d'une montre. */
export function direction(O, A) {
  const a = Math.atan2(A[1] - O[1], A[0] - O[0]) * DEG;
  return a < 0 ? a + 360 : a;
}

/** Nature d'un angle donné en degrés : nul, aigu, droit, obtus ou plat (tolérance en degrés). */
export function natureAngle(deg, tol = TOLERANCE_ANGLE) {
  if (deg <= tol) return 'nul';
  if (Math.abs(deg - 180) <= tol) return 'plat';
  if (Math.abs(deg - 90) <= tol) return 'droit';
  return deg < 90 ? 'aigu' : 'obtus';
}

/** Vecteur unitaire de la bissectrice de AÔB, issue de O (angle plat : perpendiculaire à [OA)). */
export function bissectrice(A, O, B) {
  const u = vecteur(O, A);
  const v = vecteur(O, B);
  const nu = norme(u);
  const nv = norme(v);
  if (nu < EPS || nv < EPS) return null;
  const w = [u[0] / nu + v[0] / nv, u[1] / nu + v[1] / nv];
  const nw = norme(w);
  if (nw < 1e-9) return [-u[1] / nu, u[0] / nu];
  return [w[0] / nw, w[1] / nw];
}

/** Distance du point M à la droite (AB). */
export function distancePointDroite(M, A, B) {
  const u = vecteur(A, B);
  const n = norme(u);
  if (n < EPS) return distance(M, A);
  return Math.abs(determinant(u, vecteur(A, M))) / n;
}

// Distance de M à la portion de (AB) de paramètre t ∈ [tmin ; tmax] (A pour t = 0, B pour t = 1).
function distancePortion(M, A, B, tmin, tmax) {
  const u = vecteur(A, B);
  const n2 = scalaire(u, u);
  if (n2 < EPS) return distance(M, A);
  const t = Math.min(Math.max(scalaire(vecteur(A, M), u) / n2, tmin), tmax);
  return distance(M, translate(A, u, t));
}

/** Distance de M au segment [AB]. */
export const distancePointSegment = (M, A, B) => distancePortion(M, A, B, 0, 1);
/** Distance de M à la demi-droite [AB) (origine A, passant par B). */
export const distancePointDemiDroite = (M, A, B) => distancePortion(M, A, B, 0, Infinity);

/** M appartient-il à la droite (AB), au segment [AB], à la demi-droite [AB) ? (à `tol` cm près) */
export const appartientDroite = (M, A, B, tol = TOLERANCE_LONGUEUR) => distancePointDroite(M, A, B) <= tol;
export const appartientSegment = (M, A, B, tol = TOLERANCE_LONGUEUR) => distancePointSegment(M, A, B) <= tol;
export const appartientDemiDroite = (M, A, B, tol = TOLERANCE_LONGUEUR) => distancePointDemiDroite(M, A, B) <= tol;

/**
 * A, B et C sont-ils alignés ? Le troisième point est à moins de `tol` cm de la droite qui
 * passe par les deux autres (hauteur relative au plus long côté). Deux points confondus : alignés.
 */
export function alignes(A, B, C, tol = TOLERANCE_LONGUEUR) {
  const plusLong = Math.max(distance(A, B), distance(B, C), distance(C, A));
  if (plusLong < EPS) return true;
  return Math.abs(determinant(vecteur(A, B), vecteur(A, C))) / plusLong <= tol;
}

/** Projeté orthogonal du point M sur la droite (AB). */
export function projete(M, A, B) {
  const u = vecteur(A, B);
  const n2 = scalaire(u, u);
  if (n2 < EPS) return [A[0], A[1]];
  return translate(A, u, scalaire(vecteur(A, M), u) / n2);
}

/** Symétrique du point M par rapport à la droite (AB). */
export function symetrique(M, A, B) {
  const H = projete(M, A, B);
  return [2 * H[0] - M[0], 2 * H[1] - M[1]];
}

/** Symétrique de M par rapport au point O (symétrie centrale) : O est le milieu de [MM′]. */
export const symetriqueCentral = (M, O) => [2 * O[0] - M[0], 2 * O[1] - M[1]];

/** Angle (0 à 180°) entre deux vecteurs non nuls. */
export function angleVecteurs(u, w) {
  const nu = Math.hypot(u[0], u[1]);
  const nw = Math.hypot(w[0], w[1]);
  if (nu < 1e-12 || nw < 1e-12) return NaN;
  const c = Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / (nu * nw)));
  return (Math.acos(c) * 180) / Math.PI;
}

/** Angle entre les droites (AB) et (CD), en degrés, de 0 à 90. */
export function angleDroites(A, B, C, D) {
  const u = vecteur(A, B);
  const v = vecteur(C, D);
  if (norme(u) < EPS || norme(v) < EPS) return NaN;
  const a = Math.abs(Math.atan2(determinant(u, v), scalaire(u, v))) * DEG;
  return Math.min(a, 180 - a);
}

/** (AB) et (CD) sont-elles parallèles ? perpendiculaires ? (à `tol` degrés près) */
export const sontParalleles = (A, B, C, D, tol = TOLERANCE_ANGLE) => angleDroites(A, B, C, D) <= tol;
export const sontPerpendiculaires = (A, B, C, D, tol = TOLERANCE_ANGLE) => Math.abs(angleDroites(A, B, C, D) - 90) <= tol;

/** Point d'intersection des droites (AB) et (CD) ; null si elles sont parallèles. */
export function intersectionDroites(A, B, C, D) {
  const u = vecteur(A, B);
  const v = vecteur(C, D);
  const d = determinant(u, v);
  if (Math.abs(d) < 1e-12) return null;
  return translate(A, u, determinant(vecteur(A, C), v) / d);
}

/**
 * Position relative de (AB) et (CD) : 'confondues', 'paralleles', 'perpendiculaires' ou
 * 'secantes', avec l'angle qu'elles forment et leur point d'intersection (null si parallèles).
 */
export function positionDroites(A, B, C, D, { tolAngle = TOLERANCE_ANGLE, tolLongueur = TOLERANCE_LONGUEUR } = {}) {
  const angle = angleDroites(A, B, C, D);
  if (angle <= tolAngle) {
    const relation = distancePointDroite(C, A, B) <= tolLongueur ? 'confondues' : 'paralleles';
    return { relation, angle, intersection: null };
  }
  const relation = Math.abs(angle - 90) <= tolAngle ? 'perpendiculaires' : 'secantes';
  return { relation, angle, intersection: intersectionDroites(A, B, C, D) };
}

/** Les segments [PQ] et [RS] se croisent-ils en un point intérieur aux deux ? */
export function segmentsSecants(P, Q, R, S) {
  const o1 = determinant(vecteur(P, Q), vecteur(P, R));
  const o2 = determinant(vecteur(P, Q), vecteur(P, S));
  const o3 = determinant(vecteur(R, S), vecteur(R, P));
  const o4 = determinant(vecteur(R, S), vecteur(R, Q));
  return o1 * o2 < -EPS && o3 * o4 < -EPS;
}

/** Position de M par rapport au cercle de centre O et de rayon r : 'sur', 'interieur' ou 'exterieur'. */
export function positionCercle(M, O, r, tol = TOLERANCE_LONGUEUR) {
  const d = distance(O, M);
  if (Math.abs(d - r) <= tol) return 'sur';
  return d < r ? 'interieur' : 'exterieur';
}

/** Aire algébrique d'un polygone (formule du lacet) : positive si les sommets tournent dans le sens inverse des aiguilles d'une montre. */
export function aireAlgebrique(points) {
  let s = 0;
  points.forEach((P, i) => {
    const Q = points[(i + 1) % points.length];
    s += P[0] * Q[1] - Q[0] * P[1];
  });
  return s / 2;
}

/** Aire d'un polygone non croisé, en cm². */
export const airePolygone = (points) => Math.abs(aireAlgebrique(points));

/** Périmètre d'un polygone (somme des longueurs de ses côtés). */
export function perimetre(points) {
  return points.reduce((s, P, i) => s + distance(P, points[(i + 1) % points.length]), 0);
}

/** Accroche un point à la grille (pas de 0,5 cm) et le garde sur la planche. */
export function accrocherPoint([x, y], { pas = PLANCHE.pas, cadre = PLANCHE } = {}) {
  const bx = Math.min(Math.max(x, cadre.xmin), cadre.xmax);
  const by = Math.min(Math.max(y, cadre.ymin), cadre.ymax);
  return [surGraduation(bx, pas), surGraduation(by, pas)];
}

/** Le point est-il sur la planche (bords compris) ? */
export function surPlanche([x, y], cadre = PLANCHE) {
  return x >= cadre.xmin - EPS && x <= cadre.xmax + EPS && y >= cadre.ymin - EPS && y <= cadre.ymax + EPS;
}

// Paramètres t de la partie de A + t·u qui reste dans le cadre (méthode de Liang et Barsky).
function bornes(A, u, cadre, tmin, tmax) {
  let t0 = tmin;
  let t1 = tmax;
  for (const [d, a, lo, hi] of [[u[0], A[0], cadre.xmin, cadre.xmax], [u[1], A[1], cadre.ymin, cadre.ymax]]) {
    if (Math.abs(d) < EPS) {
      if (a < lo - EPS || a > hi + EPS) return null;
    } else {
      const ta = (lo - a) / d;
      const tb = (hi - a) / d;
      t0 = Math.max(t0, Math.min(ta, tb));
      t1 = Math.min(t1, Math.max(ta, tb));
    }
  }
  return t0 <= t1 + EPS ? [t0, t1] : null;
}

/** Partie visible de la droite (AB) dans le cadre : [P, Q], ou null. */
export function clipperDroite(A, B, cadre = PLANCHE) {
  const u = vecteur(A, B);
  if (norme(u) < EPS) return null;
  const b = bornes(A, u, cadre, -Infinity, Infinity);
  return b && [translate(A, u, b[0]), translate(A, u, b[1])];
}

/** Partie visible de la demi-droite [AB) dans le cadre : [P, Q], ou null. */
export function clipperDemiDroite(A, B, cadre = PLANCHE) {
  const u = vecteur(A, B);
  if (norme(u) < EPS) return null;
  const b = bornes(A, u, cadre, 0, Infinity);
  return b && [translate(A, u, b[0]), translate(A, u, b[1])];
}

/**
 * Codage des longueurs égales : pour chaque longueur, le nombre de petits traits à dessiner
 * (0 si elle n'est égale à aucune autre). [4, 4, 5] → [1, 1, 0] ; [3, 5, 3, 5] → [1, 2, 1, 2].
 */
export function codageLongueurs(longueurs, tol = TOLERANCE_LONGUEUR) {
  const codes = longueurs.map(() => 0);
  let n = 0;
  longueurs.forEach((l, i) => {
    if (codes[i]) return;
    const egales = longueurs.map((m, j) => (j >= i && !codes[j] && Math.abs(m - l) <= tol ? j : -1)).filter((j) => j >= 0);
    if (egales.length < 2) return;
    n += 1;
    egales.forEach((j) => { codes[j] = n; });
  });
  return codes;
}

// ——— Natures ———

function classerTriangle(P, noms, tolLongueur, tolAngle) {
  if (alignes(P[0], P[1], P[2], tolLongueur)) return { type: 'aplati', sommet: null };
  const egal = (x, y) => Math.abs(x - y) <= tolLongueur;
  const cotes = [distance(P[1], P[2]), distance(P[2], P[0]), distance(P[0], P[1])]; // côté opposé à chaque sommet
  if (egal(cotes[0], cotes[1]) && egal(cotes[1], cotes[2]) && egal(cotes[0], cotes[2])) return { type: 'equilateral', sommet: null };
  // Sommet principal : ses deux côtés adjacents sont égaux.
  const ecart = (i) => Math.abs(cotes[(i + 1) % 3] - cotes[(i + 2) % 3]);
  const isocele = [0, 1, 2].filter((i) => ecart(i) <= tolLongueur).sort((i, j) => ecart(i) - ecart(j));
  const angles = [0, 1, 2].map((i) => angleSommet(P[(i + 1) % 3], P[i], P[(i + 2) % 3]));
  const droit = [0, 1, 2].find((i) => Math.abs(angles[i] - 90) <= tolAngle);
  if (droit !== undefined && isocele.includes(droit)) return { type: 'rectangle-isocele', sommet: noms[droit] };
  if (droit !== undefined) return { type: 'rectangle', sommet: noms[droit] };
  if (isocele.length) return { type: 'isocele', sommet: noms[isocele[0]] };
  return { type: 'quelconque', sommet: null };
}

const LIBELLES_TRIANGLE = {
  aplati: () => 'aplati : ses trois sommets sont alignés',
  equilateral: () => 'équilatéral',
  'rectangle-isocele': (s) => `rectangle isocèle en ${s}`,
  rectangle: (s) => `rectangle en ${s}`,
  isocele: (s) => `isocèle en ${s}`,
  quelconque: () => 'quelconque',
};

/**
 * Nature du triangle ABC avec tolérance (0,05 cm, 0,5°) : { type, sommet, libelle, exacte }.
 * type : 'equilateral', 'rectangle-isocele', 'rectangle', 'isocele', 'quelconque' ou 'aplati' ;
 * sommet : nom du sommet de l'angle droit ou du sommet principal ; exacte : la nature est
 * vraie sans tolérance (sinon, elle n'est vraie qu'à la précision du dessin).
 */
export function natureTriangle(A, B, C, { noms = 'ABC', tolLongueur = TOLERANCE_LONGUEUR, tolAngle = TOLERANCE_ANGLE } = {}) {
  const n = [...noms];
  const r = classerTriangle([A, B, C], n, tolLongueur, tolAngle);
  const s = classerTriangle([A, B, C], n, STRICT.tolLongueur, STRICT.tolAngle);
  return { ...r, libelle: LIBELLES_TRIANGLE[r.type](r.sommet), exacte: r.type === s.type && r.sommet === s.sommet };
}

function classerQuadrilatere(P, tolLongueur, tolAngle) {
  const [A, B, C, D] = P;
  for (let i = 0; i < 4; i += 1) {
    if (alignes(P[i], P[(i + 1) % 4], P[(i + 2) % 4], tolLongueur)) return 'aplati';
  }
  if (segmentsSecants(A, B, C, D) || segmentsSecants(B, C, D, A)) return 'croise';
  if (distance(milieu(A, C), milieu(B, D)) <= tolLongueur) {
    const rectangle = Math.abs(angleSommet(D, A, B) - 90) <= tolAngle;
    const losange = Math.abs(distance(A, B) - distance(B, C)) <= tolLongueur;
    if (rectangle && losange) return 'carre';
    if (rectangle) return 'rectangle';
    if (losange) return 'losange';
    return 'parallelogramme';
  }
  if (sontParalleles(A, B, C, D, tolAngle) || sontParalleles(B, C, D, A, tolAngle)) return 'trapeze';
  return 'quelconque';
}

const LIBELLES_QUADRILATERE = {
  aplati: 'aplati : trois de ses sommets sont alignés',
  croise: 'croisé : deux de ses côtés se coupent',
  carre: 'carré',
  rectangle: 'rectangle',
  losange: 'losange',
  parallelogramme: 'parallélogramme',
  trapeze: 'trapèze',
  quelconque: 'quelconque',
};

/**
 * Nature du quadrilatère ABCD (sommets dans l'ordre) avec tolérance : { type, libelle,
 * exacte, paralleles }. type : 'carre', 'rectangle', 'losange', 'parallelogramme', 'trapeze',
 * 'quelconque', 'croise' ou 'aplati' ; paralleles : paires de côtés opposés parallèles.
 */
export function natureQuadrilatere(A, B, C, D, { noms = 'ABCD', tolLongueur = TOLERANCE_LONGUEUR, tolAngle = TOLERANCE_ANGLE } = {}) {
  const P = [A, B, C, D];
  const n = [...noms];
  const type = classerQuadrilatere(P, tolLongueur, tolAngle);
  const strict = classerQuadrilatere(P, STRICT.tolLongueur, STRICT.tolAngle);
  const paralleles = [];
  if (type !== 'aplati') {
    if (sontParalleles(A, B, C, D, tolAngle)) paralleles.push([`${n[0]}${n[1]}`, `${n[2]}${n[3]}`]);
    if (sontParalleles(B, C, D, A, tolAngle)) paralleles.push([`${n[1]}${n[2]}`, `${n[3]}${n[0]}`]);
  }
  return { type, libelle: LIBELLES_QUADRILATERE[type], exacte: type === strict, paralleles };
}

// ——— Écriture des mesures ———

/** Mesure arrondie à `decimales` : { valeur, environ } (environ : l'arrondi a changé la valeur). */
export function arrondirMesure(x, decimales = 1) {
  const valeur = arrondi(x, decimales);
  return { valeur, environ: Math.abs(x - valeur) > 1e-6 };
}

const UNITES = { cm: { d: 1, s: ' cm' }, cm2: { d: 3, s: ' cm²' }, cm3: { d: 3, s: ' cm³' }, deg: { d: 0, s: '°' } };

/** Valeur avec son unité, arrondie (cm au millimètre, degrés à l'unité) : { texte: '5,4 cm', environ }. */
export function ecrireMesure(x, unite = 'cm', decimales = UNITES[unite].d) {
  const { valeur, environ } = arrondirMesure(x, decimales);
  return { texte: `${ecrireFr(valeur)}${UNITES[unite].s}`, environ };
}

/** Étiquette de figure : « 5 cm » si la mesure est exacte, « ≈ 5,4 cm » si elle est arrondie. */
export function etiquetteMesure(x, unite = 'cm', decimales) {
  const m = ecrireMesure(x, unite, decimales);
  return m.environ ? `≈ ${m.texte}` : m.texte;
}

/** Égalité à afficher : « AB = 5 cm » ou « AB ≈ 5,4 cm ». */
export function egalite(nom, x, unite = 'cm', decimales) {
  const m = ecrireMesure(x, unite, decimales);
  return `${nom} ${m.environ ? '≈' : '='} ${m.texte}`;
}

/** Mesure dans une phrase : « 5 cm » ou « environ 5,4 cm ». */
export function enMots(x, unite = 'cm', decimales) {
  const m = ecrireMesure(x, unite, decimales);
  return m.environ ? `environ ${m.texte}` : m.texte;
}

/** Coordonnées d'un point : « A(3 ; 2) » (arrondies au millimètre). */
export function ecrirePoint(nom, [x, y]) {
  return `${nom}(${ecrireFr(arrondi(x, 1))} ; ${ecrireFr(arrondi(y, 1))})`;
}

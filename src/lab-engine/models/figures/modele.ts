/**
 * SymLab Virtual Lab Engine — modèle « figures mobiles » (géométrie plane, 5e).
 *
 * Une planche quadrillée en centimètres, l'origine au milieu, x vers la droite et y vers le haut.
 * L'élève déplace un sommet ; le modèle déplace les autres pour que la figure garde sa nature
 * (un rectangle reste un rectangle). Longueurs, angles, natures et droites remarquables sont
 * calculés à partir des sommets : aucune mesure n'est écrite d'avance.
 * Documentation : docs/lab/modeles/figures-mobiles.md.
 */

export const VERSION_MODELE_FIGURES = '1.0.0';

export interface Pt {
  x: number;
  y: number;
}

/** Demi-dimensions de la planche, en centimètres. */
export const PLANCHE = { x: 11, y: 7 };
/** Plus petite longueur permise entre deux sommets voisins. */
export const COTE_MIN = 1;

export type Famille = 'libre' | 'parallelogramme' | 'trapeze' | 'rectangle' | 'losange' | 'carre' | 'triangle' | 'symetrie';
export type Variante = 'quelconque' | 'rectangle' | 'isocele' | 'equilateral';
export type FigureSym = 'triangle' | 'drapeau' | 'quadrilatere';
export type Avis = 'toujours' | 'pas-toujours';
export type Affichage = 'longueurs' | 'angles' | 'diagonales' | 'aire' | 'hauteurs' | 'mediatrices' | 'bissectrices' | 'cercle' | 'coordonnees';

export interface Planche {
  famille: Famille;
  variante: Variante;
  /** Sommets dans l'ordre, A, B, C, D… */
  points: Pt[];
  /** Points déplacés au crayon : la figure se cale sur les demi-centimètres. */
  aimant: boolean;
  /** Losange aux barres rigides : la longueur du côté ne change plus. */
  rigide: boolean;
  montrer: Affichage[];
  /** La vue montre la planche ou l'objet réel qui a la même forme. */
  lieu: 'planche' | 'objet';
  /** Avis de l'élève sur chaque propriété proposée. */
  avis: Record<string, Avis>;
  /** Constructions de triangles tentées avec trois données. */
  essais: { type: Donnees['type']; possible: boolean }[];
  // Symétrie centrale
  figure: FigureSym;
  centre: Pt;
  /** Point A′ placé par l'élève. */
  essai: Pt;
  image: boolean;
  /** Le demi-tour a été joué. */
  tour: boolean;
}

export const NOMS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
export const NOM_FAMILLE: Record<Famille, string> = {
  libre: 'quadrilatère',
  parallelogramme: 'parallélogramme',
  trapeze: 'trapèze',
  rectangle: 'rectangle',
  losange: 'losange',
  carre: 'carré',
  triangle: 'triangle',
  symetrie: 'figure et son symétrique',
};

// ——— Calculs de base ———————————————————————————————————————————————————————————————————————

const moins = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const plus = (a: Pt, b: Pt): Pt => ({ x: a.x + b.x, y: a.y + b.y });
const fois = (a: Pt, k: number): Pt => ({ x: a.x * k, y: a.y * k });
const scal = (a: Pt, b: Pt) => a.x * b.x + a.y * b.y;
const det = (a: Pt, b: Pt) => a.x * b.y - a.y * b.x;
export const distance = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
export const milieu = (a: Pt, b: Pt): Pt => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const unite = (a: Pt): Pt => {
  const n = Math.hypot(a.x, a.y);
  return n < 1e-9 ? { x: 1, y: 0 } : { x: a.x / n, y: a.y / n };
};
const normale = (a: Pt): Pt => ({ x: -a.y, y: a.x });
/** Angle AOB en degrés, de 0 à 180. */
export function angle(a: Pt, o: Pt, b: Pt): number {
  const u = moins(a, o);
  const v = moins(b, o);
  return (Math.atan2(Math.abs(det(u, v)), scal(u, v)) * 180) / Math.PI;
}
export const symetrique = (p: Pt, o: Pt): Pt => ({ x: 2 * o.x - p.x, y: 2 * o.y - p.y });
export const aire = (pts: Pt[]) => Math.abs(pts.reduce((s, p, i) => s + det(p, pts[(i + 1) % pts.length]), 0)) / 2;
export const perimetre = (pts: Pt[]) => pts.reduce((s, p, i) => s + distance(p, pts[(i + 1) % pts.length]), 0);
const EPS = 1e-6;
const egal = (a: number, b: number) => Math.abs(a - b) < EPS;
const paralleles = (a: Pt, b: Pt, c: Pt, d: Pt) => Math.abs(det(unite(moins(b, a)), unite(moins(d, c)))) < EPS;

/** Lecture à l'instrument : règle au millimètre, rapporteur au degré. */
export const lire = (v: number, pas: number) => Math.round(v / pas) * pas;
/** Nombre à la française, sans zéros inutiles après la virgule. */
export const nf = (v: number, d = 1) => String(Math.round(v * 10 ** d) / 10 ** d).replace('.', ',');
export const cm = (v: number) => `${nf(lire(v, 0.1), 1)} cm`;
export const deg = (v: number) => `${nf(lire(v, 1), 0)}°`;

const segmentsCroises = (a: Pt, b: Pt, c: Pt, d: Pt) => {
  const s = (p: Pt, q: Pt, r: Pt) => Math.sign(det(moins(q, p), moins(r, p)));
  return s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0;
};

// ——— Quadrilatères ————————————————————————————————————————————————————————————————————————

export interface AnalyseQuadri {
  cotes: number[];
  angles: number[];
  diagonales: [number, number];
  /** Côtés opposés parallèles : [(AB) et (DC), (AD) et (BC)]. */
  paralleles: [boolean, boolean];
  memeMilieu: boolean;
  diagonalesEgales: boolean;
  diagonalesPerpendiculaires: boolean;
  quatreAnglesDroits: boolean;
  quatreCotesEgaux: boolean;
  croise: boolean;
  /** Toutes les natures vraies, de la plus générale à la plus précise. */
  natures: Exclude<Famille, 'libre' | 'triangle' | 'symetrie'>[];
}

/** Angle intérieur au sommet i (peut dépasser 180° si le quadrilatère est creusé). */
function angleInterieur(pts: Pt[], i: number): number {
  const n = pts.length;
  const sens = Math.sign(pts.reduce((s, p, k) => s + det(p, pts[(k + 1) % n]), 0)) || 1;
  const u = moins(pts[(i + 1) % n], pts[i]);
  const v = moins(pts[(i + n - 1) % n], pts[i]);
  const a = (Math.atan2(sens * det(u, v), scal(u, v)) * 180) / Math.PI;
  return a < 0 ? a + 360 : a;
}

export function analyserQuadri([a, b, c, d]: Pt[]): AnalyseQuadri {
  const pts = [a, b, c, d];
  const cotes = [distance(a, b), distance(b, c), distance(c, d), distance(d, a)];
  const angles = pts.map((_, i) => angleInterieur(pts, i));
  const p1 = paralleles(a, b, d, c);
  const p2 = paralleles(a, d, b, c);
  const m1 = milieu(a, c);
  const m2 = milieu(b, d);
  const memeMilieu = distance(m1, m2) < EPS;
  const diagonales: [number, number] = [distance(a, c), distance(b, d)];
  const perp = Math.abs(scal(unite(moins(c, a)), unite(moins(d, b)))) < EPS;
  const croise = segmentsCroises(a, b, c, d) || segmentsCroises(b, c, d, a);
  const plat = aire(pts) < 1e-6;
  const natures: AnalyseQuadri['natures'] = [];
  if (!croise && !plat) {
    if (p1 || p2) natures.push('trapeze');
    if (memeMilieu) {
      natures.push('parallelogramme');
      if (egal(diagonales[0], diagonales[1])) natures.push('rectangle');
      if (perp) natures.push('losange');
      if (perp && egal(diagonales[0], diagonales[1])) natures.push('carre');
    }
  }
  return {
    cotes,
    angles,
    diagonales,
    paralleles: [p1, p2],
    memeMilieu,
    diagonalesEgales: egal(diagonales[0], diagonales[1]),
    diagonalesPerpendiculaires: perp,
    quatreAnglesDroits: angles.every((x) => egal(x, 90)),
    quatreCotesEgaux: cotes.every((x) => egal(x, cotes[0])),
    croise,
    natures,
  };
}

/** Le nom le plus précis d'un quadrilatère. */
export function natureDe(pts: Pt[]): Famille {
  const n = analyserQuadri(pts).natures;
  for (const f of ['carre', 'rectangle', 'losange', 'parallelogramme', 'trapeze'] as const) if (n.includes(f)) return f;
  return 'libre';
}

/** Hauteur d'un trapèze ou d'un parallélogramme : distance entre les droites (AB) et (DC). */
export function hauteurBases([a, b, , d]: Pt[]): { h: number; pied: Pt } {
  const u = unite(moins(b, a));
  const pied = plus(a, fois(u, scal(moins(d, a), u)));
  return { h: distance(d, pied), pied };
}

// ——— Triangles ————————————————————————————————————————————————————————————————————————————

export interface AnalyseTriangle {
  /** Côtés opposés à A, B, C : BC, CA, AB. */
  cotes: [number, number, number];
  angles: [number, number, number];
  nature: ('isocele' | 'equilateral' | 'rectangle')[];
  orthocentre: Pt;
  circonscrit: Pt;
  rayon: number;
  inscrit: Pt;
  pieds: [Pt, Pt, Pt];
}

const projete = (p: Pt, a: Pt, b: Pt): Pt => {
  const u = unite(moins(b, a));
  return plus(a, fois(u, scal(moins(p, a), u)));
};

export function analyserTriangle([a, b, c]: Pt[]): AnalyseTriangle {
  const cotes: [number, number, number] = [distance(b, c), distance(c, a), distance(a, b)];
  const angles: [number, number, number] = [angle(b, a, c), angle(a, b, c), angle(a, c, b)];
  const nature: AnalyseTriangle['nature'] = [];
  const eg = [egal(cotes[0], cotes[1]), egal(cotes[1], cotes[2]), egal(cotes[2], cotes[0])];
  if (eg.some(Boolean)) nature.push('isocele');
  if (eg.every(Boolean)) nature.push('equilateral');
  if (angles.some((x) => egal(x, 90))) nature.push('rectangle');
  const k = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  const q = (p: Pt) => p.x * p.x + p.y * p.y;
  const circonscrit = {
    x: (q(a) * (b.y - c.y) + q(b) * (c.y - a.y) + q(c) * (a.y - b.y)) / k,
    y: (q(a) * (c.x - b.x) + q(b) * (a.x - c.x) + q(c) * (b.x - a.x)) / k,
  };
  const orthocentre = { x: a.x + b.x + c.x - 2 * circonscrit.x, y: a.y + b.y + c.y - 2 * circonscrit.y };
  const p = cotes[0] + cotes[1] + cotes[2];
  const inscrit = { x: (cotes[0] * a.x + cotes[1] * b.x + cotes[2] * c.x) / p, y: (cotes[0] * a.y + cotes[1] * b.y + cotes[2] * c.y) / p };
  return { cotes, angles, nature, orthocentre, circonscrit, rayon: distance(circonscrit, a), inscrit, pieds: [projete(a, b, c), projete(b, a, c), projete(c, a, b)] };
}

export type Donnees =
  | { type: 'ccc'; ab: number; ac: number; bc: number }
  | { type: 'cac'; ab: number; ac: number; a: number }
  | { type: 'aca'; ab: number; a: number; b: number };

/** Construit un triangle ABC avec trois données, [AB] horizontal et centré. Null si c'est impossible. */
export function construireTriangle(d: Donnees): { points: Pt[] | null; raison: string } {
  const rad = (x: number) => (x * Math.PI) / 180;
  let c: Pt | null = null;
  if (d.type === 'ccc') {
    const [p, m, g] = [d.ab, d.ac, d.bc].sort((x, y) => x - y);
    if (g >= p + m - EPS) return { points: null, raison: `Les deux arcs ne se coupent pas : ${nf(p)} + ${nf(m)} = ${nf(p + m)}, et ce n’est pas plus grand que ${nf(g)}.` };
    const x = (d.ab ** 2 + d.ac ** 2 - d.bc ** 2) / (2 * d.ab);
    c = { x, y: Math.sqrt(d.ac ** 2 - x ** 2) };
  } else if (d.type === 'cac') {
    if (d.a <= 0 || d.a >= 180) return { points: null, raison: 'L’angle doit être compris entre 0° et 180°.' };
    c = { x: d.ac * Math.cos(rad(d.a)), y: d.ac * Math.sin(rad(d.a)) };
  } else {
    if (d.a <= 0 || d.b <= 0 || d.a + d.b >= 180 - EPS) return { points: null, raison: `Les deux demi-droites ne se coupent pas : ${nf(d.a)}° + ${nf(d.b)}° = ${nf(d.a + d.b)}°, il faut moins de 180°.` };
    const g = 180 - d.a - d.b;
    const ac = (d.ab * Math.sin(rad(d.b))) / Math.sin(rad(g));
    c = { x: ac * Math.cos(rad(d.a)), y: ac * Math.sin(rad(d.a)) };
  }
  // Le triangle est centré sur la planche.
  const pts = [{ x: 0, y: 0 }, { x: d.ab, y: 0 }, c];
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const dx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const dy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const points = pts.map((p) => ({ x: p.x - dx, y: p.y - dy }));
  if (!points.every(dansPlanche)) return { points: null, raison: 'Ce triangle existe, mais il est trop grand pour la planche. Choisis des longueurs plus petites.' };
  return { points, raison: '' };
}

// ——— Propriétés à juger ———————————————————————————————————————————————————————————————————

export interface Propriete {
  id: string;
  texte: string;
  /** Vraie pour cette figure précise ? */
  verifie: (pts: Pt[], centre: Pt) => boolean;
}

const interieurTriangle = (p: Pt, [a, b, c]: Pt[]) => {
  const s = [det(moins(b, a), moins(p, a)), det(moins(c, b), moins(p, b)), det(moins(a, c), moins(p, c))];
  return s.every((x) => x > EPS) || s.every((x) => x < -EPS);
};
const tailles = (pts: Pt[]) => pts.map((p, i) => distance(p, pts[(i + 1) % pts.length]));
const im = (pts: Pt[], o: Pt) => pts.map((p) => symetrique(p, o));

export const PROPRIETES: Record<string, Propriete> = {
  'cotes-paralleles': { id: 'cotes-paralleles', texte: 'Les côtés opposés sont parallèles deux à deux.', verifie: (p) => analyserQuadri(p).paralleles.every(Boolean) },
  'deux-paralleles': { id: 'deux-paralleles', texte: 'Deux côtés opposés sont parallèles.', verifie: (p) => analyserQuadri(p).paralleles.some(Boolean) },
  'cotes-opposes-egaux': { id: 'cotes-opposes-egaux', texte: 'Les côtés opposés ont la même longueur.', verifie: (p) => { const c = analyserQuadri(p).cotes; return egal(c[0], c[2]) && egal(c[1], c[3]); } },
  'quatre-cotes': { id: 'quatre-cotes', texte: 'Les quatre côtés ont la même longueur.', verifie: (p) => analyserQuadri(p).quatreCotesEgaux },
  'angles-opposes': { id: 'angles-opposes', texte: 'Les angles opposés ont la même mesure.', verifie: (p) => { const a = analyserQuadri(p).angles; return egal(a[0], a[2]) && egal(a[1], a[3]); } },
  'quatre-droits': { id: 'quatre-droits', texte: 'Les quatre angles sont droits.', verifie: (p) => analyserQuadri(p).quatreAnglesDroits },
  'angles-cote': { id: 'angles-cote', texte: 'Le long du côté [AD], les deux angles ont pour somme 180°.', verifie: (p) => { const a = analyserQuadri(p).angles; return egal(a[0] + a[3], 180); } },
  'meme-milieu': { id: 'meme-milieu', texte: 'Les diagonales se coupent en leur milieu.', verifie: (p) => analyserQuadri(p).memeMilieu },
  'diagonales-egales': { id: 'diagonales-egales', texte: 'Les diagonales ont la même longueur.', verifie: (p) => analyserQuadri(p).diagonalesEgales },
  'diagonales-perpendiculaires': { id: 'diagonales-perpendiculaires', texte: 'Les diagonales sont perpendiculaires.', verifie: (p) => analyserQuadri(p).diagonalesPerpendiculaires },
  'somme-180': { id: 'somme-180', texte: 'La somme des trois angles vaut 180°.', verifie: (p) => egal(analyserTriangle(p).angles.reduce((s, x) => s + x, 0), 180) },
  'cote-plus-court': { id: 'cote-plus-court', texte: 'Chaque côté est plus court que la somme des deux autres.', verifie: (p) => { const c = analyserTriangle(p).cotes; const s = c[0] + c[1] + c[2]; return c.every((x) => x < s - x); } },
  'deux-angles-egaux': { id: 'deux-angles-egaux', texte: 'Deux angles au moins ont la même mesure.', verifie: (p) => { const a = analyserTriangle(p).angles; return egal(a[0], a[1]) || egal(a[1], a[2]) || egal(a[0], a[2]); } },
  'cercle-sommets': { id: 'cercle-sommets', texte: 'Un cercle passe par les trois sommets.', verifie: (p) => { const t = analyserTriangle(p); return p.every((q) => egal(distance(q, t.circonscrit), t.rayon)); } },
  'orthocentre-dedans': { id: 'orthocentre-dedans', texte: 'Les hauteurs se coupent à l’intérieur du triangle.', verifie: (p) => interieurTriangle(analyserTriangle(p).orthocentre, p) },
  'sym-longueurs': { id: 'sym-longueurs', texte: 'Un segment et son symétrique ont la même longueur.', verifie: (p, o) => { const a = tailles(p); return tailles(im(p, o)).every((x, i) => egal(x, a[i])); } },
  'sym-paralleles': { id: 'sym-paralleles', texte: 'Un segment et son symétrique sont parallèles.', verifie: (p, o) => { const q = im(p, o); return p.every((x, i) => paralleles(x, p[(i + 1) % p.length], q[i], q[(i + 1) % p.length])); } },
  'sym-angles': { id: 'sym-angles', texte: 'Un angle et son symétrique ont la même mesure.', verifie: (p, o) => { const q = im(p, o); return p.every((_, i) => egal(angleInterieur(p, i), angleInterieur(q, i))); } },
  'sym-dehors': { id: 'sym-dehors', texte: 'Le centre O est en dehors de la figure.', verifie: (p, o) => !dansPolygone(o, p) },
};

function dansPolygone(o: Pt, pts: Pt[]): boolean {
  let d = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i, i += 1) {
    const a = pts[i];
    const b = pts[j];
    if (a.y > o.y !== b.y > o.y && o.x < ((b.x - a.x) * (o.y - a.y)) / (b.y - a.y) + a.x) d = !d;
  }
  return d;
}

/** Propriétés proposées pour chaque famille ; `true` : vraie pour toutes les figures de la famille. */
export const A_JUGER: Record<Famille, [string, boolean][]> = {
  libre: [],
  parallelogramme: [['cotes-paralleles', true], ['cotes-opposes-egaux', true], ['angles-opposes', true], ['meme-milieu', true], ['diagonales-egales', false], ['quatre-droits', false]],
  trapeze: [['deux-paralleles', true], ['angles-cote', true], ['cotes-opposes-egaux', false], ['meme-milieu', false], ['diagonales-egales', false]],
  rectangle: [['cotes-paralleles', true], ['quatre-droits', true], ['meme-milieu', true], ['diagonales-egales', true], ['diagonales-perpendiculaires', false], ['quatre-cotes', false]],
  losange: [['cotes-paralleles', true], ['quatre-cotes', true], ['meme-milieu', true], ['diagonales-perpendiculaires', true], ['diagonales-egales', false], ['quatre-droits', false]],
  carre: [['cotes-paralleles', true], ['quatre-cotes', true], ['quatre-droits', true], ['meme-milieu', true], ['diagonales-egales', true], ['diagonales-perpendiculaires', true]],
  triangle: [['somme-180', true], ['cote-plus-court', true], ['cercle-sommets', true], ['deux-angles-egaux', false], ['orthocentre-dedans', false]],
  symetrie: [['sym-longueurs', true], ['sym-paralleles', true], ['sym-angles', true], ['sym-dehors', false]],
};

export const avisJuste = (p: Planche, id: string): boolean | null => {
  const v = A_JUGER[p.famille].find(([k]) => k === id);
  const a = p.avis[id];
  return !v || !a ? null : (a === 'toujours') === v[1];
};
export const avisTousJustes = (p: Planche) => A_JUGER[p.famille].length > 0 && A_JUGER[p.famille].every(([id]) => avisJuste(p, id) === true);

// ——— Planche de départ et gestes ——————————————————————————————————————————————————————————

const P = (...l: [number, number][]): Pt[] => l.map(([x, y]) => ({ x, y }));
const DEPARTS: Record<Famille, Pt[]> = {
  libre: P([-5, -3], [4, -4], [5, 2.5], [-3, 4]),
  parallelogramme: P([-5, -3], [3, -3], [5, 3], [-3, 3]),
  trapeze: P([-6, -3], [6, -3], [3, 3], [-2, 3]),
  rectangle: P([-4, -2.5], [4, -2.5], [4, 2.5], [-4, 2.5]),
  losange: P([-5, 0], [0, -3], [5, 0], [0, 3]),
  carre: P([-3, -3], [3, -3], [3, 3], [-3, 3]),
  triangle: P([-4, -3], [5, -3], [-1, 4]),
  symetrie: P([-7, -1], [-3, 1], [-6, 4]),
};
const FIGURES_SYM: Record<FigureSym, Pt[]> = {
  triangle: DEPARTS.symetrie,
  drapeau: P([-6, -4], [-6, 5], [-2, 5], [-2, 2], [-5, 2], [-5, -4]),
  quadrilatere: P([-7, -2], [-2, -3], [-1, 1], [-6, 3]),
};

export function plancheDepart(famille: Famille = 'parallelogramme'): Planche {
  return {
    famille,
    variante: 'quelconque',
    points: DEPARTS[famille].map((p) => ({ ...p })),
    aimant: true,
    rigide: false,
    montrer: famille === 'symetrie' ? [] : ['longueurs'],
    lieu: 'planche',
    avis: {},
    essais: [],
    figure: 'triangle',
    centre: { x: 0, y: 0 },
    essai: { x: 5, y: -4 },
    image: false,
    tour: false,
  };
}

export const dansPlanche = (p: Pt) => Math.abs(p.x) <= PLANCHE.x + EPS && Math.abs(p.y) <= PLANCHE.y + EPS;
const borner = (p: Pt): Pt => ({ x: Math.max(-PLANCHE.x, Math.min(PLANCHE.x, p.x)), y: Math.max(-PLANCHE.y, Math.min(PLANCHE.y, p.y)) });
const caler = (p: Pt): Pt => ({ x: Math.round(p.x * 2) / 2, y: Math.round(p.y * 2) / 2 });

/** Les sommets tiennent sur la planche, ne se touchent pas et la figure n'est pas aplatie. */
function valable(pts: Pt[]): boolean {
  if (!pts.every(dansPlanche)) return false;
  if (pts.some((p, i) => distance(p, pts[(i + 1) % pts.length]) < COTE_MIN - EPS)) return false;
  return aire(pts) > 0.8;
}

function contraindre(f: Planche, i: number, x: Pt): Pt[] {
  const pts = f.points.map((p) => ({ ...p }));
  const n = pts.length;
  const [s, o, r] = [(i + 1) % n, (i + 2) % n, (i + 3) % n];
  switch (f.famille) {
    case 'parallelogramme':
      pts[i] = x;
      pts[o] = moins(plus(pts[s], pts[r]), x);
      return pts;
    case 'rectangle': {
      // Le sommet opposé reste en place, les côtés gardent leur direction.
      const e1 = unite(moins(pts[s], pts[o]));
      const e2 = unite(moins(pts[r], pts[o]));
      const v = moins(x, pts[o]);
      const [l1, l2] = [scal(v, e1), scal(v, e2)];
      if (l1 < COTE_MIN || l2 < COTE_MIN) return f.points;
      pts[i] = x;
      pts[s] = plus(pts[o], fois(e1, l1));
      pts[r] = plus(pts[o], fois(e2, l2));
      return pts;
    }
    case 'losange':
    case 'carre': {
      // Le centre reste en place, les diagonales restent perpendiculaires.
      const c = milieu(pts[i], pts[o]);
      const v = moins(x, c);
      const l = Math.hypot(v.x, v.y);
      const cote = distance(pts[i], pts[s]);
      let h = f.famille === 'carre' ? l : distance(pts[s], c);
      if (f.famille === 'losange' && f.rigide) {
        if (l > cote * 0.985) return f.points;
        h = Math.sqrt(cote * cote - l * l);
      }
      const sens = Math.sign(det(moins(pts[i], c), moins(pts[s], c))) || 1;
      const w = fois(normale(unite(v)), sens * h);
      pts[i] = x;
      pts[o] = moins(fois(c, 2), x);
      pts[s] = plus(c, w);
      pts[r] = moins(c, w);
      return pts;
    }
    case 'trapeze': {
      // Repère de la base [AB] : s le long des bases, t en travers.
      const u = unite(moins(pts[1], pts[0]));
      const v = normale(u);
      const o0 = milieu(pts[0], pts[1]);
      const st = pts.map((p) => ({ s: scal(moins(p, o0), u), t: scal(moins(p, o0), v) }));
      const nx = { s: scal(moins(x, o0), u), t: scal(moins(x, o0), v) };
      const voisin = [1, 0, 3, 2][i];
      const face = [3, 2, 1, 0][i];
      st[i] = nx;
      st[voisin].t = nx.t;
      if (f.variante === 'isocele') {
        // L'axe de symétrie passe par le milieu de l'autre base.
        const axe = (st[face].s + st[[2, 3, 0, 1][i]].s) / 2;
        st[voisin].s = 2 * axe - nx.s;
      }
      if (f.variante === 'rectangle' && (i === 0 || i === 3)) st[face].s = nx.s;
      // Les deux bases restent dans le même sens.
      if (st[1].s - st[0].s < COTE_MIN || st[2].s - st[3].s < COTE_MIN) return f.points;
      return st.map((q) => plus(o0, plus(fois(u, q.s), fois(v, q.t))));
    }
    case 'triangle': {
      pts[i] = x;
      const [a, b, c] = [pts[i], pts[s], pts[o]];
      if (f.variante === 'quelconque') return pts;
      const m = milieu(b, c);
      const u = unite(moins(c, b));
      const w = normale(u);
      if (f.variante === 'isocele') {
        // Le sommet principal est C : déplacer C le garde sur la médiatrice de [AB].
        if (i === 2) pts[2] = plus(m, fois(w, scal(moins(a, m), w)));
        else {
          const k = distance(milieu(f.points[0], f.points[1]), f.points[2]);
          const m2 = milieu(pts[0], pts[1]);
          pts[2] = plus(m2, fois(normale(unite(moins(pts[1], pts[0]))), k));
        }
        return pts;
      }
      if (f.variante === 'equilateral') {
        const [p0, p1] = i === 2 ? [pts[0], pts[1]] : [pts[0], pts[1]];
        const m2 = milieu(p0, p1);
        pts[2] = plus(m2, fois(normale(unite(moins(p1, p0))), (distance(p0, p1) * Math.sqrt(3)) / 2));
        return pts;
      }
      // Rectangle en A : C reste sur la perpendiculaire à (AB) en A.
      const uAB = unite(moins(pts[1], pts[0]));
      const k = i === 2 ? scal(moins(x, pts[0]), normale(uAB)) : distance(f.points[0], f.points[2]);
      pts[2] = plus(pts[0], fois(normale(uAB), k));
      return pts;
    }
    default:
      pts[i] = x;
      return pts;
  }
}

/** Déplace un sommet ; la figure garde sa nature. Un mouvement impossible est ignoré. */
export function deplacer(f: Planche, i: number, vers: Pt): Planche {
  if (!f.points[i]) return f;
  const x = borner(f.aimant ? caler(vers) : vers);
  if (distance(x, f.points[i]) < 1e-9) return f;
  const pts = contraindre(f, i, x);
  if (pts === f.points || !valable(pts)) return f;
  return { ...f, points: pts, tour: false };
}

export function deplacerCentre(f: Planche, vers: Pt): Planche {
  return { ...f, centre: borner(f.aimant ? caler(vers) : vers), tour: false };
}
export function deplacerEssai(f: Planche, vers: Pt): Planche {
  return { ...f, essai: borner(f.aimant ? caler(vers) : vers) };
}
/** Le point A′ placé par l'élève est-il le symétrique de A ? */
export const essaiJuste = (f: Planche) => distance(f.essai, symetrique(f.points[0], f.centre)) < 0.05;

export const choisirFamille = (f: Planche, famille: Famille): Planche => {
  // Un quadrilatère garde ses sommets s'il a déjà la nature demandée.
  const garde = famille === 'libre' && f.points.length === 4 && f.famille !== 'symetrie';
  const n = plancheDepart(famille);
  return { ...n, montrer: f.montrer, aimant: f.aimant, points: garde ? f.points : n.points, avis: f.avis, essais: f.essais };
};

export function choisirVariante(f: Planche, variante: Variante): Planche {
  const T: Partial<Record<Variante, Pt[]>> =
    f.famille === 'trapeze'
      ? { rectangle: P([-5, -3], [6, -3], [2, 3], [-5, 3]), isocele: P([-6, -3], [6, -3], [3, 3], [-3, 3]), quelconque: DEPARTS.trapeze }
      : { rectangle: P([-4, -3], [4, -3], [-4, 3]), isocele: P([-3, -4], [3, -4], [0, 4]), equilateral: [{ x: -3.5, y: -3 }, { x: 3.5, y: -3 }, { x: 0, y: -3 + (7 * Math.sqrt(3)) / 2 }], quelconque: DEPARTS.triangle };
  const pts = T[variante];
  return pts ? { ...f, variante, points: pts.map((p) => ({ ...p })) } : f;
}

export const choisirFigure = (f: Planche, figure: FigureSym): Planche => ({ ...f, figure, points: FIGURES_SYM[figure].map((p) => ({ ...p })), image: false, tour: false, centre: { x: 0, y: 0 }, essai: { x: 5, y: -4 } });

export const basculer = (f: Planche, a: Affichage): Planche => ({ ...f, montrer: f.montrer.includes(a) ? f.montrer.filter((x) => x !== a) : [...f.montrer, a] });

/** Tourne la figure autour de son centre (la position ne change pas sa nature). */
export function tourner(f: Planche, degres = 15): Planche {
  const n = f.points.length;
  const c = fois(f.points.reduce(plus), 1 / n);
  const [co, si] = [Math.cos((degres * Math.PI) / 180), Math.sin((degres * Math.PI) / 180)];
  const pts = f.points.map((p) => ({ x: c.x + (p.x - c.x) * co - (p.y - c.y) * si, y: c.y + (p.x - c.x) * si + (p.y - c.y) * co }));
  return valable(pts) ? { ...f, points: pts } : f;
}

export const juger = (f: Planche, id: string, avis: Avis): Planche => ({ ...f, avis: { ...f.avis, [id]: avis } });

export function poserTriangle(f: Planche, d: Donnees): { planche: Planche; raison: string } {
  const r = construireTriangle(d);
  const essais = [...f.essais, { type: d.type, possible: !!r.points }].slice(-20);
  return r.points ? { planche: { ...f, famille: 'triangle', variante: 'quelconque', points: r.points, essais }, raison: '' } : { planche: { ...f, essais }, raison: r.raison };
}

/** La figure est-elle sa propre image par la symétrie de centre O ? */
export function aCentreDeSymetrie(pts: Pt[], o: Pt): boolean {
  return pts.every((p) => pts.some((q) => distance(symetrique(p, o), q) < EPS));
}

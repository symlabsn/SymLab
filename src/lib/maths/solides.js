// Calculs des solides de 6e (cube et pavé droit) : sommets, arêtes, faces, rotation,
// projection sur l'écran, arêtes cachées, patron en croix et son dépliage. En fin de
// fichier, la 5e : prisme droit à base triangulaire et cylindre (aires et volumes).
// Fonctions pures, sans rendu : testées dans tests/unit/maths-solides.test.js.
// Repère de l'espace (cm) : x vers la droite (longueur), y vers le haut (hauteur),
// z vers l'observateur (largeur, c'est-à-dire la profondeur). Le solide est centré en O.
import { arrondi } from './nombres';

const RAD = Math.PI / 180;

/** Noms des sommets : ABCD est la face de devant, EFGH celle de derrière (E derrière A, F derrière B…). */
export const NOMS_SOMMETS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

/** Les 12 arêtes (numéros des sommets) et la dimension qu'elles mesurent. */
export const ARETES = [
  [0, 1, 'longueur'], [3, 2, 'longueur'], [4, 5, 'longueur'], [7, 6, 'longueur'],
  [0, 3, 'hauteur'], [1, 2, 'hauteur'], [4, 7, 'hauteur'], [5, 6, 'hauteur'],
  [0, 4, 'largeur'], [1, 5, 'largeur'], [2, 6, 'largeur'], [3, 7, 'largeur'],
];

/**
 * Les 6 faces : sommets dans le sens inverse des aiguilles d'une montre vus de l'extérieur
 * (la normale calculée pointe vers l'extérieur), nom, face opposée et dimensions.
 */
export const FACES = [
  { id: 'devant', nom: 'ABCD', libelle: 'de devant', sommets: [0, 1, 2, 3], opposee: 'derriere', dims: ['longueur', 'hauteur'] },
  { id: 'derriere', nom: 'EFGH', libelle: 'de derrière', sommets: [5, 4, 7, 6], opposee: 'devant', dims: ['longueur', 'hauteur'] },
  { id: 'gauche', nom: 'AEHD', libelle: 'de gauche', sommets: [4, 0, 3, 7], opposee: 'droite', dims: ['largeur', 'hauteur'] },
  { id: 'droite', nom: 'BFGC', libelle: 'de droite', sommets: [1, 5, 6, 2], opposee: 'gauche', dims: ['largeur', 'hauteur'] },
  { id: 'dessus', nom: 'DCGH', libelle: 'du dessus', sommets: [3, 2, 6, 7], opposee: 'dessous', dims: ['longueur', 'largeur'] },
  { id: 'dessous', nom: 'ABFE', libelle: 'du dessous', sommets: [4, 5, 1, 0], opposee: 'dessus', dims: ['longueur', 'largeur'] },
];

/** Orientation de départ : on voit la face de devant, le dessus et la face de droite. */
export const VUE_DEPART = { rx: 20, ry: -30 };

/**
 * Dimensions du solide en cm. Cube : son arête est `dimensions.longueur` (ou `arete`), 3 cm
 * par défaut. Pavé droit : longueur 4, largeur 3, hauteur 2 par défaut.
 */
export function dimensionsSolide(solide = 'cube', dimensions = {}) {
  const lire = (v, d) => (Number.isFinite(v) && v > 0 ? v : d);
  const d = dimensions || {};
  if (solide === 'cube') {
    const a = lire(d.arete ?? d.longueur, 3);
    return { longueur: a, largeur: a, hauteur: a };
  }
  return { longueur: lire(d.longueur, 4), largeur: lire(d.largeur, 3), hauteur: lire(d.hauteur, 2) };
}

/** Les 8 sommets [x, y, z] d'un pavé droit centré en O. */
export function sommetsPave({ longueur, largeur, hauteur }) {
  const x = longueur / 2;
  const y = hauteur / 2;
  const z = largeur / 2;
  return [[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z], [-x, -y, -z], [x, -y, -z], [x, y, -z], [-x, y, -z]];
}

/** Nombre de faces, d'arêtes et de sommets (relation d'Euler : F − A + S = 2). */
export function denombrer() {
  return { faces: FACES.length, aretes: ARETES.length, sommets: NOMS_SOMMETS.length };
}

/** Rotation d'un point : d'abord autour de l'axe vertical (ry, en degrés), puis autour de l'axe horizontal (rx). */
export function tourner([x, y, z], { rx = 0, ry = 0 } = {}) {
  const cy = Math.cos(ry * RAD);
  const sy = Math.sin(ry * RAD);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cx = Math.cos(rx * RAD);
  const sx = Math.sin(rx * RAD);
  return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
}

/** Projection parallèle sur l'écran (y de l'écran vers le bas) : [cx + x·échelle, cy − y·échelle]. */
export function projeter([x, y], { echelle = 1, cx = 0, cy = 0 } = {}) {
  return [cx + x * echelle, cy - y * echelle];
}

/** Normale (non unitaire) d'une face plane, par la méthode de Newell. */
export function normale(polygone) {
  const n = [0, 0, 0];
  polygone.forEach((p, i) => {
    const q = polygone[(i + 1) % polygone.length];
    n[0] += (p[1] - q[1]) * (p[2] + q[2]);
    n[1] += (p[2] - q[2]) * (p[0] + q[0]);
    n[2] += (p[0] - q[0]) * (p[1] + q[1]);
  });
  return n;
}

/** Faces après rotation : visible quand la normale extérieure pointe vers l'observateur ; profondeur moyenne. */
export function facesVues(sommetsTournes) {
  return FACES.map((f) => {
    const poly = f.sommets.map((i) => sommetsTournes[i]);
    return { ...f, visible: normale(poly)[2] > 1e-9, profondeur: poly.reduce((s, p) => s + p[2], 0) / poly.length };
  });
}

/** Arêtes après rotation : une arête est cachée quand ses deux faces sont cachées (solide convexe). */
export function aretesVues(sommetsTournes) {
  const faces = facesVues(sommetsTournes);
  return ARETES.map(([a, b, dimension]) => {
    const voisines = faces.filter((f) => f.sommets.includes(a) && f.sommets.includes(b));
    return { a, b, dimension, visible: voisines.some((f) => f.visible) };
  });
}

/**
 * Pour chaque dimension, l'arête visible la plus extérieure du dessin (pour y écrire sa
 * longueur) : { longueur: [a, b], largeur: [a, b], hauteur: [a, b] }.
 */
export function aretesACoter(sommetsTournes) {
  const res = {};
  for (const a of aretesVues(sommetsTournes)) {
    if (!a.visible) continue;
    const p = sommetsTournes[a.a];
    const q = sommetsTournes[a.b];
    const ecart = Math.hypot((p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    if (!res[a.dimension] || ecart > res[a.dimension].ecart + 1e-9) res[a.dimension] = { aretes: [a.a, a.b], ecart };
  }
  return Object.fromEntries(Object.entries(res).map(([k, v]) => [k, v.aretes]));
}

/** Volume (cm³) et aire totale des faces (cm²). */
export const volumePave = ({ longueur, largeur, hauteur }) => arrondi(longueur * largeur * hauteur, 6);
export const aireTotale = ({ longueur, largeur, hauteur }) => arrondi(2 * (longueur * largeur + longueur * hauteur + largeur * hauteur), 6);

/**
 * Patron en croix (cm, x vers la droite, y vers le bas) : la face de devant au centre, le
 * dessus au-dessus, le dessous en dessous, la gauche à gauche, la droite puis le derrière
 * à droite. Chaque rectangle : { id, x, y, largeur, hauteur } ; plus la taille totale.
 */
export function patronPave({ longueur: l, largeur: w, hauteur: h }) {
  const rectangles = [
    { id: 'dessus', x: w, y: 0, largeur: l, hauteur: w },
    { id: 'gauche', x: 0, y: w, largeur: w, hauteur: h },
    { id: 'devant', x: w, y: w, largeur: l, hauteur: h },
    { id: 'droite', x: w + l, y: w, largeur: w, hauteur: h },
    { id: 'derriere', x: 2 * w + l, y: w, largeur: l, hauteur: h },
    { id: 'dessous', x: w, y: w + h, largeur: l, hauteur: w },
  ];
  const aire = arrondi(rectangles.reduce((s, r) => s + r.largeur * r.hauteur, 0), 6);
  return { rectangles, largeur: 2 * (l + w), hauteur: h + 2 * w, aire };
}

/**
 * Faces du pavé pendant le dépliage, en 3D : t = 0 fermé, t = 1 à plat dans le plan de la
 * face de devant (c'est alors le patron en croix vu de face). Chaque face tourne autour de
 * sa charnière ; le derrière est attaché à la face de droite.
 */
export function patron3D({ longueur: l, largeur: w, hauteur: h }, t) {
  const a = Math.min(Math.max(t, 0), 1) * (Math.PI / 2);
  const s = Math.sin(a);
  const c = Math.cos(a);
  const X = l / 2;
  const Y = h / 2;
  const Z = w / 2;
  const zb = Z - w * c; // bord libre des faces rabattues
  // Le derrière part de la charnière (X + w·s, ·, zb) dans la direction (−cos 2a, 0, −sin 2a).
  const dx = -Math.cos(2 * a) * l;
  const dz = -Math.sin(2 * a) * l;
  const faces = {
    devant: [[-X, -Y, Z], [X, -Y, Z], [X, Y, Z], [-X, Y, Z]],
    dessus: [[-X, Y, Z], [X, Y, Z], [X, Y + w * s, zb], [-X, Y + w * s, zb]],
    dessous: [[X, -Y, Z], [-X, -Y, Z], [-X, -Y - w * s, zb], [X, -Y - w * s, zb]],
    gauche: [[-X, -Y, Z], [-X, Y, Z], [-X - w * s, Y, zb], [-X - w * s, -Y, zb]],
    droite: [[X, -Y, Z], [X + w * s, -Y, zb], [X + w * s, Y, zb], [X, Y, Z]],
    derriere: [[X + w * s, Y, zb], [X + w * s, -Y, zb], [X + w * s + dx, -Y, zb + dz], [X + w * s + dx, Y, zb + dz]],
  };
  // Sommets dans le même sens que FACES : la normale montre toujours le côté extérieur.
  return FACES.map((f) => ({ id: f.id, points: faces[f.id] }));
}

// --- 5e : prisme droit à base triangulaire et cylindre -------------------------------------

/** Valeur de π utilisée au collège pour les calculs à la main. */
export const PI_COLLEGE = 3.14;

/**
 * Prisme droit dont la base est un triangle rectangle de côtés de l'angle droit a et b ;
 * h est la hauteur du prisme (cm). L'hypoténuse c est mesurée (arrondie au millimètre sur le dessin).
 */
export function prismeTriangle({ a, b, h }) {
  const c = Math.hypot(a, b);
  const perimetreBase = a + b + c;
  const aireBase = (a * b) / 2;
  const aireLaterale = perimetreBase * h;
  return {
    c: arrondi(c, 6),
    perimetreBase: arrondi(perimetreBase, 6),
    aireBase: arrondi(aireBase, 6),
    aireLaterale: arrondi(aireLaterale, 6),
    aireTotale: arrondi(aireLaterale + 2 * aireBase, 6),
    volume: arrondi(aireBase * h, 6),
    faces: 5,
    aretes: 9,
    sommets: 6,
  };
}

/** Cylindre de révolution de rayon r et de hauteur h (cm), avec π ≈ 3,14 par défaut. */
export function cylindre({ r, h }, pi = PI_COLLEGE) {
  const perimetreBase = 2 * pi * r;
  const aireBase = pi * r * r;
  return {
    perimetreBase: arrondi(perimetreBase, 6),
    aireBase: arrondi(aireBase, 6),
    aireLaterale: arrondi(perimetreBase * h, 6),
    aireTotale: arrondi(perimetreBase * h + 2 * aireBase, 6),
    volume: arrondi(aireBase * h, 6),
  };
}

// Solides de l'espace (maths 6e, G7 « Géométrie dans l'espace »).
// Fonctions pures : la scène 3D les appelle à chaque mouvement de curseur, les
// tests les vérifient indépendamment.

export const SOLIDES = {
  cube: { nom: 'Cube', dims: ['a'] },
  pave: { nom: 'Pavé droit', dims: ['L', 'l', 'h'] },
  cylindre: { nom: 'Cylindre droit', dims: ['r', 'h'] },
};

/** Libellés des dimensions, pour les curseurs et les mesures affichées. */
export const DIMENSIONS = {
  a: 'Arête',
  L: 'Longueur',
  l: 'Largeur',
  h: 'Hauteur',
  r: 'Rayon de la base',
};

const positif = (x) => Number.isFinite(x) && x > 0;

/**
 * Caractéristiques d'un solide : éléments (faces, arêtes, sommets) et mesures
 * (volume en unités³, aires en unités²). Renvoie null si une dimension manque.
 */
export function mesurerSolide(type, d = {}) {
  if (type === 'cube') {
    const { a } = d;
    if (!positif(a)) return null;
    return { faces: 6, aretes: 12, sommets: 8, volume: a ** 3, aireLaterale: 4 * a * a, aireTotale: 6 * a * a };
  }
  if (type === 'pave') {
    const { L, l, h } = d;
    if (![L, l, h].every(positif)) return null;
    return {
      faces: 6, aretes: 12, sommets: 8,
      volume: L * l * h,
      aireLaterale: 2 * (L + l) * h,
      aireTotale: 2 * (L * l + L * h + l * h),
    };
  }
  if (type === 'cylindre') {
    const { r, h } = d;
    if (![r, h].every(positif)) return null;
    // Deux disques et une face courbe ; les deux « arêtes » sont les cercles des bases.
    return {
      faces: 3, aretes: 2, sommets: 0,
      volume: Math.PI * r * r * h,
      aireLaterale: 2 * Math.PI * r * h,
      aireTotale: 2 * Math.PI * r * h + 2 * Math.PI * r * r,
    };
  }
  return null;
}

/**
 * Patron d'un pavé droit (le cube est un pavé L = l = h) en croix latine :
 * six rectangles {nom, x, y, w, h} dans le plan, la base en (0, 0).
 */
export function patronPave(L, l, h) {
  if (![L, l, h].every(positif)) return [];
  return [
    { nom: 'base', x: 0, y: 0, w: L, h: l },
    { nom: 'avant', x: 0, y: -h, w: L, h },
    { nom: 'arrière', x: 0, y: l, w: L, h },
    { nom: 'dessus', x: 0, y: l + h, w: L, h: l },
    { nom: 'gauche', x: -h, y: 0, w: h, h: l },
    { nom: 'droite', x: L, y: 0, w: h, h: l },
  ];
}

/** Patron du cylindre : un rectangle de largeur 2πr et deux disques. */
export function patronCylindre(r, h) {
  if (![r, h].every(positif)) return null;
  return { rectangle: { w: 2 * Math.PI * r, h }, disques: 2, rayon: r };
}

/** Relation d'Euler F + S − A = 2 (vraie pour les polyèdres : cube, pavé). */
export const euler = ({ faces, sommets, aretes }) => faces + sommets - aretes;

/** Arrondi d'affichage à la française (« 12,57 »). */
export function nombreFr(x, decimales = 2) {
  if (!Number.isFinite(x)) return '—';
  const p = 10 ** decimales;
  return String(Math.round(x * p) / p).replace('.', ',');
}

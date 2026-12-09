// Calcul algébrique (4e) : identités remarquables et double distributivité, vues comme des
// aires. Fonctions pures, testées dans tests/unit/maths-4e.test.js.
import { arrondi } from './nombres';

/**
 * Les quatre égalités illustrées par la visualisation « identites ». Pour chacune : forme
 * factorisée, forme développée, et termes de la forme développée (signe, nom, valeur).
 */
export const IDENTITES = {
  'carre-somme': {
    nom: 'Carré d’une somme',
    facteurs: '(a + b)²',
    developpee: 'a² + 2ab + b²',
    valeur: (a, b) => (a + b) ** 2,
    termes: (a, b) => [
      { signe: 1, nom: 'a²', valeur: a * a },
      { signe: 1, nom: '2ab', valeur: 2 * a * b },
      { signe: 1, nom: 'b²', valeur: b * b },
    ],
  },
  'carre-difference': {
    nom: 'Carré d’une différence',
    facteurs: '(a − b)²',
    developpee: 'a² − 2ab + b²',
    valeur: (a, b) => (a - b) ** 2,
    termes: (a, b) => [
      { signe: 1, nom: 'a²', valeur: a * a },
      { signe: -1, nom: '2ab', valeur: 2 * a * b },
      { signe: 1, nom: 'b²', valeur: b * b },
    ],
  },
  'somme-difference': {
    nom: 'Produit d’une somme par une différence',
    facteurs: '(a + b)(a − b)',
    developpee: 'a² − b²',
    valeur: (a, b) => (a + b) * (a - b),
    termes: (a, b) => [
      { signe: 1, nom: 'a²', valeur: a * a },
      { signe: -1, nom: 'b²', valeur: b * b },
    ],
  },
  'double-distributivite': {
    nom: 'Double distributivité',
    facteurs: '(a + b)(c + d)',
    developpee: 'ac + ad + bc + bd',
    valeur: (a, b, c, d) => (a + b) * (c + d),
    termes: (a, b, c, d) => [
      { signe: 1, nom: 'ac', valeur: a * c },
      { signe: 1, nom: 'ad', valeur: a * d },
      { signe: 1, nom: 'bc', valeur: b * c },
      { signe: 1, nom: 'bd', valeur: b * d },
    ],
  },
};

/** Somme des termes développés (au millionième près, pour éviter les écarts binaires). */
export const sommeTermes = (termes) => arrondi(termes.reduce((s, t) => s + t.signe * t.valeur, 0), 6);

/**
 * Vérifie une identité pour des valeurs données : { gauche, termes, droite, egales }.
 * Pour (a − b)² et (a + b)(a − b), les dessins supposent a > b > 0.
 */
export function verifierIdentite(id, a, b, c = 0, d = 0) {
  const I = IDENTITES[id];
  if (!I) return null;
  const gauche = arrondi(I.valeur(a, b, c, d), 6);
  const termes = I.termes(a, b, c, d);
  const droite = sommeTermes(termes);
  return { gauche, termes, droite, egales: Math.abs(gauche - droite) < 1e-9 };
}

/** Rectangles du dessin (en unités) : { nom, x, y, l, h, role } ; role 'plus', 'moins' ou 'commun'. */
export function rectanglesIdentite(id, a, b, c = 0, d = 0) {
  if (id === 'carre-somme') {
    return [
      { nom: 'a²', x: 0, y: 0, l: a, h: a, role: 'plus' },
      { nom: 'ab', x: a, y: 0, l: b, h: a, role: 'plus' },
      { nom: 'ab', x: 0, y: a, l: a, h: b, role: 'plus' },
      { nom: 'b²', x: a, y: a, l: b, h: b, role: 'plus' },
    ];
  }
  if (id === 'carre-difference') {
    // Carré de côté a : le carré (a − b)² en haut à gauche, deux bandes b × (a − b) et le coin b².
    return [
      { nom: '(a − b)²', x: 0, y: 0, l: a - b, h: a - b, role: 'commun' },
      { nom: 'b(a − b)', x: a - b, y: 0, l: b, h: a - b, role: 'moins' },
      { nom: 'b(a − b)', x: 0, y: a - b, l: a - b, h: b, role: 'moins' },
      { nom: 'b²', x: a - b, y: a - b, l: b, h: b, role: 'moins' },
    ];
  }
  if (id === 'somme-difference') {
    // Carré a² privé du coin b² : la bande du bas se replace à droite pour former (a + b) × (a − b).
    return [
      { nom: 'a(a − b)', x: 0, y: 0, l: a, h: a - b, role: 'commun' },
      { nom: 'b(a − b)', x: 0, y: a - b, l: a - b, h: b, role: 'plus' },
      { nom: 'b²', x: a - b, y: a - b, l: b, h: b, role: 'moins' },
    ];
  }
  if (id === 'double-distributivite') {
    return [
      { nom: 'ac', x: 0, y: 0, l: a, h: c, role: 'plus' },
      { nom: 'bc', x: a, y: 0, l: b, h: c, role: 'plus' },
      { nom: 'ad', x: 0, y: c, l: a, h: d, role: 'plus' },
      { nom: 'bd', x: a, y: c, l: b, h: d, role: 'plus' },
    ];
  }
  return [];
}

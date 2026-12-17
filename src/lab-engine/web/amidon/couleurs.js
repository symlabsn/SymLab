// Couleurs d'affichage des zones d'une feuille (vue 2D, vue 3D, schéma) et des deux cloches.
export const TEINTES = {
  verte: '#3f9b3a',
  blanche: '#f6f3e8',
  decoloree: '#efe8cc',
  'bleu-noir': '#1c2142',
  'bleu-pale': '#6d7aa8',
  'brun-jaune': '#c98d2c',
  'verte-masquee': '#2f6f34',
};

/** Couleur de chaque cloche sur les courbes et les étiquettes. */
export const COULEUR_CLOCHE = { A: '#1d6ff2', B: '#d9480f' };

/** Position des trois feuilles de chaque plante (vue 2D, unités du SVG, relatives au pied) et angle. */
export const FEUILLES_2D = {
  1: { x: -30, y: -46, rot: -28 },
  2: { x: 32, y: -62, rot: 24 },
  3: { x: -22, y: -84, rot: -14 },
};

/** Point visé par la caméra pour voir le poste du test (vue 3D). */
export const VUE_POSTE_TEST = [0.64, 0.06, 0.04];

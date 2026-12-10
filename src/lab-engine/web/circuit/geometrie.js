// Géométrie partagée par la vue 3D et la vue 2D : encombrement de chaque composant sur la
// paillasse et position de ses bornes dans son repère (x vers la droite, y vers le haut,
// z vers l'élève), en décimètres. La vue 2D utilise x et z ; la vue 3D les trois.

/** Inclinaison du multimètre posé sur sa béquille (rad). */
export const INCLINAISON_MULTIMETRE = 0.35;

function incline([x, y, z]) {
  const a = -INCLINAISON_MULTIMETRE;
  return [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
}

export const GEOMETRIE = {
  generateur: { largeur: 1.6, profondeur: 1.0, rayon: 0.95, bornes: { '+': [0.22, 0.2, 0.56], '-': [0.6, 0.2, 0.56] } },
  pile: { largeur: 0.62, profondeur: 0.24, rayon: 0.42, bornes: { '+': [-0.14, 0.75, 0], '-': [0.16, 0.79, 0] } },
  resistor: { largeur: 0.86, profondeur: 0.36, rayon: 0.5, bornes: { a: [-0.32, 0.27, 0], b: [0.32, 0.27, 0] } },
  lampe: { largeur: 0.56, profondeur: 0.42, rayon: 0.4, bornes: { a: [-0.2, 0.23, 0.1], b: [0.2, 0.23, 0.1] } },
  interrupteur: { largeur: 0.76, profondeur: 0.34, rayon: 0.46, bornes: { a: [-0.28, 0.21, 0], b: [0.28, 0.21, 0] } },
  multimetre: {
    largeur: 0.74,
    profondeur: 0.45,
    rayon: 0.5,
    bornes: { A: incline([-0.22, 0.17, 0.12]), COM: incline([0, 0.17, 0.12]), V: incline([0.22, 0.17, 0.12]) },
  },
};

/** Position dans la scène d'une borne d'un composant (rotation autour de la verticale). */
export function positionBorne(c, borne) {
  const g = GEOMETRIE[c.type];
  const [lx, ly, lz] = g.bornes[borne] ?? [0, 0, 0];
  const cos = Math.cos(c.rot);
  const sin = Math.sin(c.rot);
  return [c.x + lx * cos + lz * sin, ly, c.z - lx * sin + lz * cos];
}

/** Couleur et nom lisible de chaque borne. */
export const BORNES_INFO = {
  '+': { nom: 'borne +', couleur: '#d6332b' },
  '-': { nom: 'borne −', couleur: '#1d2430' },
  a: { nom: 'borne', couleur: '#b9852f' },
  b: { nom: 'borne', couleur: '#b9852f' },
  A: { nom: 'douille A', couleur: '#d6332b' },
  COM: { nom: 'douille COM', couleur: '#1d2430' },
  V: { nom: 'douille V/Ω', couleur: '#d6332b' },
};

export const COULEURS_FILS = { rouge: '#d6332b', noir: '#1f2733', bleu: '#1f6fd1', jaune: '#e8b21f', vert: '#2f9a4b' };

/** Couleurs du code des résistances. */
export const COULEURS_ANNEAUX = {
  noir: '#1b1b1b',
  marron: '#7a4a24',
  rouge: '#cf2f26',
  orange: '#ee7d1a',
  jaune: '#f2c21b',
  vert: '#2d8c3c',
  bleu: '#2462c7',
  violet: '#7d3fb5',
  gris: '#8a8f96',
  blanc: '#f4f4f4',
  or: '#c9a23a',
};

const NOM_CALIBRE = {
  V: { 0.2: '200 mV', 2: '2 V', 20: '20 V', 200: '200 V' },
  A: { 0.02: '20 mA', 0.2: '200 mA', 10: '10 A' },
  OHM: { 200: '200 Ω', 2000: '2 kΩ', 20000: '20 kΩ', 2000000: '2 MΩ' },
};

/** Nom d'un calibre tel qu'il est écrit autour du sélecteur du multimètre. */
export const nomCalibre = (mode, calibre) => NOM_CALIBRE[mode]?.[calibre] ?? '';

/** Nom lisible d'une borne : « borne + de G1 », « douille COM de M2 »… */
export function nomBorne(composants, ref) {
  const c = composants.find((x) => x.id === ref.c);
  const info = BORNES_INFO[ref.b];
  if (!c || !info) return `${ref.c} ${ref.b}`;
  if (ref.b === 'a' || ref.b === 'b') return `borne ${ref.b === 'a' ? '1' : '2'} de ${c.etiquette}`;
  return `${info.nom} de ${c.etiquette}`;
}

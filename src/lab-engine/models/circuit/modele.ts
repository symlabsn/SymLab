/**
 * SymLab Virtual Lab Engine — modèle scientifique des circuits électriques (courant continu).
 *
 * Ce fichier décrit les composants et leurs paramètres physiques ; il ne dépend d'aucun rendu
 * (ni React, ni Three.js, ni DOM) : le même modèle sert la vue 3D, la vue 2D et les tests.
 * Équations, hypothèses et limites : docs/lab/modeles/circuit-electrique.md.
 */

export const VERSION_MODELE_CIRCUIT = '1.0.0';

export type TypeComposant = 'generateur' | 'pile' | 'resistor' | 'lampe' | 'interrupteur' | 'multimetre';
export type ModeMultimetre = 'OFF' | 'V' | 'A' | 'OHM';
export type CouleurFil = 'rouge' | 'noir' | 'bleu' | 'jaune' | 'vert';

/** Une borne d'un composant : identifiant du composant et nom de la borne. */
export interface RefBorne {
  c: string;
  b: string;
}

export interface Fil {
  id: string;
  de: RefBorne;
  a: RefBorne;
  couleur: CouleurFil;
}

/** Composant posé sur la paillasse. Les champs de réglage dépendent du type. */
export interface Composant {
  id: string;
  type: TypeComposant;
  /** Position sur la paillasse (en décimètres) et orientation (en radians, autour de la verticale). */
  x: number;
  z: number;
  rot: number;
  etiquette: string;
  /** Générateur : tension de consigne (V). */
  E?: number;
  /** Générateur : tension imposée par un défi (le bouton est bloqué). */
  verrouille?: boolean;
  /** Conducteur ohmique : valeur nominale (Ω), lue avec le code des couleurs. */
  R?: number;
  /** Conducteur ohmique : anneaux effacés (valeur inconnue, défi). */
  cache?: boolean;
  /** Interrupteur : fermé ou ouvert. */
  ferme?: boolean;
  /** Lampe : filament cassé. */
  grillee?: boolean;
  /** Multimètre : fonction, calibre (V, A ou Ω) et fusible de la borne A fondu. */
  mode?: ModeMultimetre;
  calibre?: number;
  fusibleFondu?: boolean;
}

export interface Circuit {
  composants: Composant[];
  fils: Fil[];
}

/** Bornes de chaque type de composant (le multimètre a trois douilles : A, COM et V/Ω). */
export const BORNES: Record<TypeComposant, string[]> = {
  generateur: ['+', '-'],
  pile: ['+', '-'],
  resistor: ['a', 'b'],
  lampe: ['a', 'b'],
  interrupteur: ['a', 'b'],
  multimetre: ['A', 'COM', 'V'],
};

/**
 * Générateur de tension continue réglable du laboratoire : source de tension idéale
 * (résistance interne de 1 mΩ, négligeable) avec limitation de courant à 1 A. Au-delà,
 * il passe en limitation (mode « CC ») : il débite 1 A et sa tension chute.
 */
export const GENERATEUR = { Emin: 0, Emax: 12, pas: 0.1, Imax: 1, rInterne: 0.001 };

/** Pile plate 4,5 V : force électromotrice 4,5 V et résistance interne de l'ordre de 1 Ω. */
export const PILE = { E: 4.5, rInterne: 1, Icourt: 2 };

/**
 * Lampe à incandescence « 6 V ; 0,3 A ». Le filament chauffe et sa résistance augmente :
 * modèle empirique I = 0,3 × (U / 6)^0,55, soit R = 20 × (U / 6)^0,45, avec une résistance
 * à froid de 2 Ω. Au-delà de 7,2 V (20 % de surtension), le filament casse.
 */
export const LAMPE = { Unom: 6, Inom: 0.3, exposant: 0.55, Rfroid: 2, Umax: 7.2 };

/**
 * Multimètre numérique 2 000 points (affichage « 3 ½ chiffres »).
 * Voltmètre : résistance d'entrée 10 MΩ. Ampèremètre : shunt de 1 Ω sur les calibres en mA
 * (fusible de 200 mA) et de 0,05 Ω sur le calibre 10 A, et aussi quand le sélecteur n'est
 * pas sur A (la douille A reste reliée au shunt). Ohmmètre : courant d'essai de 1 mA.
 */
export const MULTIMETRE = {
  Rv: 10e6,
  rShuntMilli: 1,
  rShunt10A: 0.05,
  fusible: 0.2,
  courantEssai: 1e-3,
  points: 2000,
  calibres: {
    V: [0.2, 2, 20, 200],
    A: [0.02, 0.2, 10],
    OHM: [200, 2000, 20000, 2e6],
  } as Record<Exclude<ModeMultimetre, 'OFF'>, number[]>,
  calibreDepart: { V: 20, A: 10, OHM: 2000 } as Record<Exclude<ModeMultimetre, 'OFF'>, number>,
};

/** Valeurs normalisées (série E12) proposées pour les conducteurs ohmiques, en Ω. */
export const RESISTANCES = [10, 22, 33, 47, 68, 100, 150, 220, 330, 470, 680, 1000];

/**
 * Écart de chaque conducteur ohmique à sa valeur nominale, fixé une fois pour toutes dans la
 * tolérance de ± 5 % (anneau or) : une vraie résistance n'a jamais exactement sa valeur.
 */
const ECARTS: Record<number, number> = {
  10: 1.01, 22: 0.991, 33: 1.006, 47: 0.991, 68: 1.004, 100: 1.013,
  150: 0.993, 220: 0.9927, 330: 1.009, 470: 0.9932, 680: 1.007, 1000: 0.992,
};

/** Résistance réelle (Ω) d'un conducteur ohmique de valeur nominale donnée. */
export function resistanceReelle(nominale: number): number {
  return nominale * (ECARTS[nominale] ?? 1);
}

const COULEURS_CODE = ['noir', 'marron', 'rouge', 'orange', 'jaune', 'vert', 'bleu', 'violet', 'gris', 'blanc'];

/**
 * Code des couleurs à 4 anneaux : deux chiffres significatifs, multiplicateur, tolérance.
 * 47 Ω → jaune, violet, noir, or ; 220 Ω → rouge, rouge, marron, or.
 */
export function anneaux(nominale: number): [string, string, string, string] {
  let n = 0;
  let m = nominale;
  while (m >= 100) {
    m /= 10;
    n += 1;
  }
  let d = Math.round(m);
  if (d < 10) {
    d *= 10;
    n -= 1;
  }
  const mult = n < 0 ? 'or' : COULEURS_CODE[n];
  return [COULEURS_CODE[Math.floor(d / 10)], COULEURS_CODE[d % 10], mult, 'or'];
}

/** Résistance (Ω) du filament de la lampe sous la tension U (V). */
export function resistanceLampe(U: number): number {
  const u = Math.abs(U);
  const chaud = (LAMPE.Unom / LAMPE.Inom) * (u / LAMPE.Unom) ** (1 - LAMPE.exposant);
  return Math.max(LAMPE.Rfroid, chaud);
}

/** Intensité (A) dans la lampe sous la tension U (V), d'après le même modèle. */
export function intensiteLampe(U: number): number {
  return U === 0 ? 0 : U / resistanceLampe(U);
}

/** Calibres possibles d'une fonction du multimètre. */
export function calibresDe(mode: ModeMultimetre): number[] {
  return mode === 'OFF' ? [] : MULTIMETRE.calibres[mode];
}

/** Calibre valide pour une fonction : le calibre demandé s'il existe, sinon celui de départ. */
export function calibreValide(mode: ModeMultimetre, calibre: number | undefined): number {
  if (mode === 'OFF') return 0;
  const liste = MULTIMETRE.calibres[mode];
  return calibre !== undefined && liste.includes(calibre) ? calibre : MULTIMETRE.calibreDepart[mode];
}

/** Clé d'une borne (« G1:+ »). */
export const cleBorne = (r: RefBorne) => `${r.c}:${r.b}`;

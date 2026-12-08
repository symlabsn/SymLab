// Modèles scientifiques des paillasses virtuelles du Labo SymLab.
//
// Ce fichier rassemble les lois, les valeurs de référence et les paramètres qui
// font réagir les paillasses. C'est lui qu'un relecteur scientifique valide
// (voir docs/LABO_INVESTIGATION.md, « Circuit éditorial »), et chaque modèle est
// vérifié automatiquement par tests/science/ : lois physiques, ordres de grandeur,
// cohérence avec les textes donnés aux élèves.
//
// Une paillasse ne donne jamais la réponse : ces modèles décrivent le phénomène,
// et c'est l'élève qui mesure (chronomètre, règle, multimètre…), avec les
// imprécisions d'un vrai instrument.
//
// Ce module ne dépend pas de React.

import { isNum } from './stats';

// ---------------------------------------------------------------------------
// Pesanteur
// ---------------------------------------------------------------------------

/**
 * Intensité de la pesanteur à Dakar (m/s²), latitude 14,7° N, niveau de la mer :
 * 9,784 m/s² d'après la formule internationale de la pesanteur, arrondie à 9,78.
 */
export const G_DAKAR = 9.78;

/** Valeur utilisée en classe (N/kg). */
export const G_SCOLAIRE = 9.8;

// ---------------------------------------------------------------------------
// 1. Pendule simple
// ---------------------------------------------------------------------------

/** Constante de temps de l'amortissement du pendule (s) : fil fin, objet dense. */
export const PENDULUM_DAMPING_S = 90;

/**
 * Période (s) d'un pendule simple de longueur L (cm) lâché sous l'angle θ (°).
 * T = 2π √(L / g) × (1 + θ²/16) : loi des petites oscillations, avec la première
 * correction due à l'amplitude (+0,2 % à 10°, +1,7 % à 30°). La masse n'intervient pas.
 */
export function pendulumPeriod(Lcm, thetaDeg, g = G_DAKAR) {
  const th = (thetaDeg * Math.PI) / 180;
  return 2 * Math.PI * Math.sqrt(Lcm / 100 / g) * (1 + (th * th) / 16);
}

// ---------------------------------------------------------------------------
// 2. Loi d'Ohm
// ---------------------------------------------------------------------------

/**
 * Valeurs réelles des résistances (Ω) : proches des valeurs du fabricant
 * (100, 220 et 470 Ω, tolérance ±5 %), jamais exactes.
 */
export const OHM_ACTUAL = { R1: 101.3, R2: 218.4, R3: 466.8 };

/** Valeurs possibles (Ω, série normalisée E12) de la résistance inconnue X, tirée au hasard. */
export const OHM_X_VALUES = [150, 330, 680];

/** Écart de la résistance X à sa valeur nominale (+0,8 %). */
export const OHM_X_FACTOR = 1.008;

/** Tension (V) au-delà de laquelle le filament de la lampe 6 V casse (20 % de surtension). */
export const LAMP_MAX_V = 7.2;

/**
 * Intensité (A) dans la lampe « 6 V – 0,3 A » sous la tension U (V).
 * Le filament chauffe et sa résistance augmente : I varie comme U^0,55, pas comme U.
 */
export function lampCurrent(U) {
  return U <= 0 ? 0 : 0.3 * (U / 6) ** 0.55;
}

/**
 * Circuit série : générateur réglable (tension UG, en V), ampèremètre de résistance
 * interne ra (Ω) et dipôle étudié. Le voltmètre mesure U aux bornes du dipôle seul.
 * Renvoie { U (V), I (A) }.
 */
export function solveCircuit({ dipole, UG, closed, burnt = false, ra, xR }) {
  if (!closed || UG <= 0 || (dipole === 'lampe' && burnt)) return { U: 0, I: 0 };
  if (dipole === 'lampe') {
    // Point de fonctionnement U = UG − ra × I(U), trouvé par itérations successives.
    let U = UG;
    let I = 0;
    for (let k = 0; k < 40; k += 1) {
      I = lampCurrent(U);
      U = 0.5 * U + 0.5 * (UG - I * ra);
    }
    return { U, I };
  }
  const R = dipole === 'X' ? xR * OHM_X_FACTOR : OHM_ACTUAL[dipole];
  const I = UG / (R + ra);
  return { U: UG - I * ra, I };
}

// ---------------------------------------------------------------------------
// 3. Ressort (loi de Hooke)
// ---------------------------------------------------------------------------

/** Ressorts : raideur k (N/m), longueur à vide l0 (cm), limite d'élasticité (g). */
export const SPRINGS = {
  A: { label: 'Ressort A', k: 10, l0: 10.0, limit: 250 },
  B: { label: 'Ressort B', k: 25, l0: 8.0, limit: 600 },
};

/** Au-delà de la limite d'élasticité, chaque gramme ajouté allonge 1,8 fois plus le ressort. */
export const SPRING_YIELD_FACTOR = 1.8;

/** Masse maximale accrochable : 1,4 fois la limite d'élasticité (au-delà, le ressort casserait). */
export const SPRING_MAX_FACTOR = 1.4;

/**
 * Longueur d'équilibre (cm) du ressort `id` chargé de m grammes :
 * ℓ = ℓ0 + m·g / k tant que m reste sous la limite d'élasticité.
 * `extra` (cm) est la déformation permanente laissée par une surcharge antérieure.
 */
export function springLength(id, m, extra = 0) {
  const s = SPRINGS[id];
  const elastic = Math.min(m, s.limit);
  let dl = ((elastic / 1000) * G_SCOLAIRE * 100) / s.k;
  if (m > s.limit) dl += (((m - s.limit) / 1000) * G_SCOLAIRE * 100 * SPRING_YIELD_FACTOR) / s.k;
  return s.l0 + extra + dl;
}

/** Déformation permanente (cm, au mm près) laissée par une charge de m grammes : nulle sous la limite. */
export function permanentSet(id, m) {
  const s = SPRINGS[id];
  if (m <= s.limit) return 0;
  return Math.round(Math.min(10, 2 + (8 * (m - s.limit)) / s.limit) * 10) / 10;
}

// ---------------------------------------------------------------------------
// 4. Cœur et effort physique
// ---------------------------------------------------------------------------

/**
 * Élèves virtuels : fréquences cardiaque (rest, peak, en battements/min) et
 * respiratoire (frRest, frPeak, en respirations/min) au repos et en fin d'effort,
 * et constante de temps de la récupération (tau, en min).
 */
export const HEART_PROFILES = {
  sedentaire: { label: 'Élève peu sportif·ve', rest: 84, peak: 168, tau: 1.9, frRest: 18, frPeak: 40 },
  sportif: { label: 'Élève sportif·ve', rest: 66, peak: 150, tau: 0.9, frRest: 14, frPeak: 32 },
  moi: { label: 'Moi' },
};

/** Durée de l'effort (min) : 30 flexions en une minute. */
export const EFFORT_MIN = 1;

/** Constante de temps (min) de l'accélération du cœur au début de l'effort. */
export const EFFORT_RISE_MIN = 0.35;

/**
 * Fréquences cardiaque et respiratoire (par minute) au temps t (min) de l'élève virtuel
 * `profileId` ; `sim.effortStart` est l'instant du début de l'effort (null avant).
 * Montée exponentielle pendant l'effort, puis retour exponentiel vers le repos.
 */
export function heartRates(profileId, sim, t) {
  const P = HEART_PROFILES[profileId];
  if (sim.effortStart === null || t < sim.effortStart) return { fc: P.rest, fr: P.frRest };
  const end = sim.effortStart + EFFORT_MIN;
  const rise = 1 - Math.exp(-(Math.min(t, end) - sim.effortStart) / EFFORT_RISE_MIN);
  const fcTop = P.rest + (P.peak - P.rest) * rise;
  const frTop = P.frRest + (P.frPeak - P.frRest) * rise;
  if (t <= end) return { fc: fcTop, fr: frTop };
  const dt = t - end;
  return {
    fc: P.rest + (fcTop - P.rest) * Math.exp(-dt / P.tau),
    fr: P.frRest + (frTop - P.frRest) * Math.exp(-dt / (P.tau * 0.85)),
  };
}

// ---------------------------------------------------------------------------
// 5. Indicateur coloré naturel : le bissap
// ---------------------------------------------------------------------------

/** Couleurs que l'élève peut nommer (et leur teinte à l'écran). */
export const BISSAP_COLORS = [
  { id: 'rouge', label: 'Rouge', hex: '#C62839' },
  { id: 'rose', label: 'Rose', hex: '#C2457A' },
  { id: 'violet', label: 'Violet', hex: '#7B4B94' },
  { id: 'bleu', label: 'Bleu', hex: '#3E62A8' },
  { id: 'vert', label: 'Vert', hex: '#3E8E5A' },
  { id: 'jaune', label: 'Jaune', hex: '#C9A52E' },
];

export const BISSAP_SOLUTIONS = [
  { id: 'citron', label: 'Jus de citron', short: 'Citron', pH: 2.3 },
  { id: 'vinaigre', label: 'Vinaigre', pH: 2.9 },
  { id: 'bouye', label: 'Jus de bouye (pain de singe)', short: 'Bouye', pH: 3.4 },
  { id: 'soow', label: 'Lait caillé (soow)', short: 'Lait caillé', pH: 4.5 },
  { id: 'eau', label: 'Eau du robinet', short: 'Eau', pH: 7.0 },
  { id: 'bicarbonate', label: 'Eau + bicarbonate', short: 'Bicarbonate', pH: 8.3 },
  { id: 'savon', label: 'Eau savonneuse', short: 'Savon', pH: 9.8 },
  { id: 'cendre', label: 'Eau de cendre (lessive)', short: 'Cendre', pH: 11.8 },
  { id: 'mystere', label: 'Solution mystère', short: 'Mystère', pH: null },
];

export const MYSTERY_PH = [3.1, 7.0, 10.6];

// Teinte des anthocyanes du bissap selon le pH (approximation pédagogique).
const BISSAP_RAMP = [
  [1, [205, 30, 52]],
  [3, [196, 38, 62]],
  [4.5, [181, 58, 108]],
  [6, [128, 70, 140]],
  [7, [104, 76, 150]],
  [8.3, [70, 92, 168]],
  [9.8, [52, 128, 126]],
  [11, [74, 142, 78]],
  [12.5, [176, 160, 48]],
  [14, [196, 168, 46]],
];

/** Couleur (hex) que prend le bissap dans une solution de pH donné. */
export function bissapColor(pH) {
  if (!isNum(pH)) return '#7B4B94';
  const p = Math.max(1, Math.min(14, pH));
  let i = 0;
  while (i < BISSAP_RAMP.length - 2 && p > BISSAP_RAMP[i + 1][0]) i += 1;
  const [p0, c0] = BISSAP_RAMP[i];
  const [p1, c1] = BISSAP_RAMP[i + 1];
  const t = (p - p0) / (p1 - p0);
  const c = c0.map((v, k) => Math.round(v + (c1[k] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/** Noms de couleur acceptables pour la teinte d'un pH donné (perception tolérante). */
export function acceptableColors(pH) {
  if (pH < 3.8) return ['rouge', 'rose'];
  if (pH < 5.5) return ['rose', 'rouge', 'violet'];
  if (pH < 7.6) return ['violet', 'rose', 'bleu'];
  if (pH < 9) return ['bleu', 'violet'];
  if (pH < 11.6) return ['vert', 'bleu'];
  return ['vert', 'jaune'];
}

/** pH typique d'un liquide réel d'après son nom (pour vérifier un classement sans papier pH). */
export function typicalPH(name) {
  const n = String(name || '').toLowerCase();
  const table = [
    // Du plus précis au plus général : « eau savonneuse » doit trouver « savon » avant « eau ».
    ['citron', 2.3], ['vinaigre', 2.9], ['tamarin', 2.8], ['dakhar', 2.8], ['bouye', 3.4], ['pain de singe', 3.4],
    ['bissap', 3], ['coca', 2.5], ['soda', 3], ['orange', 3.5], ['tomate', 4.3], ['soow', 4.5], ['lait caillé', 4.5],
    ['bicarbonate', 8.3], ['dentifrice', 9], ['savon', 9.8], ['lessive', 11], ['cendre', 11.8], ['javel', 12.5],
    ['eau de pluie', 6], ['lait', 6.7], ['sucre', 7], ['sel', 7], ['eau', 7],
  ];
  const hit = table.find(([k]) => n.includes(k));
  return hit ? hit[1] : null;
}

export function phClass(pH) {
  if (!isNum(pH)) return null;
  if (pH < 6.5) return 'acide';
  if (pH <= 7.5) return 'neutre';
  return 'basique';
}

// ---------------------------------------------------------------------------
// 6. Temps de réaction
// ---------------------------------------------------------------------------

/** Bornes de la paillasse « temps de réaction » (ms). */
export const REACTION = {
  minDelayMs: 1500, // attente minimale avant le signal…
  maxDelayMs: 4000, // …et maximale : l'élève ne peut pas deviner l'instant du signal
  anticipationMs: 100, // plus rapide : ce n'est pas une réaction mais une anticipation
  tooSlowMs: 3000, // plus lent : l'élève n'a pas vu le signal
};

// Calculs sur les nombres décimaux pour les visualisations de mathématiques (6e et
// au-delà). Fonctions pures, sans rendu : testées dans tests/unit/maths-nombres.test.js.
// Les calculs passent par des entiers (nombre × 10^k) pour éviter les erreurs des
// nombres à virgule flottante (0,1 + 0,2 ≠ 0,3 en binaire).

/** Nombre de décimales d'un nombre (0,125 → 3), au plus 10. */
export function nbDecimales(x) {
  if (!Number.isFinite(x)) return 0;
  const t = String(Math.abs(x));
  if (t.includes('e-')) return Math.min(10, Number(t.split('e-')[1]));
  const i = t.indexOf('.');
  return i < 0 ? 0 : Math.min(10, t.length - i - 1);
}

/** Arrondit à `d` décimales sans dérive binaire (1,005 → 1,01 si d = 2). */
export function arrondi(x, d = 0) {
  const f = 10 ** d;
  return Math.round((x + Number.EPSILON * Math.sign(x || 1)) * f) / f;
}

/** Ramène x sur la graduation la plus proche de pas `pas` (0,1 ; 0,01…). */
export function surGraduation(x, pas) {
  const d = nbDecimales(pas);
  return arrondi(Math.round(arrondi(x / pas, 6)) * pas, d);
}

/** Écriture française d'un nombre : virgule, espace fine pour les milliers. */
export function ecrireFr(x, { decimales } = {}) {
  if (!Number.isFinite(x)) return '—';
  const d = decimales ?? Math.min(nbDecimales(x), 6);
  const [ent, dec] = Math.abs(arrondi(x, d)).toFixed(d).split('.');
  const milliers = ent.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${x < 0 && arrondi(x, d) !== 0 ? '−' : ''}${milliers}${dec ? `,${dec}` : ''}`;
}

export const RANGS = [
  { id: 'milliers', label: 'milliers', puissance: 3 },
  { id: 'centaines', label: 'centaines', puissance: 2 },
  { id: 'dizaines', label: 'dizaines', puissance: 1 },
  { id: 'unites', label: 'unités', puissance: 0 },
  { id: 'dixiemes', label: 'dixièmes', puissance: -1 },
  { id: 'centiemes', label: 'centièmes', puissance: -2 },
  { id: 'milliemes', label: 'millièmes', puissance: -3 },
];

/**
 * Décompose un nombre décimal positif (au plus 9 999,999) en chiffres par rang.
 * Lit l'écriture décimale (et non le calcul binaire) : 12,345 → 1 dizaine, 2 unités,
 * 3 dixièmes, 4 centièmes, 5 millièmes.
 */
export function decomposer(x) {
  if (!Number.isFinite(x) || x < 0 || x >= 10000) return null;
  const [ent, dec = ''] = arrondi(x, 3).toFixed(3).split('.');
  const entier = ent.padStart(4, '0');
  const chiffres = [...entier, ...dec].map(Number);
  return RANGS.map((r, i) => ({ ...r, chiffre: chiffres[i] }));
}

/** Lit un nombre écrit à la française (« 12,5 », « 1 250,75 ») ; null si illisible. */
export function lireFr(t) {
  const s = String(t ?? '').trim().replace(/[\s  ]/g, '').replace(/−/g, '-').replace(',', '.');
  if (!/^-?(\d+(\.\d+)?|\.\d+)$/.test(s)) return null;
  return Number(s);
}

/** Fraction décimale d'un nombre : 3,04 → { numerateur: 304, denominateur: 100 }. */
export function fractionDecimale(x) {
  const d = nbDecimales(x);
  return { numerateur: Math.round(arrondi(x * 10 ** d, 0)), denominateur: 10 ** d };
}

/** Graduations d'une droite de min à max avec un pas : valeurs exactes, bornes comprises. */
export function graduations(min, max, pas) {
  const n = Math.round(arrondi((max - min) / pas, 6));
  const d = Math.max(nbDecimales(pas), nbDecimales(min));
  return Array.from({ length: n + 1 }, (_, i) => arrondi(min + i * pas, d));
}

/** Zoom ×10 autour d'une valeur : l'intervalle [a ; a + pas] qui la contient, découpé en dixièmes de pas. */
export function zoomAutour(v, pas) {
  const d = nbDecimales(pas);
  const a = arrondi(Math.floor(arrondi(v / pas, 6)) * pas, d);
  return { min: a, max: arrondi(a + pas, d), pas: arrondi(pas / 10, d + 1) };
}

/** Compare deux décimaux : -1, 0 ou 1 (sans dérive binaire jusqu'à 6 décimales). */
export function comparer(a, b) {
  const x = arrondi(a, 6);
  const y = arrondi(b, 6);
  return x < y ? -1 : x > y ? 1 : 0;
}

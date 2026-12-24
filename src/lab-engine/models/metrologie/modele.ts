/**
 * Modèle « métrologie » (PC 4e, P2). Cinq grandeurs, chacune mesurable avec des instruments de
 * précisions différentes. L'élève lit une graduation et écrit sa lecture ; elle est jugée selon la
 * plus petite graduation de l'instrument (valeur et nombre de décimales). Pour la durée, les
 * mesures se répètent, l'une est aberrante, et l'on fait la moyenne.
 */
export const VERSION_MODELE_METROLOGIE = '1.0.0';
export type Grandeur = 'longueur' | 'masse' | 'volume' | 'duree' | 'temperature';
export interface Instrument {
  id: string;
  nom: string;
  /** équipement du catalogue */
  materiel: string;
  /** plus petite graduation, dans l'unité de lecture */
  pas: number;
  numerique?: boolean;
}
export interface Poste {
  id: Grandeur;
  nom: string;
  objet: string;
  unite: string;
  /** conversion vers l'unité SI : v × 10^si */
  si: number;
  uniteSI: string;
  instruments: Instrument[];
}
export const POSTES: Poste[] = [
  { id: 'longueur', nom: 'Longueur', objet: 'une tige de laiton', unite: 'cm', si: -2, uniteSI: 'm', instruments: [{ id: 'ruban', nom: 'Mètre ruban', materiel: 'ruban-cm', pas: 1 }, { id: 'regle', nom: 'Règle', materiel: 'regle-mm', pas: 0.1 }, { id: 'coulisse', nom: 'Pied à coulisse', materiel: 'pied-coulisse', pas: 0.01, numerique: true }] },
  { id: 'masse', nom: 'Masse', objet: 'un cadenas', unite: 'g', si: -3, uniteSI: 'kg', instruments: [{ id: 'cuisine', nom: 'Balance de cuisine', materiel: 'balance-menage', pas: 5, numerique: true }, { id: 'precision', nom: 'Balance de précision', materiel: 'balance-precision', pas: 0.1, numerique: true }] },
  { id: 'volume', nom: 'Volume', objet: 'un sirop coloré', unite: 'mL', si: -6, uniteSI: 'm³', instruments: [{ id: 'becher', nom: 'Bécher', materiel: 'becher-gradue', pas: 25 }, { id: 'eprouvette', nom: 'Éprouvette graduée', materiel: 'eprouvette-graduee', pas: 1 }] },
  { id: 'temperature', nom: 'Température', objet: 'une eau tiède', unite: '°C', si: 0, uniteSI: '°C', instruments: [{ id: 'cadran', nom: 'Thermomètre à cadran', materiel: 'thermo-cadran', pas: 5 }, { id: 'verre', nom: 'Thermomètre en verre', materiel: 'thermo-verre', pas: 1 }] },
  { id: 'duree', nom: 'Durée', objet: 'l’oscillation d’un pendule', unite: 's', si: 0, uniteSI: 's', instruments: [{ id: 'chrono', nom: 'Chronomètre', materiel: 'chrono-main', pas: 0.01, numerique: true }] },
];
export const posteDe = (g: string) => POSTES.find((p) => p.id === g) ?? POSTES[0];
export const LOTS: Record<string, Record<Grandeur, number>> = {
  A: { longueur: 8.47, masse: 128.4, volume: 63, temperature: 43, duree: 1.58 },
  B: { longueur: 6.28, masse: 86.2, volume: 41, temperature: 57, duree: 1.26 },
};
/** Erreurs du geste (s) : on appuie un peu trop tôt ou un peu trop tard. */
export const ECARTS = [0.12, -0.18, 0.05, -0.1, 0.21, -0.05, 0.15, -0.22];
/** rang de la mesure où l'on a mal compté : 9 oscillations au lieu de 10 */
export const RANG_FAUX = 3;
export const RAYON_EPROUVETTE = 1.4;

export interface Lecture {
  instrument: string;
  v: number;
  juste: boolean;
}
export interface Metrologie {
  lot: string;
  grandeur: Grandeur;
  instruments: Record<Grandeur, string>;
  /** hauteur de l'œil devant le volume : −1 trop bas, 0 en face, 1 trop haut */
  oeil: -1 | 0 | 1;
  lectures: Partial<Record<Grandeur, Lecture[]>>;
  /** nombre d'oscillations chronométrées, durées relevées et rangs écartés */
  n: 1 | 10;
  series: Record<'1' | '10', number[]>;
  ecartes: number[];
  moyenne: { v: number; juste: boolean } | null;
  periode: { v: number; juste: boolean } | null;
  scientifique: { a: number; n: number; juste: boolean } | null;
}
export const metrologieDepart = (s: Partial<Metrologie> = {}): Metrologie => ({
  lot: 'A',
  grandeur: 'longueur',
  instruments: { longueur: 'ruban', masse: 'cuisine', volume: 'becher', temperature: 'cadran', duree: 'chrono' },
  oeil: 1,
  lectures: {},
  n: 1,
  series: { 1: [], 10: [] },
  ecartes: [],
  moyenne: null,
  periode: null,
  scientifique: null,
  ...s,
});
export const vraie = (m: Metrologie, g: Grandeur = m.grandeur) => LOTS[m.lot][g];
export const instrumentDe = (m: Metrologie, g: Grandeur = m.grandeur) => posteDe(g).instruments.find((i) => i.id === m.instruments[g]) ?? posteDe(g).instruments[0];
/** Arrondi sans erreur de virgule flottante. */
export const net = (x: number, d = 6) => Number(x.toFixed(d));
export const decimalesDe = (pas: number) => (pas >= 1 ? 0 : pas >= 0.1 ? 1 : 2);
/** Ce qu'affiche un instrument numérique. */
export const affichage = (v: number, i: Instrument) => net(Math.round(v / i.pas) * i.pas);
/** Volume que l'on croit lire quand l'œil n'est pas en face : la graduation est sur la paroi avant. */
export const volumeLu = (m: Metrologie) => net(vraie(m, 'volume') + m.oeil * 4, 1);

export type Verdict = 'juste' | 'valeur' | 'decimales' | 'oeil';
export function jugerLecture(m: Metrologie, texte: string, v: number): Verdict {
  const i = instrumentDe(m);
  const ecrites = (texte.replace(/\s/g, '').split(/[.,]/)[1] ?? '').length;
  if (m.grandeur === 'volume' && i.id === 'eprouvette' && m.oeil) return 'oeil';
  // Entre deux graduations, on accepte l'une ou l'autre si elle est assez proche ; un afficheur se recopie.
  const vrai = i.numerique ? affichage(vraie(m), i) : vraie(m);
  if (Math.abs(v - vrai) > (i.numerique ? i.pas / 2 : i.pas * 0.85) + 1e-9) return 'valeur';
  return ecrites > decimalesDe(i.pas) ? 'decimales' : 'juste';
}
export function noter(m: Metrologie, v: number, juste: boolean): Metrologie {
  const i = m.instruments[m.grandeur];
  const avant = (m.lectures[m.grandeur] ?? []).filter((l) => l.instrument !== i);
  return { ...m, lectures: { ...m.lectures, [m.grandeur]: [...avant, { instrument: i, v, juste }] } };
}
export const lue = (m: Metrologie, g: Grandeur, i: string) => !!m.lectures[g]?.some((l) => l.instrument === i && l.juste);

/** Une mesure de `n` oscillations de plus (huit au maximum). */
export function chronometrer(m: Metrologie, n: 1 | 10): Metrologie {
  const s = m.series[n];
  if (s.length >= ECARTS.length) return { ...m, n };
  const T = vraie(m, 'duree');
  const compte = n === 10 && s.length === RANG_FAUX ? 9 : n;
  return { ...m, n, series: { ...m.series, [n]: [...s, net(compte * T + ECARTS[s.length], 2)] }, moyenne: null };
}
export const ecarter = (m: Metrologie, i: number): Metrologie => ({ ...m, moyenne: null, ecartes: m.ecartes.includes(i) ? m.ecartes.filter((x) => x !== i) : [...m.ecartes, i] });
export const gardees = (m: Metrologie) => m.series[m.n].filter((_, i) => m.n === 1 || !m.ecartes.includes(i));
export const moyenneDe = (l: number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : NaN);
export function repondreMoyenne(m: Metrologie, v: number): Metrologie {
  return { ...m, moyenne: { v, juste: m.n === 10 && Math.abs(v - moyenneDe(gardees(m))) <= 0.02 + 1e-9 } };
}
export const repondrePeriode = (m: Metrologie, v: number): Metrologie => ({ ...m, periode: { v, juste: Math.abs(v - vraie(m, 'duree')) <= 0.03 + 1e-9 } });
/** Notation scientifique de la longueur en mètres : a × 10ⁿ, avec 1 ≤ a < 10. */
export function repondreScientifique(m: Metrologie, a: number, n: number): Metrologie {
  const v = vraie(m, 'longueur') * 1e-2;
  return { ...m, scientifique: { a, n, juste: Number.isInteger(n) && a >= 1 && a < 10 && Math.abs(a * 10 ** n - v) <= 0.0011 } };
}

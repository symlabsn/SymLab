/**
 * Station de conditionnement : 40 mangues pesées une à une, regroupées en classes d'amplitude 50 g
 * ou 100 g. Moyenne par les centres, médiane et quartiles par interpolation (théorème de Thalès).
 */
export const VERSION_MODELE_CALIBRE = '1.0.0';
export const MIN = 200;
export const MAX = 500;
export type Classe = [number, number];
export interface Lot {
  id: string;
  nom: string;
  /** effectifs des six classes d'amplitude 50 g */
  effectifs: number[];
}
export const LOTS: Lot[] = [
  { id: 'A', nom: 'Verger A', effectifs: [2, 6, 16, 10, 4, 2] },
  { id: 'B', nom: 'Verger B', effectifs: [6, 8, 8, 8, 6, 4] },
];
const melange = <T,>(l: T[], graine: number): T[] => {
  const r = [...l];
  let s = graine;
  for (let i = r.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
/** Masses réparties régulièrement dans chaque classe, puis mélangées : toujours les mêmes. */
export const massesDe = (effectifs: number[], graine = 7) => melange(effectifs.flatMap((n, i) => Array.from({ length: n }, (_, k) => Math.min(MIN + 50 * (i + 1) - 1, Math.round(MIN + 50 * i + (50 * (k + 0.5)) / n)))), graine);

export type Vue = 'histogramme' | 'cumules';
export interface Calibre {
  lot: string;
  peses: number;
  amplitude: 50 | 100;
  vue: Vue;
  curseur: number;
  perso: number[];
  trouve: Record<string, number>;
  resolues: string[];
}
export function calibreDepart(lot = 'A', m?: Partial<Calibre>): Calibre {
  return { lot, peses: lot === 'perso' ? 0 : 0, amplitude: 50, vue: 'histogramme', curseur: 350, perso: m?.perso ?? [1, 2, 3, 2, 1, 1], trouve: {}, resolues: m?.resolues ?? [] };
}
export const lotDe = (m: Calibre): Lot => (m.lot === 'perso' ? { id: 'perso', nom: 'Ma série', effectifs: m.perso } : (LOTS.find((l) => l.id === m.lot) ?? LOTS[0]));
export const masses = (m: Calibre) => massesDe(lotDe(m).effectifs, m.lot === 'B' ? 11 : 7);
export const classes = (amplitude: number): Classe[] => Array.from({ length: (MAX - MIN) / amplitude }, (_, i) => [MIN + i * amplitude, MIN + (i + 1) * amplitude]);
export const rang = (masse: number, amplitude: number) => Math.min((MAX - MIN) / amplitude - 1, Math.floor((masse - MIN) / amplitude));
export const pesees = (m: Calibre) => masses(m).slice(0, m.peses);
export function effectifs(m: Calibre): number[] {
  const r = classes(m.amplitude).map(() => 0);
  for (const v of pesees(m)) r[rang(v, m.amplitude)]++;
  return r;
}
export const somme = (l: number[]) => l.reduce((a, b) => a + b, 0);
export const cumules = (l: number[]) => {
  let s = 0;
  return l.map((n) => (s += n));
};
export const tout = (m: Calibre) => m.peses > 0 && m.peses === masses(m).length;
export const centre = ([a, b]: Classe) => (a + b) / 2;
export function moyenne(m: Calibre) {
  const e = effectifs(m);
  const N = somme(e);
  return N ? somme(classes(m.amplitude).map((c, i) => centre(c) * e[i])) / N : null;
}
export function modale(m: Calibre) {
  const e = effectifs(m);
  const x = Math.max(...e);
  return x > 0 && e.filter((n) => n === x).length === 1 ? e.indexOf(x) : null;
}
/** Masse au-dessous de laquelle se trouvent `n` mangues, sur le polygone des effectifs cumulés. */
export function masseAuRang(m: Calibre, n: number) {
  const e = effectifs(m);
  let avant = 0;
  for (let i = 0; i < e.length; i++) {
    if (e[i] && avant + e[i] >= n - 1e-9) return MIN + m.amplitude * (i + (n - avant) / e[i]);
    avant += e[i];
  }
  return null;
}
export const mediane = (m: Calibre) => masseAuRang(m, m.peses / 2);
export const quartile = (m: Calibre, k: number) => masseAuRang(m, (k * m.peses) / 4);
/** Nombre de mangues plus légères que x, lu sur le polygone. */
export function cumulEn(m: Calibre, x: number) {
  const e = effectifs(m);
  const i = Math.min(e.length - 1, Math.max(0, Math.floor((x - MIN) / m.amplitude)));
  return somme(e.slice(0, i)) + (e[i] * (x - MIN - i * m.amplitude)) / m.amplitude;
}
const ajoute = (m: Calibre, k: string) => (m.resolues.includes(k) ? m.resolues : [...m.resolues, k]);
export function peser(m: Calibre, n = 1): Calibre {
  const r = { ...m, peses: Math.min(masses(m).length, m.peses + n) };
  return tout(r) ? { ...r, resolues: ajoute(r, `pese:${m.lot}`) } : r;
}
export const vider = (m: Calibre): Calibre => ({ ...calibreDepart(m.lot, m), amplitude: m.amplitude });
export const changerAmplitude = (m: Calibre, amplitude: 50 | 100): Calibre => {
  const r = { ...m, amplitude, trouve: {} };
  return tout(r) && amplitude === 100 ? { ...r, resolues: ajoute(r, `large:${m.lot}`) } : r;
};
export const montrer = (m: Calibre, vue: Vue): Calibre => (vue === 'cumules' && tout(m) ? { ...m, vue, resolues: ajoute(m, `cumules:${m.lot}`) } : { ...m, vue });
export const deplacer = (m: Calibre, x: number): Calibre => ({ ...m, curseur: Math.min(MAX, Math.max(MIN, Math.round(x * 2) / 2)) });
export function reglerPerso(m: Calibre, i: number, n: number): Calibre {
  const perso = m.perso.map((v, k) => (k === i ? Math.min(12, Math.max(0, Math.round(n))) : v));
  return { ...m, perso, peses: somme(perso), trouve: {}, lot: 'perso' };
}
export type Question = 'modale' | 'moyenne' | 'mediane' | 'q1' | 'q3';
export function attendu(m: Calibre, q: Question) {
  return q === 'modale' ? modale(m) : q === 'moyenne' ? moyenne(m) : q === 'mediane' ? mediane(m) : quartile(m, q === 'q1' ? 1 : 3);
}
/** Écart admis : 1 g pour un calcul de moyenne, 3 g pour une lecture sur le graphique. */
export const tolerance = (q: Question) => (q === 'modale' ? 0 : q === 'moyenne' ? 1 : 3);
export function repondre(m: Calibre, q: Question, v: number): Calibre {
  const a = attendu(m, q);
  if (!tout(m) || a === null || !(Math.abs(v - a) <= tolerance(q))) return m;
  const trouve = { ...m.trouve, [q]: q === 'modale' ? v : Math.round(a * 10) / 10 };
  return { ...m, trouve, resolues: ajoute(m, `${q}:${m.lot}`) };
}

/**
 * Modèle « enquête » (Maths 4e, A6) : 24 élèves répondent à une question. Dépouillement, effectifs,
 * fréquences, angles des secteurs, effectifs cumulés, mode et moyenne sont calculés à partir des
 * réponses individuelles. Classe fictive.
 */
export const VERSION_MODELE_ENQUETE = '1.0.0';
export interface Serie {
  id: string;
  nom: string;
  question: string;
  type: 'qualitatif' | 'quantitatif';
  modalites: string[];
  valeurs: number[] | null;
  effectifs: number[];
  unite: string;
}
export const SERIES: Serie[] = [
  { id: 'transport', nom: 'Venir à l’école', question: 'Comment viens-tu à l’école ?', type: 'qualitatif', modalites: ['à pied', 'car rapide', 'moto', 'charrette'], valeurs: null, effectifs: [12, 6, 4, 2], unite: '' },
  { id: 'fratrie', nom: 'Frères et sœurs', question: 'Combien as-tu de frères et sœurs ?', type: 'quantitatif', modalites: ['0', '1', '2', '3', '4'], valeurs: [0, 1, 2, 3, 4], effectifs: [2, 4, 8, 6, 4], unite: 'frères et sœurs' },
  { id: 'sachets', nom: 'Sachets ramassés', question: 'Combien de sachets plastiques as-tu ramassés dans la cour ?', type: 'quantitatif', modalites: ['1', '2', '3', '4', '5'], valeurs: [1, 2, 3, 4, 5], effectifs: [2, 5, 9, 7, 1], unite: 'sachets' },
  { id: 'notes', nom: 'Notes du devoir', question: 'Quelle note as-tu obtenue sur 20 ?', type: 'quantitatif', modalites: ['8', '10', '12', '14', '16'], valeurs: [8, 10, 12, 14, 16], effectifs: [3, 5, 8, 5, 3], unite: 'points' },
];
export const PERSO: Serie = { id: 'perso', nom: 'Ma série', question: 'Une question à réponse 0, 1, 2, 3 ou 4', type: 'quantitatif', modalites: ['0', '1', '2', '3', '4'], valeurs: [0, 1, 2, 3, 4], effectifs: [2, 3, 4, 2, 1], unite: '' };
export type Quoi = 'mode' | 'moyenne' | 'frequence' | 'angle' | 'cumul';
export interface Reponse {
  cible: number;
  v: number;
  juste: boolean;
}
export type Forme = 'cour' | 'colonnes' | 'cercle';
export interface Enquete {
  serie: string;
  effectifs: number[];
  /** modalité de chaque élève */
  donnees: number[];
  vus: boolean[];
  forme: Forme;
  reponses: Partial<Record<Quoi, Reponse>>;
  resolues: string[];
}
export const serieDe = (m: Pick<Enquete, 'serie'>): Serie => SERIES.find((s) => s.id === m.serie) ?? PERSO;
export const total = (e: number[]) => e.reduce((a, b) => a + b, 0);
/** Réponses mêlées, toujours dans le même ordre pour une même série. */
export function melanger(effectifs: number[], graine = 7): number[] {
  const l = effectifs.flatMap((n, k) => Array.from({ length: n }, () => k));
  let g = graine;
  for (let i = l.length - 1; i > 0; i--) {
    g = (g * 1103515245 + 12345) % 2147483648;
    const j = g % (i + 1);
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
}
export function enqueteDepart(serie = 'transport', p: Partial<Enquete> = {}): Enquete {
  const effectifs = p.effectifs ?? serieDe({ serie }).effectifs;
  const donnees = melanger(effectifs);
  return { serie, donnees, vus: donnees.map(() => false), forme: 'cour', reponses: {}, resolues: [], ...p, effectifs };
}
export const ouvrir = (m: Enquete, serie: string): Enquete => enqueteDepart(serie, { resolues: m.resolues });
export function interroger(m: Enquete, i: number): Enquete {
  return m.vus[i] === false ? { ...m, vus: m.vus.map((v, k) => v || k === i) } : m;
}
export const interrogerTous = (m: Enquete): Enquete => ({ ...m, vus: m.vus.map(() => true) });
export const depouille = (m: Enquete) => m.vus.every(Boolean);
export const comptes = (m: Enquete) => m.effectifs.map((_, k) => m.donnees.filter((d, i) => d === k && m.vus[i]).length);
export const frequence = (e: number[], k: number) => (100 * e[k]) / total(e);
export const angle = (e: number[], k: number) => (360 * e[k]) / total(e);
export const cumul = (e: number[], k: number) => total(e.slice(0, k + 1));
export const modes = (e: number[]) => e.map((n, k) => (n === Math.max(...e) ? k : -1)).filter((k) => k >= 0);
export const moyenne = (s: Serie, e: number[]) => (s.valeurs ? s.valeurs.reduce((a, v, k) => a + v * e[k], 0) / total(e) : null);

export function repondre(m: Enquete, quoi: Quoi, v: number, cible = 0): Enquete {
  const s = serieDe(m);
  const attendu = { mode: () => (modes(m.effectifs).includes(v) ? v : NaN), moyenne: () => moyenne(s, m.effectifs) ?? NaN, frequence: () => frequence(m.effectifs, cible), angle: () => angle(m.effectifs, cible), cumul: () => cumul(m.effectifs, cible) }[quoi]();
  const tol = { mode: 0, moyenne: 0.051, frequence: 0.51, angle: 0.51, cumul: 0 }[quoi];
  const juste = Math.abs(v - attendu) <= tol + 1e-9;
  const cle = `${m.serie}:${quoi}`;
  return { ...m, reponses: { ...m.reponses, [quoi]: { cible, v, juste } }, resolues: juste && !m.resolues.includes(cle) ? [...m.resolues, cle] : m.resolues };
}
/** Série de l'élève : 4 à 24 individus au total. */
export function seriePerso(m: Enquete, e: number[]): Enquete | null {
  if (e.some((n) => !Number.isInteger(n) || n < 0) || total(e) < 4 || total(e) > 24) return null;
  return { ...enqueteDepart('perso', { effectifs: e, resolues: m.resolues }), vus: melanger(e).map(() => true) };
}

/**
 * Modèle « échelle de crue » (Maths 4e, A1 : nombres rationnels). Un barrage sépare un fleuve en
 * deux : l'amont et l'aval. Une échelle graduée de −3 m à +3 m donne chaque niveau d'eau, compté à
 * partir d'un repère 0. Tous les niveaux sont des fractions exactes de mètre.
 * - `lire` : choisir en combien de parts couper chaque mètre, puis écrire le niveau ;
 * - `crue` : l'eau varie d'une fraction de mètre ; l'élève écrit sa prévision avant de voir ;
 * - `duree` : crue régulière, variation = vitesse × durée ;
 * - `comparer` : ranger les niveaux amont et aval, calculer le dénivelé.
 */
import { comparer, difference, egal, fraction, irreductible, produit, somme, surGraduation, valeur, type Q } from './fraction';

export const VERSION_MODELE_RATIONNELS = '1.0.0';
export type Poste = 'lire' | 'crue' | 'duree' | 'comparer';
export type Signe = '<' | '>' | '=';
export interface Crue {
  type: 'somme' | 'produit';
  de: Q;
  delta: Q;
  a: Q;
  prevu: Q | null;
  juste: boolean;
}
export interface Fleuve {
  poste: Poste;
  /** chaque mètre est coupé en `grad` parts égales */
  grad: number;
  amont: Q;
  aval: Q;
  /** niveau amont avant le dernier changement */
  avant: Q | null;
  variation: Q;
  vitesse: Q;
  duree: Q;
  prevision: Q | null;
  lecture: { q: Q; juste: boolean; irreductible: boolean; grad: number } | null;
  crues: Crue[];
  signe: Signe | null;
  denivele: { q: Q; juste: boolean } | null;
  tirage: number;
}
export const MIN = -3;
export const MAX = 3;
export const GRADUATIONS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 24];
export const DENOMINATEURS = [1, 2, 3, 4, 5, 6, 8, 10, 12];
const q = (n: number, d = 1): Q => ({ n, d });
/** Couples (amont, aval) proposés l'un après l'autre. */
export const NIVEAUX: [Q, Q][] = [[q(-5, 4), q(-3, 2)], [q(3, 4), q(2, 3)], [q(-1, 2), q(-5, 6)], [q(7, 5), q(-3, 10)], [q(-2, 3), q(-3, 4)], [q(11, 6), q(5, 4)], [q(-7, 8), q(-7, 8)], [q(1, 12), q(-1, 6)]];

export const fleuveDepart = (p: Partial<Fleuve> = {}): Fleuve => ({ poste: 'lire', grad: 1, amont: NIVEAUX[0][0], aval: NIVEAUX[0][1], avant: null, variation: q(5, 6), vitesse: q(3, 4), duree: q(2, 3), prevision: null, lecture: null, crues: [], signe: null, denivele: null, tirage: 0, ...p });

const efface = { prevision: null, lecture: null, signe: null, denivele: null };
export const allerPoste = (f: Fleuve, poste: Poste): Fleuve => (poste === f.poste ? f : { ...f, poste, avant: null, prevision: null });
export const graduer = (f: Fleuve, g: number): Fleuve => (GRADUATIONS.includes(g) ? { ...f, grad: g } : f);
export const nouveauxNiveaux = (f: Fleuve): Fleuve => {
  const t = (f.tirage + 1) % NIVEAUX.length;
  return { ...f, ...efface, tirage: t, amont: NIVEAUX[t][0], aval: NIVEAUX[t][1], avant: null };
};

/** Variation prévue par les réglages : la fraction choisie, ou vitesse × durée. */
export const variationDe = (f: Fleuve): Q => (f.poste === 'duree' ? produit(f.vitesse, f.duree) : f.variation);
export const niveauFutur = (f: Fleuve): Q => somme(f.amont, variationDe(f));
export const dansEchelle = (x: Q) => valeur(x) >= MIN && valeur(x) <= MAX;

/** L'élève écrit le niveau amont. */
export function lireNiveau(f: Fleuve, n: number, d: number): Fleuve | null {
  const x = fraction(n, d);
  return x && { ...f, lecture: { q: x, juste: egal(x, f.amont), irreductible: irreductible(x), grad: f.grad } };
}
export function prevoir(f: Fleuve, n: number, d: number): Fleuve | null {
  const x = fraction(n, d);
  return x && dansEchelle(x) ? { ...f, prevision: x } : null;
}
export const regler = (f: Fleuve, k: 'variation' | 'vitesse' | 'duree', x: Q): Fleuve => ({ ...f, [k]: x, prevision: null });
/** L'eau monte ou descend ; la prévision est jugée. */
export function lancer(f: Fleuve): Fleuve {
  const a = niveauFutur(f);
  if (!dansEchelle(a)) return f;
  const c: Crue = { type: f.poste === 'duree' ? 'produit' : 'somme', de: f.amont, delta: variationDe(f), a, prevu: f.prevision, juste: !!f.prevision && egal(f.prevision, a) };
  return { ...f, ...efface, amont: a, avant: f.amont, crues: [...f.crues, c].slice(-12) };
}
export const signeJuste = (f: Fleuve): Signe => (['<', '=', '>'] as const)[comparer(f.amont, f.aval) + 1];
export const comparerNiveaux = (f: Fleuve, signe: Signe): Fleuve => ({ ...f, signe });
export function ecrireDenivele(f: Fleuve, n: number, d: number): Fleuve | null {
  const x = fraction(n, d);
  return x && { ...f, denivele: { q: x, juste: egal(x, difference(f.amont, f.aval)) } };
}
/** Plus petite graduation proposée où un niveau tombe juste. */
export const graduationUtile = (...l: Q[]) => GRADUATIONS.find((g) => l.every((x) => surGraduation(x, g))) ?? null;

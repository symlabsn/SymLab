/**
 * Modèle « blocs décimaux » (Maths 6e, A1 à A3 : nombres décimaux, addition, soustraction).
 * Matériel de numération posé sur un tapis à quatre colonnes. L'unité est une plaque ; dix plaques
 * empilées forment une dizaine (un cube) ; une barre est un dixième de plaque ; un petit cube est un
 * centième. Les valeurs sont calculées en centièmes entiers, sans arrondi.
 */
export const VERSION_MODELE_BLOCS = '1.0.0';

export type Colonne = 'dizaines' | 'unites' | 'dixiemes' | 'centiemes';
export const COLONNES: Colonne[] = ['dizaines', 'unites', 'dixiemes', 'centiemes'];
/** Poids de chaque bloc, en centièmes. */
export const POIDS: Record<Colonne, number> = { dizaines: 1000, unites: 100, dixiemes: 10, centiemes: 1 };
/** Nombre maximal de blocs par colonne (le tapis a ses limites). */
export const MAX_BLOCS = 60;

export type Comptes = Record<Colonne, number>;

export interface Blocs {
  n: Comptes;
  /** Nombre posé au départ par l'énoncé (en centièmes), pour les opérations. */
  depart: number;
  /** Échanges faits (un bloc cassé en dix) et groupements (dix blocs regroupés en un). */
  echanges: number;
  groupements: number;
}

export const vide = (): Comptes => ({ dizaines: 0, unites: 0, dixiemes: 0, centiemes: 0 });
export function comptesDe(centiemes: number): Comptes {
  const c = vide();
  let r = Math.max(0, Math.round(centiemes));
  for (const k of COLONNES) {
    c[k] = Math.floor(r / POIDS[k]);
    r -= c[k] * POIDS[k];
  }
  return c;
}
export const blocsDepart = (centiemes = 0): Blocs => ({ n: comptesDe(centiemes), depart: centiemes, echanges: 0, groupements: 0 });

export const valeur = (b: Blocs) => COLONNES.reduce((s, k) => s + b.n[k] * POIDS[k], 0);
export const nombreBlocs = (b: Blocs) => COLONNES.reduce((s, k) => s + b.n[k], 0);
/** Écriture usuelle possible : au plus 9 blocs dans chaque colonne. */
export const normalise = (b: Blocs) => COLONNES.every((k) => b.n[k] <= 9);

const avec = (b: Blocs, n: Comptes, champ?: 'echanges' | 'groupements'): Blocs => ({ ...b, n, ...(champ ? { [champ]: b[champ] + 1 } : {}) });

export function ajouter(b: Blocs, k: Colonne, q = 1): Blocs {
  const v = Math.min(MAX_BLOCS, b.n[k] + q);
  return v === b.n[k] ? b : avec(b, { ...b.n, [k]: v });
}
/** Retirer q blocs d'une colonne : impossible s'il n'y en a pas assez (il faut d'abord casser). */
export function retirer(b: Blocs, k: Colonne, q = 1): Blocs {
  if (q <= 0 || b.n[k] < q) return b;
  return avec(b, { ...b.n, [k]: b.n[k] - q });
}
const suivante = (k: Colonne) => COLONNES[COLONNES.indexOf(k) + 1] as Colonne | undefined;
const precedente = (k: Colonne) => COLONNES[COLONNES.indexOf(k) - 1] as Colonne | undefined;
export const peutCasser = (b: Blocs, k: Colonne) => !!suivante(k) && b.n[k] > 0 && b.n[suivante(k) as Colonne] + 10 <= MAX_BLOCS;
export const peutGrouper = (b: Blocs, k: Colonne) => !!precedente(k) && b.n[k] >= 10;

/** Casser un bloc en dix blocs de la colonne voisine à droite. */
export function casser(b: Blocs, k: Colonne): Blocs {
  if (!peutCasser(b, k)) return b;
  const s = suivante(k) as Colonne;
  return avec(b, { ...b.n, [k]: b.n[k] - 1, [s]: b.n[s] + 10 }, 'echanges');
}
/** Grouper dix blocs en un bloc de la colonne voisine à gauche. */
export function grouper(b: Blocs, k: Colonne): Blocs {
  if (!peutGrouper(b, k)) return b;
  const p = precedente(k) as Colonne;
  return avec(b, { ...b.n, [k]: b.n[k] - 10, [p]: b.n[p] + 1 }, 'groupements');
}
export const viderTapis = (b: Blocs): Blocs => avec(b, vide());

/** Écriture décimale d'un nombre de centièmes : 235 → « 2,35 », 50 → « 0,5 », 1207 → « 12,07 ». */
export function texteNombre(centiemes: number): string {
  const e = Math.floor(centiemes / 100);
  const d = centiemes % 100;
  if (d === 0) return String(e);
  const s = String(d).padStart(2, '0').replace(/0$/, '');
  return `${e},${s}`;
}
const NOMS: Record<Colonne, [string, string]> = { dizaines: ['dizaine', 'dizaines'], unites: ['unité', 'unités'], dixiemes: ['dixième', 'dixièmes'], centiemes: ['centième', 'centièmes'] };
export const nomColonne = (k: Colonne, q: number) => NOMS[k][q > 1 ? 1 : 0];
/** « 2 unités 3 dixièmes 15 centièmes » (colonnes vides omises). */
export function texteDecomposition(n: Comptes): string {
  const t = COLONNES.filter((k) => n[k] > 0).map((k) => `${n[k]} ${nomColonne(k, n[k])}`);
  return t.length ? t.join(' ') : 'tapis vide';
}

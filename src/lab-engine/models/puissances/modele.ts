/**
 * Puissances dans D : arbre dont chaque branche se divise en a branches, dalle carrée et cuve
 * cubique de côté décimal, feuille de papier pliée en deux n fois.
 */
import { nf } from '../figures/modele';

export const VERSION_MODELE_PUISSANCES = '1.0.0';
export type Station = 'arbre' | 'aires' | 'pliage';
export interface Puissances {
  station: Station;
  /** Arbre : nombre de branches à chaque division (base) et nombre de divisions (exposant). */
  a: number;
  n: number;
  /** Dalle (dim = 2) ou cuve (dim = 3) de côté `cote`, en mètres. */
  cote: number;
  dim: 2 | 3;
  plis: number;
  montrer: boolean;
}
export const BORNES = { a: [2, 5], cote: [0.1, 2.5], plis: [0, 42] } as const;
/** Au plus 1 024 bouts de branches. */
export const BOUTS_MAX = 1024;
export const exposantMax = (a: number) => Math.floor(Math.log(BOUTS_MAX) / Math.log(a) + 1e-9);

export const puissancesDepart = (station: Station = 'arbre'): Puissances => ({ station, a: 2, n: 3, cote: 1.5, dim: 2, plis: 3, montrer: true });
const borne = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const entier = (v: number, a: number, b: number) => borne(Math.round(v), a, b);

export function regler(p: Puissances, k: 'a' | 'n' | 'cote' | 'plis', v: number): Puissances {
  if (!Number.isFinite(v)) return p;
  if (k === 'a') {
    const a = entier(v, ...BORNES.a);
    return { ...p, a, n: Math.min(p.n, exposantMax(a)) };
  }
  if (k === 'n') return { ...p, n: entier(v, 0, exposantMax(p.a)) };
  if (k === 'cote') return { ...p, cote: borne(Math.round(v * 10) / 10, ...BORNES.cote) };
  return { ...p, plis: entier(v, ...BORNES.plis) };
}

/** Puissance exacte d'un nombre à une décimale : calcul en entiers, puis décalage de la virgule. */
export function puissance(a: number, n: number): number {
  const e = Math.round(a * 10);
  return e % 10 === 0 ? (e / 10) ** n : e ** n / 10 ** n;
}
/** « 3 × 3 × 3 × 3 » ; un exposant 0 ou 1 est expliqué. */
export function developper(a: number, n: number): string {
  if (n === 0) return '1 (par convention)';
  if (n === 1) return `${nf(a)} (un seul facteur)`;
  return Array.from({ length: n }, () => nf(a)).join(' × ');
}
const HAUT = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const exposant = (n: number) => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map((c) => HAUT[Number(c)]).join('');
export const ecrire = (a: number, n: number) => `${nf(a)}${exposant(n)}`;
/** Nombre avec des espaces entre les classes. */
export const grand = (v: number, d = 3) => {
  const [e, f] = nf(v, d).split(',');
  return e.replace(/\B(?=(\d{3})+$)/g, '\u202f') + (f ? `,${f}` : '');
};

/** Épaisseur d'une feuille ordinaire : 0,1 mm. */
export const FEUILLE = 0.0001;
export const epaisseur = (plis: number) => FEUILLE * 2 ** plis;
export function longueur(m: number): string {
  if (m < 0.01) return `${nf(m * 1000, 1)} mm`;
  if (m < 1) return `${nf(m * 100, 1)} cm`;
  if (m < 1000) return `${nf(m, m < 10 ? 2 : 1)} m`;
  return `${grand(m / 1000, m < 10000 ? 2 : m < 1e6 ? 1 : 0)} km`;
}
/** Exposant k tel que 10^k ≤ m < 10^(k+1). */
export const ordre = (m: number) => Math.floor(Math.log10(m) + 1e-12);

export interface Repere {
  id: string;
  nom: string;
  h: number;
}
/** Grandeurs repères, en mètres (hauteur, altitude ou distance). */
export const REPERES: Repere[] = [
  { id: 'grain', nom: 'grain de mil', h: 0.002 },
  { id: 'livre', nom: 'livre', h: 0.03 },
  { id: 'poule', nom: 'poule', h: 0.4 },
  { id: 'eleve', nom: 'élève', h: 1.5 },
  { id: 'baobab', nom: 'baobab', h: 20 },
  { id: 'minaret', nom: 'grand minaret de Touba', h: 87 },
  { id: 'kilimandjaro', nom: 'Kilimandjaro', h: 5895 },
  { id: 'avion', nom: 'avion de ligne', h: 11000 },
  { id: 'station', nom: 'Station spatiale', h: 400000 },
  { id: 'lune', nom: 'Lune', h: 384400000 },
];
/** Dernier repère dépassé et premier repère à atteindre. */
export function situer(m: number): { dessous: Repere | null; dessus: Repere | null } {
  return { dessous: REPERES.filter((r) => r.h <= m).at(-1) ?? null, dessus: REPERES.find((r) => r.h > m) ?? null };
}

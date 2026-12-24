/**
 * Modèle « racine carrée » (Maths 3e, A1) : le côté d'un carré d'aire donnée. Quatre postes :
 * chercher un côté au cordeau (valeur exacte ou encadrement), assembler deux carrés de gazon de
 * 1 m², partager un carré en n × n carrés égaux (√(n²·b) = n√b), comparer √a + √b et √(a + b).
 * Les longueurs sont en centimètres entiers : aucun arrondi caché.
 */
export const VERSION_MODELE_RACINE = '1.0.0';
export type PosteRacine = 'carre' | 'gazon' | 'partage' | 'somme';
export const POSTES_RACINE: [PosteRacine, string][] = [
  ['carre', 'Côté d’un carré d’aire donnée'],
  ['gazon', 'Deux carrés de gazon en un seul'],
  ['partage', 'Partager un carré'],
  ['somme', 'Deux carrés côte à côte'],
];
/** Aires proposées (m²) à chaque poste. */
export const AIRES = { carre: [16, 2, 10, 30, 50], partage: [18, 8, 12, 45, 48, 72] };
/** Paires d'aires (m²) posées côte à côte. */
export const PAIRES: [number, number][] = [
  [9, 16],
  [2, 2],
  [8, 18],
  [12, 27],
];
export interface Ecriture {
  a: number;
  b: number;
  /** a√b est bien égal au nombre cherché */
  juste: boolean;
  /** b n'est plus divisible par un carré */
  reduite: boolean;
}
export interface Racine {
  poste: PosteRacine;
  aire: number;
  /** côté essayé, en centimètres */
  cm: number;
  /** pas du cordeau, en centimètres : 100, 10 ou 1 */
  pas: number;
  /** meilleur côté trop petit et trop grand (cm) */
  bas: number | null;
  haut: number | null;
  /** plaques de gazon : 0 posées, 1 coupées, 2 assemblées */
  coupe: number;
  /** nombre de parts sur chaque côté */
  n: number;
  paire: number;
  /** le grand carré d'aire a + b est posé à côté des deux autres */
  grand: boolean;
  ecriture: Ecriture | null;
  resolues: string[];
}
const COTE_MAX = 900;
export const racineDepart = (poste: PosteRacine = 'carre', s: Partial<Racine> = {}): Racine => ({ poste, aire: poste === 'partage' ? 18 : 16, cm: 100, pas: 100, bas: null, haut: null, coupe: 0, n: 1, paire: 0, grand: false, ecriture: null, resolues: [], ...s });
export const changerPosteRacine = (m: Racine, poste: PosteRacine): Racine => racineDepart(poste, { resolues: m.resolues });
export const changerAire = (m: Racine, aire: number): Racine => ({ ...racineDepart(m.poste, { resolues: m.resolues }), aire });
export const changerPaire = (m: Racine, paire: number): Racine => ({ ...m, paire, grand: false, ecriture: null });
const ajouter = (l: string[], ...k: (string | false)[]) => [...new Set([...l, ...k.filter((x): x is string => !!x)])];

export const reglerCote = (m: Racine, cm: number): Racine => ({ ...m, cm: Math.min(COTE_MAX, Math.max(m.pas, Math.round(cm / m.pas) * m.pas)) });
export const changerPas = (m: Racine, pas: number): Racine => ({ ...m, pas });
/** Signe de c² − A, calculé en cm² entiers. */
export const ecartAire = (m: Racine) => m.cm * m.cm - m.aire * 10000;
/** Range le côté essayé parmi les côtés trop petits ou trop grands. */
export function noterCote(m: Racine): Racine {
  const e = ecartAire(m);
  const s = { ...m };
  if (e <= 0) s.bas = m.bas === null ? m.cm : Math.max(m.bas, m.cm);
  if (e >= 0) s.haut = m.haut === null ? m.cm : Math.min(m.haut, m.cm);
  const large = s.bas !== null && s.haut !== null ? s.haut - s.bas : null;
  s.resolues = ajouter(m.resolues, e === 0 && `exact:${m.aire}`, large !== null && large <= 10 && `dixieme:${m.aire}`, large !== null && large <= 1 && `centieme:${m.aire}`);
  return s;
}

export const avancerGazon = (m: Racine, coupe = Math.min(2, m.coupe + 1)): Racine => ({ ...m, coupe, resolues: ajouter(m.resolues, coupe === 2 && 'gazon') });

export const partager = (m: Racine, n: number): Racine => ({ ...m, n: Math.min(6, Math.max(1, n)), ecriture: null });
/** Aire d'un petit carré quand le côté est coupé en n. */
export const airePart = (m: Racine) => m.aire / (m.n * m.n);
/** Plus grand carré k² qui divise n : n = k² × b. */
export function extraire(n: number): { a: number; b: number } {
  let a = 1;
  for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) a = k;
  return { a, b: n / (a * a) };
}
/** Nombre dont on cherche l'écriture a√b, donné par son carré : √18 → 18 ; √8 + √18 → 50. */
export function carreCherche(m: Racine): number | null {
  if (m.poste === 'partage') return m.aire;
  if (m.poste !== 'somme') return null;
  const [u, v] = PAIRES[m.paire].map(extraire);
  return u.b === v.b ? (u.a + v.a) ** 2 * u.b : null;
}
export function ecrireRacine(m: Racine, a: number, b: number): Racine {
  const cherche = carreCherche(m);
  if (cherche === null || !Number.isInteger(a) || !Number.isInteger(b) || a < 1 || b < 1) return m;
  const juste = a * a * b === cherche;
  const reduite = extraire(b).a === 1;
  return { ...m, ecriture: { a, b, juste, reduite }, resolues: ajouter(m.resolues, juste && reduite && (m.poste === 'partage' ? `simple:${m.aire}` : `somme:${PAIRES[m.paire].join('+')}`)) };
}
export const comparerSomme = (m: Racine): Racine => ({ ...m, grand: true, resolues: ajouter(m.resolues, `comparer:${PAIRES[m.paire].join('+')}`) });

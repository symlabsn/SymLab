/**
 * Modèle « poids et masse » (PC 4e, P4). Un dynamomètre à ressort indique le poids P = m × g d'un
 * objet suspendu ; g dépend du lieu. Une balance à plateaux compare des masses : son équilibre ne
 * dépend pas du lieu.
 */
export const VERSION_MODELE_POIDS = '1.0.0';
export interface Lieu {
  id: string;
  nom: string;
  /** nom avec préposition : « à Dakar », « sur la Lune » */
  ou: string;
  /** intensité de la pesanteur (N/kg) */
  g: number;
}
export const LIEUX: Lieu[] = [
  { id: 'dakar', nom: 'Dakar', ou: 'à Dakar', g: 9.78 },
  { id: 'pole', nom: 'pôle Nord', ou: 'au pôle Nord', g: 9.83 },
  { id: 'lune', nom: 'Lune', ou: 'sur la Lune', g: 1.62 },
  { id: 'mars', nom: 'Mars', ou: 'sur Mars', g: 3.71 },
  { id: 'jupiter', nom: 'Jupiter', ou: 'dans l’atmosphère de Jupiter', g: 24.79 },
];
/** Lieu du défi : une cabine sans fenêtre, posée sur Mars. */
export const CACHE: Lieu = { id: 'cache', nom: 'lieu caché', ou: 'dans la cabine sans fenêtre', g: 3.71 };
export const lieuDe = (id: string) => (id === 'cache' ? CACHE : (LIEUX.find((l) => l.id === id) ?? LIEUX[0]));
export interface Dynamometre {
  id: string;
  /** plus grande valeur mesurable et plus petite graduation (N) */
  calibre: number;
  pas: number;
  chiffre: number;
}
export const DYNAMOS: Dynamometre[] = [
  { id: 'd2', calibre: 2, pas: 0.05, chiffre: 0.5 },
  { id: 'd10', calibre: 10, pas: 0.2, chiffre: 1 },
  { id: 'd30', calibre: 30, pas: 0.5, chiffre: 5 },
];
export const dynamoDe = (id: string) => DYNAMOS.find((d) => d.id === id) ?? DYNAMOS[1];
export const MASSES = [50, 100, 200, 500, 1000];
/** Échelle de la flèche du poids : 1 cm pour 2 N. */
export const ECHELLE_FLECHE = 2;

export interface Lecture {
  lieu: string;
  m: number;
  v: number;
  juste: boolean;
}
export interface Poids {
  poste: 'dynamometre' | 'balance';
  lieu: string;
  /** masses marquées accrochées ou posées (g) */
  masses: number[];
  /** la pierre est-elle accrochée à la place des masses ? */
  pierreAccrochee: boolean;
  /** masse de la pierre (g) */
  pierre: number;
  dynamo: string;
  incline: boolean;
  pres: boolean;
  /** longueur de la flèche dessinée (cm) */
  fleche: number;
  flecheJuste: boolean;
  lectures: Lecture[];
  g: Record<string, { v: number; juste: boolean }>;
  equilibres: string[];
  surcharges: number;
  /** réponses des défis */
  massePierre: { v: number; juste: boolean } | null;
  nomLieu: { v: string; juste: boolean } | null;
  /** défi « pierre » : la balance n'est pas disponible */
  sansBalance: boolean;
}
export const poidsDepart = (s: Partial<Poids> = {}): Poids => ({
  poste: 'dynamometre',
  lieu: 'dakar',
  masses: [],
  pierreAccrochee: false,
  pierre: 650,
  dynamo: 'd10',
  incline: false,
  pres: false,
  fleche: 0,
  flecheJuste: false,
  lectures: [],
  g: {},
  equilibres: [],
  surcharges: 0,
  massePierre: null,
  nomLieu: null,
  sansBalance: false,
  ...s,
});
export const somme = (l: number[]) => l.reduce((a, b) => a + b, 0);
/** Masse suspendue au dynamomètre (g). */
export const suspendue = (m: Poids) => (m.pierreAccrochee ? m.pierre : m.poste === 'balance' ? 0 : somme(m.masses));
/** P = m × g, avec m en kilogrammes. */
export const poidsDe = (masse: number, lieu: string) => (masse / 1000) * lieuDe(lieu).g;
export const surcharge = (m: Poids) => poidsDe(suspendue(m), m.lieu) > dynamoDe(m.dynamo).calibre + 1e-9;

/** Toute modification du montage : on compte les surcharges et l'on note les équilibres. */
export function regler(m: Poids, patch: Partial<Poids>): Poids {
  const n: Poids = { ...m, ...patch, flecheJuste: false };
  if (surcharge(n) && !surcharge(m)) n.surcharges += 1;
  if (n.poste === 'balance' && somme(n.masses) === n.pierre && !n.equilibres.includes(n.lieu)) n.equilibres = [...n.equilibres, n.lieu];
  return n;
}
export const basculer = (m: Poids, x: number): Poids => regler(m, { pierreAccrochee: false, masses: m.masses.includes(x) ? m.masses.filter((y) => y !== x) : [...m.masses, x].sort((a, b) => b - a) });

export type Verdict = 'juste' | 'vide' | 'surcharge' | 'valeur';
export function jugerLecture(m: Poids, v: number): Verdict {
  if (!suspendue(m)) return 'vide';
  if (surcharge(m)) return 'surcharge';
  return Math.abs(v - poidsDe(suspendue(m), m.lieu)) <= dynamoDe(m.dynamo).pas * 0.85 + 1e-9 ? 'juste' : 'valeur';
}
/** Une lecture par lieu et par masse : la dernière remplace la précédente. */
export function noter(m: Poids, v: number): Poids {
  const s = suspendue(m);
  const juste = jugerLecture(m, v) === 'juste';
  return { ...m, lectures: [...m.lectures.filter((l) => l.lieu !== m.lieu || l.m !== s), { lieu: m.lieu, m: s, v, juste }] };
}
export const justesA = (l: Lecture[], lieu: string) => l.filter((x) => x.lieu === lieu && x.juste);
export const repondreG = (m: Poids, v: number): Poids => ({ ...m, g: { ...m.g, [m.lieu]: { v, juste: justesA(m.lectures, m.lieu).length > 0 && Math.abs(v - lieuDe(m.lieu).g) <= lieuDe(m.lieu).g * 0.04 } } });
export const verifierFleche = (m: Poids): Poids => ({ ...m, flecheJuste: suspendue(m) > 0 && Math.abs(m.fleche * ECHELLE_FLECHE - poidsDe(suspendue(m), m.lieu)) <= 0.51 });

/**
 * Modèle « multiples et diviseurs » (Maths 5e, A2). Cinq ateliers, un seul montage :
 * - jetons : n oranges rangées en lignes de c. On obtient q lignes complètes et r oranges restantes
 *   (r < c) : c'est la division euclidienne n = c × q + r. Rectangle quand r = 0 (c divise n).
 * - grille : les nombres de 1 à 100. On marque les multiples de deux ou trois nombres (multiples
 *   communs) ou on barre les multiples comme Ératosthène (il reste les nombres premiers).
 * - facteurs : un nombre que l'on coupe en produits jusqu'aux facteurs premiers.
 * - carrelage : un plateau L × l (cm) recouvert de carreaux carrés de côté c (cm). Ils tombent juste
 *   quand c divise L et l ; le plus grand a pour côté le PGCD.
 * - cars : deux lignes de cars qui partent ensemble à la minute 0, puis toutes les a et b minutes.
 *   Ils repartent ensemble aux multiples communs ; le premier est le PPCM.
 * Tout est calculé avec des entiers ; aucune valeur n'est préprogrammée.
 */
export const VERSION_MODELE_DIVISEURS = '2.0.0';

export type Scene = 'jetons' | 'grille' | 'facteurs' | 'carrelage' | 'cars';
/** Un nombre de l'arbre de facteurs : `enfants` quand il est coupé en un produit. */
export interface Noeud {
  id: number;
  v: number;
  parent: number | null;
  enfants: [number, number] | null;
}
export interface Diviseurs {
  scene: Scene;
  n: number;
  colonnes: number;
  L: number;
  l: number;
  c: number;
  /** Grille : nombres dont on marque (ou barre) les multiples. */
  tables: number[];
  crible: boolean;
  /** Grille : nombre regardé de près. */
  choisi: number;
  noeuds: Noeud[];
  /** Arbre : nombre touché, à couper. */
  noeud: number;
  a: number;
  b: number;
  minute: number;
}

export const LIMITES = { n: [1, 60], colonnes: [1, 60], L: [6, 120], l: [6, 120], c: [1, 120], choisi: [1, 100], nombre: [2, 400], a: [4, 30], b: [4, 30], minute: [0, 900] } as const;
export const SOLS: [number, number][] = [
  [84, 36],
  [90, 60],
  [48, 30],
  [100, 75],
];
export const TABLES = [2, 3, 4, 5, 6, 7, 8, 9, 10];
export const PREMIERS_CRIBLE = [2, 3, 5, 7];
/** Facteurs premiers proposés pour couper un nombre (suffisants jusqu'à 400). */
export const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19];
export const NOMBRES = [84, 36, 180, 360, 97, 256];
export const LIGNES: [number, number][] = [
  [12, 18],
  [10, 15],
  [8, 9],
  [20, 30],
];

const entier = (v: number, [a, b]: readonly [number, number]) => Math.min(b, Math.max(a, Math.round(Number.isFinite(v) ? v : a)));
const racine = (v: number): Noeud[] => [{ id: 0, v, parent: null, enfants: null }];

export const diviseursDepart = (scene: Scene = 'jetons', n = 24, colonnes = 5): Diviseurs => ({
  scene,
  n,
  colonnes,
  L: SOLS[0][0],
  l: SOLS[0][1],
  c: 5,
  tables: [2],
  crible: false,
  choisi: 12,
  noeuds: racine(84),
  noeud: 0,
  a: 12,
  b: 18,
  minute: 0,
});

export function regler(d: Diviseurs, k: keyof typeof LIMITES, v: number): Diviseurs {
  if (k === 'nombre') return { ...d, noeuds: racine(entier(v, LIMITES.nombre)), noeud: 0 };
  const x = { ...d, [k]: entier(v, LIMITES[k]) };
  x.colonnes = Math.min(x.colonnes, Math.max(1, x.n));
  x.c = Math.min(x.c, Math.max(x.L, x.l));
  if (k === 'a' || k === 'b') x.minute = 0;
  return x;
}

export const changerScene = (d: Diviseurs, scene: Scene): Diviseurs => ({ ...d, scene });

/** Rangement : lignes complètes et reste. */
export function rangement(d: Pick<Diviseurs, 'n' | 'colonnes'>) {
  const lignes = Math.floor(d.n / d.colonnes);
  const reste = d.n - lignes * d.colonnes;
  return { lignes, reste, rectangle: reste === 0 };
}

/** Pose des carreaux : carreaux entiers le long de chaque côté et bande à couper. */
export function carrelage(d: Pick<Diviseurs, 'L' | 'l' | 'c'>) {
  const nL = Math.floor(d.L / d.c);
  const nl = Math.floor(d.l / d.c);
  const resteL = d.L - nL * d.c;
  const restel = d.l - nl * d.c;
  return { nL, nl, entiers: nL * nl, resteL, restel, exact: resteL === 0 && restel === 0 };
}

export const diviseurs = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((k) => n % k === 0);
export const estPremier = (n: number) => diviseurs(n).length === 2;
export const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));
export const ppcm = (a: number, b: number) => (a / pgcd(a, b)) * b;

// ——— Grille ———————————————————————————————————————————————————————————————————————————————————

/** Marque ou démarque une table ; hors crible, trois tables au plus (la plus ancienne s'efface). */
export function basculerTable(d: Diviseurs, k: number): Diviseurs {
  const tables = d.tables.includes(k) ? d.tables.filter((x) => x !== k) : [...d.tables, k].slice(d.crible ? 0 : -3);
  return { ...d, tables };
}
export const basculerCrible = (d: Diviseurs, crible: boolean): Diviseurs => (crible === d.crible ? d : { ...d, crible, tables: [] });

/** Tables marquées dont `x` est un multiple ; dans le crible, un nombre ne barre pas lui-même. */
export const marques = (d: Pick<Diviseurs, 'tables' | 'crible'>, x: number) => d.tables.filter((k) => x % k === 0 && !(d.crible && x === k));
/** Crible : 1 est barré d'office, il n'a qu'un seul diviseur. */
export const barre = (d: Pick<Diviseurs, 'tables' | 'crible'>, x: number) => d.crible && (x === 1 || marques(d, x).length > 0);
export const grille = Array.from({ length: 100 }, (_, i) => i + 1);

export interface Critere {
  k: number;
  ok: boolean;
  raison: string;
}
/** Critères de divisibilité du cours, avec ce que l'on regarde dans l'écriture du nombre. */
export function criteres(n: number): Critere[] {
  const ch = String(n).split('').map(Number);
  const u = ch[ch.length - 1];
  const s = ch.reduce((x, y) => x + y, 0);
  const somme = ch.length > 1 ? `${ch.join(' + ')} = ${s}` : `la somme des chiffres est ${s}`;
  const deux = n % 100;
  return [
    { k: 2, ok: n % 2 === 0, raison: `chiffre des unités : ${u}` },
    { k: 3, ok: n % 3 === 0, raison: somme },
    { k: 4, ok: n % 4 === 0, raison: `${n > 99 ? 'deux derniers chiffres : ' : ''}${String(deux).padStart(n > 99 ? 2 : 1, '0')} ${deux % 4 === 0 ? 'est' : 'n’est pas'} un multiple de 4` },
    { k: 5, ok: n % 5 === 0, raison: `chiffre des unités : ${u}` },
    { k: 9, ok: n % 9 === 0, raison: somme },
    { k: 10, ok: n % 10 === 0, raison: `chiffre des unités : ${u}` },
  ];
}

// ——— Arbre de facteurs ————————————————————————————————————————————————————————————————————————

export const feuilles = (d: Pick<Diviseurs, 'noeuds'>): Noeud[] => {
  const l: Noeud[] = [];
  const visiter = (n: Noeud) => (n.enfants ? n.enfants.forEach((i) => visiter(d.noeuds[i])) : l.push(n));
  visiter(d.noeuds[0]);
  return l;
};
/** Coupe le nombre `id` en k × (v : k). Sans effet si k ne le divise pas ou s'il est premier. */
export function couper(d: Diviseurs, id: number, k: number): Diviseurs {
  const n = d.noeuds[id];
  if (!n || n.enfants || k <= 1 || k >= n.v || n.v % k !== 0) return d;
  const i = d.noeuds.length;
  const noeuds: Noeud[] = [...d.noeuds.map((x) => (x.id === id ? { ...x, enfants: [i, i + 1] as [number, number] } : x)), { id: i, v: k, parent: id, enfants: null }, { id: i + 1, v: n.v / k, parent: id, enfants: null }];
  const suivant = !estPremier(n.v / k) ? i + 1 : (feuilles({ noeuds }).find((f) => !estPremier(f.v))?.id ?? i + 1);
  return { ...d, noeuds, noeud: suivant };
}
export const fini = (d: Pick<Diviseurs, 'noeuds'>) => feuilles(d).every((f) => estPremier(f.v));

const PETITS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** « 2² × 3 × 7 » : produit de facteurs rangés, puissances regroupées. */
export function produit(l: number[]) {
  const m = new Map<number, number>();
  for (const x of [...l].sort((a, b) => a - b)) m.set(x, (m.get(x) ?? 0) + 1);
  return [...m].map(([x, e]) => (e > 1 ? `${x}${String(e).split('').map((c) => PETITS[+c]).join('')}` : String(x))).join(' × ');
}
/** Place de chaque nombre : x compté en feuilles, y en étages. */
export function placer(d: Pick<Diviseurs, 'noeuds'>) {
  const pos = new Map<number, { x: number; y: number }>();
  let i = 0;
  let etages = 0;
  const visiter = (n: Noeud, y: number): number => {
    etages = Math.max(etages, y);
    const x = n.enfants ? n.enfants.map((k) => visiter(d.noeuds[k], y + 1)).reduce((s, v) => s + v, 0) / 2 : i++;
    pos.set(n.id, { x, y });
    return x;
  };
  visiter(d.noeuds[0], 0);
  return { pos, largeur: i, etages };
}

// ——— Cars —————————————————————————————————————————————————————————————————————————————————————

/** Prochain départ (minute) après `minute`, de la ligne A, de la ligne B ou des deux ensemble. */
export const prochain = (periode: number, minute: number) => (Math.floor(minute / periode) + 1) * periode;
export const departs = (d: Pick<Diviseurs, 'a' | 'b' | 'minute'>) => {
  const [A, B] = [d.minute % d.a === 0, d.minute % d.b === 0];
  return { A, B, ensemble: A && B };
};
/** Heure affichée : les cars partent ensemble à 6 h. */
export const heure = (minute: number) => {
  const t = 360 + minute;
  return `${Math.floor(t / 60) % 24} h ${String(t % 60).padStart(2, '0')}`;
};

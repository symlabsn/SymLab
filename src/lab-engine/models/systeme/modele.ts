/**
 * Deux commandes au marché, deux prix inconnus : système de deux équations à deux inconnues.
 * Une commande a·x + b·y = c se multiplie, se partage, se retranche de l'autre ; un prix connu se
 * paie à part. Le point (x ; y) du graphique se compare aux deux commandes de départ.
 */
export const VERSION_MODELE_SYSTEME = '1.0.0';
export interface Commande {
  a: number;
  b: number;
  c: number;
}
export type Genre = 'unique' | 'aucune' | 'infinite';
export interface Systeme {
  id: string;
  titre: string;
  lignes: [Commande, Commande];
  sol: { x: number; y: number } | null;
  genre: Genre;
}
const L = (a: number, b: number, c: number): Commande => ({ a, b, c });
export const SYSTEMES: Systeme[] = [
  { id: 'simple', titre: 'Au marché de Thiès', lignes: [L(3, 2, 1900), L(1, 2, 900)], sol: { x: 500, y: 200 }, genre: 'unique' },
  { id: 'prix', titre: 'Un seul paquet de la seconde sorte', lignes: [L(2, 3, 1550), L(3, 1, 1450)], sol: { x: 400, y: 250 }, genre: 'unique' },
  { id: 'double', titre: 'Aucune quantité égale', lignes: [L(5, 2, 2400), L(3, 4, 2700)], sol: { x: 300, y: 450 }, genre: 'unique' },
  { id: 'croise', titre: 'Deux multiplications', lignes: [L(3, 4, 2500), L(2, 3, 1800)], sol: { x: 300, y: 400 }, genre: 'unique' },
  { id: 'erreur', titre: 'Un ticket suspect', lignes: [L(1, 2, 700), L(2, 4, 1500)], sol: null, genre: 'aucune' },
  { id: 'jumeau', titre: 'Deux tickets qui disent pareil', lignes: [L(2, 1, 800), L(4, 2, 1600)], sol: null, genre: 'infinite' },
];
export const PRIX_MAX = 1000;
/** Le comptoir porte au plus 12 objets de chaque sorte par commande. */
export const MAX_OBJETS = 12;
export interface Montage {
  systeme: string;
  lignes: [Commande, Commande];
  trace: string[];
  essai: { x: number; y: number };
  conclu: Genre | null;
  resolues: string[];
}
export const systemeDe = (id: string) => SYSTEMES.find((s) => s.id === id) ?? SYSTEMES[0];
export function systemeDepart(id = 'simple', m?: Partial<Montage>): Montage {
  const s = systemeDe(id);
  return { systeme: s.id, lignes: [{ ...s.lignes[0] }, { ...s.lignes[1] }], trace: [], essai: { x: 600, y: 600 }, conclu: null, resolues: m?.resolues ?? [] };
}
const ajoute = (m: Montage, k: string) => (m.resolues.includes(k) ? m.resolues : [...m.resolues, k]);
export const seule = (l: Commande) => (l.a > 0 && l.b === 0 ? 'x' : l.b > 0 && l.a === 0 ? 'y' : null);
export const vide = (l: Commande) => l.a === 0 && l.b === 0;
export const unitaire = (l: Commande) => (l.a === 1 && l.b === 0 ? 'x' : l.a === 0 && l.b === 1 ? 'y' : null);
export const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : a);

/** Remplace la ligne i et regarde ce qu'elle apprend. */
function poser(m: Montage, i: 0 | 1, l: Commande, trace: string): Montage {
  const lignes = (i === 0 ? [l, m.lignes[1]] : [m.lignes[0], l]) as [Commande, Commande];
  let r = { ...m, lignes, trace: [...m.trace, trace] };
  if (seule(l)) r = { ...r, resolues: ajoute(r, `seule:${m.systeme}`) };
  const [u, v] = lignes.map(unitaire);
  if (u && v && u !== v) r = { ...r, conclu: 'unique', resolues: ajoute(r, `prix:${m.systeme}`) };
  return r;
}
export const nomLigne = (i: 0 | 1) => (i === 0 ? '(1)' : '(2)');
export const peutMultiplier = (l: Commande, k: number) => l.a * k <= MAX_OBJETS && l.b * k <= MAX_OBJETS && !vide(l);
export function multiplier(m: Montage, i: 0 | 1, k: number): Montage {
  const l = m.lignes[i];
  if (!peutMultiplier(l, k)) return m;
  return poser(m, i, L(l.a * k, l.b * k, l.c * k), `${nomLigne(i)} × ${k}`);
}
export const peutRetrancher = (m: Montage, i: 0 | 1) => {
  const [l, o] = [m.lignes[i], m.lignes[1 - i]];
  return l.a >= o.a && l.b >= o.b && !vide(o) && !vide(l);
};
/** On retire de la commande i tout ce que contient l'autre, prix compris. */
export function retrancher(m: Montage, i: 0 | 1): Montage {
  if (!peutRetrancher(m, i)) return m;
  const [l, o] = [m.lignes[i], m.lignes[1 - i]];
  return poser(m, i, L(l.a - o.a, l.b - o.b, l.c - o.c), `${nomLigne(i)} − ${nomLigne((1 - i) as 0 | 1)}`);
}
/** Plus grand nombre de parts égales, quantités entières. */
export const parts = (l: Commande) => (vide(l) ? 1 : pgcd(l.a, l.b));
export function partager(m: Montage, i: 0 | 1): Montage {
  const l = m.lignes[i];
  const k = parts(l);
  if (k < 2) return m;
  return poser(m, i, L(l.a / k, l.b / k, l.c / k), `${nomLigne(i)} ÷ ${k}`);
}
/** Prix connu (l'autre ligne est « 1 objet ») : on paie à part ces objets de la commande i. */
export const peutPayer = (m: Montage, i: 0 | 1) => {
  const u = unitaire(m.lignes[1 - i]);
  const l = m.lignes[i];
  return !!u && l.a > 0 && l.b > 0;
};
export function payer(m: Montage, i: 0 | 1): Montage {
  if (!peutPayer(m, i)) return m;
  const o = m.lignes[1 - i];
  const l = m.lignes[i];
  return unitaire(o) === 'x' ? poser(m, i, L(0, l.b, l.c - l.a * o.c), `x remplacé dans ${nomLigne(i)}`) : poser(m, i, L(l.a, 0, l.c - l.b * o.c), `y remplacé dans ${nomLigne(i)}`);
}
export const remettre = (m: Montage): Montage => ({ ...systemeDepart(m.systeme, m), essai: m.essai });
export const verifie = (l: Commande, x: number, y: number) => l.a * x + l.b * y === l.c;
export function placer(m: Montage, x: number, y: number): Montage {
  const r = (v: number) => Math.min(PRIX_MAX, Math.max(0, Math.round(v / 50) * 50));
  const essai = { x: r(x), y: r(y) };
  return essai.x === m.essai.x && essai.y === m.essai.y ? m : { ...m, essai };
}
/** Compare le point aux deux commandes de départ. */
export function verifierPoint(m: Montage): Montage {
  const v = systemeDe(m.systeme).lignes.map((l) => verifie(l, m.essai.x, m.essai.y));
  let r = m;
  if (v[0] || v[1]) r = { ...r, resolues: ajoute(r, `couple:${m.systeme}`) };
  if (v[0] && v[1]) r = { ...r, resolues: ajoute(r, `graphe:${m.systeme}`) };
  return r;
}
/** Il faut une commande vide (0 objet) pour conclure à « aucune » ou « une infinité ». */
export const preuve = (m: Montage): Genre | null => {
  const l = m.lignes.find(vide);
  return l ? (l.c === 0 ? 'infinite' : 'aucune') : null;
};
export function conclure(m: Montage, g: Genre): Montage {
  if (preuve(m) !== g) return m;
  return { ...m, conclu: g, resolues: ajoute(m, `conclu:${m.systeme}`) };
}
/** Extrémités de la droite a·x + b·y = c dans le carré [0 ; PRIX_MAX]². */
export function segment({ a, b, c }: Commande): [[number, number], [number, number]] | null {
  const M = PRIX_MAX;
  const p: [number, number][] = [];
  const garde = (x: number, y: number) => {
    if (x >= -1e-6 && x <= M + 1e-6 && y >= -1e-6 && y <= M + 1e-6 && !p.some((q) => Math.hypot(q[0] - x, q[1] - y) < 1)) p.push([x, y]);
  };
  if (b) garde(0, c / b), garde(M, (c - a * M) / b);
  if (a) garde(c / a, 0), garde((c - b * M) / a, M);
  return p.length > 1 ? [p[0], p[1]] : null;
}

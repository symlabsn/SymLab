/**
 * Jardin maraîcher : x planches de tomates et y planches d'oignons, sous des contraintes qui sont
 * des inéquations à deux inconnues. Le modèle garde les essais, le demi-plan choisi pour chaque
 * contrainte et la décision sur la frontière.
 */
export const VERSION_MODELE_DEMIPLANS = '1.0.0';
export type Rel = '≤' | '<' | '≥' | '>';
export interface Contrainte {
  id: string;
  a: number;
  b: number;
  rel: Rel;
  c: number;
  dit: string;
}
export interface Regle {
  id: string;
  titre: string;
  c: string[];
}
/** Eau disponible (m³ par semaine), besoins d'une planche, nombre de planches du jardin. */
export const EAU = 24;
export const BESOIN = { x: 3, y: 2 };
export const PLACES = 10;
export const MAX = 12;
/** Recette d'une planche, en milliers de francs. */
export const RECETTE = { x: 20, y: 15 };
export const CONTRAINTES: Record<string, Contrainte> = {
  eau: { id: 'eau', a: 3, b: 2, rel: '≤', c: 24, dit: 'Le bassin fournit 24 m³ d’eau par semaine.' },
  place: { id: 'place', a: 1, b: 1, rel: '≤', c: 10, dit: 'Le jardin a 10 planches.' },
  autant: { id: 'autant', a: 1, b: -1, rel: '≤', c: 0, dit: 'Au moins autant d’oignons que de tomates.' },
  moins9: { id: 'moins9', a: 1, b: 1, rel: '<', c: 9, dit: 'Strictement moins de 9 planches.' },
  plus2: { id: 'plus2', a: 1, b: 0, rel: '>', c: 2, dit: 'Strictement plus de 2 planches de tomates.' },
};
export const REGLES: Regle[] = [
  { id: 'eau', titre: 'L’eau du bassin', c: ['eau'] },
  { id: 'jardin', titre: 'L’eau et la place', c: ['eau', 'place'] },
  { id: 'strict', titre: 'Des frontières exclues', c: ['moins9', 'plus2'] },
  { id: 'commande', titre: 'La commande du marché', c: ['eau', 'autant'] },
  { id: 'recette', titre: 'La meilleure recette', c: ['eau', 'place'] },
];
export interface Essai {
  x: number;
  y: number;
  ok: boolean;
}
export interface Jardin {
  regle: string;
  x: number;
  y: number;
  essais: Essai[];
  /** demi-plan colorié : 1 si a·x + b·y ≥ c, −1 si a·x + b·y ≤ c, null si rien n'est choisi */
  cotes: (1 | -1 | null)[];
  frontieres: (boolean | null)[];
  resolues: string[];
}
export const regleDe = (id: string) => REGLES.find((r) => r.id === id) ?? REGLES[0];
export const contraintes = (m: { regle: string }) => regleDe(m.regle).c.map((k) => CONTRAINTES[k]);
export function jardinDepart(regle = 'eau', m?: Partial<Jardin>): Jardin {
  const r = regleDe(regle);
  return { regle: r.id, x: 2, y: 3, essais: [], cotes: r.c.map(() => null), frontieres: r.c.map(() => null), resolues: m?.resolues ?? [] };
}
export const valeur = (c: Contrainte, x: number, y: number) => c.a * x + c.b * y;
export function verifie(c: Contrainte, x: number, y: number) {
  const v = valeur(c, x, y);
  return c.rel === '≤' ? v <= c.c : c.rel === '<' ? v < c.c : c.rel === '≥' ? v >= c.c : v > c.c;
}
export const bonCote = (c: Contrainte): 1 | -1 => (c.rel === '≤' || c.rel === '<' ? -1 : 1);
export const large = (c: Contrainte) => c.rel === '≤' || c.rel === '≥';
export const permis = (m: Jardin, x = m.x, y = m.y) => contraintes(m).every((c) => verifie(c, x, y));
const ajoute = (m: Jardin, k: string) => (m.resolues.includes(k) ? m.resolues : [...m.resolues, k]);

export function placer(m: Jardin, x: number, y: number): Jardin {
  const r = (v: number) => Math.min(MAX, Math.max(0, Math.round(v)));
  return r(x) === m.x && r(y) === m.y ? m : { ...m, x: r(x), y: r(y) };
}
export function essayer(m: Jardin): Jardin {
  if (m.essais.some((e) => e.x === m.x && e.y === m.y)) return m;
  const r = { ...m, essais: [...m.essais, { x: m.x, y: m.y, ok: permis(m) }].slice(-24) };
  const [o, n] = [r.essais.filter((e) => e.ok).length, r.essais.filter((e) => !e.ok).length];
  return o && n ? { ...r, resolues: ajoute(r, `essais:${m.regle}`) } : r;
}
/** Colorie le demi-plan qui contient (`avec` vrai) ou ne contient pas le point choisi. */
export function colorier(m: Jardin, i: number, avec: boolean): Jardin {
  const c = contraintes(m)[i];
  const v = Math.sign(valeur(c, m.x, m.y) - c.c);
  if (!v) return m;
  const cotes = m.cotes.map((k, j) => (j === i ? ((avec ? v : -v) as 1 | -1) : k));
  return conclure({ ...m, cotes });
}
export const deciderFrontiere = (m: Jardin, i: number, comprise: boolean): Jardin => conclure({ ...m, frontieres: m.frontieres.map((k, j) => (j === i ? comprise : k)) });
export const juste = (m: Jardin, i: number) => {
  const c = contraintes(m)[i];
  return m.cotes[i] === bonCote(c) && m.frontieres[i] === large(c);
};
export const complet = (m: Jardin) => contraintes(m).every((_, i) => juste(m, i));
const conclure = (m: Jardin): Jardin => (complet(m) ? { ...m, resolues: ajoute(m, `zone:${m.regle}`) } : m);
export const recette = (x: number, y: number) => RECETTE.x * x + RECETTE.y * y;
/** Meilleure recette parmi les couples d'entiers permis. */
export function meilleur(m: Jardin) {
  let b = { x: 0, y: 0, r: -1 };
  for (let x = 0; x <= MAX; x++) for (let y = 0; y <= MAX; y++) if (permis(m, x, y) && recette(x, y) > b.r) b = { x, y, r: recette(x, y) };
  return b;
}

type P = [number, number];
/** Coupe un polygone par la droite a·x + b·y = c et garde le côté `cote`. */
export function couper(poly: P[], c: Contrainte, cote: 1 | -1): P[] {
  const f = ([x, y]: P) => cote * (valeur(c, x, y) - c.c);
  const r: P[] = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length];
    const [u, v] = [f(p), f(q)];
    if (u >= 0) r.push(p);
    if (u * v < 0) r.push([p[0] + ((q[0] - p[0]) * u) / (u - v), p[1] + ((q[1] - p[1]) * u) / (u - v)]);
  });
  return r;
}
export const CADRE: P[] = [[0, 0], [MAX, 0], [MAX, MAX], [0, MAX]];
/** Frontière dans le cadre [0 ; MAX]². */
export function frontiere(c: Contrainte): [P, P] | null {
  const p: P[] = [];
  const garde = (x: number, y: number) => {
    if (x >= -1e-9 && x <= MAX + 1e-9 && y >= -1e-9 && y <= MAX + 1e-9 && !p.some((q) => Math.hypot(q[0] - x, q[1] - y) < 1e-6)) p.push([x, y]);
  };
  if (c.b) garde(0, c.c / c.b), garde(MAX, (c.c - c.a * MAX) / c.b);
  if (c.a) garde(c.c / c.a, 0), garde((c.c - c.b * MAX) / c.a, MAX);
  return p.length > 1 ? [p[0], p[1]] : null;
}

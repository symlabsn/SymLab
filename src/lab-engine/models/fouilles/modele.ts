/**
 * Repérage dans le plan sur un chantier de fouilles : le site est muni d'un repère orthonormal
 * (O, I, J) dont l'unité mesure 0,5 m. Le cercle de pierres a pour centre (1 ; −1) et pour rayon
 * 5 unités : douze points de ce cercle ont des coordonnées entières.
 */
export const VERSION_MODELE_FOUILLES = '1.0.0';
export type V2 = [number, number];
export type Mode = 'fouille' | 'mesure' | 'laser' | 'cercle';
/** Longueur réelle d'une unité du repère, en mètres. */
export const UNITE = 0.5;
export const DEMI: V2 = [7, 6];
export const PIERRES = { A: [-2, 3], B: [5, 2], C: [4, -5] } as const satisfies Record<string, readonly [number, number]>;
export type Pierre = keyof typeof PIERRES;
export const CENTRE: V2 = [1, -1];
export const RAYON = 5;
/** Les douze emplacements du cercle, dans l'ordre où on les rencontre. */
export const COURONNE: V2[] = ([[5, 0], [4, 3], [3, 4], [0, 5], [-3, 4], [-4, 3], [-5, 0], [-4, -3], [-3, -4], [0, -5], [3, -4], [4, -3]] as V2[]).map(([x, y]) => [CENTRE[0] + x, CENTRE[1] + y]);
/** Quatrième sommet du carré ABCD : une pierre enfouie. */
export const ENFOUIE: V2 = [-3, -4];
export const OBJETS: { id: string; nom: string; p: V2; fiche: string }[] = [
  { id: 'jarre', nom: 'Jarre', p: [3, -2], fiche: 'Jarre : point J (3 ; −2).' },
  { id: 'perles', nom: 'Perles', p: [-5, 2], fiche: 'Perles : point P (−5 ; 2).' },
  { id: 'lance', nom: 'Fer de lance', p: [-1.5, -4], fiche: 'Fer de lance : point L, avec JL (−4,5 ; −2) en vecteurs.' },
  { id: 'bracelet', nom: 'Bracelet', p: [-1, 0], fiche: 'Bracelet : milieu du segment [JP].' },
];
/** Tracés au laser : a et b de la droite y = ax + b à obtenir. */
export const TRACES: { titre: string; consigne: string; a: number; b: number; points: Record<string, V2> }[] = [
  { titre: 'Tranchée (EF)', consigne: 'Le rayon doit passer par E (−4 ; −3) et F (4 ; 1).', a: 0.5, b: -1, points: { E: [-4, -3], F: [4, 1] } },
  { titre: 'Perpendiculaire en G', consigne: 'Le rayon doit être perpendiculaire à (EF) et passer par G (1 ; 2).', a: -2, b: 4, points: { G: [1, 2] } },
  { titre: 'Parallèle par A', consigne: 'Le rayon doit être parallèle à (EF) et passer par la pierre A (−2 ; 3).', a: 0.5, b: 4, points: {} },
];
export interface Fouille {
  mode: Mode;
  /** position de la truelle (fouille) ou du piquet central (cercle) */
  x: number;
  y: number;
  trous: V2[];
  de: Pierre;
  vers: Pierre;
  /** grandeurs déjà calculées pour la paire choisie */
  su: string[];
  angle: boolean;
  a: number;
  b: number;
  trace: number;
  allume: boolean;
  corde: boolean;
  resolues: string[];
}
export const fouilleDepart = (mode: Mode = 'fouille', m?: Partial<Fouille>): Fouille => ({ mode, x: 0, y: 0, trous: [], de: 'A', vers: 'C', su: [], angle: false, a: 1, b: 0, trace: 0, allume: false, corde: false, ...m, resolues: m?.resolues ?? [] });

export const point = (n: Pierre): V2 => [PIERRES[n][0], PIERRES[n][1]];
export const vecteur = (p: V2, q: V2): V2 => [q[0] - p[0], q[1] - p[1]];
export const milieu = (p: V2, q: V2): V2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
export const distance = (p: V2, q: V2) => Math.hypot(q[0] - p[0], q[1] - p[1]);
/** xx' + yy' : nul exactement quand les vecteurs sont orthogonaux. */
export const produit = (u: V2, v: V2) => u[0] * v[0] + u[1] * v[1];
export const egal = (p: V2, q: V2) => distance(p, q) < 1e-9;
export const trouves = (m: Fouille) => OBJETS.filter((o) => m.trous.some((t) => egal(t, o.p)));
export const estEnfouie = (t: V2) => egal(t, ENFOUIE);
export const vides = (m: Fouille) => m.trous.filter((t) => !OBJETS.some((o) => egal(o.p, t)) && !estEnfouie(t)).length;
/** Distances du piquet central aux trois pierres debout. */
export const distances = (m: Fouille) => (Object.keys(PIERRES) as Pierre[]).map((n) => distance([m.x, m.y], point(n)));
export const cercleTrouve = (m: Fouille) => m.corde && egal([m.x, m.y], CENTRE);
export const traceJuste = (m: Fouille) => m.allume && m.a === TRACES[m.trace].a && m.b === TRACES[m.trace].b;

const ajoute = (m: Fouille, ...k: string[]) => [...m.resolues, ...k.filter((x) => !m.resolues.includes(x))];
const arr = (v: number, pas: number, max: number) => Math.min(max, Math.max(-max, Math.round(v / pas) * pas)) || 0;
export const changerMode = (m: Fouille, mode: Mode): Fouille => ({ ...m, mode, corde: false, allume: false, x: 0, y: 0 });
export const deplacer = (m: Fouille, p: V2): Fouille => ({ ...m, x: arr(p[0], 0.5, DEMI[0] - 0.5), y: arr(p[1], 0.5, DEMI[1] - 0.5), corde: false });
/** Ouvre un carré de 0,5 m de côté centré sur la truelle. */
export function fouiller(m: Fouille): Fouille {
  const t: V2 = [m.x, m.y];
  if (m.mode !== 'fouille' || m.trous.some((q) => egal(q, t)) || m.trous.length >= 12) return m;
  const r = { ...m, trous: [...m.trous, t] };
  const o = OBJETS.find((x) => egal(x.p, t));
  const tous = trouves(r).length === OBJETS.length;
  return { ...r, resolues: ajoute(m, ...(o ? [o.id] : []), ...(estEnfouie(t) ? ['pierre'] : []), ...(tous && vides(r) <= 1 ? ['precision'] : [])) };
}
export const reboucher = (m: Fouille): Fouille => ({ ...m, trous: [] });
export const choisirPaire = (m: Fouille, de: Pierre, vers: Pierre): Fouille => (de === vers ? { ...m, de, vers: (Object.keys(PIERRES) as Pierre[]).find((n) => n !== de)!, su: [] } : { ...m, de, vers, su: [] });
export const regler = (m: Fouille, c: 'a' | 'b', v: number): Fouille => ({ ...m, [c]: c === 'a' ? arr(v, 0.25, 3) : arr(v, 0.5, 5), allume: false });
export const choisirTrace = (m: Fouille, trace: number): Fouille => ({ ...m, trace, allume: false });
export const allumer = (m: Fouille): Fouille => {
  const r = { ...m, allume: true };
  return { ...r, resolues: traceJuste(r) ? ajoute(m, `trace:${m.trace}`) : m.resolues };
};
export const tendre = (m: Fouille): Fouille => {
  const r = { ...m, corde: true };
  return { ...r, resolues: cercleTrouve(r) ? ajoute(m, 'cercle') : m.resolues };
};

export type Question = 'vecteur' | 'distance' | 'milieu' | 'produit';
const proche = (x: number, y: number, tol = 1e-9) => Math.abs(x - y) <= tol;
export function juste(m: Fouille, q: Question, v: number[]): boolean {
  const [p, r] = [point(m.de), point(m.vers)];
  if (q === 'distance') return proche(v[0], distance(p, r), 0.011);
  if (q === 'produit') return proche(v[0], produit(vecteur(point('B'), point('A')), vecteur(point('B'), point('C'))));
  const c = q === 'vecteur' ? vecteur(p, r) : milieu(p, r);
  return proche(v[0], c[0]) && proche(v[1], c[1]);
}
export function repondre(m: Fouille, q: Question, v: number[]): Fouille {
  if (!juste(m, q, v)) return m;
  if (q === 'produit') return { ...m, angle: true, resolues: ajoute(m, 'angle') };
  const su = [...new Set([...m.su, q])];
  return { ...m, su, resolues: ajoute(m, ...(su.length === 3 ? [`paire:${[m.de, m.vers].sort().join('')}`] : [])) };
}

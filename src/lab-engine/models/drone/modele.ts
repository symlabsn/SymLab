/**
 * Vecteurs et déplacements d'un drone au-dessus d'un terrain quadrillé (1 case = 1 m).
 * Un déplacement est un vecteur [a, b] : a cases vers la droite, b cases vers le haut.
 */
export const VERSION_MODELE_DRONE = '1.0.0';
export type V2 = [number, number];
export type Mode = 'trajet' | 'vent' | 'multiple';
export const TERRAIN: V2 = [14, 10];
/** Balises de la tournée. */
export const BALISES: { nom: string; p: V2 }[] = [
  { nom: 'P', p: [5, 7] },
  { nom: 'Q', p: [11, 8] },
  { nom: 'R', p: [9, 2] },
];
export const VENTS: { vent: V2; cible: V2; nom: string }[] = [
  { vent: [3, 1], cible: [10, 7], nom: 'Alizé léger' },
  { vent: [-2, 2], cible: [8, 8], nom: 'Vent de travers' },
  { vent: [-1, -3], cible: [11, 6], nom: 'Vent fort de face' },
];
/** Points à atteindre par un multiple du vecteur AB. */
export const MULTIPLES: { u: V2; k: number }[] = [
  { u: [4, 2], k: 1.5 },
  { u: [-4, 2], k: -0.5 },
  { u: [2, -2], k: -1.5 },
];
export interface Drone {
  mode: Mode;
  depart: V2;
  /** déplacement préparé sur la tablette */
  u: V2;
  etapes: V2[];
  echange: boolean;
  direct: boolean;
  scenario: number;
  /** le drone a-t-il volé dans le vent, ou avec le multiple choisi ? */
  vole: boolean;
  k: number;
  essais: number[];
  resolues: string[];
}
const DEPARTS: Record<Mode, V2> = { trajet: [2, 2], vent: [2, 3], multiple: [5, 4] };
export const droneDepart = (mode: Mode = 'trajet', m?: Partial<Drone>): Drone => ({ mode, depart: DEPARTS[mode], u: mode === 'trajet' ? [3, 5] : [4, 2], etapes: [], echange: false, direct: false, scenario: 0, vole: false, k: 1, essais: [], ...m, resolues: m?.resolues ?? [] });
export const plus = (p: V2, q: V2, k = 1): V2 => [p[0] + k * q[0], p[1] + k * q[1]];
export const egal = (p: V2, q: V2) => Math.abs(p[0] - q[0]) < 1e-9 && Math.abs(p[1] - q[1]) < 1e-9;
export const norme = (u: V2) => Math.hypot(u[0], u[1]);
export const colineaires = (u: V2, v: V2) => Math.abs(u[0] * v[1] - u[1] * v[0]) < 1e-9;
const dans = (p: V2) => p[0] >= 0 && p[0] <= TERRAIN[0] && p[1] >= 0 && p[1] <= TERRAIN[1];
/** Points de passage, du départ à la position actuelle. */
export const passages = (m: Drone, etapes = m.etapes) => etapes.reduce<V2[]>((l, e) => [...l, plus(l[l.length - 1], e)], [m.depart]);
export const somme = (m: Drone) => m.etapes.reduce<V2>((s, e) => plus(s, e), [0, 0]);
/** Vecteur AB du mode « multiple » : fixé par la balise à atteindre. */
export const base = (m: Drone): V2 => MULTIPLES[m.scenario].u;
export const cible = (m: Drone): V2 | null => (m.mode === 'vent' ? VENTS[m.scenario].cible : m.mode === 'multiple' ? plus(m.depart, MULTIPLES[m.scenario].u, MULTIPLES[m.scenario].k) : null);
export function position(m: Drone): V2 {
  if (m.mode === 'trajet') return plus(m.depart, somme(m));
  if (!m.vole) return m.depart;
  if (m.mode === 'vent') return plus(plus(m.depart, m.u), VENTS[m.scenario].vent);
  return plus(m.depart, base(m), m.k);
}
const ajoute = (m: Drone, ...k: string[]) => [...m.resolues, ...k.filter((x) => !m.resolues.includes(x))];
const entier = (v: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(v)));
export const changerMode = (m: Drone, mode: Mode): Drone => droneDepart(mode, { resolues: m.resolues });
export const preparer = (m: Drone, u: V2): Drone => ({ ...m, u: [entier(u[0], -12, 12), entier(u[1], -9, 9)], vole: false });
export const choisirScenario = (m: Drone, scenario: number): Drone => ({ ...m, scenario, vole: false, k: 1, essais: [], u: [4, 2] });
export const choisirK = (m: Drone, k: number): Drone => ({ ...m, k: Math.min(3, Math.max(-2, Math.round(k * 2) / 2)), vole: false });
/** Le déplacement préparé garde-t-il le drone au-dessus du terrain ? */
export function possible(m: Drone): boolean {
  if (m.mode === 'trajet') return m.etapes.length < 4 && norme(m.u) > 0 && dans(plus(position(m), m.u));
  return dans(position({ ...m, vole: true }));
}
/** Visite des balises dans l'ordre P, Q, R, puis retour au départ. */
export function tournee(m: Drone) {
  const p = passages(m);
  return p.length === 5 && BALISES.every((b, i) => egal(b.p, p[i + 1])) && egal(p[4], m.depart);
}
export function voler(m: Drone): Drone {
  if (!possible(m)) return m;
  if (m.mode === 'trajet') {
    const r = { ...m, etapes: [...m.etapes, m.u], echange: false, direct: false };
    const nul = r.etapes.length >= 3 && egal(somme(r), [0, 0]);
    return { ...r, resolues: ajoute(m, ...(nul ? ['nul'] : []), ...(tournee(r) ? ['tournee'] : [])) };
  }
  const r = { ...m, vole: true };
  const touche = egal(position(r), cible(r)!);
  if (m.mode === 'vent') return { ...r, resolues: touche ? ajoute(m, `vent:${m.scenario}`) : m.resolues };
  const essais = [...m.essais.filter((k) => k !== m.k), m.k];
  return { ...r, essais, resolues: ajoute(m, ...(essais.some((k) => k < 0) && essais.some((k) => k > 1) ? ['multiples'] : [])) };
}
export const annuler = (m: Drone): Drone => (m.mode === 'trajet' ? { ...m, etapes: m.etapes.slice(0, -1), echange: false, direct: false } : { ...m, vole: false });
export const recommencer = (m: Drone): Drone => ({ ...m, etapes: [], echange: false, direct: false, vole: false });
/** Montre l'autre chemin, avec les deux déplacements dans l'ordre inverse : le parallélogramme apparaît. */
export const echanger = (m: Drone): Drone => (m.etapes.length === 2 && !colineaires(m.etapes[0], m.etapes[1]) ? { ...m, echange: !m.echange, resolues: ajoute(m, 'parallelogramme') } : m);

export type Question = 'direct' | 'k';
export function repondre(m: Drone, q: Question, v: number[]): Drone {
  if (!juste(m, q, v)) return m;
  return q === 'direct' ? { ...m, direct: true, resolues: ajoute(m, 'chasles') } : { ...m, k: v[0], vole: true, resolues: ajoute(m, `k:${m.scenario}`) };
}
export const juste = (m: Drone, q: Question, v: number[]) => (q === 'direct' ? m.etapes.length >= 2 && egal(somme(m), [v[0], v[1]]) : Math.abs(v[0] - MULTIPLES[m.scenario].k) < 1e-9);

/**
 * Château d'eau du village : volume V(x) = a·x + b, où a = débit de la pompe − débit des robinets
 * (m³/h) et b = volume de départ (m³). La cuve sature à 0 et à 60 m³ : l'application devient affine
 * par intervalles. Une journée en trois étapes et deux tarifs prolongent la situation.
 */
export const VERSION_MODELE_CHATEAU = '1.0.0';
export const CUVE = 60;
export const DUREE = 12;
export type Mode = 'simple' | 'mystere' | 'journee' | 'tarifs';
export interface Etape {
  jusqua: number;
  pompe: number;
  conso: number;
}
export interface Morceau {
  de: number;
  a: number; // coefficient
  b: number; // ordonnée à l'origine de l'expression
  jusqua: number;
}
/** Réservoirs mystères : coefficient et volume de départ cachés, relevés possibles toutes les heures. */
export const MYSTERES: { a: number; b: number }[] = [
  { a: -3, b: 50 },
  { a: 4, b: 5 },
  { a: -2.5, b: 45 },
];
export const TARIFS = [
  { id: 'A', nom: 'Formule A', a: 200, b: 3000 },
  { id: 'B', nom: 'Formule B', a: 500, b: 0 },
];
export interface Chateau {
  mode: Mode;
  pompe: number;
  conso: number;
  depart: number;
  t: number;
  mystere: number;
  etapes: Etape[];
  releves: [number, number][];
  /** volume d'eau acheté par mois, pour comparer les deux formules */
  achat: number;
  resolues: string[];
}
export const JOURNEE: Etape[] = [
  { jusqua: 4, pompe: 8, conso: 2 },
  { jusqua: 9, pompe: 0, conso: 5 },
  { jusqua: DUREE, pompe: 8, conso: 3 },
];
export function chateauDepart(mode: Mode = 'simple', m?: Partial<Chateau>): Chateau {
  return { mode, pompe: 6, conso: 2, depart: mode === 'journee' ? 12 : 10, t: 0, mystere: 0, etapes: JOURNEE.map((e) => ({ ...e })), releves: [], achat: 4, resolues: m?.resolues ?? [] };
}
const borne = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const net = (v: number) => Math.round(v * 1000) / 1000;
/** Expression a·x + b sans tenir compte des limites de la cuve. */
export function morceauxLibres(m: Chateau): Morceau[] {
  if (m.mode === 'mystere') return [{ de: 0, jusqua: DUREE, ...MYSTERES[m.mystere] }];
  if (m.mode !== 'journee') return [{ de: 0, jusqua: DUREE, a: net(m.pompe - m.conso), b: m.depart }];
  const r: Morceau[] = [];
  let [de, v] = [0, m.depart];
  for (const e of m.etapes) {
    const a = net(e.pompe - e.conso);
    r.push({ de, jusqua: e.jusqua, a, b: net(v - a * de) });
    v += a * (e.jusqua - de);
    de = e.jusqua;
  }
  return r;
}
/** Morceaux réels : la cuve ne descend pas sous 0 et ne dépasse pas 60 m³ (trop-plein). */
export function morceaux(m: Chateau): Morceau[] {
  const r: Morceau[] = [];
  let [v, debut] = [borne(m.depart, 0, CUVE), 0];
  for (const e of m.mode === 'journee' ? m.etapes.map((k) => ({ a: net(k.pompe - k.conso), jusqua: k.jusqua })) : morceauxLibres(m).map((k) => ((v = k.b), k))) {
    const fin = e.jusqua;
    const bute = e.a > 0 ? CUVE : 0;
    const x = e.a === 0 || v === bute ? (v === bute && e.a !== 0 ? debut : Infinity) : debut + (bute - v) / e.a;
    if (x > debut) r.push({ de: debut, jusqua: Math.min(fin, x), a: e.a, b: net(v - e.a * debut) });
    if (x < fin) {
      r.push({ de: Math.max(debut, x), jusqua: fin, a: 0, b: bute });
      v = bute;
    } else v = net(v + e.a * (fin - debut));
    debut = fin;
  }
  return r.map((k) => ({ ...k, de: net(k.de), jusqua: net(k.jusqua) }));
}
export const valeurEn = (l: Morceau[], x: number) => {
  const k = l.find((p) => x <= p.jusqua) ?? l[l.length - 1];
  return net(k.a * x + k.b);
};
export const volume = (m: Chateau, x = m.t) => valeurEn(morceaux(m), x);
export const coefficient = (m: Chateau) => (morceaux(m).find((p) => m.t < p.jusqua) ?? morceaux(m).at(-1)!).a;
export const sature = (m: Chateau) => {
  const [a, b] = [morceaux(m), morceauxLibres(m)];
  return a.length !== b.length;
};
export const prix = (i: number, x: number) => TARIFS[i].a * x + TARIFS[i].b;

const ajoute = (m: Chateau, ...k: string[]) => [...m.resolues, ...k.filter((x) => !m.resolues.includes(x))];
export const changerMode = (m: Chateau, mode: Mode): Chateau => chateauDepart(mode, m);
export const regler = (m: Chateau, k: 'pompe' | 'conso' | 'depart', v: number): Chateau => ({ ...m, [k]: borne(Math.round(v * 2) / 2, 0, k === 'depart' ? CUVE : 8), releves: [] });
export function allerA(m: Chateau, t: number): Chateau {
  const r = { ...m, t: borne(Math.round(t * 4) / 4, 0, DUREE) };
  const c = m.mode === 'simple' && r.t > 0 ? morceauxLibres(m)[0].a : 0;
  const cle = c > 0 ? 'monte' : c < 0 ? 'descend' : '';
  return { ...r, resolues: ajoute(m, ...(cle ? [cle] : []), ...(m.mode === 'simple' && sature(m) && volume(r) === (c > 0 ? CUVE : 0) ? ['sature'] : []), ...(m.mode === 'journee' && r.t === DUREE ? ['journee'] : [])) };
}
export function relever(m: Chateau): Chateau {
  if (m.releves.some(([x]) => x === m.t)) return m;
  const releves = [...m.releves, [m.t, volume(m)] as [number, number]].slice(-8);
  return { ...m, releves, resolues: ajoute(m, `releve:${m.mode}`, ...(m.mode === 'mystere' && releves.length > 1 ? ['deux-releves'] : [])) };
}
export const changerMystere = (m: Chateau, i: number): Chateau => ({ ...chateauDepart('mystere', m), mystere: borne(i, 0, MYSTERES.length - 1) });
export function reglerEtape(m: Chateau, i: number, patch: Partial<Etape>): Chateau {
  const etapes = m.etapes.map((e, k) => (k === i ? { ...e, ...patch } : { ...e }));
  etapes.forEach((e, k) => {
    e.pompe = borne(Math.round(e.pompe * 2) / 2, 0, 8);
    e.conso = borne(Math.round(e.conso * 2) / 2, 0, 8);
    e.jusqua = k === 2 ? DUREE : borne(Math.round(e.jusqua), k + 1 + (k ? etapes[0].jusqua - 1 : 0), k ? DUREE - 1 : DUREE - 2);
  });
  return { ...m, etapes, releves: [] };
}
export const acheter = (m: Chateau, v: number): Chateau => ({ ...m, achat: borne(Math.round(v), 0, 20) });

export type Question = 'image' | 'antecedent' | 'droite' | 'morceau1' | 'morceau2' | 'egalite';
/** Valeurs attendues : un nombre, ou le couple [a, b] d'une expression a·x + b. */
export function attendu(m: Chateau, q: Question): number[] | null {
  if (q === 'image') return [volume(m, 5)];
  if (q === 'antecedent') {
    const k = morceauxLibres(m)[0];
    const x = k.a ? (42 - k.b) / k.a : NaN;
    return x >= 0 && x <= DUREE ? [x] : null;
  }
  if (q === 'droite') return m.mode === 'mystere' ? [MYSTERES[m.mystere].a, MYSTERES[m.mystere].b] : null;
  if (q === 'egalite') return [(TARIFS[0].b - TARIFS[1].b) / (TARIFS[1].a - TARIFS[0].a)];
  const k = morceauxLibres(m)[q === 'morceau1' ? 1 : 2];
  return m.mode === 'journee' && k ? [k.a, k.b] : null;
}
export const juste = (m: Chateau, q: Question, v: number[]) => {
  const a = attendu(m, q);
  return !!a && a.length === v.length && a.every((x, i) => Math.abs(x - v[i]) < 0.051);
};
export const repondre = (m: Chateau, q: Question, v: number[]): Chateau => (juste(m, q, v) ? { ...m, resolues: ajoute(m, q === 'droite' ? `droite:${m.mystere}` : q) } : m);
/** Défi « programme » : jamais plein, jamais sous 10 m³, 40 m³ à la fin. */
export function programme(m: Chateau) {
  const l = morceauxLibres(m);
  const v = [m.depart, ...l.map((k) => net(k.a * k.jusqua + k.b))];
  return { min: Math.min(...v), max: Math.max(...v), fin: v[v.length - 1], ok: m.mode === 'journee' && Math.min(...v) >= 10 && Math.max(...v) < CUVE && v[v.length - 1] === 40 };
}

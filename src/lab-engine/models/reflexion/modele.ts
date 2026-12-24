/**
 * Réflexion et réfraction : disque gradué (miroir, demi-cylindres), image dans une vitre et pièce
 * cachée au fond d'une bassine. Réfraction : n₁ sin i = n₂ sin r (loi détaillée au lycée).
 */
export const VERSION_MODELE_REFLEXION = '1.0.0';
export type Poste = 'miroir' | 'image' | 'bloc' | 'piece';
export type Bloc = 'eau' | 'plexiglas' | 'verre' | 'mystere';
const RAD = Math.PI / 180;
export const BLOCS: { id: Bloc; nom: string; n: number }[] = [
  { id: 'eau', nom: 'eau', n: 1.33 },
  { id: 'plexiglas', nom: 'plexiglas', n: 1.49 },
  { id: 'verre', nom: 'verre flint', n: 1.62 },
  { id: 'mystere', nom: 'bloc mystère', n: 1.62 },
];
export const blocDe = (id: Bloc) => BLOCS.find((b) => b.id === id) as (typeof BLOCS)[number];
export const I_MAX = 85;
/** Vitre et bougies (cm). */
export const D_MIN = 10;
export const D_MAX = 45;
/** Bassine (cm) : bord du côté de l'œil, pièce, œil. L'axe x va vers l'œil, y = 0 au fond. */
export const BASSINE = { r: 14, h: 12, piece: 2.5, oeil: [50, 40] as [number, number], eauMax: 10 };

export interface NoteReflexion {
  i: number;
  r: number;
}
export interface NoteRefraction {
  bloc: Bloc;
  sens: 'entre' | 'sort';
  i: number;
  /** null : réflexion totale */
  r: number | null;
}
export interface Reflexion {
  poste: Poste;
  /** angle d'incidence (°), depuis la normale */
  i: number;
  notesM: NoteReflexion[];
  loi: 'egal' | 'double' | 'droit' | null;
  /** distances de la bougie allumée et de la bougie témoin à la vitre (cm) */
  d: number;
  t: number;
  glace: 'vitre' | 'miroir';
  notesI: { d: number; t: number; juste: boolean }[];
  bloc: Bloc;
  sens: 'entre' | 'sort';
  notesR: NoteRefraction[];
  mystere: Bloc | null;
  /** hauteur d'eau dans la bassine (cm) */
  eau: number;
  notesP: { eau: number; visible: boolean }[];
}
export const reflexionDepart = (p: Partial<Reflexion> = {}): Reflexion => ({
  poste: 'miroir',
  i: 30,
  notesM: [],
  loi: null,
  d: 20,
  t: 35,
  glace: 'vitre',
  notesI: [],
  bloc: 'eau',
  sens: 'entre',
  notesR: [],
  mystere: null,
  eau: 0,
  notesP: [],
  ...p,
});

/** Angle de réfraction (°) ; null si la lumière est entièrement réfléchie. */
export function refracte(i: number, n1: number, n2: number): number | null {
  const s = (n1 * Math.sin(i * RAD)) / n2;
  return s > 1 ? null : Math.asin(s) / RAD;
}
export function rayonBloc(m: Pick<Reflexion, 'i' | 'bloc' | 'sens'>): { r: number | null; reflet: number } {
  const n = blocDe(m.bloc).n;
  const [n1, n2] = m.sens === 'entre' ? [1, n] : [n, 1];
  const r = refracte(m.i, n1, n2);
  if (r === null) return { r, reflet: 1 };
  const [a, b] = [Math.cos(m.i * RAD), Math.cos(r * RAD)];
  // part de lumière réfléchie, moyenne des deux polarisations
  return { r, reflet: (((n1 * a - n2 * b) / (n1 * a + n2 * b)) ** 2 + ((n1 * b - n2 * a) / (n1 * b + n2 * a)) ** 2) / 2 };
}
/** Lecture au degré près sur le disque gradué. */
export const lu = (r: number | null) => (r === null ? null : Math.round(r));

/**
 * Lumière allant du point immergé (x, profondeur p sous la surface) à l'œil : abscisse S du point de
 * sortie, comptée depuis le pied de l'œil. D : distance horizontale, H : hauteur de l'œil sur l'eau.
 */
export function sortie(D: number, H: number, p: number, n = 1.33): number {
  let [a, b] = [0, D];
  for (let k = 0; k < 50; k++) {
    const x = (a + b) / 2;
    if (x / Math.hypot(x, H) < (n * (D - x)) / Math.hypot(D - x, p)) a = x;
    else b = x;
  }
  return (a + b) / 2;
}
export interface VuePiece {
  visible: boolean;
  /** point où la lumière quitte l'eau (ou point du trajet au-dessus du bord sans eau) */
  sortie: [number, number];
  /** position apparente de la pièce */
  image: [number, number];
}
export function vuePiece(eau: number): VuePiece {
  const { r, h, piece, oeil } = BASSINE;
  const D = oeil[0] - piece;
  const S: [number, number] = eau > 0 ? [oeil[0] - sortie(D, oeil[1] - eau, eau), eau] : [piece, 0];
  // hauteur du rayon au-dessus du bord de la bassine
  const y = S[1] + ((oeil[1] - S[1]) * (r - S[0])) / (oeil[0] - S[0]);
  const u = Math.hypot(oeil[0] - S[0], oeil[1] - S[1]);
  const l = eau > 0 ? Math.hypot(S[0] - piece, eau) / 1.33 : 0;
  return { visible: y > h, sortie: S, image: [S[0] - ((oeil[0] - S[0]) / u) * l, S[1] - ((oeil[1] - S[1]) / u) * l] };
}

const sans = <T>(l: T[], f: (x: T) => boolean) => l.filter((x) => !f(x));
export function noter(m: Reflexion): Reflexion {
  if (m.poste === 'miroir') return { ...m, notesM: [...sans(m.notesM, (x) => x.i === m.i), { i: m.i, r: m.i }].sort((a, b) => a.i - b.i) };
  if (m.poste === 'image') return { ...m, notesI: [...sans(m.notesI, (x) => x.d === m.d), { d: m.d, t: m.t, juste: m.d === m.t }] };
  if (m.poste === 'piece') return { ...m, notesP: [...sans(m.notesP, (x) => x.eau === m.eau), { eau: m.eau, visible: vuePiece(m.eau).visible }].sort((a, b) => a.eau - b.eau) };
  const n: NoteRefraction = { bloc: m.bloc, sens: m.sens, i: m.i, r: lu(rayonBloc(m).r) };
  return { ...m, notesR: [...sans(m.notesR, (x) => x.bloc === n.bloc && x.sens === n.sens && x.i === n.i), n].sort((a, b) => a.i - b.i) };
}

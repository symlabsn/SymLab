/**
 * Théorème de Thalès sur le terrain. Trois chantiers :
 * - ombre : un jalon MN de 1,5 m placé dans l'ombre d'un objet AB ; les ombres ont la même extrémité O
 *   quand OM = k × MN, où k est le rapport longueur d'ombre / hauteur à cette heure ;
 * - fleuve : configuration « papillon » O entre A et E, pour une largeur inaccessible ;
 * - étal : réciproque, le plateau est parallèle au sol si OA/OB = OC/OE.
 */
export const VERSION_MODELE_THALES = '1.0.0';
export type Mode = 'ombre' | 'fleuve' | 'etal';
export type ObjetId = 'ronier' | 'antenne' | 'minaret';
export const JALON = 1.5;
export const OBJETS: Record<ObjetId, { nom: string; h: number }> = {
  ronier: { nom: 'le rônier', h: 9 },
  antenne: { nom: 'l’antenne', h: 12 },
  minaret: { nom: 'le minaret', h: 15 },
};
/** Heure → longueur de l'ombre d'un objet de 1 m (valeurs choisies pour l'activité). */
export const HEURES: Record<string, { nom: string; k: number }> = {
  h9: { nom: '9 h', k: 1.2 },
  h10: { nom: '10 h', k: 0.8 },
  h11: { nom: '11 h', k: 0.6 },
};
export const LARGEUR = 24;
/** Étal pliant, en cm : les deux pieds se croisent en O ; C se règle dans un des crans. */
export const ETAL = { OA: 60, OB: 72, OE: 60, BE: 66 };
export const CRANS = [35, 40, 45, 50, 55, 60];
export interface Thales {
  mode: Mode;
  objet: ObjetId;
  heure: string;
  /** distance du jalon à l'objet (m) */
  jalon: number;
  ob: number;
  od: number;
  de: number;
  oc: number;
  metre: boolean;
  resolues: string[];
}
export const thalesDepart = (mode: Mode = 'ombre', m?: Partial<Thales>): Thales => ({ mode, objet: m?.objet ?? 'ronier', heure: m?.heure ?? 'h9', jalon: 3, ob: 12, od: 4, de: 5, oc: 40, metre: false, resolues: m?.resolues ?? [] });

const net = (v: number, p = 2) => Math.round(v * 10 ** p) / 10 ** p;
const borne = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const rapportOmbre = (m: Thales) => HEURES[m.heure].k;
export function ombre(m: Thales) {
  const k = rapportOmbre(m);
  const OA = net(OBJETS[m.objet].h * k);
  const OM = net(OA - m.jalon); // distance du jalon au bout de l'ombre de l'objet
  const ombreJalon = net(JALON * k);
  return { OA, OM, ombreJalon, AB: OBJETS[m.objet].h, ecart: net(OM - ombreJalon), aligne: Math.abs(OM - ombreJalon) < 0.051 };
}
export function fleuve(m: Thales) {
  const juste = (LARGEUR * m.od) / m.ob;
  // Point visé sur l'autre rive par la ligne E–O : abscisse par rapport à A.
  return { juste, ecart: net(m.ob - (LARGEUR * m.od) / m.de), aligne: Math.abs(m.de - juste) < 0.051 };
}
export function etal(m: Thales) {
  const { OA, OB, OE, BE } = ETAL;
  const cos = (OB * OB + OE * OE - BE * BE) / (2 * OB * OE);
  // O à l'origine ; B en bas à gauche, E en bas à droite, sol horizontal.
  const xB = -(BE * BE + OB * OB - OE * OE) / (2 * BE);
  const y = -Math.sqrt(OB * OB - xB * xB);
  const B = [xB, y];
  const E = [xB + BE, y];
  const A = [(-B[0] * OA) / OB, (-B[1] * OA) / OB];
  const C = [(-E[0] * m.oc) / OE, (-E[1] * m.oc) / OE];
  const pente = (Math.atan2(A[1] - C[1], A[0] - C[0]) * 180) / Math.PI;
  return { A, B, C, E, cos, pente: net(pente, 1), r1: OA / OB, r2: m.oc / OE, AC: Math.hypot(A[0] - C[0], A[1] - C[1]), parallele: Math.abs(OA / OB - m.oc / OE) < 1e-9 };
}
const ajoute = (m: Thales, ...k: string[]) => [...m.resolues, ...k.filter((x) => !m.resolues.includes(x))];
/** Note les alignements obtenus. */
function noter(m: Thales): Thales {
  if (m.mode === 'ombre' && ombre(m).aligne) return { ...m, resolues: ajoute(m, `aligne:${m.objet}`) };
  if (m.mode === 'fleuve' && fleuve(m).aligne) return { ...m, resolues: ajoute(m, `aligne:fleuve:${m.ob}`) };
  if (m.mode === 'etal') return { ...m, resolues: ajoute(m, etal(m).parallele ? 'parallele' : 'penche') };
  return m;
}
export const changerMode = (m: Thales, mode: Mode): Thales => thalesDepart(mode, m);
export const changerObjet = (m: Thales, objet: ObjetId): Thales => ({ ...m, objet, jalon: 3, metre: false });
export const changerHeure = (m: Thales, heure: string): Thales => ({ ...m, heure, jalon: 3, metre: false });
export const placerJalon = (m: Thales, d: number): Thales => noter({ ...m, jalon: net(borne(Math.round(d * 20) / 20, 1.5, ombre(m).OA - 0.3)) });
export const placerPiquet = (m: Thales, k: 'ob' | 'od' | 'de', v: number): Thales => noter({ ...m, [k]: k === 'de' ? net(borne(Math.round(v * 10) / 10, 2, 16)) : borne(Math.round(v), k === 'ob' ? 6 : 2, k === 'ob' ? 16 : 6) });
export const changerCran = (m: Thales, oc: number): Thales => noter({ ...m, oc });
export const tendreMetre = (m: Thales): Thales => ({ ...m, metre: !m.metre });

export type Question = 'hauteur' | 'largeur' | 'cran' | 'aires';
export function attendu(m: Thales, q: Question) {
  if (q === 'hauteur') return OBJETS[m.objet].h;
  if (q === 'largeur') return LARGEUR;
  if (q === 'cran') return (ETAL.OA * ETAL.OE) / ETAL.OB;
  return (OBJETS[m.objet].h / JALON) ** 2;
}
/** Une grandeur ne peut être calculée que si la configuration de Thalès est réalisée. */
export const pret = (m: Thales, q: Question) => (q === 'hauteur' || q === 'aires' ? m.mode === 'ombre' && ombre(m).aligne : q === 'largeur' ? m.mode === 'fleuve' && fleuve(m).aligne : m.mode === 'etal');
export const juste = (m: Thales, q: Question, v: number) => Math.abs(v - attendu(m, q)) < 0.051;
export const repondre = (m: Thales, q: Question, v: number): Thales => (pret(m, q) && juste(m, q, v) ? { ...m, resolues: ajoute(m, q === 'hauteur' ? `hauteur:${m.objet}` : q === 'aires' ? `aires:${m.objet}` : q === 'largeur' ? `largeur:${m.ob}` : 'cran') } : m);

/**
 * Modèle « forces et équilibre » : objet suspendu ou posé, plaque légère tirée par deux fils, armoire que
 * l'on pousse, deux objets en interaction. Forces en newtons, g arrondi à 10 N/kg, longueurs en cm.
 */
export const VERSION_MODELE_FORCES = '1.0.0';
export const G = 10;
export type Poste = 'suspendre' | 'plaque' | 'pousser' | 'aimants';
export type IdObjet = 'pasteque' | 'riz' | 'marmite' | 'pierre';
export type Trou = 'haut' | 'milieu' | 'bas';
export type Cote = 'gauche' | 'droite';
export type Surface = 'carrelage' | 'ciment' | 'sable';
export type Sens = 'horizontale' | 'haut' | 'bas';
export type Couple = 'bille' | 'opposes' | 'identiques' | 'ressort';

export const OBJETS: Record<IdObjet, { nom: string; m: number }> = {
  pasteque: { nom: 'Pastèque', m: 3 },
  riz: { nom: 'Sac de riz', m: 4 },
  marmite: { nom: 'Marmite', m: 2 },
  pierre: { nom: 'Pierre mystère', m: 2.6 },
};
export const CALIBRE = 50;
export interface Forces {
  poste: Poste;
  objet: IdObjet;
  /** Traction demandée : au-delà du poids, l'objet monte. */
  traction: number;
  trous: Record<Cote, Trou>;
  masses: Record<Cote, number>;
  /** Hauteur de la poulie droite par rapport à la gauche (cm). */
  poulie: number;
  lachee: boolean;
  charge: number;
  surface: Surface;
  force: number;
  hauteur: number;
  sens: Sens;
  couple: Couple;
  distance: number;
  resolues: string[];
}
export const forcesDepart = (poste: Poste = 'suspendre', patch: Partial<Forces> = {}): Forces => ({
  poste, objet: 'pasteque', traction: 10, trous: { gauche: 'haut', droite: 'bas' }, masses: { gauche: 100, droite: 100 }, poulie: 0, lachee: false,
  charge: 0, surface: 'carrelage', force: 0, hauteur: 80, sens: 'horizontale', couple: 'bille', distance: 6, resolues: [], ...patch,
});
const arr = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const borner = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/* ---------- Objet suspendu ou posé ---------- */
export const poids = (m: Pick<Forces, 'objet'>) => OBJETS[m.objet].m * G;
/** P : poids ; T : tension lue sur le dynamomètre ; R : réaction du plateau de la balance. */
export function appui(m: Pick<Forces, 'objet' | 'traction'>) {
  const P = poids(m);
  const T = Math.min(m.traction, P);
  return { P, T, R: arr(P - T), leve: Math.max(0, m.traction - P) };
}

/* ---------- Plaque tirée par deux fils ---------- */
type P2 = [number, number];
/** Trous dans la plaque au repos : centre (0, 0), en cm. */
export const TROUS: Record<Trou, number> = { haut: 10, milieu: 0, bas: -10 };
export const DEMI = 16;
export const POULIES = 56;
export const trou = (m: Pick<Forces, 'trous'>, c: Cote): P2 => [c === 'gauche' ? -DEMI : DEMI, TROUS[m.trous[c]]];
export const poulie = (m: Pick<Forces, 'poulie'>, c: Cote): P2 => [c === 'gauche' ? -POULIES : POULIES, c === 'gauche' ? -m.poulie / 2 : m.poulie / 2];
export const tension = (m: Pick<Forces, 'masses'>, c: Cote) => arr((m.masses[c] * G) / 1000);
/** Position (centre et angle) de la plaque : tenue à la main, ou celle où elle finit une fois lâchée. */
export function pose(m: Forces): { x: number; y: number; a: number; bloquee: boolean } {
  if (!m.lachee) return { x: 0, y: 0, a: 0, bloquee: false };
  const [A, B] = [trou(m, 'gauche'), trou(m, 'droite')];
  const [G1, D1] = [poulie(m, 'gauche'), poulie(m, 'droite')];
  const droite = Math.atan2(D1[1] - G1[1], D1[0] - G1[0]);
  const a = droite - Math.atan2(B[1] - A[1], B[0] - A[0]);
  const ecart = m.masses.droite - m.masses.gauche;
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  // Milieu de AB sur la droite des poulies : au centre, ou contre la poulie du côté le plus chargé.
  const s = ecart === 0 ? 0 : Math.sign(ecart) * (POULIES / Math.cos(droite) - L / 2 - 5);
  const mil: P2 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  const [c, si] = [Math.cos(a), Math.sin(a)];
  return { x: s * Math.cos(droite) - (mil[0] * c - mil[1] * si), y: s * Math.sin(droite) - (mil[0] * si + mil[1] * c), a, bloquee: ecart !== 0 };
}
export const place = (p: { x: number; y: number; a: number }, q: P2): P2 => [p.x + q[0] * Math.cos(p.a) - q[1] * Math.sin(p.a), p.y + q[0] * Math.sin(p.a) + q[1] * Math.cos(p.a)];
/** Les deux forces ont-elles la même droite d'action (à 1° près) ? */
export function alignees(m: Forces): boolean {
  const p = pose(m);
  const [A, B] = [place(p, trou(m, 'gauche')), place(p, trou(m, 'droite'))];
  const [g, d] = [poulie(m, 'gauche'), poulie(m, 'droite')];
  const angle = (u: P2, v: P2) => Math.atan2(v[1] - u[1], v[0] - u[0]);
  const r = angle(A, B);
  const e = (x: number) => Math.abs(Math.atan2(Math.sin(x - r), Math.cos(x - r)));
  return e(angle(g, A)) < 0.0175 && e(angle(B, d)) < 0.0175;
}
export const equilibre = (m: Forces) => m.lachee && m.masses.gauche === m.masses.droite;

/* ---------- Armoire que l'on pousse ---------- */
export const ARMOIRE = { masse: 40, l: 90, h: 190 };
/** Coefficient de frottement bois / sol, le même au départ et pendant le glissement. */
export const FROTTEMENT: Record<Surface, number> = { carrelage: 0.3, ciment: 0.5, sable: 0.7 };
const INCLINAISON: Record<Sens, number> = { horizontale: 0, haut: 30, bas: -30 };
export const FORCE_MAX = 500;
export function pousser(m: Pick<Forces, 'charge' | 'surface' | 'force' | 'hauteur' | 'sens'>) {
  const P = (ARMOIRE.masse + m.charge) * G;
  const mu = FROTTEMENT[m.surface];
  const a = (INCLINAISON[m.sens] * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  // Seuil de glissement : F cos a = µ (P − F sin a) ; seuil de basculement autour de l'arête avant.
  const glisse = (mu * P) / (c + mu * s);
  const moment = m.hauteur * c + ARMOIRE.l * s;
  const bascule = moment > 0 ? (P * ARMOIRE.l) / 2 / moment : Infinity;
  const etat = m.force < Math.min(glisse, bascule) - 1e-9 || m.force === 0 ? 'repos' : bascule < glisse ? 'bascule' : 'glisse';
  const R = P - m.force * s;
  return { P, R: arr(R, 1), f: arr(etat === 'glisse' ? mu * R : m.force * c, 1), glisse, bascule, etat: etat as 'repos' | 'glisse' | 'bascule', fx: m.force * c, fy: m.force * s, angle: INCLINAISON[m.sens] };
}

/* ---------- Deux objets en interaction ---------- */
export const COUPLES: Record<Couple, { nom: string; contact: boolean; sens: 1 | -1 }> = {
  bille: { nom: 'Aimant et bille d’acier', contact: false, sens: 1 },
  opposes: { nom: 'Aimants, pôles différents face à face', contact: false, sens: 1 },
  identiques: { nom: 'Aimants, pôles identiques face à face', contact: false, sens: -1 },
  ressort: { nom: 'Ressort serré entre les chariots', contact: true, sens: -1 },
};
/** Valeur commune des deux forces (N) pour une distance en cm. Lois simplifiées, décroissantes. */
export function interaction(m: Pick<Forces, 'couple' | 'distance'>): number {
  const d = m.distance;
  if (m.couple === 'ressort') return arr(Math.max(0, 0.5 * (8 - d)));
  return arr(m.couple === 'bille' ? 4 / (1 + d / 2) ** 3 : 9 / (1 + d / 2.5) ** 3);
}

/* ---------- Gestes ---------- */
export const changerPoste = (m: Forces, poste: Poste): Forces => ({ ...m, poste });
export function regler(m: Forces, r: Partial<Forces>): Forces {
  const n = { ...m, ...r };
  // Changer un point d'attache ou une poulie se fait plaque tenue ; changer une masse la laisse libre.
  const tenue = 'trous' in r || 'poulie' in r;
  return { ...n, lachee: tenue ? false : n.lachee, traction: borner(Math.round(n.traction), 0, CALIBRE), poulie: borner(Math.round(n.poulie), -30, 30), force: borner(Math.round(n.force / 10) * 10, 0, FORCE_MAX), hauteur: borner(Math.round(n.hauteur / 10) * 10, 20, 180), charge: borner(n.charge, 0, 40), distance: borner(Math.round(n.distance * 2) / 2, 1, 10) };
}
export const percer = (m: Forces, c: Cote, t: Trou): Forces => regler(m, { trous: { ...m.trous, [c]: t } });
export const charger = (m: Forces, c: Cote, g: number): Forces => regler(m, { masses: { ...m.masses, [c]: borner(Math.round(g / 50) * 50, 50, 300) } });

/**
 * Modèle « projection orthogonale » (Maths 4e, G6). Plan vertical d'un chantier, en mètres : le
 * soleil au zénith projette une échelle sur le sol, une corde tendue donne le pied de la
 * perpendiculaire sur une rampe, un mur quadrillé sert de repère.
 */
import { angleEn, auPas, borner, dist, milieu, plus, pt, scal, moins, type P } from '../commun/plan';

export const VERSION_MODELE_PROJECTION = '1.0.0';
export type PosteP = 'point' | 'segment' | 'milieu' | 'repere' | 'ombre' | 'quart' | 'symetrique';
export const POSTES_P: [PosteP, string][] = [
  ['point', 'La corde et la rampe'],
  ['segment', 'L’ombre de l’échelle à midi'],
  ['milieu', 'L’ombre du milieu'],
  ['repere', 'Le mur quadrillé'],
  ['ombre', 'Une ombre de 3 m'],
  ['quart', 'La lanterne au quart'],
  ['symetrique', 'L’autre bout de la guirlande'],
];
export const CADRE_P = [-6.8, -1.1, 6.8, 7.6];
export const ZONE_P = [-5.4, 0.5, 5.4, 6.2];
/** Rampe : départ et direction unitaire (pente de 5 pour 12). */
export const RAMPE = { p: pt(-5.5, 0.3), u: pt(12 / 13, 5 / 13), l: 11.9 };
/** Longueur de l’échelle selon la situation. */
export const PERCHE: Partial<Record<PosteP, number>> = { segment: 5, milieu: 6, ombre: 5, quart: 8 };
/** Mur quadrillé : bouts de la guirlande. */
export const MUR = { repere: { a: pt(-4, 1), b: pt(2, 4) }, symetrique: { a: pt(-5, 4.5), m: pt(-1, 3) } };
export type Heure = 'midi' | 'matin';
/** Décalage horizontal de l'ombre par mètre de hauteur, le matin. */
export const PENTE_MATIN = 0.7;
export interface Projection {
  poste: PosteP;
  /** Bout A de l’échelle et inclinaison en degrés. */
  a: P;
  angle: number;
  /** Ombre placée par l'élève : abscisse sur le sol. */
  i: number;
  /** Lampe et position de l'anneau H sur la rampe. */
  m: P;
  h: number;
  heure: Heure;
  /** Bout B de la guirlande (défi). */
  b: P;
  releves: number[];
  verdict: { juste: boolean; choix: string } | null;
  resolues: string[];
}
const DEPART: Partial<Record<PosteP, Partial<Projection>>> = { segment: { a: pt(-3, 2), angle: 35 }, milieu: { a: pt(-3, 1.5), angle: 40, i: 2.5 }, ombre: { a: pt(-2, 1), angle: 20 }, quart: { a: pt(-3.5, 1), angle: 30, i: 0 }, symetrique: { b: pt(2, 4) } };
export const projectionDepart = (poste: PosteP = 'point', p: Partial<Projection> = {}): Projection => ({ poste, a: pt(-3, 2), angle: 35, i: 2.5, m: pt(-1.5, 5.4), h: 2.2, heure: 'midi', b: pt(2, 4), releves: [], verdict: null, resolues: [], ...DEPART[poste], ...p });
export const changer = (m: Projection, poste: PosteP): Projection => projectionDepart(poste, { resolues: m.resolues });
export const surMur = (m: Projection) => m.poste === 'repere' || m.poste === 'symetrique';

export const surRampe = (t: number): P => pt(RAMPE.p.x + RAMPE.u.x * t, RAMPE.p.y + RAMPE.u.y * t);
export const pointH = (m: Projection) => surRampe(m.h);
/** Abscisse sur la rampe du projeté orthogonal de la lampe. */
export const piedLampe = (m: Projection) => scal(moins(m.m, RAMPE.p), RAMPE.u);
export const perpendiculaire = (m: Projection) => Math.abs(m.h - piedLampe(m)) < 1e-6;
/** Point de la rampe à la verticale de la lampe (fil à plomb). */
export const sousLampe = (m: Projection) => surRampe((m.m.x - RAMPE.p.x) / RAMPE.u.x);

const cosd = (d: number) => (Math.abs(d % 180) === 90 ? 0 : Math.cos((d * Math.PI) / 180));
const sind = (d: number) => (d % 180 === 0 ? 0 : Math.sin((d * Math.PI) / 180));
export const boutB = (m: Projection): P => {
  const l = PERCHE[m.poste] ?? 0;
  return pt(m.a.x + l * cosd(m.angle), m.a.y + l * sind(m.angle));
};
/** Bouts du segment étudié : échelle ou guirlande. */
export function bouts(m: Projection): [P, P] {
  if (m.poste === 'repere') return [MUR.repere.a, MUR.repere.b];
  if (m.poste === 'symetrique') return [MUR.symetrique.a, m.b];
  return [m.a, boutB(m)];
}
export const ombreDe = (p: P, heure: Heure = 'midi') => pt(p.x + (heure === 'matin' ? PENTE_MATIN * p.y : 0), 0);
export const centre = (m: Projection) => milieu(...bouts(m));
/** Point de l’échelle dont on cherche l'ombre : le milieu, ou le quart à partir de A. */
export const lanterne = (m: Projection) => (m.poste === 'quart' ? milieu(m.a, centre(m)) : centre(m));
export const longueurOmbre = (m: Projection) => {
  const [a, b] = bouts(m);
  return Math.abs(b.x - a.x);
};
export type Cas = 'parallele' | 'perpendiculaire' | 'oblique';
export const cas = (m: Projection): Cas => (sind(m.angle) === 0 ? 'parallele' : cosd(m.angle) === 0 ? 'perpendiculaire' : 'oblique');

/** Garde toute l’échelle dans la zone, sans changer son inclinaison. */
function caler(m: Projection): Projection {
  const b = boutB(m);
  const dec = (p: number, q: number, min: number, max: number) => Math.max(0, min - Math.min(p, q)) - Math.max(0, Math.max(p, q) - max);
  return { ...m, a: pt(m.a.x + dec(m.a.x, b.x, ZONE_P[0], ZONE_P[2]), m.a.y + dec(m.a.y, b.y, ZONE_P[1], ZONE_P[3])) };
}
export function deplacer(m: Projection, id: string, x: number, y: number): Projection {
  const n = { ...m, verdict: null };
  if (m.poste === 'point') {
    const aimant = (t: number, k: Projection) => (Math.abs(t - piedLampe(k)) <= 0.08 ? piedLampe(k) : auPas(t, 0.1));
    if (id === 'M') {
      const p = borner(pt(auPas(x, 0.1), auPas(y, 0.1)), [-4, 0.5, 4.4, 6.2]);
      const bas = RAMPE.p.y + ((p.x - RAMPE.p.x) * RAMPE.u.y) / RAMPE.u.x + 1;
      return { ...n, m: pt(p.x, Math.max(p.y, Math.min(6.2, auPas(bas, 0.1)))) };
    }
    return id === 'H' ? { ...n, h: aimant(Math.min(RAMPE.l, Math.max(0, scal(moins(pt(x, y), RAMPE.p), RAMPE.u))), n) } : m;
  }
  if (m.poste === 'symetrique') return id === 'B' ? { ...n, b: borner(pt(auPas(x, 0.5), auPas(y, 0.5)), [-5.5, 0, 5.5, 6]) } : m;
  if (!PERCHE[m.poste]) return m;
  if (id === 'A') return caler({ ...n, a: borner(pt(auPas(x, 0.1), auPas(y, 0.1)), ZONE_P) });
  if (id === 'B') {
    const t = Math.round((Math.atan2(y - m.a.y, x - m.a.x) * 180) / Math.PI);
    const droit = [-180, -90, 0, 90, 180].find((d) => Math.abs(d - t) <= 3);
    return caler({ ...n, angle: droit === undefined ? t : droit === -180 ? 180 : droit });
  }
  if (id === 'I′' || id === 'L′') {
    const c = lanterne(m).x;
    return { ...n, i: Math.abs(x - c) <= 0.08 ? c : auPas(Math.min(5.5, Math.max(-5.5, x)), 0.1) };
  }
  return m;
}
const ajouter = (m: Projection, ...ids: string[]) => [...m.resolues, ...ids.filter((k) => !m.resolues.includes(k))];
export function verifier(m: Projection): Projection {
  const fin = (juste: boolean, choix: string, ids: string[] = [], releves = m.releves): Projection => ({ ...m, verdict: { juste, choix }, releves, resolues: juste ? ajouter(m, ...ids) : m.resolues });
  switch (m.poste) {
    case 'point':
      return fin(perpendiculaire(m), 'H', ['point']);
    case 'segment':
      return m.heure === 'midi' ? fin(true, cas(m), [cas(m)]) : fin(false, 'soleil incliné');
    case 'milieu': {
      const juste = m.heure === 'midi' && Math.abs(m.i - lanterne(m).x) < 1e-6;
      const releves = juste && m.releves.every((t) => Math.abs(t - m.angle) >= 10) ? [...m.releves, m.angle] : m.releves;
      return fin(juste, 'I′', releves.length >= 2 ? ['milieu'] : [], releves);
    }
    case 'ombre':
      return fin(Math.abs(longueurOmbre(m) - 3) <= 0.05, 'ombre', ['ombre']);
    case 'quart':
      return fin(Math.abs(m.i - lanterne(m).x) < 1e-6, 'L′', ['quart']);
    case 'symetrique':
      return fin(dist(centre(m), MUR.symetrique.m) < 1e-6, 'B', ['symetrique']);
    default:
      return m;
  }
}
/** Coordonnées du milieu de la guirlande, calculées par l'élève. */
export function repondre(m: Projection, x: number, y: number): Projection {
  if (m.poste !== 'repere') return m;
  const c = centre(m);
  const juste = Math.abs(x - c.x) < 1e-9 && Math.abs(y - c.y) < 1e-9;
  return { ...m, verdict: { juste, choix: `(${x} ; ${y})` }, resolues: juste ? ajouter(m, 'repere') : m.resolues };
}
export const angleH = (m: Projection) => angleEn(m.m, pointH(m), plus(pointH(m), RAMPE.u));

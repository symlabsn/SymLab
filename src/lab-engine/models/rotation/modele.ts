/**
 * Modèle « rotations et polygones réguliers » (Maths 4e, G7). Une place ronde, en mètres : un bras
 * tournant autour de O porte un pochoir ; on peint des motifs réguliers, on tend des cordes.
 */
import { borner, auPas, cap, dist, pt, tourner, type P } from '../commun/plan';

export const VERSION_MODELE_ROTATION = '1.0.0';
export type PosteR = 'image' | 'rosace' | 'polygone' | 'compas' | 'arc' | 'neuf' | 'centre' | 'angle140';
export const POSTES_R: [PosteR, string][] = [
  ['image', 'Le poisson qui tourne'],
  ['rosace', 'La rosace de la place'],
  ['polygone', 'Le polygone de cordes'],
  ['compas', 'Le rayon reporté'],
  ['arc', 'La guirlande du bord'],
  ['neuf', 'Neuf poissons'],
  ['centre', 'Le centre perdu'],
  ['angle140', 'Des angles de 140°'],
];
export const O = pt(0, 0);
/** Rayon de la place. */
export const RAYON = 4;
/** Distance de O au milieu du motif. */
export const OM = 2.8;
export const CADRE_R = [-6.4, -4.9, 6.4, 5.1];
/** Rotations demandées pour placer M′ : angle signé, positif dans le sens direct. */
export const CONSIGNES = [70, -120];
/** Position de M, en degrés. */
export const DEPART_M = 20;
/** Défi du centre perdu : rotation de 90° dans le sens direct autour de `c`. */
export const PERDU = { c: pt(-1, -1), a: pt(3, -2), b: pt(1, -3), deg: 90 };
export const PERDU_IMAGES: [P, P] = [tourner(PERDU.a, PERDU.c, 90), tourner(PERDU.b, PERDU.c, 90)];

export interface Rotation {
  poste: PosteR;
  consigne: number;
  /** M′ en coordonnées polaires : distance à O et direction en degrés. */
  mp: { r: number; deg: number };
  /** Angle du bras et nombre de motifs peints. */
  alpha: number;
  k: number;
  n: number;
  /** Ouverture de la corde et nombre de reports. */
  corde: number;
  reports: number;
  /** Direction de B sur le bord. */
  arc: number;
  o: P;
  releves: number[];
  verdict: { juste: boolean; choix: string } | null;
  resolues: string[];
}
export const rotationDepart = (poste: PosteR = 'image', p: Partial<Rotation> = {}): Rotation => ({ poste, consigne: 0, mp: { r: 1.8, deg: 60 }, alpha: 50, k: 1, n: poste === 'polygone' ? 5 : 6, corde: 3, reports: 0, arc: 135, o: pt(-2, 1), releves: [], verdict: null, resolues: [], ...p });
export const changer = (m: Rotation, poste: PosteR): Rotation => rotationDepart(poste, { resolues: m.resolues });
const ajouter = (m: Rotation, ...ids: string[]) => [...m.resolues, ...ids.filter((x) => !m.resolues.includes(x))];
export const polaire = (r: number, deg: number): P => tourner(pt(r, 0), O, deg);
export const surCercle = (deg: number) => polaire(RAYON, deg);
export const estRosace = (p: PosteR) => p === 'rosace' || p === 'neuf';
export const estPolygone = (p: PosteR) => p === 'polygone' || p === 'angle140';

const mod = (a: number) => ((a % 360) + 360) % 360;
/** Angle de M vers M′, compté dans le sens de la consigne. */
export const angleImage = (m: Rotation) => {
  const s = Math.sign(CONSIGNES[m.consigne]);
  return mod(s * (m.mp.deg - DEPART_M));
};
export const imageJuste = (m: Rotation) => Math.abs(m.mp.r - OM) < 1e-9 && angleImage(m) === Math.abs(CONSIGNES[m.consigne]);

/** La rosace se ferme quand un nombre entier de pas fait un tour complet. */
export const motifs = (alpha: number) => (360 % alpha === 0 ? 360 / alpha : null);
export const fermee = (m: Rotation) => motifs(m.alpha) !== null && m.k === motifs(m.alpha);
/** Le dernier motif a dépassé le premier : la rosace ne se fermera pas en un tour. */
export const depasse = (m: Rotation) => (m.k - 1) * m.alpha > 360 - m.alpha + 1e-9 && !fermee(m);

export const angleCentre = (n: number) => 360 / n;
export const angleInterieur = (n: number) => 180 - 360 / n;
export const sommets = (n: number): P[] => Array.from({ length: n }, (_, i) => surCercle(90 + (i * 360) / n));
export const cote = (n: number) => 2 * RAYON * Math.sin(Math.PI / n);

/** Angle au centre donné par une corde de longueur c. */
export const angleCorde = (c: number) => (2 * Math.asin(Math.min(1, c / (2 * RAYON))) * 180) / Math.PI;
export const pointsReport = (m: Rotation): P[] => Array.from({ length: m.reports + 1 }, (_, i) => surCercle(i * angleCorde(m.corde)));
/** Nombre de reports pour faire environ un tour, et écart signé au point de départ (m). */
export function tour(c: number) {
  const t = angleCorde(c);
  const n = Math.round(360 / t);
  const reste = n * t - 360;
  return { n, ecart: Math.sign(reste) * 2 * RAYON * Math.sin((Math.abs(reste) * Math.PI) / 360) };
}
export const longueurArc = (deg: number) => (Math.PI * RAYON * deg) / 180;

export function deplacer(m: Rotation, id: string, x: number, y: number): Rotation {
  const p = pt(x, y);
  const v = { ...m, verdict: null };
  if (id === 'M′' && m.poste === 'image') return { ...v, mp: { r: Math.min(5, Math.max(0.5, auPas(dist(O, p), 0.1))), deg: Math.round(cap(O, p)) % 360 } };
  if (id === 'B' && m.poste === 'arc') return { ...v, arc: Math.min(355, Math.max(10, Math.round(cap(O, p) / 5) * 5)) };
  if (id === 'O' && m.poste === 'centre') return { ...v, o: borner(pt(auPas(x, 0.5), auPas(y, 0.5)), [-4, -4, 4, 4]) };
  return m;
}
export const regler = (m: Rotation, k: 'alpha' | 'n' | 'corde', v: number): Rotation => ({ ...m, [k]: v, ...(k === 'alpha' ? { k: 1 } : k === 'corde' ? { reports: 0 } : {}), verdict: null });
const jugerRosace = (m: Rotation): Rotation => {
  if (fermee(m)) {
    const n = motifs(m.alpha)!;
    const releves = m.releves.includes(n) ? m.releves : [...m.releves, n];
    const ids = m.poste === 'neuf' ? (n === 9 ? ['neuf'] : []) : releves.length >= 2 ? ['rosace'] : [];
    return { ...m, releves, verdict: { juste: m.poste === 'rosace' || n === 9, choix: `${n} motifs` }, resolues: ajouter(m, ...ids) };
  }
  return depasse(m) ? { ...m, verdict: { juste: false, choix: `${m.k} motifs` } } : m;
};
/** Peint un motif de plus, ou tout un tour. */
export function peindre(m: Rotation, toutLeTour = false): Rotation {
  if (!estRosace(m.poste)) return m;
  let n = m.verdict ? { ...m, k: 1, verdict: null } : m;
  do n = jugerRosace({ ...n, k: n.k + 1 });
  while (toutLeTour && !n.verdict);
  return n;
}
export function reporter(m: Rotation): Rotation {
  if (m.poste !== 'compas') return m;
  const reports = m.verdict ? 1 : m.reports + 1;
  const { n, ecart } = tour(m.corde);
  if (reports < n) return { ...m, reports, verdict: null };
  const juste = Math.abs(ecart) < 1e-6;
  return { ...m, reports, verdict: { juste, choix: `${n} reports` }, resolues: juste ? ajouter(m, 'compas') : m.resolues };
}
export function verifier(m: Rotation): Rotation {
  if (m.poste === 'image') {
    const juste = imageJuste(m);
    const releves = juste && !m.releves.includes(m.consigne) ? [...m.releves, m.consigne] : m.releves;
    return { ...m, releves, verdict: { juste, choix: 'M′' }, resolues: releves.length >= 2 ? ajouter(m, 'image') : m.resolues };
  }
  if (m.poste === 'centre') {
    const juste = dist(m.o, PERDU.c) < 1e-9;
    return { ...m, verdict: { juste, choix: 'O' }, resolues: juste ? ajouter(m, 'centre') : m.resolues };
  }
  if (m.poste === 'angle140') {
    const juste = angleInterieur(m.n) === 140;
    return { ...m, verdict: { juste, choix: `${m.n} côtés` }, resolues: juste ? ajouter(m, 'angle140') : m.resolues };
  }
  return m;
}
/** Réponses calculées : angles du polygone, ou longueur de l'arc. */
export function repondre(m: Rotation, u: number, v = 0): Rotation {
  if (m.poste === 'polygone') {
    const juste = Math.abs(u - angleCentre(m.n)) <= 0.06 && Math.abs(v - angleInterieur(m.n)) <= 0.06;
    const releves = juste && !m.releves.includes(m.n) ? [...m.releves, m.n] : m.releves;
    return { ...m, releves, verdict: { juste, choix: `${u}° et ${v}°` }, resolues: releves.length >= 2 ? ajouter(m, 'polygone') : m.resolues };
  }
  if (m.poste === 'arc') {
    const juste = Math.abs(u - longueurArc(m.arc)) <= 0.05;
    return { ...m, verdict: { juste, choix: `${u} m` }, resolues: juste ? ajouter(m, 'arc') : m.resolues };
  }
  return m;
}

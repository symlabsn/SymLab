/**
 * Angles inscrits et angles au centre dans l'arène. A et B sont deux fanions sur le cercle, placés
 * de part et d'autre de l'axe vertical ; M est la caméra du bord, O celle du centre.
 * Les angles sont calculés à partir des coordonnées, jamais recopiés de la propriété.
 */
export const VERSION_MODELE_INSCRITS = '1.0.0';
export const RAYON = 5;
export type Point = [number, number];
export interface Enigme {
  arc: number;
  m: number;
  enonce: string;
  cherche: 'M' | 'O';
  donne: string;
}
export const ENIGMES: Enigme[] = [
  { arc: 110, m: 280, enonce: 'Dans le triangle isocèle AOB, l’angle OAB mesure 35°. Combien mesure l’angle inscrit AMB ?', cherche: 'M', donne: 'OAB = 35°' },
  { arc: 64, m: 235, enonce: 'L’angle inscrit AMB mesure 32°. Combien mesure l’angle au centre AOB ?', cherche: 'O', donne: 'AMB = 32°' },
  { arc: 140, m: 80, enonce: 'L’angle au centre AOB mesure 140° et M est sur le petit arc AB. Combien mesure l’angle AMB ?', cherche: 'M', donne: 'AOB = 140°' },
];
export interface Arene {
  mode: 'libre' | 'enigme';
  arc: number;
  /** position de M sur le cercle, en degrés (0 : à droite, 90 : en haut) */
  m: number;
  /** distance OM, en proportion du rayon : 1 sur le cercle */
  rho: number;
  masque: boolean;
  enigme: number;
  releves: { arc: number; m: number; angle: number }[];
  resolues: string[];
}
export const areneDepart = (mode: Arene['mode'] = 'libre', m?: Partial<Arene>): Arene =>
  mode === 'enigme' ? { mode, arc: ENIGMES[0].arc, m: ENIGMES[0].m, rho: 1, masque: true, enigme: 0, releves: [], resolues: m?.resolues ?? [] } : { mode, arc: 80, m: 270, rho: 1, masque: false, enigme: 0, releves: [], resolues: m?.resolues ?? [] };

const rad = (d: number) => (d * Math.PI) / 180;
export const sur = (d: number, rho = 1): Point => [RAYON * rho * Math.cos(rad(d)), RAYON * rho * Math.sin(rad(d))];
export const directionA = (m: Arene) => 90 + m.arc / 2;
export const directionB = (m: Arene) => 90 - m.arc / 2;
export function angleEntre(s: Point, p: Point, q: Point) {
  const [a, b] = [[p[0] - s[0], p[1] - s[1]], [q[0] - s[0], q[1] - s[1]]];
  return (Math.atan2(Math.abs(a[0] * b[1] - a[1] * b[0]), a[0] * b[0] + a[1] * b[1]) * 180) / Math.PI;
}
const net = (v: number) => Math.round(v * 10) / 10;
export const norme = (d: number) => ((d % 360) + 360) % 360;
/** M est-il sur l'arc AB qui contient le haut du cercle ? */
export const surArcHaut = (m: Arene) => {
  const e = Math.abs(norme(m.m - 90 + 180) - 180);
  return e < m.arc / 2;
};
export function mesures(m: Arene) {
  const [A, B, M] = [sur(directionA(m)), sur(directionB(m)), sur(m.m, m.rho)];
  const inscrit = net(angleEntre(M, A, B));
  // Angle au centre qui intercepte le même arc que AMB : arc « en face » de M.
  const centre = surArcHaut(m) ? 360 - m.arc : m.arc;
  return { A, B, M, inscrit, centre: net(centre), surCercle: Math.abs(m.rho - 1) < 0.005, haut: surArcHaut(m), oab: net(angleEntre(A, [0, 0], B)) };
}
const ajoute = (m: Arene, ...k: string[]) => [...m.resolues, ...k.filter((x) => !m.resolues.includes(x))];
/** Écarte M de A et de B : l'angle n'existe pas si deux points sont confondus. */
function ecarter(m: Arene): Arene {
  for (const d of [directionA(m), directionB(m)]) {
    const e = norme(m.m - d + 180) - 180;
    if (Math.abs(e) < 8) return { ...m, m: norme(d + (e < 0 ? -8 : 8)) };
  }
  return m;
}
export const tournerM = (m: Arene, d: number): Arene => ecarter({ ...m, m: norme(Math.round(d)) });
export function eloignerM(m: Arene, rho: number): Arene {
  const r = { ...m, rho: Math.min(1.5, Math.max(0.3, Math.round(rho * 20) / 20)) };
  const k = r.rho > 1 ? ['dehors'] : r.rho < 1 ? ['dedans'] : m.resolues.includes('dehors') || m.resolues.includes('dedans') ? ['rentre'] : [];
  return { ...r, resolues: ajoute(m, ...k) };
}
export const changerArc = (m: Arene, arc: number): Arene => {
  const r = ecarter({ ...m, arc: Math.min(320, Math.max(20, Math.round(arc))) });
  return r.arc === 180 && r.rho === 1 ? { ...r, resolues: ajoute(m, 'diametre') } : r;
};
export const masquer = (m: Arene, masque: boolean): Arene => ({ ...m, masque });
/** Relevé de l'angle inscrit : trois positions différentes sur le même arc montrent qu'il ne change pas. */
export function relever(m: Arene): Arene {
  const v = mesures(m);
  if (!v.surCercle) return m;
  const releves = [...m.releves.filter((r) => !(r.arc === m.arc && Math.abs(r.m - m.m) < 10)), { arc: m.arc, m: m.m, angle: v.inscrit }].slice(-6);
  const pareils = releves.filter((r) => r.arc === m.arc && r.angle === v.inscrit);
  return { ...m, releves, resolues: ajoute(m, ...(pareils.length >= 3 ? ['stable'] : []), ...(v.haut && v.inscrit > 90 ? ['petit-arc'] : [])) };
}
export const changerMode = (m: Arene, mode: Arene['mode']): Arene => areneDepart(mode, m);
export const choisirEnigme = (m: Arene, i: number): Arene => {
  const n = Math.min(ENIGMES.length - 1, Math.max(0, i));
  return { ...areneDepart('enigme', m), enigme: n, arc: ENIGMES[n].arc, m: ENIGMES[n].m, masque: !m.resolues.includes(`enigme:${n}`) };
};
export type Question = 'rapport' | 'inscrit' | 'enigme';
export function attendu(m: Arene, q: Question) {
  const v = mesures(m);
  if (q === 'rapport') return 2;
  if (q === 'inscrit') return v.inscrit;
  return ENIGMES[m.enigme].cherche === 'M' ? v.inscrit : v.centre;
}
export const juste = (m: Arene, q: Question, v: number) => Math.abs(v - attendu(m, q)) < 0.051;
export function repondre(m: Arene, q: Question, v: number): Arene {
  if (!juste(m, q, v)) return m;
  if (q === 'enigme') return { ...m, masque: false, resolues: ajoute(m, `enigme:${m.enigme}`) };
  if (q === 'inscrit') return { ...m, masque: false, resolues: m.masque && m.rho === 1 ? ajoute(m, 'prevu') : m.resolues };
  return { ...m, resolues: ajoute(m, 'rapport') };
}

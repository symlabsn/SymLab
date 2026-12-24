// Géométrie partagée par la scène 3D et la vue 2D : secteurs visés par les deux caméras.
import { RAYON, directionA, directionB, norme, sur } from '@/lab-engine/models/inscrits/modele';

/** Points de l'arc intercepté, de B vers A en passant par l'arc « en face » de M. */
export function arcVise(m, r, pas = 4) {
  const [a, b] = [directionA(m), directionB(m)];
  const [de, vers] = r.haut ? [a, b + 360] : [b, a];
  const n = Math.max(2, Math.round((vers - de) / pas));
  return Array.from({ length: n + 1 }, (_, i) => sur(de + ((vers - de) * i) / n));
}
/** Petit arc de marquage d'un angle de sommet S entre les directions de P et de Q. */
export function marque(S, P, Q, rayon, grand = false) {
  const a = (Math.atan2(P[1] - S[1], P[0] - S[0]) * 180) / Math.PI;
  let d = norme((Math.atan2(Q[1] - S[1], Q[0] - S[0]) * 180) / Math.PI - a);
  if (d > 180 !== grand) d -= 360;
  const n = Math.max(2, Math.round(Math.abs(d) / 5));
  const pts = Array.from({ length: n + 1 }, (_, i) => { const t = ((a + (d * i) / n) * Math.PI) / 180; return [S[0] + rayon * Math.cos(t), S[1] + rayon * Math.sin(t)]; });
  const t = ((a + d / 2) * Math.PI) / 180;
  return { pts, milieu: [S[0] + rayon * 1.7 * Math.cos(t), S[1] + rayon * 1.7 * Math.sin(t)], direction: t };
}
export { RAYON };

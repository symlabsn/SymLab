// Relief de la maquette « carrière » : 1 unité vaut 100 m à l'horizontale et 25 m à la verticale (hauteurs
// agrandies quatre fois). La face avant, à z = 0, coupe la carrière par le milieu.
import { CHAMPS, SITES, VILLAGE, site } from '@/lab-engine/models/carriere/modele';
import { clamp, fbm2, lisse } from '../svt3d/bruit';

export const [L, P, BAS] = [12.8, 5.2, -2.05];
/** Unités par mètre, à la verticale. */
export const KY = 0.04;
export const VX = VILLAGE.x / 100;
export const VZ = VILLAGE.z / 100;
export const CH = { x0: CHAMPS.x0 / 100, x1: CHAMPS.x1 / 100, z0: CHAMPS.z0 / 100 };
const suit = (cle) => (x) => {
  const l = [{ x: -6.4, v: { sterile: 2, nappe: 15 }[cle] }, ...SITES.map((s) => ({ x: s.x / 100, v: s[cle] })), { x: 6.4, v: { sterile: 6.5, nappe: 31 }[cle] }];
  const i = Math.max(1, l.findIndex((q) => x <= q.x));
  const [a, b] = [l[i - 1], l[i]];
  return a.v + (b.v - a.v) * lisse(a.x, b.x, x);
};
export const sterileEn = suit('sterile');
export const nappeEn = suit('nappe');
/** Marigot, au fond de la maquette. */
export const zMarigot = (x) => -4.45 + 0.16 * Math.sin(x * 0.9);
export const NIVEAU_MARIGOT = -0.13;
export const xSite = (id) => site(id).x / 100;
/** Bassin de décantation, tas de terre, concasseur et gravats, placés derrière la carrière. */
export const lieux = (id) => {
  const x = xSite(id);
  return { bassin: [x - 0.35, -3.25], terre: [x - 1.6, -2.75], concasseur: [x + 1.35, -2.75], gravats: [x + 0.55, -2.65], butte: x - 2.3 };
};
/** Terrain avant la carrière. */
export function base(x, z) {
  const d = Math.abs(z - zMarigot(x));
  const plat = 0.32 * lisse(2.2, 3.6, x) + 0.05 * fbm2(x * 0.7, z * 0.7) + 0.018 * fbm2(x * 3, z * 3);
  return plat * lisse(0.25, 1.1, d) - 0.24 * lisse(0.42, 0.08, d);
}
/** Trou à l'instant décrit par `v` : { x, demi, prof, comble, doux }. Renvoie [creusé, sol actuel] sous le terrain. */
export function trou(x, z, v) {
  const dx = Math.abs(x - v.x);
  const b = 0.03 * Math.sin(z * 5 + v.x) + 0.03 * Math.sin(x * 6);
  const e = v.demi - Math.max(dx, -z) + (v.demi > 0.3 ? b * (1 - v.doux) : 0);
  if (v.demi < 0.02 || e <= -0.02) return [0, 0];
  let creux = 0;
  for (let k = 0; k * 10 < v.prof; k++) creux += Math.min(10, v.prof - k * 10) * lisse(0, 0.05, e - k * Math.min(0.24, v.demi / 5));
  // Rampe des camions, le long du bord arrière.
  const zr = -v.demi + 0.24;
  if (v.demi > 0.7 && Math.abs(z - zr) < 0.11) creux = Math.min(creux, v.prof * clamp((v.x + v.demi - 0.12 - x) / Math.min(2.4, v.demi * 1.6)));
  const plein = v.prof * (1 - v.comble) * lisse(0, Math.max(0.1, Math.min(1.1, v.demi * 0.7)), e);
  return [creux, creux + (plein - creux) * v.doux];
}
/** Talus et tas : butte de protection, terre mise à part. */
export function ajout(x, z, v) {
  const l = v.lieux;
  let h = 0;
  if (v.butte > 0.01) h += 0.26 * v.butte * Math.exp(-(((x - l.butte) / 0.13) ** 2)) * lisse(-2.5, -2.2, z);
  const tas = (p, r, k) => k * Math.max(0, 1 - Math.hypot((x - p[0]) / r, (z - p[1]) / r) ** 1.6);
  if (v.terre > 0.01) h += tas(l.terre, 0.5, 0.36 * v.terre * (1 - v.doux));
  if (v.bassin > 0.01) h -= 0.17 * v.bassin * lisse(1, 0.72, Math.max(Math.abs(x - l.bassin[0]) / 0.5, Math.abs(z - l.bassin[1]) / 0.32));
  return h;
}
export const hauteur = (x, z, v) => base(x, z) + ajout(x, z, v) - trou(x, z, v)[1] * KY;
/** Niveau de la nappe sur la face coupée, abaissé autour de la carrière quand on pompe. */
export const nappeY = (x, v) => base(x, 0) - nappeEn(x) * KY - v.pompe * KY * Math.exp(-Math.max(0, Math.abs(x - v.x) - v.demi) / 9);

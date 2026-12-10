// Physique-chimie 4e : propagation rectiligne de la lumière (ombre, pénombre), réflexion
// sur un miroir plan et réfraction de l'air vers l'eau ou le verre. Les tailles d'ombre
// viennent des triangles semblables (rayons rectilignes) ; la réfraction suit la loi de
// Snell-Descartes (n₁ sin i = n₂ sin r), vue en détail au lycée.
import { arrondi } from '@/lib/maths/nombres';

const RAD = Math.PI / 180;

/**
 * Ombre d'un disque opaque de diamètre d, à la distance D1 d'une source de diamètre s
 * (s = 0 : source ponctuelle), sur un écran à la distance D2 de la source.
 * Diamètres de l'ombre (zone qui ne reçoit aucune lumière) et de la pénombre (zone éclairée
 * par une partie seulement de la source), en mêmes unités que d.
 */
export function ombre({ s = 0, d, D1, D2 }) {
  const k = D2 / D1;
  const etale = (s * (D2 - D1)) / D1;
  const centre = d * k;
  return { ombre: arrondi(Math.max(0, centre - etale), 3), penombre: arrondi(centre + etale, 3), sansOmbre: centre - etale <= 0 };
}

/** Loi de la réflexion : l'angle de réflexion est égal à l'angle d'incidence. */
export const reflexion = (i) => i;

/** Symétrique d'un point (x, y) par rapport au miroir horizontal y = 0 : son image. */
export const imageMiroir = ([x, y]) => [x, -y];

export const MILIEUX = {
  air: { nom: 'air', n: 1.0 },
  eau: { nom: 'eau', n: 1.33 },
  verre: { nom: 'verre', n: 1.5 },
};

/**
 * Angle de réfraction (degrés) d'un rayon passant du milieu 1 au milieu 2 avec l'angle
 * d'incidence i (degrés, mesuré par rapport à la normale). null : pas de rayon réfracté
 * (réflexion totale, possible seulement vers un milieu moins réfringent).
 */
export function refraction(i, n1 = MILIEUX.air.n, n2 = MILIEUX.eau.n) {
  const s = (n1 * Math.sin(i * RAD)) / n2;
  if (s > 1) return null;
  return arrondi(Math.asin(s) / RAD, 1);
}

/** Comportement de matériaux devant la lumière (pour trier). */
export const MATERIAUX_LUMIERE = {
  vitre: { nom: 'Vitre propre', type: 'transparent' },
  eauClaire: { nom: 'Eau claire', type: 'transparent' },
  calque: { nom: 'Papier calque', type: 'translucide' },
  verreDepoli: { nom: 'Verre dépoli', type: 'translucide' },
  carton: { nom: 'Carton', type: 'opaque' },
  bois: { nom: 'Planche de bois', type: 'opaque' },
};

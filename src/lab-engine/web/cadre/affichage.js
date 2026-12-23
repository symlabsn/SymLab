// Textes, couleurs et niveau d'eau partagés par la maquette 3D, le plan 2D et les panneaux.
import { REGLES } from '@/lab-engine/models/cadre/modele';

export const COULEUR_NIVEAU = { bon: '#2f9e55', moyen: '#ee9a1f', mauvais: '#d23b2f' };
const fr = (x) => String(x).replace('.', ',');
export function texteMesure(c, v) {
  if (c === 'proprete') return `${v} tas d’ordures`;
  if (c === 'eau') return v >= 1000 ? `eau potable à ${fr(v / 1000)} km` : `eau potable à ${v} m`;
  if (c === 'evacuation') return v === 0 ? 'zone basse à sec' : `${v} % de la zone basse sous l’eau`;
  if (c === 'vegetation') return `${v} arbres`;
  if (c === 'air') return `poussières et fumées : ${v} sur 100`;
  if (c === 'faune') return `${v} espèces d’oiseaux vues`;
  if (c === 'services') return `poste de santé à ${v} min`;
  return `${v} ${REGLES[c].unite}`;
}
/** Remplissage de la zone basse, de 0 à 1 ; en forêt, la mare suit les saisons et le canal la vide. */
export const CREUX_PLEIN = (lieu, e, b) => (lieu === 'foret' ? (e.actifs.includes('canal') ? 0.12 : 0.55 + Math.min(0.4, e.stock / 500)) : b.inonde / 100);

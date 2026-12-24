import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_INSCRITS, mesures, type Arene, type Point } from './modele';

export interface ResultatArene {
  A: Point;
  B: Point;
  M: Point;
  inscrit: number;
  centre: number;
  surCercle: boolean;
  haut: boolean;
  oab: number;
}
export interface MesureArene {
  arc: number;
  position: number;
  ou: string;
  inscrit: number | null;
  centre: number;
  texte: string;
}
export const moteurInscrits = definirMoteur<Arene, ResultatArene, MesureArene>({
  id: 'angle-inscrit',
  version: VERSION_MODELE_INSCRITS,
  calculer: (m) => mesures(m),
  mesurer(m, r) {
    const ou = r.surCercle ? (r.haut ? 'sur l’arc AB du haut' : 'sur l’arc AB du bas') : m.rho > 1 ? 'hors du cercle' : 'dans le cercle';
    return { arc: m.arc, position: m.m, ou, inscrit: m.masque ? null : r.inscrit, centre: r.centre, texte: `M ${ou} : AMB = ${m.masque ? '?' : `${fr(r.inscrit)}°`}, angle au centre de même arc ${fr(r.centre)}°` };
  },
});

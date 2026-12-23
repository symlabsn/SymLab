/** Moteur « prisme droit » : dimensions, patron, aires et volume relevés par l'élève. */
import type { MoteurSimulation } from '../../core/session';
import { nf } from '../figures/modele';
import * as P from './modele';

export interface ResultatPrisme extends P.Dimensions {
  diagnostics: never[];
}
export interface MesurePrisme extends P.Dimensions {
  base: P.Base;
  a: number;
  b: number;
  h: number;
  couches: number;
  patronOuvert: boolean;
  texte: string;
}
export const resoudrePrisme = (p: P.Prisme): ResultatPrisme => ({ ...P.dimensions(p), diagnostics: [] });

export const moteurPrisme: MoteurSimulation<P.Prisme, ResultatPrisme, MesurePrisme> = {
  id: 'prisme-droit',
  version: P.VERSION_MODELE_PRISME,
  resoudre: (montage) => ({ montage, resultat: resoudrePrisme(montage), evenements: [] }),
  mesurer: (p) => {
    const d = P.dimensions(p);
    return {
      ...d,
      base: p.base,
      a: p.a,
      b: p.b,
      h: p.h,
      couches: p.couches,
      patronOuvert: p.depliage === 1,
      texte: `base ${P.NOM_BASE[p.base]}, périmètre ${nf(d.perimetre)} cm, aire de la base ${nf(d.aireBase)} cm², hauteur ${nf(p.h)} cm ; aire latérale ${nf(d.aireLaterale)} cm², aire totale ${nf(d.aireTotale)} cm², volume ${nf(d.volume)} cm³`,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

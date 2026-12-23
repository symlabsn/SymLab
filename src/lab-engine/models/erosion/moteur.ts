/** Moteur « maquette d'érosion » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { BANDES, VERSION_MODELE_EROSION, texteCm, type Bande, type Maquette, type NomBande } from './modele';
import { NOM_EPOQUE, PAYSAGES, bilan, nombreTransformations, type BilanLieu, type Epoque } from './paysages';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatErosion {
  hauteurs: Record<NomBande, number>;
  averses: number;
  coupsDeVent: number;
  bassin: number;
  dune: number;
  diagnostics: Diagnostic[];
}
export interface MesureBande extends Bande {
  nom: NomBande;
  hauteur: number;
}
export interface MesureErosion {
  /** Ce qui est enregistré : la fiche d'un paysage, une comparaison ou les hauteurs du bac. */
  type: 'paysage' | 'comparaison' | 'bac';
  epoque: Epoque;
  bilans: BilanLieu[];
  averses: number;
  coupsDeVent: number;
  pluieForte: boolean;
  bandes: MesureBande[];
  bassin: number;
  dune: number;
  texte: string;
}

export const resoudreErosion = (m: Maquette): ResultatErosion => ({ hauteurs: m.hauteurs, averses: m.averses, coupsDeVent: m.coupsDeVent, bassin: m.bassin, dune: m.dune, diagnostics: [] });

export const moteurErosion: MoteurSimulation<Maquette, ResultatErosion, MesureErosion> = {
  id: 'maquette-erosion',
  version: VERSION_MODELE_EROSION,
  resoudre: (montage) => ({ montage, resultat: resoudreErosion(montage), evenements: [] }),
  mesurer: (m) => {
    const type = m.station === 'bac' ? 'bac' : m.station === 'comparer' ? 'comparaison' : 'paysage';
    const bilans = type === 'bac' ? [] : (type === 'comparaison' ? m.comparaison : [m.lieu]).map((l) => bilan(m, l));
    const fiches = bilans.map((b) => `${PAYSAGES[b.lieu].nom} : ${b.justes} élément(s) sur ${b.total}, ${b.transformations} transformation(s) sur ${nombreTransformations(b.lieu)}`).join(' ; ');
    const bandes = BANDES.map((b) => ({ nom: b, ...m.bandes[b], hauteur: m.hauteurs[b] }));
    return { type, epoque: m.epoque, bilans, averses: m.averses, coupsDeVent: m.coupsDeVent, pluieForte: m.pluieForte, bandes, bassin: m.bassin, dune: m.dune, texte: type !== 'bac' ? `${NOM_EPOQUE[m.epoque]}, ${fiches}` : `${m.averses} averse(s), ${m.coupsDeVent} coup(s) de vent : ${bandes.map((b) => `${b.nom} ${texteCm(b.hauteur)}`).join(', ')}` };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

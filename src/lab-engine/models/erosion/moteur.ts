/** Moteur « maquette d'érosion » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { BANDES, VERSION_MODELE_EROSION, texteCm, type Bande, type Maquette, type NomBande } from './modele';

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
    const bandes = BANDES.map((b) => ({ nom: b, ...m.bandes[b], hauteur: m.hauteurs[b] }));
    return { averses: m.averses, coupsDeVent: m.coupsDeVent, pluieForte: m.pluieForte, bandes, bassin: m.bassin, dune: m.dune, texte: `${m.averses} averse(s), ${m.coupsDeVent} coup(s) de vent : ${bandes.map((b) => `${b.nom} ${texteCm(b.hauteur)}`).join(', ')}` };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

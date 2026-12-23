/** Moteur « quartier et santé » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { NOM_MALADES, VERSION_MODELE_QUARTIER, simuler, texteMesures, type EtatPersonne, type Maladie, type Quartier } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatQuartier {
  jour: number;
  sains: number;
  malades: number;
  gueris: number;
  cas: number;
  milieu: number;
  personnes: EtatPersonne[];
  diagnostics: Diagnostic[];
}
export interface MesureQuartier {
  maladie: Maladie;
  jour: number;
  graine: number;
  /** Lieux équipés pour chaque mesure. */
  poses: Record<string, number[]>;
  malades: number;
  cas: number;
  texte: string;
}

export function resoudreQuartier(q: Quartier): ResultatQuartier {
  const { personnes, historique } = simuler(q);
  const h = historique.at(-1)!;
  return { jour: q.jour, sains: h.sains, malades: h.malades, gueris: h.gueris, cas: h.cas, milieu: h.milieu, personnes, diagnostics: [] };
}

export const moteurQuartier: MoteurSimulation<Quartier, ResultatQuartier, MesureQuartier> = {
  id: 'quartier-sante',
  version: VERSION_MODELE_QUARTIER,
  resoudre: (montage) => ({ montage, resultat: resoudreQuartier(montage), evenements: [] }),
  mesurer: (q, r) => ({ maladie: q.maladie, jour: q.jour, graine: q.graine, poses: q.poses, malades: r.malades, cas: r.cas, texte: `jour ${q.jour}, ${texteMesures(q)} : ${r.malades} ${NOM_MALADES[q.maladie]}, ${r.cas} cas depuis le début` }),
  echantillon: () => ({}),
  annonce: () => '',
};

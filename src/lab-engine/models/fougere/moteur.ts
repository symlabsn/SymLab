/** Moteur « cycle de la fougère » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { CYCLE, SPORES_PAR_SPORANGE, VERSION_MODELE_FOUGERE, age, cycleComplet, feconde, hauteurFougere, largeurProthalle, mature, sporangesOuverts, stade, type Fougere, type Poste, type Stade } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatFougere {
  ouverts: number;
  spores: number;
  stade: Stade;
  /** Largeur du prothalle et hauteur de la jeune fougère, en millimètres. */
  prothalle: number;
  fougere: number;
  mature: boolean;
  feconde: boolean;
  diagnostics: Diagnostic[];
}
export interface MesureFougere {
  poste: Poste;
  retournee: boolean;
  air: number;
  ouverts: number;
  spores: number;
  jour: number;
  sol: number;
  stade: Stade['id'];
  prothalle: number;
  fougere: number;
  gouttes: number;
  mature: boolean;
  feconde: boolean;
  ordre: number;
  erreurs: number;
  texte: string;
}
export const resoudreFougere = (f: Fougere): ResultatFougere => {
  const ouverts = sporangesOuverts(f.airMin);
  return { ouverts, spores: ouverts * SPORES_PAR_SPORANGE, stade: stade(f), prothalle: largeurProthalle(age(f.jour, f.sol)), fougere: hauteurFougere(f), mature: mature(f), feconde: feconde(f), diagnostics: [] };
};
const arrondi = (x: number) => Math.round(x * 10) / 10;
const fr = (x: number) => x.toLocaleString('fr-FR');
export const moteurFougere: MoteurSimulation<Fougere, ResultatFougere, MesureFougere> = {
  id: 'cycle-fougere',
  version: VERSION_MODELE_FOUGERE,
  resoudre: (montage) => ({ montage, resultat: resoudreFougere(montage), evenements: [] }),
  mesurer: (f, r) => {
    const texte = {
      plante: f.retournee ? 'Fronde retournée : sores bruns visibles' : 'Fougère observée, fronde à l’endroit',
      sore: `Air à ${f.air} % d’humidité : ${r.ouverts} sporange${r.ouverts > 1 ? 's' : ''} ouvert${r.ouverts > 1 ? 's' : ''}, ${fr(r.spores)} spores libérées`,
      prothalle: `Jour ${f.jour}, sol humide à ${f.sol} % : ${r.stade.nom.toLowerCase()}`,
      fecondation: `${f.gouttes} goutte${f.gouttes > 1 ? 's' : ''} d’eau : ${r.feconde ? 'fécondation' : 'pas de fécondation'}`,
      cycle: cycleComplet(f) ? 'Cycle de la fougère rangé' : `Cycle : ${f.ordre} étapes rangées sur ${CYCLE.length}`,
    }[f.poste];
    return { poste: f.poste, retournee: f.retournee, air: f.air, ouverts: r.ouverts, spores: r.spores, jour: f.jour, sol: f.sol, stade: r.stade.id, prothalle: arrondi(r.prothalle), fougere: arrondi(r.fougere), gouttes: f.gouttes, mature: r.mature, feconde: r.feconde, ordre: f.ordre, erreurs: f.erreurs, texte };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

/** Moteur « reproduction d'une plante à fleurs » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { NOMBRE, OVULES, VERSION_MODELE_FLEUR, demontee, devenirsJustes, differences, fecondes, longueurFruit, rolesJustes, stadeFruit, transports, type FleurMontage, type Lot, type Poste, type Resultat, type StadeFruit, type Transport } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatFleur {
  fecondes: number;
  stade: StadeFruit;
  longueur: number;
  /** Réglages qui diffèrent entre les deux lots. */
  differences: (keyof Lot)[];
  diagnostics: Diagnostic[];
}
export interface MesureFleur {
  poste: Poste;
  demontee: boolean;
  roles: boolean;
  transports: Transport[];
  grains: number;
  etranger: boolean;
  heures: number;
  fecondes: number;
  semaine: number;
  graines: number;
  stade: StadeFruit['id'];
  longueur: number;
  devenirs: boolean;
  recolte: [Resultat, Resultat] | null;
  differences: (keyof Lot)[];
  texte: string;
}
export const resoudreFleur = (f: FleurMontage): ResultatFleur => ({
  fecondes: fecondes(f),
  stade: stadeFruit(f.semaine, f.graines),
  longueur: longueurFruit(f.semaine, f.graines),
  differences: differences(f.lots[0], f.lots[1]),
  diagnostics: [],
});
const fr = (x: number) => String(x).replace('.', ',');
const pl = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;
export const moteurFleur: MoteurSimulation<FleurMontage, ResultatFleur, MesureFleur> = {
  id: 'reproduction-fleur',
  version: VERSION_MODELE_FLEUR,
  resoudre: (montage) => ({ montage, resultat: resoudreFleur(montage), evenements: [] }),
  mesurer: (f, r) => {
    const cm = Math.round(r.longueur * 10) / 10;
    const texte = {
      fleur: demontee(f) ? `Fleur démontée : ${NOMBRE.sepale} sépales, ${NOMBRE.petale} pétales, ${NOMBRE.etamine} étamines, ${NOMBRE.pistil} pistil` : 'Fleur observée, pas encore démontée',
      pollen: `Pollen transporté : ${f.depots.length ? pl(f.depots.length, 'dépôt') : 'aucun dépôt'}`,
      tube: `${pl(f.grains, 'grain')} ${f.etranger ? 'de gombo' : 'de flamboyant'}, ${f.heures} h : ${pl(r.fecondes, 'ovule')} ${r.fecondes > 1 ? 'fécondés' : 'fécondé'} sur ${OVULES}`,
      fruit: `Semaine ${f.semaine} : ${r.stade.nom.toLowerCase()}${f.graines && r.stade.id !== 'plantule' ? `, ${fr(cm)} cm` : ''}, ${pl(f.graines, 'graine')}`,
      essai: f.recolte ? `Lot 1 : ${pl(f.recolte[0].fruits, 'fruit')} ; lot 2 : ${pl(f.recolte[1].fruits, 'fruit')} pour 10 fleurs` : 'Lots en attente de récolte',
    }[f.poste];
    return { poste: f.poste, demontee: demontee(f), roles: rolesJustes(f), transports: transports(f), grains: f.grains, etranger: f.etranger, heures: f.heures, fecondes: r.fecondes, semaine: f.semaine, graines: f.graines, stade: r.stade.id, longueur: cm, devenirs: devenirsJustes(f), recolte: f.recolte, differences: r.differences, texte };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

/** Moteur « réseau alimentaire » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { PERTURBATIONS, RELATIONS_TOTALES, VERSION_MODELE_RESEAU, chaineMax, effets, nom, texteChaine, type Perturbation, type Reseau } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatReseau {
  fleches: number;
  chaine: string[];
  retires: string[];
  prives: string[];
  diagnostics: Diagnostic[];
}

export interface MesureReseau {
  fleches: number;
  chaine: string[];
  perturbation: Perturbation | null;
  prives: string[];
  texte: string;
}

export function resoudreReseau(r: Reseau): ResultatReseau {
  const e = effets(r.perturbation);
  return { fleches: r.fleches.length, chaine: chaineMax(r.fleches), retires: e.retires, prives: e.prives, diagnostics: [] };
}

export const moteurReseau: MoteurSimulation<Reseau, ResultatReseau, MesureReseau> = {
  id: 'reseau-alimentaire',
  version: VERSION_MODELE_RESEAU,
  resoudre: (montage) => ({ montage, resultat: resoudreReseau(montage), evenements: [] }),
  mesurer: (r, res) => ({
    fleches: res.fleches,
    chaine: res.chaine,
    perturbation: r.perturbation,
    prives: res.prives,
    texte: r.perturbation
      ? `${PERTURBATIONS[r.perturbation].titre} : ${res.prives.length ? `privé(s) de nourriture : ${res.prives.map(nom).join(', ')}` : 'aucun animal privé de nourriture'}`
      : `${res.fleches} relation(s) sur ${RELATIONS_TOTALES} ; plus longue chaîne : ${res.chaine.length ? texteChaine(res.chaine) : 'aucune'}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

/** Moteur « arbre de calcul » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_CALCUL, derniereOperation, ecrire, resultat, termine, texteNb, type Calcul, type Op } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatCalcul {
  ligne: string;
  termine: boolean;
  valeur: number | null;
  erreurs: number;
  diagnostics: Diagnostic[];
}

export interface MesureCalcul {
  expression: string;
  valeur: number | null;
  termine: boolean;
  erreurs: number;
  etapes: string[];
  derniere: Op | null;
  texte: string;
}

export function resoudreCalcul(c: Calcul): ResultatCalcul {
  return {
    ligne: ecrire(c.ligne),
    termine: termine(c),
    valeur: resultat(c),
    erreurs: c.erreurs,
    diagnostics: c.refus ? [{ code: 'priorite', niveau: 'attention', message: c.refus.raison, composants: ['tableau-calcul'] }] : [],
  };
}

export const moteurCalcul: MoteurSimulation<Calcul, ResultatCalcul, MesureCalcul> = {
  id: 'arbre-calcul',
  version: VERSION_MODELE_CALCUL,
  resoudre: (montage) => ({ montage, resultat: resoudreCalcul(montage), evenements: [] }),
  mesurer: (c, r) => ({
    expression: c.depart,
    valeur: r.valeur,
    termine: r.termine,
    erreurs: c.erreurs,
    etapes: c.etapes,
    derniere: derniereOperation(c),
    texte: r.termine ? `${c.depart} = ${texteNb(r.valeur ?? 0)} en ${c.etapes.length} étape(s), ${c.erreurs} choix refusé(s)` : `${c.depart} : calcul en cours (${r.ligne})`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

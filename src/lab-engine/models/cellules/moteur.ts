/** Moteur « microscope optique » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { NOM_PREPARATION, OCULAIRE, VERSION_MODELE_CELLULES, champ, compteVrai, nette, texteUm, type Microscope, type Objectif, type Preparation } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatCellules {
  grossissement: number;
  champ: number;
  nette: boolean;
  diagnostics: Diagnostic[];
}
export interface MesureCellules {
  prep: Preparation | null;
  objectif: Objectif;
  grossissement: number;
  colorant: boolean;
  nette: boolean;
  champ: number;
  compteDiametre: number | null;
  taille: number | null;
  compteIndividus: number | null;
  compteDivision: number | null;
  vrai: { individus: number; division: number } | null;
  texte: string;
}

export function resoudreCellules(m: Microscope): ResultatCellules {
  const d: Diagnostic[] = [];
  if (!m.prep) d.push({ code: 'vide', niveau: 'info', message: 'Place une lame sur la platine.', composants: ['lames'] });
  else if (!nette(m)) d.push({ code: 'flou', niveau: 'info', message: 'Image floue : tourne la vis de mise au point.', composants: ['microscope'] });
  return { grossissement: OCULAIRE * m.objectif, champ: champ(m.objectif), nette: nette(m), diagnostics: d };
}

export const moteurCellules: MoteurSimulation<Microscope, ResultatCellules, MesureCellules> = {
  id: 'microscope-optique',
  version: VERSION_MODELE_CELLULES,
  resoudre: (montage) => ({ montage, resultat: resoudreCellules(montage), evenements: [] }),
  mesurer: (m, r) => {
    const taille = m.compteDiametre ? r.champ / m.compteDiametre : null;
    const parts = [
      m.prep ? NOM_PREPARATION[m.prep] : 'pas de lame',
      `×${r.grossissement}`,
      r.nette ? 'net' : 'flou',
      m.colorant ? 'coloré' : null,
      taille != null ? `${m.compteDiametre} sur le diamètre → ${texteUm(taille)}` : null,
      m.compteIndividus != null ? `${m.compteIndividus} compté(s)` : null,
      m.compteDivision != null ? `${m.compteDivision} en division` : null,
    ].filter(Boolean);
    return { prep: m.prep, objectif: m.objectif, grossissement: r.grossissement, colorant: m.colorant, nette: r.nette, champ: r.champ, compteDiametre: m.compteDiametre, taille, compteIndividus: m.compteIndividus, compteDivision: m.compteDivision, vrai: compteVrai(m), texte: parts.join(', ') };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

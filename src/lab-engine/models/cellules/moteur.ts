/** Moteur « microscope optique » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { ETAPES_DIVISION, NOM_PREPARATION, OCULAIRE, STRUCTURES, STRUCTURES_LAME, VERSION_MODELE_CELLULES, annotationsJustes, annotationsPosees, champ, compteVrai, exposition, flou, nette, sansHuile, texteUm, type Microscope, type Objectif, type Preparation } from './modele';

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
  /** Structures reconnues dans l'oculaire pour la lame posée. */
  identification: { trouvees: number; total: number };
  exposition: 'sombre' | 'bonne' | 'eblouissante';
  /** Étiquettes justes / structures numérotées, pour chaque maquette. */
  annotations: { vegetale: number; animale: number; total: number; posees: number };
  etape: number;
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
  if (m.prep) {
    const e = exposition(m);
    if (sansHuile(m)) d.push({ code: 'huile', niveau: 'attention', message: 'Au ×100, pose une goutte d’huile à immersion : sans elle, la lumière est déviée et l’image reste floue.', composants: ['microscope'] });
    if (e === 'sombre') d.push({ code: 'sombre', niveau: 'info', message: 'Image trop sombre : augmente la lumière.', composants: ['microscope'] });
    if (e === 'eblouissante') d.push({ code: 'eblouissante', niveau: 'info', message: 'Lumière trop forte : les détails pâles disparaissent. Baisse la lampe.', composants: ['microscope'] });
  }
  if (m.prep && flou(m) > 0) d.push({ code: 'flou', niveau: 'info', message: 'Image floue : tourne la vis de mise au point.', composants: ['microscope'] });
  const posees = annotationsPosees(m, 'vegetale') + annotationsPosees(m, 'animale');
  const vegetale = annotationsJustes(m, 'vegetale');
  const animale = annotationsJustes(m, 'animale');
  if (posees > vegetale + animale) d.push({ code: 'etiquette', niveau: 'attention', message: 'Une étiquette de la maquette est mal placée (en rouge) : relis le rôle de chaque structure.', composants: ['maquette-cellule'] });
  return {
    grossissement: OCULAIRE * m.objectif,
    champ: champ(m.objectif),
    nette: nette(m),
    identification: { trouvees: m.prep ? (m.identifiees[m.prep]?.length ?? 0) : 0, total: m.prep ? STRUCTURES_LAME[m.prep].length : 0 },
    exposition: exposition(m),
    annotations: { vegetale, animale, total: STRUCTURES.vegetale.length + STRUCTURES.animale.length, posees },
    etape: Math.min(m.etape, ETAPES_DIVISION.length - 1),
    diagnostics: d,
  };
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

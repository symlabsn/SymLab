/** Moteur « cadre de vie » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { CRITERES, LIEUX, NOMS_MOIS, NOM_LIEU, POINTS_MAX, VERSION_MODELE_CADRE, annee, bilan, canalBouche, moisCalendrier, notesJustes, type Bilan, type Cadre, type Critere, type Element, type Lieu, type Niveau } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatCadre extends Bilan {
  notes: Record<Lieu, number>;
  diagnostics: Diagnostic[];
}
export interface MesureCadre {
  lieu: Lieu;
  mois: number;
  calendrier: number;
  annee: number;
  actifs: Element[];
  plantations: number;
  valeurs: Record<Critere, number>;
  niveaux: Record<Critere, Niveau>;
  points: number;
  bouche: boolean;
  texte: string;
}

export function resoudreCadre(m: Cadre): ResultatCadre {
  const e = m.etats[m.lieu];
  const b = bilan(m.lieu, e);
  const diagnostics: Diagnostic[] = [];
  if (canalBouche(e)) diagnostics.push({ code: 'canal-bouche', niveau: 'attention', message: 'Les ordures bouchent le canal : l’eau ne s’écoule presque plus.', composants: ['boite-amenagements'] });
  if (b.tas > 5) diagnostics.push({ code: 'fumees', niveau: 'attention', message: 'Trop d’ordures : on les brûle, et la fumée se respire dans tout le lieu.', composants: ['maquettes-cadre'] });
  return { ...b, notes: Object.fromEntries(LIEUX.map((l) => [l, notesJustes(m, l)])) as Record<Lieu, number>, diagnostics };
}

export const moteurCadre: MoteurSimulation<Cadre, ResultatCadre, MesureCadre> = {
  id: 'cadre-de-vie',
  version: VERSION_MODELE_CADRE,
  resoudre: (montage) => ({ montage, resultat: resoudreCadre(montage), evenements: [] }),
  mesurer: (m, r) => {
    const e = m.etats[m.lieu];
    const c = moisCalendrier(e);
    return {
      lieu: m.lieu,
      mois: e.mois,
      calendrier: c,
      annee: annee(e),
      actifs: [...e.actifs],
      plantations: e.plantations,
      valeurs: Object.fromEntries(CRITERES.map((k) => [k, r.valeurs[k]])) as Record<Critere, number>,
      niveaux: { ...r.niveaux },
      points: r.points,
      bouche: canalBouche(e),
      texte: `${NOM_LIEU[m.lieu].nom}, ${NOMS_MOIS[c]} (année ${annee(e)}) : ${r.points} points sur ${POINTS_MAX}`,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

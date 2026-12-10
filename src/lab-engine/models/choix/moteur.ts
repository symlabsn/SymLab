/** Moteur « boîte à choix » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_CHOIX, compter, texteCompartiment, type Boite, type Compartiment } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatChoix {
  t: number;
  A: number;
  B: number;
  diagnostics: Diagnostic[];
}

export interface MesureChoix {
  A: Compartiment;
  B: Compartiment;
  t: number;
  nA: number;
  nB: number;
  texte: string;
}

export function resoudreChoix(b: Boite): ResultatChoix {
  const n = compter(b);
  const deuxFacteurs = b.A.humide !== b.B.humide && b.A.sombre !== b.B.sombre;
  return {
    t: b.t,
    A: n.A,
    B: n.B,
    diagnostics: deuxFacteurs ? [{ code: 'deux-facteurs', niveau: 'info', message: 'Deux conditions changent entre A et B : on ne pourra pas savoir laquelle attire les cloportes.', composants: ['boite-choix'] }] : [],
  };
}

export const moteurChoix: MoteurSimulation<Boite, ResultatChoix, MesureChoix> = {
  id: 'boite-choix',
  version: VERSION_MODELE_CHOIX,
  resoudre: (montage) => ({ montage, resultat: resoudreChoix(montage), evenements: [] }),
  mesurer: (b, r) => ({
    A: b.A,
    B: b.B,
    t: r.t,
    nA: r.A,
    nB: r.B,
    texte: `après ${r.t} min : ${r.A} en A (${texteCompartiment(b.A)}), ${r.B} en B (${texteCompartiment(b.B)})`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

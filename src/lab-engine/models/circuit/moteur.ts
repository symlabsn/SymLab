/** Moteur « circuit électrique » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_CIRCUIT, type Circuit } from './modele';
import { resoudreAvecEvenements, type Resultat } from './solveur';
import { mesurer, type MesureCircuit } from './mesure';

export const moteurCircuit: MoteurSimulation<Circuit, Resultat, MesureCircuit> = {
  id: 'circuit-electrique',
  version: VERSION_MODELE_CIRCUIT,
  resoudre: (montage) => {
    const r = resoudreAvecEvenements(montage);
    return { montage: r.circuit, resultat: r.resultat, evenements: r.evenements };
  },
  mesurer: (montage, resultat) => mesurer(montage, resultat),
  echantillon: (montage, resultat) => {
    const v: Record<string, number | null> = {};
    for (const c of montage.composants) {
      if (c.type !== 'multimetre' || (c.mode ?? 'OFF') === 'OFF') continue;
      const l = resultat.lectures[c.id];
      if (l && (l.mode === 'V' || l.mode === 'A')) v[`${c.etiquette} (${l.mode === 'V' ? 'V' : 'A'})`] = l.lue;
    }
    return v;
  },
  annonce: (e, montage) => {
    const c = montage.composants.find((x) => x.id === e.id);
    const nom = c?.etiquette ?? e.id;
    return e.type === 'lampe-grillee'
      ? `La lampe ${nom} a grillé : la tension à ses bornes a dépassé 7,2 V. Remplace-la (panneau Réglages) et diminue la tension.`
      : `Le fusible du multimètre ${nom} a fondu : plus de 200 mA sont passés par la douille A sur un calibre en mA.`;
  },
};

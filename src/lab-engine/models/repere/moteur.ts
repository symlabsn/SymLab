/** Moteur « repère du plan » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_REPERE, position, texteCoord, type Point, type Repere } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatRepere {
  actif: string;
  point: Point | null;
  diagnostics: Diagnostic[];
}

export interface MesureRepere {
  nom: string;
  x: number | null;
  y: number | null;
  texte: string;
}

export function resoudreRepere(r: Repere): ResultatRepere {
  return { actif: r.actif, point: r.points[r.actif] ?? null, diagnostics: [] };
}

export const moteurRepere: MoteurSimulation<Repere, ResultatRepere, MesureRepere> = {
  id: 'repere-plan',
  version: VERSION_MODELE_REPERE,
  resoudre: (montage) => ({ montage, resultat: resoudreRepere(montage), evenements: [] }),
  mesurer: (r, res) =>
    res.point
      ? { nom: r.actif, x: res.point.x, y: res.point.y, texte: `${texteCoord(r.actif, res.point)}, ${position(res.point)}` }
      : { nom: r.actif, x: null, y: null, texte: `point ${r.actif} non placé` },
  echantillon: () => ({}),
  annonce: () => '',
};

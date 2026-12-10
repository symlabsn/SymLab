/** Moteur « membres et déplacement » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { NOM_APPUI, VERSION_MODELE_MEMBRES, animal, longueur, rapport, texteCm, type Appui, type Atelier } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatMembres {
  animal: string;
  anterieur: number | null;
  posterieur: number | null;
  rapport: number | null;
  diagnostics: Diagnostic[];
}
export interface MesureMembres {
  animal: string;
  nom: string;
  anterieur: number | null;
  posterieur: number | null;
  rapport: number | null;
  appui: Appui | null;
  texte: string;
}

export function resoudreMembres(s: Atelier): ResultatMembres {
  const a = animal(s.animal);
  const r = s.releves[a.id];
  const ant = r.anterieur ? longueur(a, 'anterieur') : null;
  const post = r.posterieur ? longueur(a, 'posterieur') : null;
  return {
    animal: a.id,
    anterieur: ant,
    posterieur: post,
    rapport: ant && post ? rapport(a) : null,
    diagnostics: !ant && !post ? [{ code: 'rien', niveau: 'info', message: 'Pose le mètre ruban le long d’un membre pour le mesurer.', composants: ['metre-ruban'] }] : [],
  };
}

export const moteurMembres: MoteurSimulation<Atelier, ResultatMembres, MesureMembres> = {
  id: 'membres-animaux',
  version: VERSION_MODELE_MEMBRES,
  resoudre: (montage) => ({ montage, resultat: resoudreMembres(montage), evenements: [] }),
  mesurer: (s, r) => {
    const a = animal(s.animal);
    const appui = s.releves[a.id].appui;
    const parts = [r.anterieur != null ? `antérieur ${texteCm(r.anterieur)}` : null, r.posterieur != null ? `postérieur ${texteCm(r.posterieur)}` : null, appui ? NOM_APPUI[appui].split(' (')[0] : null].filter(Boolean);
    return { animal: a.id, nom: a.nom, anterieur: r.anterieur, posterieur: r.posterieur, rapport: r.rapport, appui, texte: `${a.nom} : ${parts.join(', ') || 'rien mesuré'}` };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

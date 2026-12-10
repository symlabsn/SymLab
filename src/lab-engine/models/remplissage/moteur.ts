/** Moteur « remplissage d'un bidon » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_REMPLISSAGE, deborde, texteLitres, texteTemps, volume, type Remplissage } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatRemplissage {
  /** Niveau lu sur la graduation du bidon (dL) et temps du chronomètre (s). */
  niveau: number;
  t: number;
  deborde: boolean;
  diagnostics: Diagnostic[];
}

export interface MesureRemplissage {
  t: number;
  niveau: number;
  debit: number;
  initial: number;
  deborde: boolean;
  texte: string;
}

export function resoudreRemplissage(r: Remplissage): ResultatRemplissage {
  const d = deborde(r);
  return {
    niveau: Math.round(volume(r)),
    t: r.t,
    deborde: d,
    diagnostics: d ? [{ code: 'deborde', niveau: 'attention', message: 'Le bidon déborde : au-delà de 20 L, le volume n’augmente plus.', composants: ['bidon-gradue'] }] : [],
  };
}

export const moteurRemplissage: MoteurSimulation<Remplissage, ResultatRemplissage, MesureRemplissage> = {
  id: 'remplissage-bidon',
  version: VERSION_MODELE_REMPLISSAGE,
  resoudre: (montage) => ({ montage, resultat: resoudreRemplissage(montage), evenements: [] }),
  mesurer: (r, res) => ({
    t: res.t,
    niveau: res.niveau,
    debit: r.debit,
    initial: r.initial,
    deborde: res.deborde,
    texte: `après ${texteTemps(res.t)} : ${texteLitres(res.niveau)}${res.deborde ? ' (débordement)' : ''}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

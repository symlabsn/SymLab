/** Moteur « sauts sur la droite des relatifs » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_SAUTS, arrivee, expression, sommeAlgebrique, texteNb, type Saut, type Sauts } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatSauts {
  position: number;
  expression: string;
  somme: string;
  diagnostics: Diagnostic[];
}
export interface MesureSauts {
  depart: number;
  sauts: Saut[];
  position: number;
  expression: string;
  somme: string;
  texte: string;
}

export const resoudreSauts = (x: Sauts): ResultatSauts => ({ position: arrivee(x), expression: expression(x), somme: sommeAlgebrique(x), diagnostics: [] });

export const moteurSauts: MoteurSimulation<Sauts, ResultatSauts, MesureSauts> = {
  id: 'sauts-relatifs',
  version: VERSION_MODELE_SAUTS,
  resoudre: (montage) => ({ montage, resultat: resoudreSauts(montage), evenements: [] }),
  mesurer: (x, r) => ({
    depart: x.depart,
    sauts: x.sauts.map((s) => ({ ...s })),
    position: r.position,
    expression: r.expression,
    somme: r.somme,
    texte: `${r.expression} = ${texteNb(r.position)}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

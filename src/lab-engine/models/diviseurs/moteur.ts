/** Moteur « jetons et carrelage » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_DIVISEURS, carrelage, rangement, type Diviseurs, type Scene } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatDiviseurs {
  lignes: number;
  reste: number;
  rectangle: boolean;
  nL: number;
  nl: number;
  entiers: number;
  resteL: number;
  restel: number;
  exact: boolean;
  diagnostics: Diagnostic[];
}

export interface MesureDiviseurs {
  scene: Scene;
  n: number;
  colonnes: number;
  lignes: number;
  reste: number;
  rectangle: boolean;
  L: number;
  l: number;
  c: number;
  nL: number;
  nl: number;
  entiers: number;
  resteL: number;
  restel: number;
  exact: boolean;
  texte: string;
}

export function resoudreDiviseurs(d: Diviseurs): ResultatDiviseurs {
  const j = rangement(d);
  const k = carrelage(d);
  const diagnostics: Diagnostic[] = [];
  if (d.scene === 'carrelage' && !k.exact) diagnostics.push({ code: 'chute', niveau: 'info', message: `Il faudrait couper des carreaux : il reste ${k.resteL} cm sur la longueur et ${k.restel} cm sur la largeur.`, composants: ['carreaux'] });
  return { ...j, ...k, diagnostics };
}

export const moteurDiviseurs: MoteurSimulation<Diviseurs, ResultatDiviseurs, MesureDiviseurs> = {
  id: 'jetons-diviseurs',
  version: VERSION_MODELE_DIVISEURS,
  resoudre: (montage) => ({ montage, resultat: resoudreDiviseurs(montage), evenements: [] }),
  mesurer: (d, r) => ({
    scene: d.scene,
    n: d.n,
    colonnes: d.colonnes,
    lignes: r.lignes,
    reste: r.reste,
    rectangle: r.rectangle,
    L: d.L,
    l: d.l,
    c: d.c,
    nL: r.nL,
    nl: r.nl,
    entiers: r.entiers,
    resteL: r.resteL,
    restel: r.restel,
    exact: r.exact,
    texte:
      d.scene === 'jetons'
        ? `${d.n} jetons en lignes de ${d.colonnes} : ${d.n} = ${d.colonnes} × ${r.lignes} + ${r.reste}${r.rectangle ? ' (rectangle)' : ''}`
        : `sol ${d.L} cm × ${d.l} cm, carreaux de ${d.c} cm : ${r.nL} × ${r.nl} = ${r.entiers} carreaux entiers, chute ${r.resteL} cm et ${r.restel} cm${r.exact ? ' (tombe juste)' : ''}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

/** Moteur « droite graduée » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_DROITE, bienPlacee, texteNombre, type Droite } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatDroite {
  /** Lecture du curseur (centièmes) et son écriture. */
  curseur: number;
  lecture: string;
  posees: number;
  bien: number;
  /** Cartes posées, de gauche à droite. */
  ordre: string[];
  diagnostics: Diagnostic[];
}

export interface MesureDroite {
  curseur: number;
  ordre: string[];
  bien: number;
  total: number;
  texte: string;
}

export function resoudreDroite(d: Droite): ResultatDroite {
  const posees = d.cartes.filter((c) => c.pose !== null);
  const diagnostics: Diagnostic[] = posees
    .filter((c) => !bienPlacee(c))
    .map((c) => ({ code: `mal-${c.id}`, niveau: 'attention' as const, message: `La carte ${c.id} (${texteNombre(c.valeur)}) est posée à ${texteNombre(c.pose as number)} : relis la graduation${c.valeur % 10 ? ' avec la loupe' : ''}.`, composants: [c.id] }));
  const ordre = [...posees].sort((a, b) => (a.pose as number) - (b.pose as number)).map((c) => c.id);
  return { curseur: d.curseur, lecture: texteNombre(d.curseur), posees: posees.length, bien: posees.filter(bienPlacee).length, ordre, diagnostics };
}

export const moteurDroite: MoteurSimulation<Droite, ResultatDroite, MesureDroite> = {
  id: 'droite-graduee',
  version: VERSION_MODELE_DROITE,
  resoudre: (montage) => ({ montage, resultat: resoudreDroite(montage), evenements: [] }),
  mesurer: (d, r) => ({
    curseur: r.curseur,
    ordre: r.ordre,
    bien: r.bien,
    total: d.cartes.length,
    texte: `curseur en ${r.lecture}${r.ordre.length ? ` ; de gauche à droite : ${r.ordre.map((id) => texteNombre(d.cartes.find((c) => c.id === id)?.valeur ?? 0)).join(' < ')}` : ''}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

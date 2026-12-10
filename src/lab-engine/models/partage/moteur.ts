/** Moteur « partage décimal » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { texteDecomposition, texteNombre } from '../blocs/modele';
import { VERSION_MODELE_PARTAGE, bloque, valeurComptes, type Partage } from './modele';
import type { Comptes } from '../blocs/modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatPartage {
  /** Valeur d'une part et du tas restant, en centièmes. */
  part: number;
  reste: number;
  termine: boolean;
  diagnostics: Diagnostic[];
}

export interface MesurePartage {
  nombre: number;
  parts: number;
  part: number;
  reste: number;
  echanges: number;
  parPart: Comptes;
  termine: boolean;
  texte: string;
}

export function resoudrePartage(p: Partage): ResultatPartage {
  const part = valeurComptes(p.parPart);
  const reste = valeurComptes(p.tas);
  const termine = bloque(p);
  const diagnostics: Diagnostic[] = [];
  if (termine && reste > 0) diagnostics.push({ code: 'reste', niveau: 'info', message: `Il reste ${texteNombre(reste)} : on ne peut plus partager au centième près.`, composants: [] });
  return { part, reste, termine, diagnostics };
}

export const moteurPartage: MoteurSimulation<Partage, ResultatPartage, MesurePartage> = {
  id: 'partage-decimal',
  version: VERSION_MODELE_PARTAGE,
  resoudre: (montage) => ({ montage, resultat: resoudrePartage(montage), evenements: [] }),
  mesurer: (p, r) => ({
    nombre: p.nombre,
    parts: p.parts,
    part: r.part,
    reste: r.reste,
    echanges: p.echanges,
    parPart: { ...p.parPart },
    termine: r.termine,
    texte: `${texteNombre(p.nombre)} partagé en ${p.parts} : chaque part a ${texteDecomposition(p.parPart)} (${texteNombre(r.part)}), reste ${texteNombre(r.reste)}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

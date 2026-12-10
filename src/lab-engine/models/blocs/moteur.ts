/** Moteur « blocs décimaux » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { COLONNES, VERSION_MODELE_BLOCS, nomColonne, nombreBlocs, normalise, texteDecomposition, texteNombre, valeur, type Blocs, type Comptes } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatBlocs {
  /** Valeur des blocs du tapis, en centièmes. */
  centiemes: number;
  normalise: boolean;
  blocs: number;
  decomposition: string;
  /** Écriture décimale, seulement quand chaque colonne a au plus 9 blocs. */
  ecriture: string | null;
  diagnostics: Diagnostic[];
}

export interface MesureBlocs {
  centiemes: number;
  normalise: boolean;
  n: Comptes;
  blocs: number;
  depart: number;
  texte: string;
}

export function resoudreBlocs(b: Blocs): ResultatBlocs {
  const v = valeur(b);
  const norm = normalise(b);
  const diagnostics: Diagnostic[] = COLONNES.filter((k) => b.n[k] > 9 && k !== 'dizaines').map((k) => ({
    code: `trop-${k}`,
    niveau: 'info' as const,
    message: `${b.n[k]} ${nomColonne(k, 2)} : groupe-les par dix pour écrire le nombre.`,
    composants: [k],
  }));
  return { centiemes: v, normalise: norm, blocs: nombreBlocs(b), decomposition: texteDecomposition(b.n), ecriture: norm ? texteNombre(v) : null, diagnostics };
}

export const moteurBlocs: MoteurSimulation<Blocs, ResultatBlocs, MesureBlocs> = {
  id: 'blocs-decimaux',
  version: VERSION_MODELE_BLOCS,
  resoudre: (montage) => ({ montage, resultat: resoudreBlocs(montage), evenements: [] }),
  mesurer: (b, r) => ({
    centiemes: r.centiemes,
    normalise: r.normalise,
    n: { ...b.n },
    blocs: r.blocs,
    depart: b.depart,
    texte: `${r.decomposition}${r.ecriture !== null ? ` = ${r.ecriture}` : ''} (${r.blocs} bloc${r.blocs > 1 ? 's' : ''})`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

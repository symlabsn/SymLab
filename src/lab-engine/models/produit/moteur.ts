/** Moteur « rectangle produit » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_PRODUIT, comptes, produitCentiemes, texteDixiemes, type Produit } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatProduit {
  plaques: number;
  barres: number;
  carres: number;
  diagnostics: Diagnostic[];
}

export interface MesureProduit {
  L: number;
  l: number;
  plaques: number;
  barres: number;
  carres: number;
  /** Produit exact en centièmes, pour corriger les réponses (non affiché comme mesure). */
  produit: number;
  decoupe: boolean;
  texte: string;
}

export function resoudreProduit(p: Produit): ResultatProduit {
  const c = comptes(p);
  const diagnostics: Diagnostic[] = [];
  if (p.decoupe && c.barres >= 10) diagnostics.push({ code: 'dix-barres', niveau: 'info', message: `${c.barres} barres : dix barres font une plaque.`, composants: [] });
  if (p.decoupe && c.carres >= 10) diagnostics.push({ code: 'dix-carres', niveau: 'info', message: `${c.carres} petits carrés : dix petits carrés font une barre.`, composants: [] });
  return { ...c, diagnostics };
}

export const moteurProduit: MoteurSimulation<Produit, ResultatProduit, MesureProduit> = {
  id: 'rectangle-produit',
  version: VERSION_MODELE_PRODUIT,
  resoudre: (montage) => ({ montage, resultat: resoudreProduit(montage), evenements: [] }),
  mesurer: (p, r) => ({
    L: p.L,
    l: p.l,
    plaques: r.plaques,
    barres: r.barres,
    carres: r.carres,
    produit: produitCentiemes(p),
    decoupe: p.decoupe,
    texte: `rectangle ${texteDixiemes(p.L)} × ${texteDixiemes(p.l)} : ${r.plaques} plaque(s), ${r.barres} barre(s), ${r.carres} petit(s) carré(s)`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

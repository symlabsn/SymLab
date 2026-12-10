/** Moteur « bandes de fractions » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_FRACTIONS, comparer, irreductible, texteFrac, type Frac, type Fractions } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatFractions {
  comparaison: '<' | '=' | '>';
  memesParts: boolean;
  diagnostics: Diagnostic[];
}
export interface MesureFractions {
  a: Frac;
  b: Frac;
  resultat: (Frac & { op: '+' | '−' }) | null;
  comparaison: '<' | '=' | '>';
  aIrreductible: boolean;
  texte: string;
}

const SIGNE = { '-1': '<', '0': '=', '1': '>' } as const;

export function resoudreFractions(f: Fractions): ResultatFractions {
  const comparaison = SIGNE[String(comparer(f.a, f.b)) as '-1' | '0' | '1'];
  return { comparaison, memesParts: f.a.d === f.b.d, diagnostics: f.refus ? [{ code: 'geste', niveau: 'attention', message: f.refus, composants: ['bandes-fractions'] }] : [] };
}

export const moteurFractions: MoteurSimulation<Fractions, ResultatFractions, MesureFractions> = {
  id: 'bandes-fractions',
  version: VERSION_MODELE_FRACTIONS,
  resoudre: (montage) => ({ montage, resultat: resoudreFractions(montage), evenements: [] }),
  mesurer: (f, r) => ({
    a: { ...f.a },
    b: { ...f.b },
    resultat: f.resultat ? { ...f.resultat } : null,
    comparaison: r.comparaison,
    aIrreductible: irreductible(f.a),
    texte: `A = ${texteFrac(f.a)}, B = ${texteFrac(f.b)} : A ${r.comparaison} B${f.resultat ? ` ; A ${f.resultat.op} B = ${texteFrac(f.resultat)}` : ''}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

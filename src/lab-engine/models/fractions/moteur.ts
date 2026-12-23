/** Moteur « fractions » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_FRACTIONS, comparer, irreductible, part, quantites, simplifier, texteFrac, type Frac, type Fractions, type Scene } from './modele';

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
  scene: Scene;
  superposer: boolean;
  personnes: number;
  /** Quantités de la recette, dans l'ordre farine, sucre, beurre (g), lait (mL). */
  quantites: number[];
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

const recette = (f: Fractions) => {
  const p = part(f);
  const s = simplifier(p);
  return `recette pour ${f.personnes} : ${texteFrac(p)}${s.d !== p.d ? ` = ${s.d === 1 ? s.n : texteFrac(s)}` : ''} des quantités, soit ${quantites(f).map((x) => `${x.v} ${x.unite} de ${x.nom.toLowerCase()}`).join(', ')}`;
};

export const moteurFractions: MoteurSimulation<Fractions, ResultatFractions, MesureFractions> = {
  id: 'bandes-fractions',
  version: VERSION_MODELE_FRACTIONS,
  resoudre: (montage) => ({ montage, resultat: resoudreFractions(montage), evenements: [] }),
  mesurer: (f, r) => ({
    scene: f.scene,
    superposer: f.superposer,
    personnes: f.personnes,
    quantites: quantites(f).map((x) => x.v),
    a: { ...f.a },
    b: { ...f.b },
    resultat: f.resultat ? { ...f.resultat } : null,
    comparaison: r.comparaison,
    aIrreductible: irreductible(f.a),
    texte: f.scene === 'recette' ? recette(f) : `A = ${texteFrac(f.a)}, B = ${texteFrac(f.b)} : A ${r.comparaison} B${f.resultat ? ` ; A ${f.resultat.op} B = ${texteFrac(f.resultat)}` : ''}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};

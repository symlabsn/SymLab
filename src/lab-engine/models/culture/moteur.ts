/** Moteur « bacs de culture » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { BACS, VERSION_MODELE_CULTURE, hauteurs, moyenne, texteCm, type Bac, type Culture, type NomBac } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatCulture {
  semaine: number;
  moyennes: Record<NomBac, number>;
  diagnostics: Diagnostic[];
}

export interface MesureBac extends Bac {
  nom: NomBac;
  moyenne: number;
  min: number;
  max: number;
}
export interface MesureCulture {
  semaine: number;
  graine: number;
  bacs: MesureBac[];
  texte: string;
}

export function resoudreCulture(c: Culture): ResultatCulture {
  const moyennes = Object.fromEntries(BACS.map((b) => [b, moyenne(hauteurs(c, b))])) as Record<NomBac, number>;
  const tousPareils = BACS.every((b) => c.bacs[b].arrosage === c.bacs.A.arrosage && c.bacs[b].sol === c.bacs.A.sol);
  return {
    semaine: c.semaine,
    moyennes,
    diagnostics: tousPareils && c.semaine === 0 ? [{ code: 'identiques', niveau: 'info', message: 'Les quatre bacs sont identiques : change un seul réglage dans un bac pour le comparer au témoin.', composants: ['bacs-culture'] }] : [],
  };
}

export const moteurCulture: MoteurSimulation<Culture, ResultatCulture, MesureCulture> = {
  id: 'bacs-culture',
  version: VERSION_MODELE_CULTURE,
  resoudre: (montage) => ({ montage, resultat: resoudreCulture(montage), evenements: [] }),
  mesurer: (c, r) => {
    const bacs = BACS.map((b) => {
      const h = hauteurs(c, b);
      return { nom: b, ...c.bacs[b], moyenne: r.moyennes[b], min: Math.min(...h), max: Math.max(...h) };
    });
    return { semaine: c.semaine, graine: c.graine, bacs, texte: `semaine ${c.semaine} : ${bacs.map((b) => `${b.nom} ${texteCm(b.moyenne)}`).join(', ')}` };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

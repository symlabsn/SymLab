/** Moteur « puissances et grandeurs » : ce que l'élève relève à chaque station. */
import type { MoteurSimulation } from '../../core/session';
import * as P from './modele';

export interface ResultatPuissances {
  bouts: number;
  mesure: number;
  epaisseur: number;
  ordre: number;
  diagnostics: never[];
}
export interface MesurePuissances {
  station: P.Station;
  a: number;
  n: number;
  valeur: number;
  /** Écriture « 2⁵ » et valeur avec son unité. */
  ecriture: string;
  resultat: string;
  texte: string;
}
export const resoudrePuissances = (p: P.Puissances): ResultatPuissances => {
  const e = P.epaisseur(p.plis);
  return { bouts: P.puissance(p.a, p.n), mesure: P.puissance(p.cote, p.dim), epaisseur: e, ordre: P.ordre(e), diagnostics: [] };
};

export const moteurPuissances: MoteurSimulation<P.Puissances, ResultatPuissances, MesurePuissances> = {
  id: 'puissances-grandeurs',
  version: P.VERSION_MODELE_PUISSANCES,
  resoudre: (montage) => ({ montage, resultat: resoudrePuissances(montage), evenements: [] }),
  mesurer: (p, r) => {
    const { station } = p;
    if (station === 'arbre') {
      const ecriture = P.ecrire(p.a, p.n);
      return { station, a: p.a, n: p.n, valeur: r.bouts, ecriture, resultat: `${P.grand(r.bouts)} bouts`, texte: `${ecriture} = ${P.grand(r.bouts)} bouts de branches (alors que ${p.a} × ${p.n} = ${p.a * p.n})` };
    }
    if (station === 'aires') {
      const ecriture = P.ecrire(p.cote, p.dim);
      const u = p.dim === 2 ? 'm²' : 'm³';
      return { station, a: p.cote, n: p.dim, valeur: r.mesure, ecriture, resultat: `${P.grand(r.mesure)} ${u}`, texte: `${p.dim === 2 ? 'aire de la dalle' : 'volume de la cuve'} : ${ecriture} = ${P.grand(r.mesure)} ${u}` };
    }
    return { station, a: 2, n: p.plis, valeur: r.epaisseur, ecriture: P.ecrire(2, p.plis), resultat: P.longueur(r.epaisseur), texte: `${p.plis} pli${p.plis > 1 ? 's' : ''} : 0,1 mm × ${P.ecrire(2, p.plis)}, soit ${P.longueur(r.epaisseur)}` };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

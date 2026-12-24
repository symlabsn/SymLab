/** Moteur « balance et équations ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ecrire, type Q } from '../rationnels/fraction';
import { VERSION_MODELE_BALANCE, ecart, ecrireEq, masseSac, nature, partage, plateau, solution, type Balance, type Essai, type Verdict } from './modele';

export interface ResultatBalance {
  gauche: number;
  droite: number;
  ecart: number;
  equation: string;
  partage: { k: number; total: number } | null;
  solution: Q | null;
  nature: Verdict;
  masse: number;
}
export interface MesureBalance {
  depart: string;
  equation: string;
  ecart: number;
  journal: string[];
  essai: Essai | null;
  reponse: Balance['reponse'];
  verdict: Verdict | null;
  verdictJuste: boolean;
  probleme: string | null;
  texte: string;
}
export const moteurBalance = definirMoteur<Balance, ResultatBalance, MesureBalance>({
  id: 'balance-equations',
  version: VERSION_MODELE_BALANCE,
  calculer: (m) => ({ gauche: plateau(m, 'g'), droite: plateau(m, 'd'), ecart: ecart(m), equation: m.parts > 1 ? (m.journal.at(-1) ?? '') : ecrireEq(m.eq), partage: partage(m), solution: solution(m.depart), nature: nature(m.depart), masse: masseSac(m) }),
  mesurer: (m, r) => ({
    depart: ecrireEq(m.depart),
    equation: r.equation,
    ecart: r.ecart,
    journal: m.journal,
    essai: m.essais.at(-1) ?? null,
    reponse: m.reponse,
    verdict: m.verdict,
    verdictJuste: m.verdict === r.nature,
    probleme: m.probleme,
    texte: `${ecrireEq(m.depart)} ; balance ${r.ecart ? `penchée à ${r.ecart > 0 ? 'gauche' : 'droite'} (${fr(Math.abs(r.ecart))} kg)` : 'en équilibre'}${m.reponse ? ` ; réponse x = ${ecrire(m.reponse.x)}` : ''}`,
  }),
});

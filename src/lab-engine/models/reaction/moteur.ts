/** Moteur « réaction chimique ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_REACTION, bilanAtomes, bilanFer, danger, ecrireEquation, enMarche, gazForme, incomplete, masseBouteille, nomAir, type Bilan, type Danger, type Reaction } from './modele';

export interface ResultatReaction {
  marche: boolean;
  /** bouteille : masse lue, gaz formé (g) */
  masse: number;
  gaz: number;
  /** coupelle : masses présentes (g) */
  mFe: number;
  mS: number;
  mFeS: number;
  total: number;
  limitant: 'Fe' | 'S' | 'aucun';
  bilan: Bilan;
  equation: string;
  incomplete: boolean;
  danger: Danger;
}
export type MesureReaction = Reaction & ResultatReaction & { texte: string; valeur: string };
export const moteurReaction = definirMoteur<Reaction, ResultatReaction, MesureReaction>({
  id: 'reaction-chimique',
  version: VERSION_MODELE_REACTION,
  calculer(m) {
    const f = bilanFer(m);
    return {
      marche: enMarche(m), masse: masseBouteille(m), gaz: gazForme(m), mFe: f.fe, mS: f.s, mFeS: f.mFeS, total: f.fe + f.s + f.mFeS, limitant: f.limitant,
      bilan: bilanAtomes(m.eq, m.coefs), equation: ecrireEquation(m.eq, m.coefs), incomplete: incomplete(m), danger: danger(m.co),
    };
  },
  mesurer(m, r) {
    const [texte, valeur] = {
      bouteille: () => [`Bouteille ${m.bouchon ? 'fermée' : 'ouverte'}, ${!m.melange ? 'avant la réaction' : m.xb < 1 ? 'pendant la réaction' : 'après la réaction'}`, `${fr(r.masse, 2)} g`],
      fer: () => [m.xf >= 1 ? `${m.fe} g de fer et ${m.s} g de soufre chauffés : reste ${fr(r.mFe, 2)} g de fer, ${fr(r.mS, 2)} g de soufre` : `Mélange de ${m.fe} g de fer et ${m.s} g de soufre`, m.xf >= 1 ? `${fr(r.mFeS, 2)} g de sulfure de fer` : `${fr(r.total, 2)} g en tout`],
      atomes: () => [r.equation, r.bilan.equilibree ? `${fr(r.bilan.masseReactifs, 1)} g → ${fr(r.bilan.masseProduits, 1)} g` : 'non équilibrée'],
      fourneau: () => [`Fenêtre ${m.fenetre ? 'ouverte' : 'fermée'}, ${fr(m.t, 0)} min`, nomAir(m)],
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});

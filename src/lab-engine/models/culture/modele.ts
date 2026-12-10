/**
 * Modèle « bacs de culture » (SVT 6e, L5 : améliorer la production des végétaux).
 * Quatre bacs de jeunes plants de mil ; dans chacun, l'élève choisit l'arrosage et le sol (sable
 * seul ou sable + compost) avant de semer, puis fait passer les semaines et mesure les plants.
 * Croissance logistique ; les coefficients (taille maximale, effets de l'eau et du compost, variation
 * entre plants) sont des hypothèses d'ordre de grandeur, à vérifier : seules les comparaisons
 * qualitatives (manque d'eau, excès d'eau, apport de compost) sont visées.
 */
import { alea } from '../choix/modele';

export const VERSION_MODELE_CULTURE = '1.0.0';
export const BACS = ['A', 'B', 'C', 'D'] as const;
export type NomBac = (typeof BACS)[number];
export const PLANTS = 5;
export const SEMAINES_MAX = 8;
export const HAUTEUR_MAX = 80; // cm, plant bien nourri au bout de 8 semaines (hypothèse)

export type Arrosage = 0 | 1 | 2 | 3;
export const NOM_ARROSAGE = ['aucun arrosage', 'peu d’eau', 'arrosage suffisant', 'trop d’eau (sol détrempé)'];
export const EFFET_EAU = [0.12, 0.55, 1, 0.65];
export const EFFET_SOL = { sable: 0.6, compost: 1 } as const;
export type Sol = keyof typeof EFFET_SOL;
export const NOM_SOL: Record<Sol, string> = { sable: 'sable seul', compost: 'sable + compost' };

export interface Bac {
  arrosage: Arrosage;
  sol: Sol;
}
export interface Culture {
  bacs: Record<NomBac, Bac>;
  semaine: number;
  graine: number;
}

export const cultureDepart = (): Culture => ({
  bacs: { A: { arrosage: 2, sol: 'sable' }, B: { arrosage: 2, sol: 'sable' }, C: { arrosage: 2, sol: 'sable' }, D: { arrosage: 2, sol: 'sable' } },
  semaine: 0,
  graine: 1,
});

/** On ne change un bac qu'avant de semer (semaine 0). */
export function regler(c: Culture, b: NomBac, r: Partial<Bac>): Culture {
  if (c.semaine > 0) return c;
  return { ...c, bacs: { ...c.bacs, [b]: { ...c.bacs[b], ...r } } };
}
export const avancer = (c: Culture, n = 1): Culture => ({ ...c, semaine: Math.min(SEMAINES_MAX, c.semaine + n) });
export const nouvelleCulture = (c: Culture): Culture => ({ ...c, semaine: 0, graine: c.graine + 1 });

const logistique = (w: number) => 1 / (1 + Math.exp(-0.9 * (w - 4))) - 1 / (1 + Math.exp(3.6));

/** Hauteurs (cm, au demi-centimètre) des plants d'un bac à la semaine courante. */
export function hauteurs(c: Culture, b: NomBac): number[] {
  const bac = c.bacs[b];
  const r = alea(c.graine * 97 + BACS.indexOf(b) * 13 + 7);
  const f = EFFET_EAU[bac.arrosage] * EFFET_SOL[bac.sol];
  const norme = logistique(SEMAINES_MAX);
  return Array.from({ length: PLANTS }, () => {
    const v = 0.9 + r() * 0.2;
    const h = c.semaine === 0 ? 0 : HAUTEUR_MAX * f * v * (logistique(c.semaine) / norme);
    return Math.round(h * 2) / 2;
  });
}
export const moyenne = (xs: number[]) => Math.round((xs.reduce((s, x) => s + x, 0) / xs.length) * 10) / 10;
export const texteBac = (b: Bac) => `${NOM_ARROSAGE[b.arrosage]}, ${NOM_SOL[b.sol]}`;
export const texteCm = (x: number) => `${String(x).replace('.', ',')} cm`;

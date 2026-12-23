/**
 * Modèle « maquette d'érosion » (SVT 6e, L12 : éléments et diversité des paysages). La version 2
 * y ajoute l'observation de quatre paysages (paysages.ts), dans le même montage.
 * Un bac incliné contient quatre bandes de 10 cm de haut ; pour chacune l'élève choisit la roche
 * (dure, argile, sable) et la présence de végétation, puis fait tomber des averses (faibles ou
 * fortes) ou souffler le vent, et mesure la hauteur restante des bandes, les dépôts du bassin et
 * la dune.
 * Règles qualitatives du cours : les roches dures résistent, les roches tendres et meubles
 * s'usent ; la végétation protège ; le vent déplace le sable. Les épaisseurs enlevées à chaque
 * averse ou coup de vent sont des hypothèses de maquette, à vérifier.
 */
import { observationDepart, type Observation } from './paysages';

export const VERSION_MODELE_EROSION = '2.0.0';
export const BANDES = ['A', 'B', 'C', 'D'] as const;
export type NomBande = (typeof BANDES)[number];
export const HAUTEUR = 10; // cm
export type Roche = 'dure' | 'argile' | 'sable';
export const NOM_ROCHE: Record<Roche, string> = { dure: 'roche dure (basalte)', argile: 'argile (tendre)', sable: 'sable (meuble)' };
export const K_PLUIE: Record<Roche, number> = { dure: 0.03, argile: 0.25, sable: 0.6 };
export const K_VENT: Record<Roche, number> = { dure: 0.01, argile: 0.05, sable: 0.5 };
export const PROTECTION_VEGETATION = { pluie: 0.15, vent: 0.1 };

export interface Bande {
  roche: Roche;
  vegetation: boolean;
}
export interface Maquette extends Observation {
  bandes: Record<NomBande, Bande>;
  hauteurs: Record<NomBande, number>;
  averses: number;
  coupsDeVent: number;
  pluieForte: boolean;
  /** Épaisseur de dépôt dans le bassin (cm, matériaux venus des quatre bandes). */
  bassin: number;
  /** Hauteur de la dune (cm). */
  dune: number;
}

const r2 = (x: number) => Math.round(x * 100) / 100;
const tout = <T,>(f: (b: NomBande) => T) => Object.fromEntries(BANDES.map((b) => [b, f(b)])) as Record<NomBande, T>;

const bacDepart = () => ({ hauteurs: tout(() => HAUTEUR), averses: 0, coupsDeVent: 0, bassin: 0, dune: 0 });
export const maquetteDepart = (): Maquette => ({
  ...observationDepart(),
  ...bacDepart(),
  pluieForte: false,
  bandes: { A: { roche: 'dure', vegetation: false }, B: { roche: 'argile', vegetation: false }, C: { roche: 'sable', vegetation: false }, D: { roche: 'sable', vegetation: true } },
});
export const commencee = (m: Maquette) => m.averses + m.coupsDeVent > 0;

export function regler(m: Maquette, b: NomBande, r: Partial<Bande>): Maquette {
  if (commencee(m)) return m;
  return { ...m, bandes: { ...m.bandes, [b]: { ...m.bandes[b], ...r } } };
}
export const pluieForte = (m: Maquette, v: boolean): Maquette => ({ ...m, pluieForte: v });

export function averse(m: Maquette): Maquette {
  let enleve = 0;
  const hauteurs = tout((b) => {
    const { roche, vegetation } = m.bandes[b];
    const e = Math.min(m.hauteurs[b], K_PLUIE[roche] * (m.pluieForte ? 2 : 1) * (vegetation ? PROTECTION_VEGETATION.pluie : 1));
    enleve += e;
    return r2(m.hauteurs[b] - e);
  });
  return { ...m, hauteurs, averses: m.averses + 1, bassin: r2(m.bassin + enleve / 4) };
}
export function vent(m: Maquette): Maquette {
  let enleve = 0;
  const hauteurs = tout((b) => {
    const { roche, vegetation } = m.bandes[b];
    const e = Math.min(m.hauteurs[b], K_VENT[roche] * (vegetation ? PROTECTION_VEGETATION.vent : 1));
    enleve += roche === 'sable' ? e : 0;
    return r2(m.hauteurs[b] - e);
  });
  return { ...m, hauteurs, coupsDeVent: m.coupsDeVent + 1, dune: r2(m.dune + enleve * 0.8) };
}
export const recommencer = (m: Maquette): Maquette => ({ ...m, ...bacDepart() });
export const texteBande = (b: Bande) => `${NOM_ROCHE[b.roche]}${b.vegetation ? ', avec végétation' : ''}`;
export const texteCm = (x: number) => `${String(Math.round(x * 10) / 10).replace('.', ',')} cm`;

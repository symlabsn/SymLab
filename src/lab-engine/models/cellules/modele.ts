/**
 * Modèle « microscope optique » (SVT 6e, L7 : cellule et division cellulaire).
 * L'élève place une préparation (épiderme d'oignon, levures, infusion de paramécies), choisit
 * l'objectif, fait la mise au point, colore, déplace la lame et compte ce qu'il voit.
 * Grandeurs : oculaire ×10, indice de champ 18 mm (champ de 4,5 mm, 1,8 mm, 0,45 mm) ; cellule
 * d'épiderme d'oignon 300 × 60 µm ; levure 6 µm ; paramécie 200 × 50 µm (ordres de grandeur
 * du cours). Proportions de levures bourgeonnantes et de paramécies en division : hypothèses de
 * travail, à vérifier.
 */
import { alea } from '../choix/modele';

export const VERSION_MODELE_CELLULES = '1.0.0';
export type Preparation = 'oignon' | 'levure' | 'paramecie';
export const PREPARATIONS: Preparation[] = ['oignon', 'levure', 'paramecie'];
export const NOM_PREPARATION: Record<Preparation, string> = { oignon: 'épiderme d’oignon', levure: 'levures de boulanger', paramecie: 'infusion (paramécies)' };
export type Objectif = 4 | 10 | 40;
export const OBJECTIFS: Objectif[] = [4, 10, 40];
export const OCULAIRE = 10;
export const INDICE_CHAMP = 18000; // µm
export const champ = (o: Objectif) => INDICE_CHAMP / o; // diamètre du champ, µm
export const CIBLE: Record<Objectif, number> = { 4: 50, 10: 54, 40: 57 };
export const TOLERANCE: Record<Objectif, number> = { 4: 10, 10: 5, 40: 2 };
export const OIGNON = { longueur: 300, largeur: 60 };
export const LEVURE = 6;
export const PARAMECIE = { longueur: 200, largeur: 50 };
/** Cadre de comptage des levures (côté, µm). */
export const CADRE = 150;

export interface Microscope {
  prep: Preparation | null;
  objectif: Objectif;
  colorant: boolean;
  vis: number;
  champ: number;
  compteDiametre: number | null;
  compteIndividus: number | null;
  compteDivision: number | null;
}

export const microscopeDepart = (): Microscope => ({ prep: null, objectif: 4, colorant: false, vis: 30, champ: 1, compteDiametre: null, compteIndividus: null, compteDivision: null });

export const nette = (m: Microscope) => !!m.prep && Math.abs(m.vis - CIBLE[m.objectif]) <= TOLERANCE[m.objectif];
export const flou = (m: Microscope) => Math.max(0, Math.abs(m.vis - CIBLE[m.objectif]) - TOLERANCE[m.objectif]);
const sansComptes = (m: Microscope): Microscope => ({ ...m, compteDiametre: null, compteIndividus: null, compteDivision: null });

export const placer = (m: Microscope, p: Preparation | null): Microscope => sansComptes({ ...m, prep: p, colorant: false, objectif: 4 });
export const objectif = (m: Microscope, o: Objectif): Microscope => (OBJECTIFS.includes(o) ? sansComptes({ ...m, objectif: o }) : m);
export const colorer = (m: Microscope): Microscope => (m.prep ? { ...m, colorant: true } : m);
export const tourner = (m: Microscope, d: number): Microscope => ({ ...m, vis: Math.max(0, Math.min(100, m.vis + d)) });
export const deplacer = (m: Microscope): Microscope => sansComptes({ ...m, champ: m.champ + 1 });
export const noter = (m: Microscope, cle: 'compteDiametre' | 'compteIndividus' | 'compteDivision', n: number | null): Microscope => ({ ...m, [cle]: n != null && Number.isFinite(n) && n >= 0 ? Math.round(n) : null });

export interface Objet {
  x: number;
  y: number;
  /** Levure bourgeonnante ou paramécie en train de se diviser. */
  division: boolean;
  angle: number;
}

/**
 * Objets d'une préparation dans un carré de demi-côté `rayon` autour du centre du champ (µm).
 * Grille fixe tirée au hasard case par case : le même objet reste au même endroit quand on change
 * d'objectif ; « déplacer la lame » change le tirage.
 */
export function objets(prep: Preparation, graine: number, rayon: number): Objet[] {
  if (prep === 'oignon') return [];
  const pas = prep === 'levure' ? 45 : 500;
  const p = prep === 'levure' ? 0.9 : 0.7;
  const pDiv = prep === 'levure' ? 0.3 : 0.15;
  const n = Math.ceil(rayon / pas);
  const res: Objet[] = [];
  for (let i = -n; i <= n; i++)
    for (let j = -n; j <= n; j++) {
      const r = alea(graine * 1_000_003 + (i + 5000) * 10_007 + (j + 5000));
      if (r() > p) continue;
      const o = { x: (i + r() * 0.8 - 0.4) * pas, y: (j + r() * 0.8 - 0.4) * pas, division: r() < pDiv, angle: r() * 180 };
      if (Math.abs(o.x) <= rayon && Math.abs(o.y) <= rayon) res.push(o);
    }
  return res;
}

/** Ce qu'il faut compter : levures dans le cadre (×40), paramécies dans le champ. */
export function compteVrai(m: Microscope): { individus: number; division: number } | null {
  if (!m.prep || m.prep === 'oignon') return null;
  const R = champ(m.objectif) / 2;
  const os = m.prep === 'levure' ? objets('levure', m.champ, CADRE / 2) : objets('paramecie', m.champ, R).filter((o) => Math.hypot(o.x, o.y) <= R);
  return { individus: os.length, division: os.filter((o) => o.division).length };
}

/** Nombre de cellules d'oignon alignées sur le diamètre horizontal du champ. */
export const cellulesSurDiametre = (o: Objectif) => champ(o) / OIGNON.longueur;
export const texteUm = (x: number) => (x >= 1000 ? `${String(Math.round(x / 10) / 100).replace('.', ',')} mm` : `${String(Math.round(x * 10) / 10).replace('.', ',')} µm`);

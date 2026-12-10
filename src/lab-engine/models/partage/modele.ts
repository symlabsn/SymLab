/**
 * Modèle « partage décimal » (Maths 6e, A6 : division des décimaux).
 * Un nombre est représenté par des blocs de numération (voir le modèle « blocs décimaux ») posés en
 * tas. On le partage en n parts égales : à chaque distribution, chaque part reçoit un bloc d'une même
 * colonne ; quand il ne reste pas assez de blocs d'une colonne, on en casse un en dix. Ce qui reste
 * dans le tas à la fin est le reste.
 */
import { COLONNES, POIDS, comptesDe, vide, type Colonne, type Comptes } from '../blocs/modele';

export const VERSION_MODELE_PARTAGE = '1.0.0';
export const PARTS_MIN = 2;
export const PARTS_MAX = 10;
export const NOMBRE_MAX = 9999; // 99,99 en centièmes

export interface Partage {
  /** Nombre à partager (en centièmes) et nombre de parts. */
  nombre: number;
  parts: number;
  tas: Comptes;
  /** Contenu de chaque part (toutes les parts sont identiques). */
  parPart: Comptes;
  echanges: number;
}

export const partageDepart = (nombre = 750, parts = 3): Partage => ({ nombre, parts, tas: comptesDe(nombre), parPart: vide(), echanges: 0 });
export const regler = (p: Partage, nombre: number, parts: number): Partage =>
  partageDepart(Math.max(1, Math.min(NOMBRE_MAX, Math.round(nombre))), Math.max(PARTS_MIN, Math.min(PARTS_MAX, Math.round(parts))));

export const peutDistribuer = (p: Partage, k: Colonne) => p.tas[k] >= p.parts;
export function distribuer(p: Partage, k: Colonne): Partage {
  if (!peutDistribuer(p, k)) return p;
  const fois = Math.floor(p.tas[k] / p.parts);
  return { ...p, tas: { ...p.tas, [k]: p.tas[k] - fois * p.parts }, parPart: { ...p.parPart, [k]: p.parPart[k] + fois } };
}
const suivante = (k: Colonne) => COLONNES[COLONNES.indexOf(k) + 1] as Colonne | undefined;
export const peutCasser = (p: Partage, k: Colonne) => !!suivante(k) && p.tas[k] > 0;
export function casser(p: Partage, k: Colonne): Partage {
  if (!peutCasser(p, k)) return p;
  const s = suivante(k) as Colonne;
  return { ...p, tas: { ...p.tas, [k]: p.tas[k] - 1, [s]: p.tas[s] + 10 }, echanges: p.echanges + 1 };
}

export const valeurComptes = (c: Comptes) => COLONNES.reduce((s, k) => s + c[k] * POIDS[k], 0);
/** Le partage est terminé quand plus aucune distribution n'est possible et qu'on ne peut plus rien casser d'utile. */
export const bloque = (p: Partage) => COLONNES.every((k) => !peutDistribuer(p, k)) && COLONNES.every((k) => k === 'centiemes' || p.tas[k] === 0);

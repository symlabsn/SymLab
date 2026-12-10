/**
 * Modèle « remplissage d'un bidon » (Maths 6e, A8 : proportionnalité).
 * Un robinet au débit réglé (constant) remplit un bidon gradué de 20 L. Le temps d'ouverture
 * s'ajoute par demi-minutes. Le bidon peut contenir de l'eau au départ ; il déborde au-delà de 20 L.
 * Volumes en décilitres entiers, temps en secondes.
 */
export const VERSION_MODELE_REMPLISSAGE = '1.0.0';
export const CAPACITE = 200; // dL
export const DEBITS = [4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 30]; // dL par minute

export interface Remplissage {
  /** Débit du robinet (dL/min), eau présente au départ (dL), temps d'ouverture cumulé (s). */
  debit: number;
  initial: number;
  t: number;
}

export const remplissageDepart = (debit = 12, initial = 0): Remplissage => ({ debit, initial, t: 0 });
/** Volume d'eau dans le bidon (dL). */
export const volume = (r: Remplissage) => Math.min(CAPACITE, r.initial + (r.debit * r.t) / 60);
export const deborde = (r: Remplissage) => r.initial + (r.debit * r.t) / 60 > CAPACITE;

export const ouvrir = (r: Remplissage, secondes: number): Remplissage => ({ ...r, t: r.t + Math.max(0, Math.round(secondes / 30) * 30) });
export const vider = (r: Remplissage): Remplissage => ({ ...r, t: 0 });
export const reglerDebit = (r: Remplissage, d: number): Remplissage => (DEBITS.includes(d) ? { ...r, debit: d, t: 0 } : r);
export const reglerInitial = (r: Remplissage, dl: number): Remplissage => ({ ...r, initial: Math.max(0, Math.min(100, Math.round(dl))), t: 0 });

export const texteTemps = (s: number) => {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return r ? `${m} min ${r} s` : `${m} min`;
};
/** dL → « 3,6 L ». */
export const texteLitres = (dl: number) => {
  const v = Math.round(dl);
  return `${Math.floor(v / 10)}${v % 10 ? `,${v % 10}` : ''} L`;
};

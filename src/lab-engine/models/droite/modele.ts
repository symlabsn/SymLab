/**
 * Modèle « droite graduée » (Maths 6e, A4 rangement des décimaux, A9 nombres relatifs).
 * Une règle graduée en unités, dixièmes et centièmes ; un curseur qu'on déplace ; des cartes
 * portant des nombres que l'élève pose sur la règle. Valeurs en centièmes entiers (signés).
 */
export const VERSION_MODELE_DROITE = '1.0.0';

export interface Carte {
  id: string;
  /** Nombre écrit sur la carte (en centièmes). */
  valeur: number;
  /** Abscisse où l'élève l'a posée (en centièmes), ou null. */
  pose: number | null;
}

export interface Droite {
  min: number;
  max: number;
  curseur: number;
  /** 0 : graduation lue au dixième ; 1 : loupe, graduation lue au centième. */
  loupe: 0 | 1;
  cartes: Carte[];
  choisie: string | null;
}

export const pas = (d: Droite) => (d.loupe ? 1 : 10);
const borner = (d: Droite, v: number) => Math.max(d.min, Math.min(d.max, Math.round(v)));

export const droiteDepart = (min: number, max: number, valeurs: [string, number][], curseur = 0): Droite => ({
  min,
  max,
  curseur: Math.max(min, Math.min(max, curseur)),
  loupe: 0,
  cartes: valeurs.map(([id, valeur]) => ({ id, valeur, pose: null })),
  choisie: null,
});

export const deplacer = (d: Droite, delta: number): Droite => ({ ...d, curseur: borner(d, d.curseur + delta) });
/** Toucher la règle : le curseur va à la graduation la plus proche (au pas de la loupe). */
export const viser = (d: Droite, v: number): Droite => ({ ...d, curseur: borner(d, Math.round(v / pas(d)) * pas(d)) });
export const basculerLoupe = (d: Droite): Droite => ({ ...d, loupe: d.loupe ? 0 : 1 });
export const choisir = (d: Droite, id: string | null): Droite => (id === null || d.cartes.some((c) => c.id === id) ? { ...d, choisie: id } : d);
export function poser(d: Droite): Droite {
  if (!d.choisie) return d;
  return { ...d, cartes: d.cartes.map((c) => (c.id === d.choisie ? { ...c, pose: d.curseur } : c)), choisie: null };
}
export const reprendre = (d: Droite, id: string): Droite => ({ ...d, cartes: d.cartes.map((c) => (c.id === id ? { ...c, pose: null } : c)), choisie: id });

/** Écriture d'un nombre de centièmes signé : −250 → « −2,5 », 105 → « 1,05 ». */
export function texteNombre(c: number): string {
  const s = c < 0 ? '−' : '';
  const a = Math.abs(c);
  const e = Math.floor(a / 100);
  const r = a % 100;
  return r === 0 ? `${s}${e}` : `${s}${e},${String(r).padStart(2, '0').replace(/0$/, '')}`;
}
export const bienPlacee = (c: Carte) => c.pose === c.valeur;

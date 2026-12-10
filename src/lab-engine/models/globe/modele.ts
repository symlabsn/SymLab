/**
 * Modèle « globe terrestre » (Maths 6e, G9 : repérage sur la sphère).
 * Un point du globe est repéré par sa latitude (de 90° S à 90° N) et sa longitude (de 180° O à 180° E),
 * en degrés entiers. Convention interne : latitude positive au Nord, longitude positive à l'Est.
 * Le globe est une sphère de rayon 1 ; l'axe des pôles est l'axe y de la scène.
 */
export const VERSION_MODELE_GLOBE = '1.0.0';

export type Repere = 'equateur' | 'greenwich' | 'poles' | 'paralleles' | 'meridiens';
export const REPERES: Repere[] = ['equateur', 'greenwich', 'poles', 'paralleles', 'meridiens'];

export interface PointGlobe {
  id: string;
  lat: number;
  lon: number;
  /** Point fourni par l'énoncé : on ne peut ni le déplacer ni l'effacer. */
  fixe: boolean;
}

export interface Globe {
  points: PointGlobe[];
  /** Point visé par le curseur de lecture des coordonnées (instrument). */
  lu: string | null;
  reperesVus: Repere[];
}

const NOMS_LIBRES = ['P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W'];

/** Ramène une longitude dans ]-180 ; 180]. */
export function normaliserLon(lon: number): number {
  let l = Math.round(lon) % 360;
  if (l > 180) l -= 360;
  if (l <= -180) l += 360;
  return l;
}
export const bornerLat = (lat: number) => Math.max(-90, Math.min(90, Math.round(lat)));

export const globeDepart = (points: PointGlobe[] = []): Globe => ({ points, lu: null, reperesVus: [] });

export function placer(g: Globe, lat: number, lon: number): Globe {
  const id = NOMS_LIBRES.find((n) => !g.points.some((p) => p.id === n));
  if (!id) return g;
  const la = bornerLat(lat);
  const p: PointGlobe = { id, lat: la, lon: Math.abs(la) === 90 ? 0 : normaliserLon(lon), fixe: false };
  return { ...g, points: [...g.points, p], lu: id };
}

export function effacer(g: Globe, id: string): Globe {
  const p = g.points.find((x) => x.id === id);
  if (!p || p.fixe) return g;
  return { ...g, points: g.points.filter((x) => x.id !== id), lu: g.lu === id ? null : g.lu };
}

export const lire = (g: Globe, id: string | null): Globe => (id === null || g.points.some((p) => p.id === id) ? { ...g, lu: id } : g);

export const toucherRepere = (g: Globe, r: Repere): Globe => (g.reperesVus.includes(r) ? g : { ...g, reperesVus: [...g.reperesVus, r] });

/** Texte d'une latitude ou d'une longitude : « 30° S », « 45° E », « 0° ». */
export const texteLat = (lat: number) => (lat === 0 ? '0°' : `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}`);
export const texteLon = (lon: number) => (lon === 0 || lon === 180 ? `${Math.abs(lon)}°` : `${Math.abs(lon)}° ${lon > 0 ? 'E' : 'O'}`);
export const texteCoord = (lat: number, lon: number) => `latitude ${texteLat(lat)} ; longitude ${texteLon(lon)}`;

/** Point diamétralement opposé (antipode). */
export const antipode = (lat: number, lon: number) => ({ lat: -lat, lon: normaliserLon(lon + 180) });

const RAD = Math.PI / 180;
/** Position sur la sphère de rayon r (y vers le pôle Nord, longitude 0 vers +z, Est vers +x). */
export function versVecteur(lat: number, lon: number, r = 1): [number, number, number] {
  return [r * Math.cos(lat * RAD) * Math.sin(lon * RAD), r * Math.sin(lat * RAD), r * Math.cos(lat * RAD) * Math.cos(lon * RAD)];
}
/** Coordonnées (en degrés, non arrondies) d'un point de l'espace vu depuis le centre. */
export function depuisVecteur(x: number, y: number, z: number): { lat: number; lon: number } {
  const n = Math.hypot(x, y, z) || 1;
  return { lat: Math.asin(y / n) / RAD, lon: Math.atan2(x, z) / RAD };
}
/** Arrondi d'un toucher au pas de la grille (5° par défaut). */
export const auPas = (v: number, pas = 5) => Math.round(v / pas) * pas;

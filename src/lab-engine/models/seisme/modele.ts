/**
 * Séismes et structure du globe (SVT 4e, L13) : rupture d'une faille, sismographe, ondes P et S,
 * intensité et constructions, couches du globe, séismes du monde. Fonctions pures, sans affichage.
 */
import { COUCHES, LIMITES, type Onde } from './ondes';

export const VERSION_MODELE_SEISME = '1.0.0';
const borne = (a: number, x: number, b: number) => Math.min(b, Math.max(a, x));

// ——— Faille
export const [T_RUPTURE, DUREE_FAILLE] = [6, 14];
/** Décalage le long de la faille (m), ordre de grandeur. */
export const rejet = (M: number) => 10 ** (0.5 * M - 3.3);
/** Énergie comparée à celle d'un séisme de magnitude 5. */
export const energie = (M: number) => 10 ** (1.5 * (M - 5));
export const charge = (t: number) => borne(0, t / T_RUPTURE, 1);
export const rompu = (t: number) => t >= T_RUPTURE;
/** Force des secousses (0 à 1) après la rupture. */
export const secousse = (t: number) => (t < T_RUPTURE ? 0 : Math.min(1, (t - T_RUPTURE) * 3) * Math.exp(-(t - T_RUPTURE) / 3));

// ——— Intensité (échelle MSK, I à XII)
export const intensite = (M: number, h: number, d: number) => borne(1, Math.round(1.5 * M - 3.5 * Math.log10(Math.hypot(d, h)) + 3), 12);
export const ROMAINS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export interface Classe { id: string; nom: string; de: number; a: number; effets: string }
export const CLASSES: Classe[] = [
  { id: 'i', nom: 'I à III', de: 1, a: 3, effets: 'presque rien, on sent à peine' },
  { id: 'iv', nom: 'IV à V', de: 4, a: 5, effets: 'les objets tremblent, les dormeurs se réveillent' },
  { id: 'vi', nom: 'VI à VII', de: 6, a: 7, effets: 'fissures dans les murs, tuiles et enduits tombent' },
  { id: 'viii', nom: 'VIII à IX', de: 8, a: 9, effets: 'maisons fragiles détruites, béton fissuré' },
  { id: 'x', nom: 'X à XII', de: 10, a: 12, effets: 'la plupart des bâtiments s’effondrent' },
];
export const classeDe = (i: number) => CLASSES.find((c) => i >= c.de && i <= c.a)!;
export type VilleId = 'a' | 'b' | 'c';
/** Le séisme étudié au poste « villes » : magnitude 7, foyer à 15 km. */
export const SEISME_VILLES = { M: 7, h: 15 };
export const VILLES: { id: VilleId; nom: string; d: number }[] = [{ id: 'a', nom: 'ville A', d: 10 }, { id: 'b', nom: 'ville B', d: 70 }, { id: 'c', nom: 'ville C', d: 400 }];
export const ville = (id: VilleId) => VILLES.find((v) => v.id === id)!;
export const intensiteVille = (id: VilleId) => intensite(SEISME_VILLES.M, SEISME_VILLES.h, ville(id).d);
/** Dégâts de 0 (aucun) à 1 (effondré) selon la construction. */
export type Construction = 'banco' | 'beton' | 'parasismique';
export const CONSTRUCTIONS: Record<Construction, string> = { banco: 'murs de briques sans attaches', beton: 'béton ordinaire', parasismique: 'construction parasismique' };
export const degats = (c: Construction, i: number) => borne(0, (i - { banco: 5, beton: 7, parasismique: 9 }[c]) / { banco: 4, beton: 3.5, parasismique: 7 }[c], 1);
export const DUREE_VILLE = 8;

// ——— Sismographe
export const [VP, VS, VL] = [6, 3.5, 3];
export const DUREE_SISMO = 130;
export type StationId = 'nord' | 'est' | 'sud';
/** Stations (km) sur la carte ; épicentre en (0, 0). */
export const STATIONS: { id: StationId; nom: string; x: number; y: number }[] = [{ id: 'nord', nom: 'station nord', x: -60, y: 200 }, { id: 'est', nom: 'station est', x: 280, y: 60 }, { id: 'sud', nom: 'station sud', x: -90, y: -120 }];
export const distanceStation = (id: StationId) => { const s = STATIONS.find((x) => x.id === id)!; return Math.hypot(s.x, s.y); };
export const arrivees = (d: number) => ({ P: d / VP, S: d / VS, L: d / VL });
export const ecartSP = (d: number) => d / VS - d / VP;
export const distanceDepuisEcart = (s: number) => s / (1 / VS - 1 / VP);
const paquet = (t: number, t0: number, duree: number, f: number, a: number) => (t < t0 ? 0 : a * Math.min(1, (t - t0) * 1.4) * Math.exp(-(t - t0) / duree) * (Math.sin(6.283 * f * (t - t0)) + 0.45 * Math.sin(6.283 * f * 1.7 * (t - t0) + 1.3)));
/** Mouvement du sol (−1 à 1 environ) à la distance d (km), au temps t (s). */
export function signal(t: number, d: number): number { const a = arrivees(d); return paquet(t, a.P, 7, 1.1, 0.24) + paquet(t, a.S, 8, 0.8, 0.5) + paquet(t, a.L, 14, 0.36, 0.72); }
export type Groupe = 'P' | 'S' | 'L';
export const GROUPES: Record<Groupe, string> = { P: 'les premières, rapides et faibles', S: 'les deuxièmes, plus fortes', L: 'les dernières, lentes et amples, en surface' };

// ——— Ondes dans un ressort et dans la matière
export type Milieu = 'solide' | 'liquide';
export const cleOnde = (o: Onde, m: Milieu) => `${o}-${m}`;
export const traverse = (o: Onde, m: Milieu) => o === 'P' || m === 'solide';
export const DUREE_ONDE = 6;

// ——— Séismes du monde
export interface Lieu { id: string; nom: string; lon: number; lat: number; souvent: boolean; note: string }
export const LIEUX: Lieu[] = [
  { id: 'japon', nom: 'Japon', lon: 141, lat: 38, souvent: true, note: 'quatre plaques se rencontrent ; en 2011, magnitude 9,1 et tsunami' },
  { id: 'senegal', nom: 'Sénégal', lon: -15, lat: 14.5, souvent: false, note: 'au milieu d’une plaque, loin des limites : séismes rares et faibles' },
  { id: 'haiti', nom: 'Haïti', lon: -72.5, lat: 18.5, souvent: true, note: 'sur une limite de plaques ; en 2010, un séisme a détruit une partie de Port-au-Prince' },
  { id: 'chili', nom: 'Chili', lon: -73, lat: -38, souvent: true, note: 'en 1960, le plus fort séisme mesuré : magnitude 9,5' },
  { id: 'bresil', nom: 'centre du Brésil', lon: -52, lat: -12, souvent: false, note: 'au milieu d’une plaque' },
  { id: 'nepal', nom: 'Népal', lon: 85, lat: 28, souvent: true, note: 'l’Inde pousse l’Asie et soulève l’Himalaya ; séisme de 2015, magnitude 7,8' },
  { id: 'australie', nom: 'centre de l’Australie', lon: 134, lat: -24, souvent: false, note: 'au milieu d’une plaque' },
  { id: 'turquie', nom: 'Turquie', lon: 37, lat: 38, souvent: true, note: 'grandes failles entre plaques ; en 2023, magnitude 7,8' },
];
export const lieu = (id: string) => LIEUX.find((l) => l.id === id) ?? LIEUX[0];

export type PosteSeisme = 'faille' | 'sismographe' | 'ondes' | 'villes' | 'globe' | 'monde';
export interface Seisme {
  poste: PosteSeisme;
  magnitude: number; profondeur: number; secondes: number;
  station: StationId; temps: number; noms: Partial<Record<Groupe, Groupe>>; groupe: Groupe; cercles: StationId[];
  onde: Onde; milieu: Milieu; phase: number; essais: string[];
  ville: VilleId; tVille: number; vues: VilleId[]; degres: Partial<Record<VilleId, string>>;
  sonde: number; limites: number[]; couches: string[]; minutes: number; ondesVues: boolean;
  lieu: string; risques: Partial<Record<string, boolean>>; plaques: boolean;
  marche: boolean;
}
export const seismeDepart = (p: Partial<Seisme> = {}): Seisme => ({
  poste: 'faille', magnitude: 7, profondeur: 15, secondes: 0, station: 'nord', temps: 0, noms: {}, groupe: 'P', cercles: [], onde: 'P', milieu: 'solide', phase: 0, essais: [],
  ville: 'a', tVille: 0, vues: [], degres: {}, sonde: 0, limites: [], couches: [], minutes: 0, ondesVues: false, lieu: 'japon', risques: {}, plaques: false, marche: false, ...p,
});
export const nbNoms = (m: Seisme) => (['P', 'S', 'L'] as Groupe[]).filter((g) => m.noms[g] === g).length;
export const nbVilles = (m: Seisme) => VILLES.filter((v) => m.degres[v.id] === classeDe(intensiteVille(v.id)).id).length;
export const nbLieux = (m: Seisme) => LIEUX.filter((l) => m.risques[l.id] === l.souvent).length;
export const aTrouver = (m: Seisme) => COUCHES.find((c) => !m.couches.includes(c.id)) ?? null;
/** Limite nette voisine de la profondeur sondée, ou null. */
export const limiteProche = (z: number) => LIMITES.find((l) => Math.abs(z - l) <= (l < 100 ? 40 : 160)) ?? null;
const plus = <T,>(l: T[], x: T) => (l.includes(x) ? l : [...l, x]);
export const DUREE_GLOBE = 22;
export function passer(m: Seisme, dt: number): Seisme {
  if (m.poste === 'faille') { const t = Math.min(DUREE_FAILLE, m.secondes + dt); return { ...m, secondes: t, marche: t < DUREE_FAILLE }; }
  if (m.poste === 'sismographe') { const t = Math.min(DUREE_SISMO, m.temps + dt * 10); const fini = t >= DUREE_SISMO; return { ...m, temps: t, marche: !fini, cercles: fini ? plus(m.cercles, m.station) : m.cercles }; }
  if (m.poste === 'ondes') { const t = Math.min(DUREE_ONDE, m.phase + dt); const fini = t >= DUREE_ONDE; return { ...m, phase: t, marche: !fini, essais: fini ? plus(m.essais, cleOnde(m.onde, m.milieu)) : m.essais }; }
  if (m.poste === 'villes') { const t = Math.min(DUREE_VILLE, m.tVille + dt); const fini = t >= DUREE_VILLE; return { ...m, tVille: t, marche: !fini, vues: fini ? plus(m.vues, m.ville) : m.vues }; }
  if (m.poste === 'globe') { const t = Math.min(DUREE_GLOBE, m.minutes + dt * 2); const fini = t >= DUREE_GLOBE; return { ...m, minutes: t, marche: !fini, ondesVues: m.ondesVues || fini }; }
  return { ...m, marche: false };
}

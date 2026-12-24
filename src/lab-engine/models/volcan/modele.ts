/**
 * Volcanisme (SVT 4e, L11) : maquettes, magma et type d'éruption, appareil volcanique, produits,
 * volcans du monde. Fonctions pures, sans affichage.
 */
export const VERSION_MODELE_VOLCAN = '1.0.0';
const doux = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ——— Maquettes : un liquide coloré et des comprimés effervescents
export type Pate = 'fluide' | 'epaisse';
export const PATES: Record<Pate, string> = { fluide: 'sirop fluide', epaisse: 'purée épaisse' };
export const DUREE_MAQUETTE = 8;
export function maquette(pate: Pate, comprimes: number): { distance: number; hauteur: number; explosive: boolean } {
  const f = pate === 'fluide';
  return { distance: f ? 18 + 5 * comprimes : 4, hauteur: f ? 2 * comprimes : 9 * comprimes, explosive: !f && comprimes > 0 };
}
export const cleEssai = (pate: Pate, comprimes: number) => `${pate}${comprimes ? '-gaz' : ''}`;

// ——— Magma et éruption
export type Style = 'coulee' | 'fontaine' | 'dome' | 'panache' | 'nuee';
export const STYLES: Record<Style, string> = { coulee: 'coulées calmes', fontaine: 'fontaines de lave', dome: 'dôme de lave épaisse', panache: 'explosions et panache de cendres', nuee: 'dôme détruit et nuées ardentes' };
/** Exposant de la viscosité (Pa·s), croissant avec la silice : 10² à 50 %, 10⁹ à 70 %. */
export const exposant = (silice: number) => 2 + (silice - 50) * 0.35;
export const temperatureMagma = (silice: number) => 1150 - (silice - 50) * 15;
export const pression = (silice: number, gaz: number) => exposant(silice) * gaz;
export const SEUIL = 15;
export const explosif = (silice: number, gaz: number) => pression(silice, gaz) > SEUIL;
export function style(silice: number, gaz: number): Style {
  const e = exposant(silice);
  if (explosif(silice, gaz)) return e < 7 ? 'panache' : 'nuee';
  return e >= 4 ? 'dome' : gaz > 3 ? 'fontaine' : 'coulee';
}
/** Vitesse de la lave sur la pente (km/h), ordre de grandeur. */
export const vitesseLave = (silice: number) => 10 ** (1 - 0.5 * (exposant(silice) - 2));
/** Hauteur des projections (m). */
export function hauteurProjections(silice: number, gaz: number): number {
  const s = style(silice, gaz);
  return s === 'panache' || s === 'nuee' ? Math.round((5 + 0.65 * (pression(silice, gaz) - SEUIL)) * 10) * 100 : s === 'dome' ? 0 : s === 'fontaine' ? gaz * 100 : gaz * 10;
}
export const roche = (silice: number) => (silice < 53 ? 'basalte' : silice < 63 ? 'andésite' : silice < 68 ? 'dacite' : 'rhyolite');

export const JOURS = 30;
export const JOUR_ERUPTION = 12;
export const JOUR_EXPLOSION = 16;
export const seismes = (j: number) => Math.round(2 + 78 * doux(3, 12, j) ** 1.6 * (1 - 0.85 * doux(12, 17, j)));
export const gonflement = (j: number, gaz: number) => (10 + 8 * gaz) * doux(4, 12, j) * (1 - 0.75 * doux(12, 24, j));
/** Intensité de l'éruption, de 0 à 1. */
export function activite(silice: number, gaz: number, j: number): number {
  const debut = style(silice, gaz) === 'nuee' ? JOUR_EXPLOSION : JOUR_ERUPTION;
  return doux(debut, debut + 1.2, j) * (1 - doux(25, 29, j));
}
/** Croissance du dôme, de 0 à 1 (détruit par l'explosion). */
export function dome(silice: number, gaz: number, j: number): number {
  const s = style(silice, gaz);
  return s === 'dome' ? doux(12, 24, j) : s === 'nuee' ? doux(12, 15.8, j) * (1 - doux(16, 16.5, j)) : 0;
}
/** Avancée des coulées, de 0 à 1. */
export function avanceLave(silice: number, gaz: number, j: number): number {
  const s = style(silice, gaz);
  return (s === 'coulee' || s === 'fontaine' ? 1 : s === 'dome' ? 0.18 : 0) * doux(12, 24, j);
}
export type Phase = 'repos' | 'signes' | 'eruption' | 'fin';
export const phase = (j: number): Phase => (j < 4 ? 'repos' : j < JOUR_ERUPTION ? 'signes' : j < 27 ? 'eruption' : 'fin');
export const PHASES: Record<Phase, string> = { repos: 'volcan calme', signes: 'signes avant l’éruption', eruption: 'éruption', fin: 'fin de l’éruption' };

// ——— Appareil volcanique
export type Partie = 'chambre' | 'cheminee' | 'cratere' | 'cone' | 'coulee' | 'secondaire';
export const PARTIES: { id: Partie; nom: string; role: string }[] = [
  { id: 'chambre', nom: 'chambre magmatique', role: 'réservoir où le magma s’accumule, à quelques kilomètres sous le volcan' },
  { id: 'cheminee', nom: 'cheminée', role: 'conduit par où le magma monte' },
  { id: 'cratere', nom: 'cratère', role: 'ouverture en creux au sommet' },
  { id: 'cone', nom: 'cône', role: 'montagne faite de laves et de cendres empilées' },
  { id: 'coulee', nom: 'coulée de lave', role: 'lave qui descend la pente puis durcit' },
  { id: 'secondaire', nom: 'cône secondaire', role: 'petite sortie sur le côté, au bout d’un conduit annexe' },
];

// ——— Produits
export type Etat = 'solide' | 'liquide' | 'gaz';
export const ETATS: Record<Etat, string> = { solide: 'solide', liquide: 'liquide', gaz: 'gazeux' };
export const PRODUITS: { id: string; nom: string; etat: Etat; note: string }[] = [
  { id: 'lave', nom: 'lave', etat: 'liquide', note: 'roche fondue sortie du volcan ; elle durcit en refroidissant' },
  { id: 'cendres', nom: 'cendres', etat: 'solide', note: 'grains de moins de 2 mm ; ce n’est pas du bois brûlé' },
  { id: 'vapeur', nom: 'vapeur d’eau', etat: 'gaz', note: 'c’est le gaz le plus abondant' },
  { id: 'bombe', nom: 'bombe volcanique', etat: 'solide', note: 'paquet de lave de plus de 64 mm durci en vol' },
  { id: 'soufre', nom: 'dioxyde de soufre', etat: 'gaz', note: 'gaz piquant et toxique' },
  { id: 'lapilli', nom: 'lapilli', etat: 'solide', note: 'petites pierres de 2 à 64 mm' },
  { id: 'carbone', nom: 'dioxyde de carbone', etat: 'gaz', note: 'gaz sans odeur, dangereux dans les creux' },
  { id: 'ponce', nom: 'pierre ponce', etat: 'solide', note: 'pleine de bulles, elle flotte sur l’eau' },
];

// ——— Volcans du monde
export type Genre = 'effusif' | 'explosif';
export interface Volcan { id: string; nom: string; pays: string; lon: number; lat: number; genre: Genre; indice: string; danger: string; interet: string }
export const VOLCANS: Volcan[] = [
  { id: 'fogo', nom: 'Pico do Fogo', pays: 'Cap-Vert', lon: -24.35, lat: 14.95, genre: 'effusif', indice: 'en 2014 et 2015, des coulées ont avancé pendant 77 jours', danger: 'les villages de Portela et Bangaeira presque entièrement détruits', interet: 'terres noires où poussent vigne et café' },
  { id: 'cameroun', nom: 'mont Cameroun', pays: 'Cameroun', lon: 9.17, lat: 4.2, genre: 'effusif', indice: 'des coulées de lave descendent ses pentes', danger: 'cultures et routes coupées', interet: 'sols très fertiles' },
  { id: 'nyiragongo', nom: 'Nyiragongo', pays: 'RD Congo', lon: 29.25, lat: -1.52, genre: 'effusif', indice: 'un lac de lave très fluide occupe souvent son cratère', danger: 'en 2002, la lave a traversé la ville de Goma', interet: 'pierres pour construire, sols fertiles' },
  { id: 'kilauea', nom: 'Kilauea', pays: 'Hawaï', lon: -155.29, lat: 19.42, genre: 'effusif', indice: 'il fait jaillir des fontaines de lave', danger: 'maisons brûlées par les coulées', interet: 'tourisme et chaleur du sous-sol' },
  { id: 'pelee', nom: 'montagne Pelée', pays: 'Martinique', lon: -61.17, lat: 14.81, genre: 'explosif', indice: 'en 1902, une nuée ardente a dévalé la pente', danger: 'la ville de Saint-Pierre détruite, environ 28 000 morts', interet: 'sols fertiles' },
  { id: 'pinatubo', nom: 'Pinatubo', pays: 'Philippines', lon: 120.35, lat: 15.13, genre: 'explosif', indice: 'en 1991, un panache de cendres est monté à plus de 30 km', danger: 'toits écrasés par les cendres', interet: 'la population avait été évacuée à temps : beaucoup de vies sauvées' },
  { id: 'krakatoa', nom: 'Krakatoa', pays: 'Indonésie', lon: 105.42, lat: -6.1, genre: 'explosif', indice: 'en 1883, l’explosion a détruit une grande partie de l’île', danger: 'vagues géantes sur les côtes', interet: 'laboratoire naturel : la vie est revenue sur l’île' },
  { id: 'vesuve', nom: 'Vésuve', pays: 'Italie', lon: 14.43, lat: 40.82, genre: 'explosif', indice: 'en l’an 79, il a enseveli Pompéi sous les cendres', danger: 'une grande ville vit aujourd’hui à ses pieds', interet: 'sols fertiles, visites' },
];
export const volcan = (id: string) => VOLCANS.find((v) => v.id === id) as Volcan;
/** Autres volcans actifs (longitude, latitude), positions arrondies. */
export const AUTRES: [number, number][] = [[-122, 46], [-121, 41], [-153, 58], [-160, 55], [-168, 53], [-176, 52], [160, 56], [158, 52], [152, 47], [144, 43], [140, 40], [139, 35], [131, 32], [130, 31], [142, 25], [146, 18], [124, 13], [125, 7], [125, 1], [128, 1], [115, -8], [118, -8], [110, -7], [101, -2], [98, 2], [148, -5], [152, -4], [160, -9], [168, -16], [169, -19], [-175, -20], [-178, -30], [176, -39], [175, -37], [-98, 19], [-103, 19], [-91, 15], [-87, 13], [-84, 10], [-76, 5], [-78, -1], [-78, 0], [-71, -16], [-68, -23], [-71, -35], [-72, -39], [-73, -45], [-19, 64], [-17, 65], [-25, 38], [-18, 28], [15, 38], [25, 36], [41, 13], [36, -3], [43, -12], [55.7, -21.2], [-62, 17]];
export const MAMELLES = { lon: -17.5, lat: 14.72 };

// ——— État de l'atelier
export type Poste = 'maquette' | 'eruption' | 'coupe' | 'produits' | 'monde';
export interface Volcanisme {
  poste: Poste;
  pate: Pate;
  comprimes: number;
  secondes: number;
  essais: string[];
  silice: number;
  gaz: number;
  jour: number;
  evacue: number | null;
  prevision: Genre | null;
  vusStyles: Style[];
  partie: Partie | null;
  trouves: Partie[];
  produit: string;
  bacs: Partial<Record<string, Etat>>;
  volcan: string;
  genres: Partial<Record<string, Genre>>;
  plaques: boolean;
  marche: boolean;
}
export const volcanismeDepart = (p: Partial<Volcanisme> = {}): Volcanisme => ({
  poste: 'maquette', pate: 'fluide', comprimes: 0, secondes: 0, essais: [], silice: 50, gaz: 2, jour: 0, evacue: null, prevision: null, vusStyles: [],
  partie: null, trouves: [], produit: 'lave', bacs: {}, volcan: 'fogo', genres: {}, plaques: false, marche: false, ...p,
});
export const aTrouver = (m: Volcanisme) => PARTIES.find((p) => !m.trouves.includes(p.id)) ?? null;
export const nbProduits = (m: Volcanisme) => PRODUITS.filter((p) => m.bacs[p.id] === p.etat).length;
export const nbVolcans = (m: Volcanisme) => VOLCANS.filter((v) => m.genres[v.id] === v.genre).length;
export function passer(m: Volcanisme, dt: number): Volcanisme {
  if (m.poste === 'maquette') {
    const t = Math.min(DUREE_MAQUETTE, m.secondes + dt);
    const fini = t >= DUREE_MAQUETTE;
    const c = cleEssai(m.pate, m.comprimes);
    return { ...m, secondes: t, marche: !fini, essais: fini && !m.essais.includes(c) ? [...m.essais, c] : m.essais };
  }
  if (m.poste === 'eruption') {
    const j = Math.min(JOURS, m.jour + dt * 1.6);
    const fini = j >= JOURS;
    const s = style(m.silice, m.gaz);
    return { ...m, jour: j, marche: !fini, vusStyles: fini && !m.vusStyles.includes(s) ? [...m.vusStyles, s] : m.vusStyles };
  }
  return { ...m, marche: false };
}

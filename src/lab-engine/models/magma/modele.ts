/**
 * Roches magmatiques (SVT 4e, L12) : soufre fondu, échantillons, lames minces, refroidissement du
 * magma, altération du granite. Fonctions pures, sans affichage.
 */
import { LAMES, lame, type Mineral, type Texture } from './lames';

export const VERSION_MODELE_MAGMA = '1.0.0';

// ——— Soufre fondu
export type Milieu = 'eau' | 'air' | 'etuve';
export const MILIEUX: Record<Milieu, string> = { eau: 'eau glacée', air: 'air de la salle', etuve: 'étuve' };
export const [T_COULEE, T_FUSION, T_SOLIDE] = [130, 115, 95];
export const DUREE_SOUFRE = 10;
export const temperatureMilieu = (b: Milieu, etuve: number) => (b === 'eau' ? 5 : b === 'air' ? 25 : etuve);
const TAU: Record<Milieu, number> = { eau: 0.1, air: 4, etuve: 4 };
/** Température du soufre (°C) après `min` minutes. */
export const temperatureSoufre = (b: Milieu, etuve: number, min: number) => { const t = temperatureMilieu(b, etuve); return t + (T_COULEE - t) * Math.exp(-min / TAU[b]); };
/** Durée pendant laquelle les cristaux grandissent, de 115 à 95 °C (min). */
export const dureeCristallisation = (b: Milieu, etuve: number) => { const t = temperatureMilieu(b, etuve); return TAU[b] * Math.log((T_FUSION - t) / (T_SOLIDE - t)); };
/** Longueur des aiguilles (mm) : nulle si le refroidissement est brutal. */
export const tailleSoufre = (b: Milieu, etuve: number) => { const d = dureeCristallisation(b, etuve); return d < 0.1 ? 0 : 1.3 * d; };
/** Durée totale représentée par les dix secondes d'animation (min). */
export const dureeExperience = (b: Milieu) => (b === 'eau' ? 0.5 : 12);
export const minutes = (b: Milieu, s: number) => (s / DUREE_SOUFRE) * dureeExperience(b);
/** Part cristallisée, de 0 à 1. */
export function cristallise(b: Milieu, etuve: number, s: number): number {
  const T = temperatureSoufre(b, etuve, minutes(b, s));
  return Math.min(1, Math.max(0, (T_FUSION - T) / (T_FUSION - T_SOLIDE)));
}

// ——— Échantillons
export type Structure = 'tous' | 'quelques' | 'aucun';
export const STRUCTURES: Record<Structure, string> = { tous: 'grains tous visibles', quelques: 'quelques grains dans une pâte', aucun: 'aucun grain' };
export interface Echantillon { id: string; nom: string; structure: Structure; famille: 'plutonique' | 'volcanique'; note: string }
export const ECHANTILLONS: Echantillon[] = [
  { id: 'granite', nom: 'granite', structure: 'tous', famille: 'plutonique', note: 'gros grains serrés : quartz gris, feldspath clair, mica noir brillant' },
  { id: 'basalte', nom: 'basalte', structure: 'quelques', famille: 'volcanique', note: 'pâte noire avec quelques cristaux verts d’olivine' },
  { id: 'obsidienne', nom: 'obsidienne', structure: 'aucun', famille: 'volcanique', note: 'verre noir et brillant, cassure lisse et courbe' },
  { id: 'gabbro', nom: 'gabbro', structure: 'tous', famille: 'plutonique', note: 'gros grains sombres et clairs, tous collés' },
  { id: 'andesite', nom: 'andésite', structure: 'quelques', famille: 'volcanique', note: 'pâte grise avec des cristaux blancs' },
  { id: 'diorite', nom: 'diorite', structure: 'tous', famille: 'plutonique', note: 'grains blancs et noirs, tous visibles' },
  { id: 'ponce', nom: 'pierre ponce', structure: 'aucun', famille: 'volcanique', note: 'mousse de verre pleine de bulles, très légère' },
  { id: 'rhyolite', nom: 'rhyolite', structure: 'quelques', famille: 'volcanique', note: 'pâte rosée avec quelques cristaux clairs' },
];
export const TEXTURES: Record<Texture, string> = { grenue: 'grenue', microlitique: 'microlitique', vitreuse: 'vitreuse' };

// ——— Magma qui refroidit
export type Origine = 'claire' | 'sombre';
export type Sortie = 'profondeur' | 'coulee' | 'eau';
export const ORIGINES: Record<Origine, string> = { claire: 'riche en silice', sombre: 'pauvre en silice' };
export const SORTIES: Record<Sortie, string> = { profondeur: 'reste en profondeur', coulee: 'coule à l’air', eau: 'tombe dans l’eau' };
export const SEJOURS = [0, 100, 1000, 5000, 100000];
export const sejourDit = (a: number) => (a ? `${a.toLocaleString('fr-FR').replace(/\s/g, ' ')} ans` : 'aucun séjour');
/** Taille des grands cristaux nés dans la chambre (mm) : 3 mm pour 1 000 ans, ordre de grandeur. */
export const tailleChambre = (ans: number) => Math.min(30, 3 * (ans / 1000) ** 0.6);
/** Part du magma déjà cristallisée à la fin du séjour. */
export const partChambre = (ans: number) => ({ 0: 0, 100: 0.04, 1000: 0.12, 5000: 0.3, 100000: 1 })[ans] ?? 0;
export function textureObtenue(ans: number, s: Sortie): Texture {
  if (s === 'profondeur' || partChambre(ans) >= 1) return 'grenue';
  return s === 'coulee' ? 'microlitique' : 'vitreuse';
}
const NOMS_ROCHES: Record<Origine, Record<Texture, string>> = { claire: { grenue: 'granite', microlitique: 'rhyolite', vitreuse: 'obsidienne' }, sombre: { grenue: 'gabbro', microlitique: 'basalte', vitreuse: 'verre basaltique' } };
export const rocheObtenue = (o: Origine, ans: number, s: Sortie) => NOMS_ROCHES[o][textureObtenue(ans, s)];
export const DUREE_MAGMA = 10;

// ——— Altération du granite
export const ANS_ALTERATION = 200000;
export const usure = (ans: number) => Math.min(1, ans / ANS_ALTERATION);
/** Composition (%) : le quartz résiste, feldspaths et micas deviennent argile ; le reste part dissous. */
export function composition(ans: number): { quartz: number; feldspath: number; mica: number; argile: number; dissous: number } {
  const u = usure(ans);
  const [f, k] = [55 * (1 - 0.92 * u), 15 * (1 - 0.96 * u)];
  const perdu = 70 - f - k;
  return { quartz: 30, feldspath: f, mica: k, argile: 0.7 * perdu, dissous: 0.3 * perdu };
}

export type PosteMagma = 'soufre' | 'echantillons' | 'lames' | 'magma' | 'alteration';
export interface Magma {
  poste: PosteMagma;
  milieu: Milieu; etuve: number; secondes: number; essais: Milieu[];
  roche: string; bacs: Partial<Record<string, Structure>>;
  lame: string; polarise: boolean; platine: number; vuPolarise: string[]; textures: Partial<Record<string, Texture>>; mineraux: Mineral[]; vise: [number, number] | null;
  origine: Origine; sejour: number; sortie: Sortie; avance: number; obtenues: string[];
  ans: number; lave: boolean;
  marche: boolean;
}
export const magmaDepart = (p: Partial<Magma> = {}): Magma => ({
  poste: 'soufre', milieu: 'eau', etuve: 90, secondes: 0, essais: [], roche: 'granite', bacs: {}, lame: 'granite', polarise: false, platine: 0, vuPolarise: [], textures: {}, mineraux: [], vise: null,
  origine: 'claire', sejour: 0, sortie: 'coulee', avance: 0, obtenues: [], ans: 0, lave: false, marche: false, ...p,
});
/** Les quatre lames du protocole ; la cinquième sert de lame mystère. */
export const LAMES_TP = LAMES.slice(0, 4).map((l) => l.id);
export const nbTextures = (m: Magma) => LAMES_TP.filter((id) => m.textures[id] === lame(id).texture).length;
export const nbEchantillons = (m: Magma) => ECHANTILLONS.filter((x) => m.bacs[x.id] === x.structure).length;
export function passer(m: Magma, dt: number): Magma {
  if (m.poste === 'soufre') {
    const t = Math.min(DUREE_SOUFRE, m.secondes + dt);
    const fini = t >= DUREE_SOUFRE;
    return { ...m, secondes: t, marche: !fini, essais: fini && !m.essais.includes(m.milieu) ? [...m.essais, m.milieu] : m.essais };
  }
  if (m.poste === 'magma') {
    const t = Math.min(DUREE_MAGMA, m.avance + dt);
    const fini = t >= DUREE_MAGMA;
    const r = rocheObtenue(m.origine, m.sejour, m.sortie);
    return { ...m, avance: t, marche: !fini, obtenues: fini && !m.obtenues.includes(r) ? [...m.obtenues, r] : m.obtenues };
  }
  if (m.poste === 'lames') return { ...m, platine: (m.platine + dt * 25) % 360 };
  if (m.poste === 'alteration') { const ans = Math.min(ANS_ALTERATION, m.ans + dt * 25000); return { ...m, ans, lave: false, marche: ans < ANS_ALTERATION }; }
  return { ...m, marche: false };
}

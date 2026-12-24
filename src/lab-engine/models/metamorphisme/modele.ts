/**
 * Modèle « métamorphisme » : examiner des roches, les cuire et les presser, puis les retrouver sur le terrain.
 * Températures en °C, pressions en MPa (1 MPa = 10 bars), profondeurs en km, durées en millions d'années (Ma).
 */
export const VERSION_MODELE_METAMORPHISME = '1.0.0';
export type Poste = 'echantillons' | 'presse' | 'terrain';
const borne = (a: number, x: number, b: number) => Math.max(a, Math.min(b, x));

/* ---------- Les roches ---------- */
export type Famille = 'sedimentaire' | 'magmatique' | 'metamorphique' | 'mixte';
export const FAMILLES: Record<Famille, string> = { sedimentaire: 'sédimentaire', magmatique: 'magmatique', metamorphique: 'métamorphique', mixte: 'à moitié fondue' };
export type Roche = 'argile' | 'ardoise' | 'micaschiste' | 'gneiss' | 'gres' | 'quartzite' | 'calcaire' | 'marbre' | 'granite' | 'gneiss-oeille' | 'schiste-tachete' | 'corneenne' | 'migmatite';
export interface FicheRoche { nom: string; un: string; famille: Famille; feuillets: 'aucun' | 'lits' | 'schistosite' | 'foliation'; cristaux: 'invisibles' | 'fins' | 'visibles'; mineraux: string; acide: boolean; raye: boolean; casse: string; lame: string }
export const ROCHES: Record<Roche, FicheRoche> = {
  argile: { nom: 'Argile compacte', un: 'l’argile compacte', famille: 'sedimentaire', feuillets: 'lits', cristaux: 'invisibles', mineraux: 'argiles', acide: false, raye: false, casse: 'Elle s’émiette en morceaux tendres, sans ordre.', lame: 'Une pâte très fine : aucun cristal visible.' },
  ardoise: { nom: 'Ardoise', un: 'l’ardoise', famille: 'metamorphique', feuillets: 'schistosite', cristaux: 'invisibles', mineraux: 'argiles, petits micas', acide: false, raye: false, casse: 'Elle s’ouvre en plaques minces et planes : c’est la schistosité.', lame: 'De minuscules micas, tous couchés dans le même sens.' },
  micaschiste: { nom: 'Micaschiste', un: 'le micaschiste', famille: 'metamorphique', feuillets: 'schistosite', cristaux: 'visibles', mineraux: 'micas, quartz, quelques grenats', acide: false, raye: true, casse: 'Il se sépare en feuillets brillants, un peu ondulés, couverts de micas.', lame: 'De longs micas colorés, alignés, séparés par des grains de quartz. Un grenat rond reste noir.' },
  gneiss: { nom: 'Gneiss', un: 'le gneiss', famille: 'metamorphique', feuillets: 'foliation', cristaux: 'visibles', mineraux: 'quartz, feldspath, mica', acide: false, raye: true, casse: 'Il casse mal, plutôt le long des lits sombres de mica.', lame: 'Des lits clairs (quartz, feldspath) alternent avec des lits sombres de mica : c’est la foliation.' },
  gres: { nom: 'Grès', un: 'le grès', famille: 'sedimentaire', feuillets: 'aucun', cristaux: 'visibles', mineraux: 'grains de quartz, ciment', acide: false, raye: true, casse: 'Il casse entre les grains : du sable se détache.', lame: 'Des grains de quartz arrondis, avec du ciment entre eux.' },
  quartzite: { nom: 'Quartzite', un: 'le quartzite', famille: 'metamorphique', feuillets: 'aucun', cristaux: 'visibles', mineraux: 'quartz', acide: false, raye: true, casse: 'Il casse net, à travers les grains soudés.', lame: 'Des grains de quartz soudés, aplatis dans le même sens, sans ciment.' },
  calcaire: { nom: 'Calcaire', un: 'le calcaire', famille: 'sedimentaire', feuillets: 'lits', cristaux: 'invisibles', mineraux: 'calcite très fine, débris de coquilles', acide: true, raye: false, casse: 'Il casse en morceaux mats ; on voit des débris de coquilles.', lame: 'Une boue calcaire fine avec des débris de coquilles.' },
  marbre: { nom: 'Marbre', un: 'le marbre', famille: 'metamorphique', feuillets: 'aucun', cristaux: 'visibles', mineraux: 'calcite', acide: true, raye: false, casse: 'Il casse en morceaux brillants comme du sucre.', lame: 'De gros cristaux de calcite soudés, de teintes pastel. Les coquilles ont disparu.' },
  granite: { nom: 'Granite', un: 'le granite', famille: 'magmatique', feuillets: 'aucun', cristaux: 'visibles', mineraux: 'quartz, feldspath, mica', acide: false, raye: true, casse: 'Il casse dans tous les sens, en blocs.', lame: 'Quartz, feldspath et mica mélangés, dans tous les sens.' },
  'gneiss-oeille': { nom: 'Gneiss œillé', un: 'le gneiss œillé', famille: 'metamorphique', feuillets: 'foliation', cristaux: 'visibles', mineraux: 'quartz, feldspath, mica', acide: false, raye: true, casse: 'Il casse surtout le long des lits de mica.', lame: 'De gros feldspaths en forme d’yeux, entourés de quartz étiré et de micas.' },
  'schiste-tachete': { nom: 'Schiste tacheté', un: 'le schiste tacheté', famille: 'metamorphique', feuillets: 'lits', cristaux: 'fins', mineraux: 'argiles, taches de minéraux neufs', acide: false, raye: false, casse: 'Il garde les lits de l’argile, avec des taches sombres.', lame: 'La pâte fine de l’argile, avec des taches où naissent des cristaux.' },
  corneenne: { nom: 'Cornéenne', un: 'la cornéenne', famille: 'metamorphique', feuillets: 'aucun', cristaux: 'fins', mineraux: 'quartz, micas sans ordre', acide: false, raye: true, casse: 'Très dure, elle casse comme de la corne, sans feuillets.', lame: 'De petits cristaux serrés, orientés dans tous les sens.' },
  migmatite: { nom: 'Migmatite', un: 'la migmatite', famille: 'mixte', feuillets: 'foliation', cristaux: 'visibles', mineraux: 'gneiss et granite mélangés', acide: false, raye: true, casse: 'Un mélange de lits de gneiss et de poches claires de granite.', lame: 'Des lits de gneiss tordus, traversés de poches de granite.' },
};
export const COFFRET: Roche[] = ['argile', 'ardoise', 'micaschiste', 'gneiss', 'granite', 'gres', 'quartzite', 'calcaire', 'marbre'];
export const SERIE: Roche[] = ['argile', 'ardoise', 'micaschiste', 'gneiss'];

/* ---------- La transformation ---------- */
export type Depart = 'argile' | 'gres' | 'calcaire' | 'granite';
export const DEPARTS: Record<Depart, string> = { argile: 'Argile', gres: 'Grès', calcaire: 'Calcaire', granite: 'Granite' };
/** Au-dessus de cette pression, l'écrasement oriente les minéraux (MPa). */
export const P_ORIENTE = 150;
export const T_FUSION = 750;
export function transformer(depart: Depart, T: number, P: number): Roche {
  const serre = P >= P_ORIENTE;
  if (T >= T_FUSION && depart !== 'calcaire') return 'migmatite';
  if (depart === 'argile') {
    if (serre) return T < 200 ? 'argile' : T < 400 ? 'ardoise' : T < 600 ? 'micaschiste' : 'gneiss';
    return T < 250 ? 'argile' : T < 400 ? 'schiste-tachete' : 'corneenne';
  }
  if (depart === 'gres') return T < 300 ? 'gres' : 'quartzite';
  if (depart === 'calcaire') return T < 300 ? 'calcaire' : 'marbre';
  return serre && T >= 400 ? (T < 600 ? 'gneiss-oeille' : 'gneiss') : 'granite';
}
/** Température (°C) et pression (MPa) à une profondeur (km) : 30 °C et 27 MPa par km. */
export const temperatureA = (z: number) => 15 + 30 * z;
export const pressionA = (z: number) => 27 * z;
export type Zone = 'aucune' | 'epizone' | 'mesozone' | 'catazone' | 'fusion';
export const ZONES: Record<Zone, string> = { aucune: 'pas de métamorphisme', epizone: 'épizone', mesozone: 'mésozone', catazone: 'catazone', fusion: 'début de fusion' };
export const zoneA = (T: number): Zone => (T < 200 ? 'aucune' : T < 400 ? 'epizone' : T < 600 ? 'mesozone' : T < T_FUSION ? 'catazone' : 'fusion');

/* ---------- Le terrain ---------- */
export type Terrain = 'montagne' | 'intrusion';
export const TERRAINS: Record<Terrain, string> = { montagne: 'Sous une chaîne de montagnes', intrusion: 'Autour d’un granite' };
export const PROF_INTRUSION = 5;
export const T_CONTACT = 700;
/** Température atteinte à `d` km d'un granite mis en place à 5 km de profondeur. */
export const temperatureContact = (d: number) => { const t0 = temperatureA(PROF_INTRUSION); return Math.round(t0 + (T_CONTACT - t0) * Math.exp(-d / 0.8)); };
export function carotte(m: Pick<Metamorphisme, 'terrain' | 'profondeur' | 'erosion' | 'distance' | 'encaissante'>) {
  if (m.terrain === 'montagne') {
    const z = m.profondeur + m.erosion;
    const T = Math.round(temperatureA(z));
    const P = Math.round(pressionA(z));
    return { z, T, P, roche: transformer('argile', T, P), zone: zoneA(T), Tactuelle: Math.round(temperatureA(m.profondeur)) };
  }
  const T = temperatureContact(m.distance);
  const P = Math.round(pressionA(PROF_INTRUSION));
  return { z: PROF_INTRUSION, T, P, roche: transformer(m.encaissante, T, P), zone: 'aucune' as Zone, Tactuelle: T };
}

/* ---------- État et gestes ---------- */
export type Essai = 'lame' | 'marteau' | 'acide' | 'verre';
export const ESSAIS: Record<Essai, string> = { lame: 'microscope', marteau: 'marteau', acide: 'acide', verre: 'plaque de verre' };
export type Choix = Roche | 'mystere';
/** La roche mystère du défi est un marbre. */
export const MYSTERE: Roche = 'marbre';
export const vraie = (r: Choix): Roche => (r === 'mystere' ? MYSTERE : r);
export interface Metamorphisme {
  poste: Poste;
  roche: Choix;
  essai: Essai | null;
  faits: Partial<Record<Choix, Essai[]>>;
  polarise: boolean;
  avis: Roche | null;
  depart: Depart;
  T: number;
  P: number;
  tMax: number;
  pMax: number;
  duree: number;
  marche: boolean;
  terrain: Terrain;
  profondeur: number;
  erosion: number;
  distance: number;
  encaissante: 'argile' | 'gres' | 'calcaire';
  geste: string;
  n: number;
  resolues: string[];
}
export const T_LABO = 20;
export function metamorphismeDepart(poste: Poste = 'echantillons', patch: Partial<Metamorphisme> = {}): Metamorphisme {
  return { poste, roche: 'argile', essai: null, faits: {}, polarise: false, avis: null, depart: 'argile', T: 300, P: 300, tMax: T_LABO, pMax: 0, duree: 0, marche: false, terrain: 'montagne', profondeur: 0, erosion: 0, distance: 2.5, encaissante: 'argile', geste: '', n: 0, resolues: [], ...patch };
}
const geste = (m: Metamorphisme, g: string, p: Partial<Metamorphisme>): Metamorphisme => ({ ...m, ...p, geste: g, n: m.n + 1 });
export const changerPoste = (m: Metamorphisme, poste: Poste): Metamorphisme => ({ ...m, poste, marche: false, geste: '' });
export const prendre = (m: Metamorphisme, roche: Choix): Metamorphisme => geste(m, 'roche', { roche, essai: null });
export const essayer = (m: Metamorphisme, essai: Essai): Metamorphisme => { const l = m.faits[m.roche] ?? []; return geste(m, 'essai', { essai, faits: { ...m.faits, [m.roche]: l.includes(essai) ? l : [...l, essai] } }); };
export const polariser = (m: Metamorphisme): Metamorphisme => geste(m, 'polarise', { polarise: !m.polarise });
export const juger = (m: Metamorphisme, avis: Roche): Metamorphisme => geste(m, 'avis', { avis });
export const charger = (m: Metamorphisme, depart: Depart): Metamorphisme => geste(m, 'depart', { depart, tMax: T_LABO, pMax: 0, duree: 0, marche: false });
export const reglerT = (m: Metamorphisme, T: number): Metamorphisme => geste(m, 'T', { T: borne(T_LABO, T, 800) });
export const reglerP = (m: Metamorphisme, P: number): Metamorphisme => geste(m, 'P', { P: borne(0, P, 700) });
/** Vitesses de l'expérience accélérée : une seconde vaut 2 millions d'années. */
export const [MA_PAR_S, T_PAR_MA, P_PAR_MA] = [2, 25, 40];
export const finie = (m: Metamorphisme) => m.tMax >= m.T && m.pMax >= m.P;
export function tic(m: Metamorphisme, dt: number): Metamorphisme {
  if (!m.marche) return m;
  const ma = dt * MA_PAR_S;
  const x = { ...m, tMax: Math.max(m.tMax, Math.min(m.T, m.tMax + ma * T_PAR_MA)), pMax: Math.max(m.pMax, Math.min(m.P, m.pMax + ma * P_PAR_MA)), duree: m.duree + ma };
  return { ...x, marche: !finie(x) };
}
export const lancer = (m: Metamorphisme): Metamorphisme => (m.poste !== 'presse' ? m : m.marche ? geste(m, 'pause', { marche: false }) : finie(m) ? geste(m, 'inutile', {}) : geste(m, 'lancer', { marche: true }));
/** Laisser agir jusqu'au bout, sans attendre. */
export const terminer = (m: Metamorphisme): Metamorphisme => { const ma = Math.max(0, (m.T - m.tMax) / T_PAR_MA, (m.P - m.pMax) / P_PAR_MA); return geste(m, ma > 0 ? 'fin' : 'inutile', { tMax: Math.max(m.tMax, m.T), pMax: Math.max(m.pMax, m.P), duree: m.duree + ma, marche: false }); };
export const choisirTerrain = (m: Metamorphisme, terrain: Terrain): Metamorphisme => geste(m, 'terrain', { terrain });
export const forer = (m: Metamorphisme, z: number): Metamorphisme => geste(m, 'profondeur', { profondeur: borne(0, z, 26) });
export const eroder = (m: Metamorphisme, z: number): Metamorphisme => geste(m, 'erosion', { erosion: borne(0, z, 24) });
export const approcher = (m: Metamorphisme, d: number): Metamorphisme => geste(m, 'distance', { distance: borne(0.1, Math.round(d * 10) / 10, 3) });
export const entourer = (m: Metamorphisme, encaissante: Metamorphisme['encaissante']): Metamorphisme => geste(m, 'encaissante', { encaissante });

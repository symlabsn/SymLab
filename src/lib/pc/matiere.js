// Physique-chimie 4e : masse, volume, masse volumique et densité. Valeurs usuelles des
// tables, à 20 °C, arrondies (un vrai échantillon peut s'en écarter un peu). Fiche du
// matériel : docs/lab/equipment-catalog.md.
import { arrondi } from '@/lib/maths/nombres';

/** Masse volumique usuelle (g/cm³) des matières des échantillons virtuels. */
export const MATIERES = {
  eau: { nom: 'eau', rho: 1.0 },
  huile: { nom: 'huile d’arachide', rho: 0.92 },
  alcool: { nom: 'alcool (éthanol)', rho: 0.79 },
  eauSalee: { nom: 'eau très salée', rho: 1.2 },
  aluminium: { nom: 'aluminium', rho: 2.7 },
  fer: { nom: 'fer', rho: 7.87 },
  cuivre: { nom: 'cuivre', rho: 8.96 },
  laiton: { nom: 'laiton', rho: 8.5 },
  plomb: { nom: 'plomb', rho: 11.35 },
  or: { nom: 'or', rho: 19.3 },
  verre: { nom: 'verre', rho: 2.5 },
  liege: { nom: 'liège', rho: 0.24 },
  glace: { nom: 'glace', rho: 0.92 },
};

/** Tableau de référence affiché dans le matériel (du moins dense au plus dense). */
export const TABLE_REFERENCE = ['liege', 'alcool', 'huile', 'glace', 'eau', 'aluminium', 'verre', 'fer', 'laiton', 'cuivre', 'plomb', 'or'];

/**
 * Échantillons solides : la matière (cachée à l'élève jusqu'à l'identification) et le
 * volume réel en cm³. Le bracelet « en or » est en laiton : sa masse volumique n'est pas
 * celle de l'or (vérifier la pureté d'un corps).
 */
export const ECHANTILLONS = {
  cube: { nom: 'Cube gris clair', matiere: 'aluminium', volume: 8, flotte: false },
  cylindre: { nom: 'Cylindre gris foncé', matiere: 'fer', volume: 10, flotte: false },
  piece: { nom: 'Bloc rougeâtre', matiere: 'cuivre', volume: 5, flotte: false },
  bracelet: { nom: 'Bracelet « en or »', matiere: 'laiton', volume: 3, flotte: false },
  bille: { nom: 'Grosses billes transparentes', matiere: 'verre', volume: 12, flotte: false },
  bouchon: { nom: 'Bouchon', matiere: 'liege', volume: 6, flotte: true },
};

/** Liquides dont on mesure la masse volumique (volume prélevé à l'éprouvette). */
export const LIQUIDES = ['eau', 'huile', 'alcool', 'eauSalee'];

export const masse = (rho, volume) => rho * volume;
export const masseVolumique = (m, V) => (V > 0 ? m / V : NaN);

/** Densité par rapport à l'eau : sans unité, même nombre que ρ en g/cm³. */
export const densite = (rho) => rho / MATIERES.eau.rho;

/** g/cm³ → kg/m³ (× 1 000). */
export const versKgParM3 = (rhoGcm3) => rhoGcm3 * 1000;

/** Lecture d'une graduation : la valeur arrondie au pas de l'instrument. */
export const lire = (valeur, pas) => arrondi(Math.round(valeur / pas) * pas, 6);

/**
 * Mesure d'un échantillon solide : pesée (balance au dixième de gramme) puis volume par
 * déplacement d'eau dans une éprouvette graduée au millilitre, eau au départ v0 (mL).
 * Un corps qui flotte doit être enfoncé complètement (pointe fine) pour lire son volume.
 */
export function mesurerSolide(id, v0 = 50) {
  const e = ECHANTILLONS[id];
  const m = lire(masse(MATIERES[e.matiere].rho, e.volume), 0.1);
  const v1 = lire(v0 + e.volume, 0.5);
  const V = arrondi(v1 - v0, 6);
  return { m, v0, v1, V, rho: arrondi(masseVolumique(m, V), 2), flotte: e.flotte };
}

/** Matière de la table la plus proche d'une masse volumique mesurée (écart relatif). */
export function identifier(rho, tolerance = 0.05) {
  const proches = TABLE_REFERENCE.map((id) => ({ id, ecart: Math.abs(rho - MATIERES[id].rho) / MATIERES[id].rho })).sort((a, b) => a.ecart - b.ecart);
  return proches[0].ecart <= tolerance ? proches[0].id : null;
}

/**
 * Mesure d'un liquide : 50 mL prélevés à l'éprouvette et versés dans un bécher posé sur la
 * balance tarée (la balance affiche directement la masse du liquide).
 */
export function mesurerLiquide(id, V = 50) {
  const m = lire(masse(MATIERES[id].rho, V), 0.1);
  return { m, V, rho: arrondi(masseVolumique(m, V), 3), d: arrondi(densite(masseVolumique(m, V)), 3) };
}

/** Un objet plein flotte sur un liquide s'il est moins dense que lui. */
export const flotteSur = (rhoObjet, rhoLiquide) => rhoObjet < rhoLiquide;

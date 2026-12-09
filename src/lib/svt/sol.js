// Modèles des expériences sur le sol (SVT 5e). Testés dans tests/unit/svt-5e.test.js et
// documentés dans docs/lab/equipment-catalog.md.
// 1. Sédimentation : temps de chute des grains dans l'eau calme, par la loi de Stokes.
// 2. Perméabilité et rétention d'eau : modèle qualitatif, valeurs indicatives.

const G = 9.81; // m/s²
const MASSE_VOLUMIQUE_GRAIN = 2650; // kg/m³ (quartz et minéraux courants du sol)
const MASSE_VOLUMIQUE_EAU = 1000; // kg/m³
const VISCOSITE_EAU = 1.0e-3; // Pa·s, eau vers 20 °C

/** Vitesse limite (m/s) d'un grain sphérique de diamètre d (m) dans l'eau calme (loi de Stokes). */
export const vitesseStokes = (d) => ((MASSE_VOLUMIQUE_GRAIN - MASSE_VOLUMIQUE_EAU) * G * d * d) / (18 * VISCOSITE_EAU);

/** Hauteur d'eau de l'éprouvette (m). */
export const HAUTEUR_EPROUVETTE = 0.1;

/**
 * Fractions minérales du sol et diamètre représentatif de leurs grains. Limites usuelles :
 * graviers plus de 2 mm, sables de 0,05 à 2 mm, limons de 2 à 50 µm, argiles moins de 2 µm.
 * La loi de Stokes ne vaut que pour les petits grains : pour les graviers, on retient
 * seulement qu'ils tombent en moins d'une seconde.
 */
export const FRACTIONS_SOL = [
  { id: 'graviers', nom: 'Graviers', diametre: 4e-3, couleur: '#8d7f72' },
  { id: 'sables', nom: 'Sables', diametre: 2e-4, couleur: '#d9b778' },
  { id: 'limons', nom: 'Limons', diametre: 1e-5, couleur: '#b08d63' },
  { id: 'argiles', nom: 'Argiles', diametre: 1e-6, couleur: '#9c6b4e' },
];

/** Temps (s) que met un grain de la fraction pour tomber au fond de l'éprouvette. */
export function tempsDeDepot(fraction, hauteur = HAUTEUR_EPROUVETTE) {
  const f = typeof fraction === 'string' ? FRACTIONS_SOL.find((x) => x.id === fraction) : fraction;
  if (!f) return NaN;
  if (f.id === 'graviers') return 1;
  return hauteur / vitesseStokes(f.diametre);
}

/**
 * Échantillons de sol, composition d'exemple en % de la masse (pas une analyse réelle).
 * `organique` : débris végétaux et humus (les débris flottent, l'humus colore l'eau).
 */
export const SOLS = {
  sableux: { nom: 'Sol sableux', composition: { graviers: 2, sables: 86, limons: 5, argiles: 4, organique: 3 } },
  argileux: { nom: 'Sol argileux', composition: { graviers: 0, sables: 25, limons: 30, argiles: 40, organique: 5 } },
  jardin: { nom: 'Terre de jardin (humifère)', composition: { graviers: 5, sables: 40, limons: 30, argiles: 15, organique: 10 } },
};

/**
 * Sédimentation d'un échantillon `t` secondes après l'agitation : liste des couches déposées
 * (du fond vers le haut, épaisseur proportionnelle au %), part encore en suspension (eau
 * trouble) et débris flottants.
 */
export function sedimentation(sol, t) {
  const s = SOLS[sol];
  if (!s) return null;
  const couches = [];
  let suspension = 0;
  for (const f of FRACTIONS_SOL) {
    const part = s.composition[f.id] || 0;
    if (!part) continue;
    if (t >= tempsDeDepot(f)) couches.push({ id: f.id, nom: f.nom, part, couleur: f.couleur });
    else suspension += part;
  }
  return { couches, suspension, flottants: s.composition.organique || 0, eau: suspension > 0 ? 'trouble' : 'claire' };
}

/** Repères de temps proposés pour observer l'éprouvette (s). */
export const REPERES_SEDIMENTATION = [
  { t: 0, nom: 'juste après l’agitation' },
  { t: 5, nom: '5 secondes' },
  { t: 600, nom: '10 minutes' },
  { t: 1800, nom: '30 minutes' },
  { t: 172800, nom: '2 jours' },
];

/**
 * Perméabilité et rétention : 100 mL d'eau versés sur 100 g de sol sec, dans un entonnoir
 * garni de coton. Volume recueilli V(t) = (100 − retenue) × (1 − e^(−t/τ)), t en minutes.
 * Valeurs indicatives choisies pour respecter le classement observé en classe (le sable
 * laisse passer l'eau vite et en retient peu ; l'argile la laisse passer très lentement) :
 * à remplacer par les mesures faites avec du vrai sol.
 */
export const PERMEABILITE = {
  sableux: { nom: 'Sol sableux', retenue: 20, tau: 0.5 },
  jardin: { nom: 'Terre de jardin (humifère)', retenue: 45, tau: 4 },
  argileux: { nom: 'Sol argileux', retenue: 60, tau: 40 },
};

export const EAU_VERSEE = 100; // mL

/** Volume d'eau recueilli (mL, au dixième) après t minutes. */
export function volumeRecueilli(sol, t) {
  const p = PERMEABILITE[sol];
  if (!p || !(t > 0)) return 0;
  const v = (EAU_VERSEE - p.retenue) * (1 - Math.exp(-t / p.tau));
  return Math.round(v * 10) / 10;
}

/** Volume d'eau retenu par le sol (mL) après t minutes : ce qui n'est pas encore passé. */
export const volumeRetenu = (sol, t) => Math.round((EAU_VERSEE - volumeRecueilli(sol, t)) * 10) / 10;

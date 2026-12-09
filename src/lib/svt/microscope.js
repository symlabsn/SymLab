// Microscope optique virtuel : modèle simplifié, documenté dans docs/lab/equipment-catalog.md.
// Grossissement = oculaire × objectif ; diamètre du champ = indice de champ de l'oculaire
// (18 mm, valeur courante) divisé par le grossissement de l'objectif ; la netteté dépend de
// l'écart à la mise au point, avec une profondeur de champ plus faible aux forts grossissements.

export const OCULAIRE = 10;
export const OBJECTIFS = [4, 10, 40];
export const INDICE_CHAMP_MM = 18;
// Profondeur de champ du modèle, en graduations de la vis de mise au point (0 à 100).
const PROFONDEUR = { 4: 14, 10: 7, 40: 2.5 };

export const grossissement = (objectif) => OCULAIRE * objectif;

/** Diamètre du champ observé, en micromètres. */
export const champMicrometres = (objectif) => (INDICE_CHAMP_MM * 1000) / objectif;

/** Flou du modèle (0 = net, jusqu'à 10) selon l'écart à la mise au point idéale. */
export function flou(miseAuPoint, objectif, ideale = 50) {
  const ecart = Math.abs(miseAuPoint - ideale);
  const p = PROFONDEUR[objectif] ?? 5;
  return Math.min(10, Math.max(0, (ecart - p / 2) / p) * 3);
}

/** Taille apparente : pixels par micromètre quand le champ mesure `diametrePx` pixels. */
export const echelle = (objectif, diametrePx) => diametrePx / champMicrometres(objectif);

/** Longueur ronde de la barre d'échelle (µm) qui tient dans environ un quart du champ. */
export function barreEchelle(objectif) {
  const quart = champMicrometres(objectif) / 4;
  const choix = [10, 20, 50, 100, 200, 500, 1000];
  return choix.filter((v) => v <= quart).pop() || 10;
}

/** Générateur pseudo-aléatoire déterministe (préparations identiques d'un affichage à l'autre). */
function alea(graine) {
  let x = graine % 2147483647;
  if (x <= 0) x += 2147483646;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
}

/**
 * Cellules d'épiderme de bulbe d'oignon, en micromètres, sur une lame de 3 mm × 2 mm :
 * rangées de cellules allongées (environ 0,2 à 0,4 mm de long, 0,05 à 0,08 mm de large).
 */
export function cellulesOignon(graine = 7) {
  const r = alea(graine);
  const cellules = [];
  let y = -1000;
  let rang = 0;
  while (y < 1000) {
    const h = 50 + r() * 30;
    let x = -1500 - r() * 300;
    while (x < 1500) {
      const l = 200 + r() * 200;
      cellules.push({ x, y, l, h, nx: x + l * (0.3 + r() * 0.4), ny: y + h * (0.35 + r() * 0.3), id: `${rang}-${cellules.length}` });
      x += l;
    }
    y += h;
    rang += 1;
  }
  return cellules;
}

/**
 * Infusion d'eau de mare (infusoires) : paramécies d'environ 0,2 mm, dont certaines en
 * division (scissiparité) ; positions en micromètres.
 */
export function infusoires(graine = 3, n = 26) {
  const r = alea(graine);
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    x: -1400 + r() * 2800,
    y: -900 + r() * 1800,
    longueur: 170 + r() * 90,
    angle: r() * 180,
    division: i % 6 === 0,
  }));
}

/** Levures (environ 5 à 8 µm), dont certaines bourgeonnent. */
export function levures(graine = 11, n = 220) {
  const r = alea(graine);
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    x: -300 + r() * 600,
    y: -220 + r() * 440,
    d: 5 + r() * 3,
    bourgeon: i % 4 === 0,
    angle: r() * 360,
  }));
}

// Modèles des expériences de SVT 6e. Règles qualitatives classiques, documentées dans
// docs/lab/equipment-catalog.md ; durées indicatives. Testées dans tests/unit/svt-activites.test.js.

/**
 * Test à l'eau iodée d'une feuille (production d'amidon à la lumière).
 * zone : { verte (chlorophylle), cachee (sous un cache opaque) } ;
 * montage : { obscuritePrealable (48 h à l'obscurité avant), heuresLumiere }.
 * Renvoie true si la zone contient de l'amidon (bleu-noir à l'eau iodée).
 */
export function amidonDansZone(zone, { obscuritePrealable, heuresLumiere }) {
  if (!zone.verte) return false; // pas de chlorophylle : pas de production
  if (!obscuritePrealable) return true; // l'amidon des jours précédents est encore là
  return !zone.cachee && heuresLumiere >= 4;
}

/** Couleur observée après l'eau iodée : 'bleu-noir' (amidon) ou 'brun-jaune' (pas d'amidon). */
export const couleurEauIodee = (amidon) => (amidon ? 'bleu-noir' : 'brun-jaune');

export const CONDITIONS_GERMINATION = ['eau', 'air', 'chaleur', 'lumiere'];

/**
 * Germination de graines de niébé sur coton : conditions { eau, air, chaleur (environ
 * 25 °C plutôt que 4 °C), lumiere }, jour 0 à 8. Renvoie le stade atteint.
 * Stades : seche, gonflee, radicule, tigelle, plantule. Sans eau, la graine reste sèche ;
 * sans air ou au froid, elle gonfle mais ne germe pas. La lumière n'est pas nécessaire à
 * la germination ; à l'obscurité, la plantule est jaune pâle (étiolée).
 */
export function stadeGermination(c, jour) {
  if (!c.eau || jour < 1) return 'seche';
  if (!c.air || !c.chaleur) return 'gonflee';
  if (jour < 2) return 'gonflee';
  if (jour < 4) return 'radicule';
  if (jour < 6) return 'tigelle';
  return 'plantule';
}

export const germe = (c, jour) => !['seche', 'gonflee'].includes(stadeGermination(c, jour));

/** Couleur de la plantule : verte à la lumière, jaune pâle (étiolée) à l'obscurité. */
export const couleurPlantule = (c) => (c.lumiere ? 'verte' : 'jaune pâle');

/** Conditions qui diffèrent entre deux montages (une seule doit changer pour conclure). */
export const differences = (a, b) => CONDITIONS_GERMINATION.filter((k) => Boolean(a[k]) !== Boolean(b[k]));

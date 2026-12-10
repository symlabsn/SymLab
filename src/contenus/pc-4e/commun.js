// Éléments communs aux chapitres de physique-chimie 4e (brouillons originaux SymLab).
export const REDACTION = {
  par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
  le: '2026-12-09',
  note: 'À relire par un professeur de physique-chimie avant publication.',
};

const ADEM_PC_4E = 'https://senprof.education.sn/ADEM/Physique-chimie%204e/activities/';

/**
 * Les deux références de chaque chapitre : le fascicule ADEM en ligne (lien seulement) et SymLab.
 * `partie` : 'physique' (P1 à P8) ou 'chimie' (C1 à C4).
 */
export const references = (chapitre, partie, extra = []) => [
  {
    titre: `Fascicule de physique-chimie 4e du projet ADEM Dakar, chapitre « ${chapitre} » (version en ligne sur SENPROF)`,
    auteur: 'Projet ADEM Dakar',
    url: `${ADEM_PC_4E}${partie === 'chimie' ? 'physique_chimie_4eme__1' : 'physique_chimie_4eme_'}.xhtml`,
    droits: 'lien seulement',
    note: 'Page consultée le 9 décembre 2026 pour vérifier les objectifs du chapitre ; le site affiche une licence Creative Commons Attribution (à confirmer). SymLab n’en reprend ni les textes ni les exercices.',
  },
  ...extra,
  {
    titre: 'Cours, exemples, exercices, fiche et quiz de cette page',
    auteur: 'SymLab',
    droits: 'contenu original SymLab',
    note: 'Brouillon du 9 décembre 2026, à relire par un enseignant de physique-chimie.',
  },
];

/** Sources de la fiche : programme, modèle du matériel virtuel et statut. */
export const sourcesFiche = (chapitre, modele) => [
  `Programme : fascicule de physique-chimie 4e du projet ADEM Dakar, chapitre « ${chapitre} » (objectifs seulement).`,
  modele
    ? `Matériel virtuel : ${modele}, modèle SymLab version 0.1 (docs/lab/equipment-catalog.md), non relu.`
    : 'Pas de matériel virtuel à modèle numérique pour cette fiche.',
  'Fiche originale SymLab, version 0.1 du 9 décembre 2026, à relire par un enseignant de physique-chimie.',
];

// Éléments communs aux leçons de SVT 5e (brouillons originaux SymLab).
export const REDACTION = {
  par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
  le: '2026-12-09',
  note: 'À relire par un professeur de SVT avant publication.',
};

const ADEM_SVT_5E = 'https://senprof.education.sn/ADEM/SVT%205e/activities/';

/**
 * Les deux références de chaque leçon : le fascicule ADEM en ligne (lien seulement) et SymLab.
 * `partie` : 'vie' (leçons 1 à 8) ou 'terre' (leçons 9 à 12).
 */
export const references = (lecon, partie, extra = []) => [
  {
    titre: `Fascicule SVT 5e du projet ADEM Dakar, leçon « ${lecon} » (version en ligne sur SENPROF)`,
    auteur: 'Projet ADEM Dakar (Inspection d’académie de Dakar, financement AFD)',
    url: `${ADEM_SVT_5E}${partie === 'terre' ? 'SVT_5_1' : 'SVT_5'}.xhtml`,
    droits: 'lien seulement',
    note: 'Page consultée le 9 décembre 2026 pour vérifier les objectifs de la leçon ; elle affiche une licence Creative Commons Attribution 4.0 (à confirmer). SymLab n’en reprend ni les textes ni les exercices.',
  },
  ...extra,
  {
    titre: 'Cours, exemples, exercices, fiche et quiz de cette page',
    auteur: 'SymLab',
    droits: 'contenu original SymLab',
    note: 'Brouillon du 9 décembre 2026, à relire par un enseignant de SVT.',
  },
];

/** Sources de la fiche : programme, modèle du matériel virtuel et statut. */
export const sourcesFiche = (lecon, modele) => [
  `Programme : fascicule SVT 5e du projet ADEM Dakar, leçon « ${lecon} » (objectifs seulement).`,
  modele
    ? `Matériel virtuel : ${modele}, modèle SymLab version 0.1 (docs/lab/equipment-catalog.md), non relu.`
    : 'Pas de matériel virtuel à modèle numérique pour cette fiche.',
  'Fiche originale SymLab, version 0.1 du 9 décembre 2026, à relire par un enseignant de SVT.',
];

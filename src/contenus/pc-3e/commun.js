// Éléments communs aux chapitres de physique-chimie 3e (brouillons originaux SymLab).
export const REDACTION = {
  par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
  le: '2026-12-10',
  note: 'À relire par un professeur de physique-chimie avant publication.',
};

const ADEM_PC_3E = 'https://senprof.education.sn/ADEM/Physique-chimie%203e/';

/** Les références de chaque chapitre : le fascicule ADEM (programme), puis SymLab. */
export const references = (chapitre, extra = []) => [
  {
    titre: `Fascicule de sciences physiques 3e du projet ADEM Dakar, chapitre « ${chapitre} »`,
    auteur: 'Projet ADEM Dakar (financement AFD)',
    url: ADEM_PC_3E,
    droits: 'lien seulement',
    note: 'Fichier PC3.pdf fourni par SymLab le 9 décembre 2026, lu pour vérifier les notions du chapitre ; mention « Fascicule gratuit », aucune licence. Lien : dossier du projet ADEM sur SENPROF indiqué dans le référentiel SymLab. SymLab n’en reprend ni les textes ni les exercices.',
  },
  ...extra,
  {
    titre: 'Cours, exemples, exercices, fiche et quiz de cette page',
    auteur: 'SymLab',
    droits: 'contenu original SymLab',
    note: 'Brouillon du 10 décembre 2026, à relire par un enseignant de physique-chimie.',
  },
];

/** Sources de la fiche : programme, modèle du matériel virtuel et statut. */
export const sourcesFiche = (chapitre, modele) => [
  `Programme : fascicule de sciences physiques 3e du projet ADEM Dakar, chapitre « ${chapitre} » (notions seulement).`,
  modele ? `Matériel virtuel : ${modele} (docs/lab/modeles/circuit-electrique.md), non relu.` : 'Pas de matériel virtuel à modèle numérique pour cette fiche.',
  'Fiche originale SymLab, version 0.1 du 10 décembre 2026, à relire par un enseignant de physique-chimie.',
];

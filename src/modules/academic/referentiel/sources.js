// Sources du référentiel des programmes officiels du Sénégal.
// Chaque programme du référentiel cite l'une de ces sources. Le détail de la
// recherche (accès, limites, écarts) est dans docs/PROGRAMMES_SENEGAL.md.

/**
 * Niveaux de confiance d'un programme du référentiel :
 * - officiel : recopié d'un document du ministère, de l'Office du Bac ou d'un
 *   manuel publié « en parfaite conformité avec le programme en vigueur » ;
 * - a-verifier : structure des cours SymLab existants, recoupée avec des sources
 *   secondaires, en attente de confrontation au texte officiel.
 */
export const CONFIDENCE = ['officiel', 'a-verifier'];

export const SOURCES = {
  adem: {
    title: 'Fascicules ADEM Dakar (mathématiques, sciences physiques, SVT, 6e-3e)',
    issuer: "Projet ADEM Dakar (Inspection d'académie de Dakar, financement AFD), publié sur SENPROF, portail du ministère de l'Éducation nationale",
    date: '2014-2018 (version 10.17)',
    url: 'https://senprof.education.sn/ADEM/',
    // Licence à vérifier : la recherche de décembre 2026 avait noté « CC BY 4.0 » sur
    // SENPROF, mais les PDF v10.17 fournis ne portent aucune licence (« Fascicule GRATUIT
    // offert par le projet ADEM Dakar, financé par l'AFD », « INTERDIT A LA VENTE ») et le
    // portail n'a pas pu être relu. SymLab ne recopie pas les fascicules.
    licence: 'À vérifier : diffusion gratuite, vente interdite ; aucune licence dans les PDF v10.17',
    licenceVerifiee: false,
    note: "Couvre « tout le programme en vigueur » de chaque classe du moyen. Les codes A1, G1, P1, C1 et L1 sont des repères SymLab qui suivent l'ordre des sommaires des fascicules.",
  },
  irempt: {
    title: 'Manuel de physique et de chimie, classe de 3e',
    issuer: "IREMPT, Université Cheikh Anta Diop de Dakar (auteurs : S. Ndiaye et M. Diop, IGEF ; M. S. Diene, M. Mbaye, A. Soumano)",
    date: 'non datée',
    url: 'https://irempt.ucad.sn/index.php/fr/manuel-de-physique-chimie-3eme',
    licence: 'Droits réservés : citation et lien uniquement',
    note: "Reproduit le programme officiel de 3e avec ses horaires (physique 24 h, chimie 18 h).",
  },
  'programme-pc-2008': {
    title: 'Programmes de sciences physiques des cycles moyen et secondaire général, tome 1',
    issuer: 'Commission nationale de sciences physiques, ministère de l’Éducation',
    date: 'août 2008',
    url: 'https://www.ibe.unesco.org/curricula/senegal/sg_sc_psc_csc_2008_fre.pdf',
    licence: 'Document officiel : citation et lien',
    note: "Programme en vigueur de la 4e à la Terminale. Le serveur de l'UNESCO bloque les accès automatisés : seuls des extraits cités (horaires de 4e) ont pu être repris ; les pages de Terminale sont publiées par l'Office du Bac.",
  },
  'officedubac-maths': {
    title: 'Programmes de mathématiques, Terminales S1-S3, S2-S4 et L (2006)',
    issuer: "Office du Baccalauréat (UCAD), extrait des programmes de l'Inspection générale de l'éducation nationale",
    date: '2006, mis en ligne en janvier 2026',
    url: 'https://officedubac.sn/wp-content/uploads/2026/01/Programme_Maths-LS.pdf',
    licence: 'Document officiel : citation et lien',
  },
  'officedubac-pc': {
    title: 'Programme de sciences physiques, Terminales S1-S2 et L2',
    issuer: 'Office du Baccalauréat (UCAD), extrait du tome 1 des programmes d’août 2008',
    date: 'août 2008, mis en ligne en janvier 2026',
    url: 'https://officedubac.sn/wp-content/uploads/2026/01/Programme_Sciences-Physiques_Tle_LS.pdf',
    licence: 'Document officiel : citation et lien',
  },
  'officedubac-svt': {
    title: 'Programmes de SVT, Terminales L2, S1 et S2',
    issuer: 'Office du Baccalauréat (UCAD)',
    date: 'mis en ligne en janvier 2026',
    url: 'https://officedubac.sn/wp-content/uploads/2026/01/Programmes_SVT_Tles_LS.pdf',
    licence: 'Document officiel : citation et lien',
  },
  'reussir-lycee-maths': {
    title: 'Réussir au Lycée, mathématiques Seconde S, Première S et Terminale S',
    issuer: 'Dr Ibrahima Diouf',
    date: 'fichiers remis à SymLab le 25 décembre 2026',
    url: null,
    licence: 'Droits réservés : lu pour l’ordre et les limites des chapitres, jamais recopié',
    note: "Chaque fascicule rappelle les limites du programme sénégalais. L'ordre des chapitres SymLab suit ces fascicules.",
  },
  'sawd-pc': {
    title: 'Collection SAWD, physique et chimie, Seconde S, Première S et Terminale S',
    issuer: 'Wahab Diop',
    date: '2010',
    url: null,
    licence: 'Droits réservés : lu pour les notions au programme, jamais recopié',
  },
  'svt-2015': {
    title: 'Programmes de SVT de l’enseignement secondaire général (Seconde, Première, Terminale)',
    issuer: 'Commission nationale des programmes, ministère de l’Éducation nationale',
    date: 'septembre 2015',
    url: 'https://asprofsvt.com/wp-content/uploads/2021/11/programme-SVT-2e-cycle-2015.pdf',
    licence: 'Document officiel : citation et lien',
    note: "Lu à travers une synthèse remise à SymLab le 25 décembre 2026 ; le document complet n'a pas pu être ouvert depuis l'atelier.",
  },
  'cours-symlab': {
    title: 'Cours SymLab existants (seconde et première)',
    issuer: 'SymLab',
    date: '2025-2026',
    url: null,
    licence: 'SymLab',
    note: "Structure à confronter au texte officiel avant validation scientifique (voir docs/PROGRAMMES_SENEGAL.md).",
  },
};

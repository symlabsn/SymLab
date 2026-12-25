// Structure d'une page de chapitre de la bibliothèque V2 (prompt maître, section 6.3) et
// contrôle de son contenu. Le contenu lui-même est dans src/contenus/<programme>/<code>.js.

/**
 * Les 12 parties d'une page de chapitre, dans l'ordre d'affichage. « Titre et référence du programme »
 * et « Références et ressources » ne sont plus affichées (demandes du porteur du projet, 10 décembre
 * 2026) ; les références restent dans le contenu pour la traçabilité des sources.
 */
export const PARTIES_CHAPITRE = [
  { id: 'objectifs', label: 'Objectifs et compétences' },
  { id: 'prerequis', label: 'Prérequis' },
  { id: 'cours', label: 'Cours' },
  { id: 'essentiel', label: 'L’essentiel : définitions, propriétés, formules' },
  { id: 'visualisations', label: 'Schémas et visualisations' },
  { id: 'exemples', label: 'Exemples résolus' },
  { id: 'exercices', label: 'Exercices corrigés' },
  { id: 'questions', label: 'Questions de compréhension' },
  { id: 'activite', label: 'Activité' },
  { id: 'simulation', label: 'Simulation 3D et TP' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'progression', label: 'Ma progression' },
];

/** Chapitre du lycée : cours complet et exercices d'abord (demande du porteur du projet, 25 décembre 2026). */
export const estLycee = (ref) => /-(2nde|1ere|tle)-s[12]?:/.test(String(ref));

/**
 * Parties à afficher pour un contenu. Au lycée, visualisations, activité et simulation viendront plus
 * tard : une partie sans contenu n'est pas affichée. Au collège, les 12 parties sont toujours là.
 */
export const partiesDe = (c) => {
  if (!estLycee(c?.ref)) return PARTIES_CHAPITRE;
  const vides = { visualisations: !c.visualisations?.length, activite: !c.activite, simulation: !c.simulation };
  return PARTIES_CHAPITRE.filter((p) => !vides[p.id]);
};

export const TYPES_ESSENTIEL = ['definition', 'propriete', 'regle', 'methode', 'formule', 'vocabulaire'];
export const TYPES_REPONSE = ['nombre', 'choix', 'texte', 'libre'];
export const TYPES_ACTIVITE = ['visualisation', 'investigation', 'tp', 'observation', 'analyse'];
// Fiche d'activité (TP, observation, investigation ou analyse) : obligatoire en SVT et en
// physique-chimie (cahier des charges, section 10.5). Un chapitre sans manipulation a une
// fiche d'observation ou d'analyse, jamais un « TP » forcé.
export const TYPES_FICHE = ['tp', 'observation', 'investigation', 'analyse'];
export const DISCIPLINES_AVEC_FICHE = /^(svt|pc)-/;

export const DROITS_REFERENCE = ['contenu original SymLab', 'lien seulement', 'citation courte', 'licence libre vérifiée'];

const texte = (t, min = 3) => typeof t === 'string' && t.trim().length >= min;
const liste = (l, min) => Array.isArray(l) && l.length >= min;

function problemesReponse(r, ou) {
  const p = [];
  if (!r || !TYPES_REPONSE.includes(r.type)) return [`${ou} : type de réponse inconnu`];
  if (r.type === 'nombre' && !Number.isFinite(r.valeur)) p.push(`${ou} : valeur numérique absente`);
  if (r.type === 'nombre' && r.tolerance != null && !(r.tolerance >= 0)) p.push(`${ou} : tolérance invalide`);
  if (r.type === 'choix' && (!liste(r.options, 2) || !Number.isInteger(r.correct) || r.correct < 0 || r.correct >= r.options.length)) {
    p.push(`${ou} : choix mal formé`);
  }
  if (r.type === 'texte' && !liste(r.attendu, 1)) p.push(`${ou} : réponses attendues absentes`);
  return p;
}

/** Problèmes d'une fiche d'activité ; une liste vide veut dire qu'elle est complète. */
export function problemesFiche(f) {
  const p = [];
  if (!f || !TYPES_FICHE.includes(f.type)) return ['fiche : type tp, observation, investigation ou analyse'];
  if (!texte(f.titre, 8) || !texte(f.duree, 3)) p.push('fiche : titre et durée');
  if (!liste(f.objectifs, 1)) p.push('fiche : objectifs');
  if (!liste(f.prerequis, 1)) p.push('fiche : prérequis');
  if (!texte(f.problematique, 15)) p.push('fiche : problématique');
  if (['tp', 'investigation'].includes(f.type) && !liste(f.hypotheses, 1)) p.push('fiche : hypothèse à formuler');
  if (!liste([...(f.materiel?.virtuel || []), ...(f.materiel?.reel || [])], 1)) p.push('fiche : matériel');
  if (!liste(f.securite, 1)) p.push('fiche : consignes de sécurité');
  if (!liste(f.protocole, 3)) p.push('fiche : protocole en trois étapes ou plus');
  const t = f.tableau;
  if (f.type === 'tp' && !t) p.push('fiche : tableau de mesures ou de résultats');
  if (t && (!liste(t.colonnes, 2) || !t.colonnes.every((c) => texte(c.nom, 2)) || !liste(t.lignes, 1) || !t.lignes.every((l) => Array.isArray(l) && l.length === t.colonnes.length))) {
    p.push('fiche : tableau mal formé (colonnes nommées, lignes complètes)');
  }
  if (!liste(f.observations, 1)) p.push('fiche : observations à noter');
  if (!liste(f.questions, 2) || !f.questions.every((q) => texte(q.question) && texte(q.reponse))) p.push('fiche : questions d’exploitation, avec réponse');
  if (!texte(f.conclusion, 30)) p.push('fiche : conclusion attendue');
  if (!liste(f.criteres, 2)) p.push('fiche : critères d’évaluation');
  if (!liste(f.sources, 1)) p.push('fiche : sources et version du modèle');
  return p;
}

/**
 * Problèmes de contenu d'un chapitre. `widgets` (facultatif) liste les visualisations que
 * l'interface sait afficher. Une liste vide veut dire que les 14 parties sont présentes et
 * bien formées ; cela ne dit rien de l'exactitude scientifique, qui demande une relecture.
 */
export function problemesContenu(c, { widgets } = {}) {
  const p = [];
  if (!texte(c?.ref) || !c.ref.includes(':')) return ['référence « programme:code » absente'];
  if (!/^\d+\.\d+$/.test(String(c.version || ''))) p.push('version absente (« 0.1 »)');
  if (!texte(c.redaction?.par) || !/^\d{4}-\d{2}-\d{2}$/.test(String(c.redaction?.le || ''))) p.push('rédaction : auteur ou date absents');
  if (!liste(c.objectifs, 2) || !c.objectifs.every((o) => texte(o, 8))) p.push('objectifs : au moins deux');
  if (!liste(c.prerequis, 1)) p.push('prérequis : au moins un');
  if (!liste(c.cours, 2) || !c.cours.every((s) => texte(s.titre) && texte(s.texte, 40))) p.push('cours : au moins deux sections rédigées');
  if (!liste(c.essentiel, 1) || !c.essentiel.every((e) => TYPES_ESSENTIEL.includes(e.type) && texte(e.texte, 10))) p.push('essentiel : au moins un énoncé typé');
  const lycee = estLycee(c.ref);
  if (!lycee && !liste(c.visualisations, 1)) p.push('visualisations : au moins une');
  for (const v of c.visualisations || []) {
    if (!texte(v.widget) || !texte(v.titre)) p.push('visualisation sans widget ou sans titre');
    else if (widgets && !widgets.includes(v.widget)) p.push(`visualisation inconnue de l’interface : ${v.widget}`);
  }
  if (!liste(c.exemples, 1) || !c.exemples.every((e) => texte(e.enonce, 10) && liste(e.etapes, 2))) p.push('exemples : au moins un, en deux étapes ou plus');
  if (!liste(c.exercices, 3)) p.push('exercices : au moins trois');
  const niveaux = new Set();
  (c.exercices || []).forEach((e, i) => {
    const ou = `exercice ${i + 1}`;
    if (![1, 2, 3].includes(e.niveau)) p.push(`${ou} : niveau 1, 2 ou 3`);
    niveaux.add(e.niveau);
    if (!texte(e.enonce, 10)) p.push(`${ou} : énoncé absent`);
    p.push(...problemesReponse(e.reponse, ou));
    if (!liste(e.corrige, 1) || !e.corrige.every((x) => texte(x))) p.push(`${ou} : corrigé détaillé absent`);
  });
  if (liste(c.exercices, 3) && !(niveaux.has(1) && niveaux.has(2))) p.push('exercices : progression absente (niveaux 1 et 2 au moins)');
  if (!liste(c.questions, 2) || !c.questions.every((q) => texte(q.question) && texte(q.reponse))) p.push('questions de compréhension : au moins deux, avec réponse');
  if (lycee && !c.activite) {
    // Lycée : l'activité et la simulation sont reportées ; le cours et les exercices sont plus exigeants.
    if (!liste(c.cours, 4)) p.push('lycée : au moins quatre sections de cours');
    if (!liste(c.exemples, 3)) p.push('lycée : au moins trois exemples résolus');
    if (!liste(c.exercices, 10)) p.push('lycée : au moins dix exercices');
    if (!niveaux.has(3)) p.push('lycée : exercices de niveau 3 absents');
    if (!liste(c.quiz, 5)) p.push('lycée : au moins cinq questions de quiz');
  } else if (!c.activite || !TYPES_ACTIVITE.includes(c.activite.type) || !texte(c.activite.titre) || !liste(c.activite.consignes, 1)) p.push('activité : type, titre et consignes');
  if (!lycee && c.simulation !== null && !(c.simulation && texte(c.simulation.id))) p.push('simulation : un identifiant, ou null');
  if (!lycee && c.simulation === null && !texte(c.sansSimulation, 10)) p.push('simulation : dire pourquoi il n’y en a pas (sansSimulation)');
  if (!liste(c.quiz, 3)) p.push('quiz : au moins trois questions');
  (c.quiz || []).forEach((q, i) => {
    if (!texte(q.question) || !liste(q.options, 2) || !Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.options.length || !texte(q.explication)) {
      p.push(`quiz ${i + 1} : mal formé`);
    }
  });
  if (!liste(c.references, 1) || !c.references.every((r) => texte(r.titre) && DROITS_REFERENCE.includes(r.droits))) p.push('références : au moins une, avec ses droits');
  if (c.fiche || (!lycee && DISCIPLINES_AVEC_FICHE.test(c.ref.split(':')[0]))) p.push(...problemesFiche(c.fiche));
  return p;
}

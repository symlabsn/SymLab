// Statuts d'un chapitre de la bibliothèque (prompt maître SymLab V2, section 7).
//
// Un statut dit où en est le chapitre, pas ce qu'on espère de lui. Les statuts qui
// supposent une relecture humaine exigent la trace de cette relecture : nom, qualité
// et date de la personne habilitée (docs/curriculum/validation-log.md). Sans elle, un
// chapitre ne dépasse pas « interactive_draft ».

/** Statuts dans l'ordre du circuit, avec leur libellé pour l'élève et l'enseignant. */
export const STATUTS_CHAPITRE = [
  { id: 'not_started', label: 'Pas encore commencé', court: 'À venir', ton: 'neutre' },
  { id: 'content_draft', label: 'Brouillon de cours, non relu', court: 'Brouillon', ton: 'warn' },
  { id: 'interactive_draft', label: 'Brouillon avec activités interactives, non relu', court: 'Brouillon interactif', ton: 'warn' },
  { id: 'scientific_review', label: 'Relu par un scientifique de la matière', court: 'Relu (sciences)', ton: 'info' },
  { id: 'pedagogical_review', label: 'Relu par un enseignant de la classe', court: 'Relu (pédagogie)', ton: 'info' },
  { id: 'ready_for_testing', label: 'Prêt à être testé en classe', court: 'Prêt pour test', ton: 'info' },
  { id: 'tested', label: 'Testé avec des élèves', court: 'Testé', ton: 'ok' },
  { id: 'published', label: 'Publié après validation', court: 'Publié', ton: 'ok' },
];

export const STATUT_IDS = STATUTS_CHAPITRE.map((s) => s.id);

/** Types de validation et statut à partir duquel chacune est exigée. */
export const VALIDATIONS = {
  scientifique: { label: 'Relecture scientifique', exigeeDes: 'scientific_review' },
  pedagogique: { label: 'Relecture pédagogique', exigeeDes: 'pedagogical_review' },
  test: { label: 'Test avec des élèves', exigeeDes: 'tested' },
  publication: { label: 'Décision de publication', exigeeDes: 'published' },
};

const rang = (id) => STATUT_IDS.indexOf(id);

/** Le statut et son libellé ; un statut inconnu est une erreur de programmation. */
export function statut(id) {
  const s = STATUTS_CHAPITRE.find((x) => x.id === id);
  if (!s) throw new Error(`Statut de chapitre inconnu : ${id}`);
  return s;
}

/** Validations qu'un statut exige (« published » les exige toutes). */
export function validationsExigees(id) {
  const r = rang(id);
  return Object.entries(VALIDATIONS)
    .filter(([, v]) => r >= rang(v.exigeeDes))
    .map(([type]) => type);
}

/** Une validation est complète si elle dit qui, en quelle qualité, et quand. */
function validationComplete(v) {
  return !!v && typeof v.par === 'string' && v.par.trim().length > 2
    && typeof v.qualite === 'string' && v.qualite.trim().length > 2
    && /^\d{4}-\d{2}-\d{2}$/.test(String(v.date || ''));
}

/**
 * Problèmes de statut d'une fiche de chapitre ({ statut, validations }). Une liste vide
 * veut dire que le statut affiché est justifié.
 */
export function problemesStatut(fiche) {
  const problems = [];
  if (!STATUT_IDS.includes(fiche?.statut)) return [`statut inconnu : ${fiche?.statut}`];
  for (const type of validationsExigees(fiche.statut)) {
    const v = (fiche.validations || []).find((x) => x.type === type);
    if (!validationComplete(v)) problems.push(`statut « ${fiche.statut} » sans ${VALIDATIONS[type].label.toLowerCase()} complète (qui, qualité, date)`);
  }
  return problems;
}

/** Vrai si le statut veut dire « relu et validé pour les élèves ». */
export const estPublie = (id) => id === 'published';

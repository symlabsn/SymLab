// Circuit éditorial des contenus SymLab : cours, exercices, investigations,
// simulations et épreuves blanches suivent les mêmes règles de version, de
// publication et de retrait (voir docs/QUALITE_ET_DEPLOIEMENT.md, section 5).

/** Types de contenus soumis au circuit éditorial. */
export const CONTENT_KINDS = ['cours', 'exercice', 'investigation', 'simulation', 'epreuve-blanche'];

/**
 * Étapes du circuit, dans l'ordre, et rôle (module « identity ») qui la franchit.
 * Aujourd'hui, chaque étape est matérialisée par la pull request ; demain, par un
 * outil d'édition qui enregistrera chaque passage dans le journal d'audit.
 */
export const WORKFLOW = [
  { id: 'creation', label: 'Création ou modification', role: 'editeur' },
  { id: 'relecture', label: 'Relecture par l’équipe pédagogique', role: 'relecteur' },
  { id: 'validation-scientifique', label: 'Validation scientifique (modèles, valeurs, unités, sources)', role: 'relecteur' },
  { id: 'validation-pedagogique', label: 'Validation pédagogique (programme sénégalais, vocabulaire de la classe)', role: 'relecteur' },
  { id: 'tests', label: 'Tests des résultats et de l’affichage', role: 'editeur' },
  { id: 'publication', label: 'Publication par un administrateur habilité', role: 'admin' },
  { id: 'suivi', label: 'Suivi des versions et corrections', role: 'editeur' },
];

/**
 * Statuts de publication. Pour retirer immédiatement un contenu (erreur
 * scientifique détectée), passer `status` à 'retiree' avec une explication dans
 * `statusNote`, puis déployer : il disparaît des listes, et les élèves qui
 * l'avaient commencé voient pourquoi.
 */
export const STATUSES = ['publiee', 'retiree'];

export const COPYRIGHT = '© 2026 SymLab. Textes, protocoles, illustrations et simulations : tous droits réservés.';

/** Crédits par défaut : contenus originaux, sans ressource extérieure. */
export const DEFAULT_CREDITS = {
  conception: 'SymLab',
  illustrations: 'dessins et simulations originaux SymLab',
};

/** Vrai si le contenu est visible par les élèves (publié par défaut). */
export const isPublished = (def) => !!def && (def.status ?? 'publiee') === 'publiee';

/** Compare deux numéros de version (« 1.2 » < « 1.10 »). */
export function compareVersions(a, b) {
  const pa = String(a ?? '0').split('.').map((x) => parseInt(x, 10) || 0);
  const pb = String(b ?? '0').split('.').map((x) => parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return Math.sign(d);
  }
  return 0;
}

/** Corrections publiées depuis la version `since` suivie par l'élève (la plus récente d'abord). */
export function changesSince(def, since) {
  if (!since) return [];
  return (def.changelog || [])
    .filter((c) => compareVersions(c.version, since) > 0)
    .sort((a, b) => compareVersions(b.version, a.version));
}

/**
 * Problèmes éditoriaux d'un contenu : version, statut, historique cohérent.
 * Une liste vide signifie que le contenu peut entrer dans le circuit.
 */
export function editorialProblems(def) {
  const problems = [];
  if (!/^\d+(\.\d+)*$/.test(String(def?.version ?? ''))) problems.push('version absente ou mal formée');
  if (!STATUSES.includes(def?.status ?? 'publiee')) problems.push(`statut inconnu : ${def?.status}`);
  if (def?.status === 'retiree' && !def.statusNote) problems.push('retrait sans explication (statusNote)');
  for (const c of def?.changelog || []) {
    if (compareVersions(c.version, def.version) > 0) problems.push(`historique en avance sur la version : ${c.version}`);
  }
  return problems;
}

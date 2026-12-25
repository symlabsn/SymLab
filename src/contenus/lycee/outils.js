// Écriture compacte des chapitres du lycée (2nde S, 1re S1-S2, Tle S1-S2). Un chapitre du lycée a un
// cours complet avec ses figures, des exemples résolus, des exercices corrigés, des questions et un
// quiz. Les simulations, TP et activités sont reportés (demande du porteur du projet, 25 décembre 2026).
//
// Conventions :
// - T`…` garde les barres obliques du LaTeX telles quelles ;
// - « ¶ » sépare les étapes d'un corrigé, les options d'un choix, les objectifs ;
// - dans le cours, « ## Titre » ouvre une section et « [[cle]] », seul sur sa ligne, place la figure
//   `figures.cle` ;
// - `calc` recalcule la réponse d'un exercice à partir des données de l'énoncé et `controles` recalcule
//   les résultats du cours et des exemples (tests/unit/lycee.test.js). Rien de cela n'est affiché.
export const T = String.raw;

const parts = (t) => (Array.isArray(t) ? t : t.split('¶')).map((x) => x.trim()).filter(Boolean);
const lignes = (t) => (Array.isArray(t) ? t : t.split('\n')).map((x) => x.trim().replace(/^- /, '')).filter(Boolean);

/** Exercice dont la réponse est un nombre. options : { tol, unite, indice, calc, fig }. */
export const N = (niveau, enonce, valeur, corrige, { tol, unite, ...o } = {}) => ({
  niveau, enonce: enonce.trim(), reponse: { type: 'nombre', valeur, ...(tol != null && { tolerance: tol }), ...(unite && { unite }) }, corrige: parts(corrige), ...o,
});

/** Exercice à choix ; `correct` est le rang de la bonne option (0 pour la première). */
export const C = (niveau, enonce, options, correct, corrige, o = {}) => ({
  niveau, enonce: enonce.trim(), reponse: { type: 'choix', options: parts(options), correct }, corrige: parts(corrige), ...o,
});

/** Exercice rédigé sur le cahier, puis comparé au corrigé. */
export const L = (niveau, enonce, corrige, o = {}) => ({ niveau, enonce: enonce.trim(), reponse: { type: 'libre' }, corrige: parts(corrige), ...o });

/** Question de quiz. */
export const Q = (question, options, correct, explication) => ({ question, options: parts(options), correct, explication });

/** Question de compréhension avec sa réponse. */
export const V = (question, reponse) => ({ question, reponse });

/** Exemple résolu. o : { fig }. */
export const X = (titre, enonce, etapes, conclusion, o = {}) => ({ titre, enonce: enonce.trim(), etapes: parts(etapes), conclusion, ...o });

// « $$…$$ » seul sur sa ligne : formule centrée (remark-math attend les « $$ » sur leurs propres lignes).
const centrer = (t) => t.replace(/^\$\$(.+)\$\$$/gm, (_, f) => `$$$$\n${f.trim()}\n$$$$`);

const TYPES = { d: 'definition', p: 'propriete', r: 'regle', m: 'methode', f: 'formule', v: 'vocabulaire' };

function sections(cours) {
  return cours
    .split(/^## /m)
    .slice(1)
    .map((s) => {
      const i = s.indexOf('\n');
      return { titre: s.slice(0, i).trim(), texte: centrer(s.slice(i + 1).trim()) };
    });
}

/** Références d'un chapitre : le document qui a servi à vérifier les notions, puis SymLab. */
const references = (source) => [
  ...[].concat(source || []),
  { titre: 'Cours, figures, exemples, exercices et quiz de cette page', auteur: 'SymLab', droits: 'contenu original SymLab', note: 'Rédigé en décembre 2026.' },
];

// Espaces insécables de la typographie française, hors des formules : « », deux-points, unités, milliers.
const typo = (t) =>
  t
    .split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$)/)
    .map((m, i) =>
      i % 2
        ? m
        : m
            .replace(/« /g, '«\u00a0')
            .replace(/ (?=[»;?!%]|:(?:\s|$))/g, '\u00a0')
            .replace(/(\d) (?=\d{3}(?!\d)|(?:km|cm|mm|m|kg|g|mg|t|L|mL|h|min|s|ha|°C|kJ|J|W|kW|V|A|N|Hz|mol)(?![\wÀ-ÿ]))/g, '$1\u00a0'),
    )
    .join('');
const soigner = (x) => {
  if (typeof x === 'string') return typo(x);
  if (Array.isArray(x)) return x.map(soigner);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, ['fig', 'objets', 'courbes', 'axes', 'vue'].includes(k) ? v : soigner(v)]));
  return x;
};

/** Construit le contenu d'un chapitre du lycée au format des pages de la bibliothèque. */
export function chapitre(ref, c) {
  return {
    ref,
    version: '0.1',
    redaction: { par: 'SymLab (brouillon rédigé avec l’aide d’une IA)', le: '2026-12-25', note: 'À relire par un professeur de la matière.' },
    ...soigner({
      objectifs: lignes(c.objectifs),
      prerequis: lignes(c.prerequis),
      cours: sections(c.cours),
      figures: c.figures || {},
      essentiel: c.essentiel.map(([t, titre, texte]) => ({ type: TYPES[t], titre, texte })),
      exemples: c.exemples,
      exercices: c.exercices,
      questions: c.questions,
      quiz: c.quiz,
    }),
    controles: c.controles || [],
    references: references(c.source),
  };
}

/** Document fourni par le porteur du projet le 25 décembre 2026 : lu pour les notions, jamais recopié. */
export const document = (titre, auteur, fichier, chapitreSource) => ({
  titre: `${titre}${chapitreSource ? `, ${chapitreSource}` : ''}`,
  auteur,
  droits: 'lien seulement',
  note: `Fichier ${fichier} fourni à SymLab le 25 décembre 2026, lu pour vérifier les notions et les limites du programme. SymLab n’en reprend ni les textes, ni les figures, ni les exercices.`,
});

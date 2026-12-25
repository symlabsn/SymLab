// Correction des réponses d'un élève : barème, lecture des nombres, note d'une tentative.
// Fichier sans dépendance, chargé dans le navigateur par la page d'un sujet.

export const DIFFICULTIES = {
  1: 'Application directe',
  2: 'Entraînement',
  3: 'Type examen',
};

/** Total des points d'un exercice. */
export function pointsOfExercise(ex) {
  return (ex?.questions || []).reduce((s, q) => s + (q.points || 0), 0);
}

/** Question corrigée par la plateforme : résultat numérique ou choix. */
export const isAuto = (q) => !!(q?.answer || q?.choix);

/** Questions corrigées automatiquement. */
export const autoQuestions = (ex) => (ex?.questions || []).filter(isAuto);

const SUPERSCRIPT = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };

function decimal(t) {
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return NaN;
  return parseFloat(t);
}

/**
 * Lit un nombre tapé par un élève : « 4,8 », « 100 000 », « -0,375 », « 37/80 »,
 * « 5,76×10^6 », « 5,76 x 10⁶ », « 5,76e6 ». NaN si la saisie est illisible.
 */
export function parseAnswer(input) {
  if (typeof input === 'number') return input;
  let t = String(input ?? '')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, (c) => SUPERSCRIPT[c])
    .replace(/[\s  ]/g, '')
    .replace(/−/g, '-')
    .replace(/,/g, '.');
  if (!t) return NaN;
  // Puissance de dix : 5.76×10^6, 5.76x10^-4, 5.76*10^6, 5.76×106 (exposant en exposant).
  const pow = t.match(/^(.*?)(?:×|x|\*|·)10\^?\(?([-+]?\d+)\)?$/i) || t.match(/^()10\^\(?([-+]?\d+)\)?$/);
  if (pow) {
    const m = pow[1] === '' ? 1 : decimal(pow[1]);
    return m * 10 ** parseInt(pow[2], 10);
  }
  const frac = t.match(/^([-+]?[\d.]+)\/([-+]?[\d.]+)$/);
  if (frac) {
    const d = decimal(frac[2]);
    return d === 0 ? NaN : decimal(frac[1]) / d;
  }
  return decimal(t);
}

/**
 * Corrige la réponse d'un élève à une question numérique ou à choix (indice de l'option).
 * 'juste' | 'faux' | 'illisible' | 'non-note' (question à corriger soi-même).
 */
export function checkAnswer(question, input) {
  if (question?.choix) {
    if (!Number.isInteger(input) || !question.choix.options[input]) return { status: 'illisible', value: NaN };
    return { status: input === question.choix.correct ? 'juste' : 'faux', value: input };
  }
  if (!question?.answer) return { status: 'non-note', value: NaN };
  const value = parseAnswer(input);
  if (!Number.isFinite(value)) return { status: 'illisible', value };
  const { value: expected, tolerance = 0 } = question.answer;
  const eps = Math.max(tolerance, Math.abs(expected) * 1e-9, 1e-12);
  return { status: Math.abs(value - expected) <= eps ? 'juste' : 'faux', value };
}

/**
 * Note d'une tentative. `responses[questionId]` vaut { input } pour une réponse
 * corrigée automatiquement, ou { self: 0 | 0.5 | 1 } quand l'élève s'auto-évalue
 * avec le corrigé (raisonnements, constructions, résultat cherché sur la feuille).
 */
export function gradeAttempt(ex, responses = {}) {
  const details = (ex?.questions || []).map((q) => {
    const r = responses[q.id] || {};
    if (isAuto(q) && r.input != null && r.input !== '') {
      const { status } = checkAnswer(q, r.input);
      return { id: q.id, points: q.points, mode: 'auto', status, earned: status === 'juste' ? q.points : 0 };
    }
    const self = [0, 0.5, 1].includes(r.self) ? r.self : null;
    return { id: q.id, points: q.points, mode: 'auto-evaluation', status: self === null ? 'sans-reponse' : 'evaluee', earned: (self ?? 0) * q.points };
  });
  const score = details.reduce((s, d) => s + d.earned, 0);
  return { score: Math.round(score * 100) / 100, max: pointsOfExercise(ex), details };
}

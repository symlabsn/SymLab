// Banque d'exercices : format, contrôles et correction des réponses numériques.
//
// Un exercice se rattache aux chapitres du programme officiel (références
// « programme:code » du module academic) et suit le circuit éditorial commun
// (version, statut, historique : module content). Ses questions ont un barème ;
// celles dont le résultat est un nombre déclarent `answer`, que la plateforme
// corrige seule et que les tests recalculent (tests/unit/exercices-reponses.test.js).
// Guide de rédaction : docs/EXERCICES.md.

import { findItem, SUBJECTS } from '../academic/index.js';
import { LEVELS, SERIES_BY_LEVEL } from '../academic/niveaux.js';
import { editorialProblems } from '../content/index.js';

export const EXAM_LEVELS = { bfem: '3e', bac: 'Tle' };

export const DIFFICULTIES = {
  1: 'Application directe',
  2: 'Entraînement',
  3: 'Type examen',
};

const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const QUARTER = (x) => Number.isFinite(x) && x > 0 && Math.abs(x * 4 - Math.round(x * 4)) < 1e-9;

/** Total des points d'un exercice. */
export function pointsOfExercise(ex) {
  return (ex?.questions || []).reduce((s, q) => s + (q.points || 0), 0);
}

/** Questions corrigées automatiquement (résultat numérique). */
export const autoQuestions = (ex) => (ex?.questions || []).filter((q) => q.answer);

/** Le programme d'une référence couvre-t-il cette série ? */
function refCovers(programme, series) {
  if (!programme.series) return true;
  return programme.series.includes(series) || programme.series.includes('S');
}

/**
 * Problèmes d'un exercice : format, rattachement au programme, barème, réponses.
 * Une liste vide signifie qu'il peut entrer dans le circuit éditorial.
 */
export function exerciseProblems(ex) {
  const p = [...editorialProblems(ex)];
  if (!ID.test(ex?.id || '')) p.push(`identifiant invalide : ${ex?.id}`);
  if (!ex?.title) p.push('titre absent');
  if (!SUBJECTS[ex?.subject]) p.push(`matière inconnue : ${ex?.subject}`);
  if (!LEVELS.includes(ex?.level)) p.push(`niveau inconnu : ${ex?.level}`);
  if (!DIFFICULTIES[ex?.difficulty]) p.push('difficulté absente (1, 2 ou 3)');
  if (!Number.isInteger(ex?.duration) || ex.duration <= 0) p.push('durée absente (minutes)');

  const allowed = SERIES_BY_LEVEL[ex?.level];
  if (allowed) {
    if (!Array.isArray(ex.series) || !ex.series.length) p.push('séries absentes (lycée)');
    else for (const s of ex.series) if (!allowed.includes(s)) p.push(`série non couverte en ${ex.level} : ${s}`);
  } else if (ex?.series) p.push('pas de série au collège');

  if (ex?.exam != null) {
    if (!EXAM_LEVELS[ex.exam]) p.push(`examen inconnu : ${ex.exam}`);
    else if (EXAM_LEVELS[ex.exam] !== ex.level) p.push(`le ${ex.exam.toUpperCase()} se prépare en ${EXAM_LEVELS[ex.exam]}`);
  }

  if (!Array.isArray(ex?.refs) || !ex.refs.length) p.push('aucun chapitre du programme (refs)');
  const programmes = [];
  for (const ref of ex?.refs || []) {
    const found = findItem(ref);
    if (!found) { p.push(`chapitre inconnu : ${ref}`); continue; }
    const prog = found.programme;
    programmes.push(prog);
    if (prog.subject !== ex.subject) p.push(`${ref} : autre matière`);
    if (prog.level !== ex.level) p.push(`${ref} : autre niveau`);
    if (prog.series && ex.series && !ex.series.some((s) => refCovers(prog, s))) p.push(`${ref} : aucune série de l’exercice`);
  }
  for (const s of ex?.series || []) {
    if (programmes.length && !programmes.some((prog) => refCovers(prog, s))) p.push(`aucun chapitre du programme de ${s}`);
  }

  const qs = ex?.questions;
  if (!Array.isArray(qs) || !qs.length) p.push('aucune question');
  const ids = new Set();
  for (const q of qs || []) {
    if (!q.id || ids.has(q.id)) p.push(`question sans identifiant unique : ${q.id}`);
    ids.add(q.id);
    if (!q.text) p.push(`question ${q.id} : énoncé absent`);
    if (!q.solution) p.push(`question ${q.id} : corrigé absent`);
    if (!QUARTER(q.points)) p.push(`question ${q.id} : barème invalide (quarts de point)`);
    if (q.answer) {
      const { value, tolerance = 0 } = q.answer;
      if (!Number.isFinite(value)) p.push(`question ${q.id} : réponse non numérique`);
      if (!Number.isFinite(tolerance) || tolerance < 0) p.push(`question ${q.id} : tolérance invalide`);
    }
  }
  return p;
}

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
 * Corrige la réponse d'un élève à une question numérique.
 * 'juste' | 'faux' | 'illisible' | 'non-note' (question sans réponse numérique).
 */
export function checkAnswer(question, input) {
  if (!question?.answer) return { status: 'non-note', value: NaN };
  const value = parseAnswer(input);
  if (!Number.isFinite(value)) return { status: 'illisible', value };
  const { value: expected, tolerance = 0 } = question.answer;
  const eps = Math.max(tolerance, Math.abs(expected) * 1e-9, 1e-12);
  return { status: Math.abs(value - expected) <= eps ? 'juste' : 'faux', value };
}

/**
 * Note d'une tentative. `responses[questionId]` vaut { input } pour une question
 * corrigée automatiquement, ou { self: 0 | 0.5 | 1 } quand l'élève s'auto-évalue
 * avec le corrigé (raisonnements, constructions, rédaction).
 */
export function gradeAttempt(ex, responses = {}) {
  const details = (ex?.questions || []).map((q) => {
    const r = responses[q.id] || {};
    if (q.answer) {
      const { status } = checkAnswer(q, r.input);
      return { id: q.id, points: q.points, mode: 'auto', status, earned: status === 'juste' ? q.points : 0 };
    }
    const self = [0, 0.5, 1].includes(r.self) ? r.self : null;
    return { id: q.id, points: q.points, mode: 'auto-evaluation', status: self === null ? 'sans-reponse' : 'evaluee', earned: (self ?? 0) * q.points };
  });
  const score = details.reduce((s, d) => s + d.earned, 0);
  return { score: Math.round(score * 100) / 100, max: pointsOfExercise(ex), details };
}

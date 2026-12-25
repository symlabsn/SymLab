// Sujets d'entraînement : sujets complets composés d'exercices de la banque, au format
// des épreuves officielles (examens.js). Ce sont des sujets écrits par SymLab, pas des
// sujets officiels ; ceux-ci sont cités avec un lien (OFFICIAL_PAPERS).

import { isPublished } from '../content/index.js';
import { EXERCISES } from './banque/index.js';
import { BAC, BFEM, bacPapersFor } from './examens.js';
import { EXAM_LEVELS, pointsOfExercise } from './exercices.js';
import { SUJETS_BAC, SUJETS_BFEM } from './sujets.js';

const DURATIONS = { '1 h 30': 90, '2 h': 120, '4 h': 240 };

export const MOCK_EXAMS = [...SUJETS_BFEM, ...SUJETS_BAC];

/** Sujets officiels, consultables sur le site de leur éditeur (lien seulement). */
export const OFFICIAL_PAPERS = [
  ...BAC.papers.map((p) => ({
    exam: 'bac', subject: p.subject, series: Object.keys(p.coefficients), session: BAC.session,
    url: p.source, publisher: BAC.organiser,
  })),
  ...BFEM.papers.filter((p) => p.source).map((p) => ({
    exam: 'bfem', subject: p.subject, series: null, session: 'annales', url: p.source, publisher: p.publisher,
  })),
];

const BY_ID = new Map(EXERCISES.map((e) => [e.id, e]));

/** Exercice publié par identifiant, ou null. */
export const exerciseById = (id) => {
  const ex = BY_ID.get(id);
  return isPublished(ex) ? ex : null;
};

/** Exercices publiés d'un sujet, dans l'ordre. */
export const exercisesOf = (mock) => mock.exercises.map(exerciseById).filter(Boolean);

/** Sujets publiés qui contiennent un exercice. */
export const mocksWith = (exerciseId) => MOCK_EXAMS.filter((m) => isPublished(m) && m.exercises.includes(exerciseId));

const paperFor = (exam, subject, series) =>
  (exam === 'bfem' ? BFEM.papers : bacPapersFor(series)).find((p) => p.subject === subject) || null;

/** Épreuve officielle correspondant à un sujet (barème, durée, coefficient). */
export const paperOf = (mock) => paperFor(mock.exam, mock.subject, mock.series?.[0]);

/** Coefficient d'un sujet : « 8 », ou « 8 en S1, 6 en S2 » quand il dépend de la série. */
export function coefficientsOf(mock) {
  const liste = (mock.series || [null]).map((s) => [s, paperFor(mock.exam, mock.subject, s)?.coefficient]).filter(([, c]) => c);
  if (!liste.length) return null;
  return new Set(liste.map(([, c]) => c)).size === 1 ? String(liste[0][1]) : liste.map(([s, c]) => `${c} en ${s}`).join(', ');
}

/** Durée totale estimée d'un sujet, en minutes. */
export const durationOf = (mock) => exercisesOf(mock).reduce((t, e) => t + e.duration, 0);

/** Points réservés à l'expression, au plan et à la présentation (épreuves de SVT). */
export function communicationPoints(mock) {
  const paper = paperOf(mock);
  return mock.subject === 'svt' ? paper?.sections?.at(-1)[1] ?? 0 : 0;
}

/** Problèmes d'un sujet : exercices publiés et cohérents, 20 points, durée de l'épreuve. */
export function mockExamProblems(mock) {
  const p = [];
  const exs = mock.exercises.map((id) => BY_ID.get(id));
  mock.exercises.forEach((id, i) => {
    const ex = exs[i];
    if (!ex) return p.push(`exercice inconnu : ${id}`);
    if (!isPublished(ex)) p.push(`exercice retiré : ${id}`);
    if (ex.subject !== mock.subject) p.push(`${id} : autre matière`);
    if (ex.level !== EXAM_LEVELS[mock.exam]) p.push(`${id} : autre niveau`);
    for (const s of mock.series || []) if (!ex.series?.includes(s)) p.push(`${id} : pas pour la série ${s}`);
  });
  if (new Set(mock.exercises).size !== mock.exercises.length) p.push('exercice en double');
  const found = exs.filter(Boolean);
  const points = found.map(pointsOfExercise);
  const total = points.reduce((t, x) => t + x, 0) + communicationPoints(mock);
  if (Math.abs(total - 20) > 1e-9) p.push(`total de ${total} points au lieu de 20`);

  for (const s of mock.series || [null]) {
    const paper = paperFor(mock.exam, mock.subject, s);
    if (!paper) { p.push(`pas d’épreuve de ${mock.subject} au ${mock.exam}${s ? ` ${s}` : ''}`); continue; }
    const limit = DURATIONS[paper.duration];
    const minutes = found.reduce((t, e) => t + e.duration, 0);
    if (limit && minutes > limit) p.push(`durée estimée ${minutes} min > ${paper.duration}`);
    // Maths au BAC : barème officiel partie par partie (exercices puis problème).
    if (mock.exam === 'bac' && mock.subject === 'maths' && paper.sections) {
      const expected = paper.sections.map(([, pts]) => pts);
      if (expected.join() !== points.join()) p.push(`barème ${points.join(' + ')} au lieu de ${expected.join(' + ')} (${s})`);
    }
    // SVT : maîtrise des connaissances, puis deux exercices de compétences méthodologiques.
    if (mock.subject === 'svt' && paper.sections) {
      const [connaissances, methodes] = paper.sections.map(([, pts]) => pts);
      if (found.length !== 3 || points[0] !== connaissances || points[1] + points[2] !== methodes) {
        p.push(`barème ${points.join(' + ')} au lieu de ${connaissances} + ${methodes} en deux exercices${s ? ` (${s})` : ''}`);
      }
    }
  }
  return p;
}

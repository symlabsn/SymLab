// Épreuves blanches : sujets complets composés d'exercices de la banque, au format
// des épreuves officielles (examens.js). Ce sont des sujets d'entraînement SymLab,
// pas des sujets officiels ; ceux-ci sont cités avec un lien (OFFICIAL_PAPERS).

import { isPublished } from '../content/index.js';
import { EXERCISES } from './banque/index.js';
import { BAC, BFEM, bacPapersFor } from './examens.js';
import { EXAM_LEVELS, pointsOfExercise } from './exercices.js';

const DATE = '2026-12-08';
const v1 = { version: '1.0', status: 'publiee', changelog: [{ version: '1.0', date: DATE, note: 'Première version publiée.' }] };

const DURATIONS = { '2 h': 120, '4 h': 240 };

export const MOCK_EXAMS = [
  { id: 'bfem-maths-blanc-1', ...v1, exam: 'bfem', subject: 'maths', series: null, title: 'BFEM mathématiques — sujet blanc n° 1',
    exercises: ['bfem-maths-racines-factorisation', 'bfem-maths-systeme-tabaski', 'bfem-maths-statistiques-notes', 'bfem-maths-triangle-rectangle'] },
  { id: 'bfem-pc-blanc-1', ...v1, exam: 'bfem', subject: 'pc', series: null, title: 'BFEM sciences physiques — sujet blanc n° 1',
    exercises: ['bfem-pc-solution-bissap', 'bfem-pc-hydrocarbures-butane', 'bfem-pc-lentille-convergente', 'bfem-pc-energie-electrique'] },
  { id: 'bac-s1-maths-blanc-1', ...v1, exam: 'bac', subject: 'maths', series: ['S1'], title: 'BAC S1 mathématiques — sujet blanc n° 1',
    exercises: ['bac-maths-arithmetique-diophantienne', 'bac-maths-similitude', 'bac-maths-fonction-ln'] },
  { id: 'bac-s1-maths-blanc-2', ...v1, exam: 'bac', subject: 'maths', series: ['S1'], title: 'BAC S1 mathématiques — sujet blanc n° 2',
    exercises: ['bac-maths-pgcd-nombres-premiers', 'bac-maths-equation-differentielle', 'bac-maths-exp-suite'] },
  { id: 'bac-s2-maths-blanc-1', ...v1, exam: 'bac', subject: 'maths', series: ['S2'], title: 'BAC S2 mathématiques — sujet blanc n° 1',
    exercises: ['bac-maths-complexes-rotation', 'bac-maths-probabilites-urnes', 'bac-maths-fonction-ln'] },
  { id: 'bac-s2-maths-blanc-2', ...v1, exam: 'bac', subject: 'maths', series: ['S2'], title: 'BAC S2 mathématiques — sujet blanc n° 2',
    exercises: ['bac-maths-lieux-geometriques', 'bac-maths-loi-binomiale', 'bac-maths-exp-suite'] },
  { id: 'bac-pc-blanc-1', ...v1, exam: 'bac', subject: 'pc', series: ['S1', 'S2'], title: 'BAC S1-S2 sciences physiques — sujet blanc n° 1',
    exercises: ['bac-pc-esterification', 'bac-pc-dosage-acide-methanoique', 'bac-pc-satellite-geostationnaire', 'bac-pc-circuit-lc-rlc', 'bac-pc-fission-uranium'] },
  { id: 'bac-pc-blanc-2', ...v1, exam: 'bac', subject: 'pc', series: ['S1', 'S2'], title: 'BAC S1-S2 sciences physiques — sujet blanc n° 2',
    exercises: ['bac-pc-acides-amines', 'bac-pc-cinetique-pression', 'bac-pc-projectile', 'bac-pc-dipole-rc', 'bac-pc-pendule-simple'] },
];

/** Sujets officiels, consultables sur le site de leur éditeur (lien seulement). */
export const OFFICIAL_PAPERS = [
  ...BAC.papers.map((p) => ({
    exam: 'bac', subject: p.subject, series: Object.keys(p.coefficients), session: BAC.session,
    url: p.source, publisher: BAC.organiser,
  })),
  ...BFEM.papers.filter((p) => p.source).map((p) => ({
    exam: 'bfem', subject: p.subject, series: null, session: 'annales', url: p.source, publisher: 'IREMPT (UCAD)',
  })),
];

const BY_ID = new Map(EXERCISES.map((e) => [e.id, e]));

/** Exercice publié par identifiant, ou null. */
export const exerciseById = (id) => {
  const ex = BY_ID.get(id);
  return isPublished(ex) ? ex : null;
};

/** Exercices publiés d'un sujet blanc, dans l'ordre. */
export const exercisesOf = (mock) => mock.exercises.map(exerciseById).filter(Boolean);

/** Épreuve officielle correspondant à un sujet blanc (barème, durée, coefficient). */
export function paperOf(mock) {
  if (mock.exam === 'bfem') return BFEM.papers.find((p) => p.subject === mock.subject) || null;
  const s = mock.series?.[0];
  return bacPapersFor(s).find((p) => p.subject === mock.subject) || null;
}

/** Durée totale estimée d'un sujet blanc, en minutes. */
export const durationOf = (mock) => exercisesOf(mock).reduce((t, e) => t + e.duration, 0);

/** Problèmes d'un sujet blanc : exercices publiés et cohérents, 20 points, durée de l'épreuve. */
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
  const total = found.reduce((t, e) => t + pointsOfExercise(e), 0);
  if (Math.abs(total - 20) > 1e-9) p.push(`total de ${total} points au lieu de 20`);

  for (const s of mock.series || [null]) {
    const paper = mock.exam === 'bfem' ? BFEM.papers.find((x) => x.subject === mock.subject) : bacPapersFor(s).find((x) => x.subject === mock.subject);
    if (!paper) { p.push(`pas d’épreuve de ${mock.subject} au ${mock.exam}${s ? ` ${s}` : ''}`); continue; }
    const limit = DURATIONS[paper.duration];
    const minutes = found.reduce((t, e) => t + e.duration, 0);
    if (limit && minutes > limit) p.push(`durée estimée ${minutes} min > ${paper.duration}`);
    // En maths au BAC, le barème officiel est fixé partie par partie (exercices puis problème).
    if (mock.exam === 'bac' && mock.subject === 'maths' && paper.sections) {
      const expected = paper.sections.map(([, pts]) => pts);
      const actual = found.map(pointsOfExercise);
      if (expected.join() !== actual.join()) p.push(`barème ${actual.join(' + ')} au lieu de ${expected.join(' + ')} (${s})`);
    }
  }
  return p;
}

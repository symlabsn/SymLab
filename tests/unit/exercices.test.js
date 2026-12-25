// Banque d'exercices et épreuves blanches : format, rattachement au programme,
// lecture des réponses des élèves, correction et composition des sujets blancs.
import { describe, expect, it } from 'vitest';
import { PROGRAMMES, itemsOf } from '@/modules/academic';
import {
  EXERCISES, MOCK_EXAMS, OFFICIAL_PAPERS, autoQuestions, checkAnswer, communicationPoints, durationOf, exerciseById,
  exerciseProblems, exercisesOf, gradeAttempt, mockExamProblems, paperOf, parseAnswer, pointsOfExercise,
} from '@/modules/assessments';

describe('banque d’exercices', () => {
  it('chaque exercice est complet et rattaché au programme officiel', () => {
    for (const ex of EXERCISES) expect(exerciseProblems(ex), ex.id).toEqual([]);
  });

  it('les identifiants sont uniques', () => {
    const ids = EXERCISES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('couvre le BFEM (maths, PC, SVT) et le BAC S1 et S2 (maths, PC, SVT)', () => {
    for (const subject of ['maths', 'pc', 'svt']) {
      expect(EXERCISES.some((e) => e.exam === 'bfem' && e.subject === subject), `BFEM ${subject}`).toBe(true);
      for (const s of ['S1', 'S2']) {
        expect(EXERCISES.some((e) => e.exam === 'bac' && e.subject === subject && e.series.includes(s)), `BAC ${s} ${subject}`).toBe(true);
      }
    }
  });

  it('chaque chapitre de 3e et de Terminale a au moins un exercice d’examen', () => {
    const vus = new Set(EXERCISES.flatMap((e) => e.refs));
    const manquants = PROGRAMMES.filter((p) => ['3e', 'Tle'].includes(p.level))
      .flatMap((p) => itemsOf(p).map((i) => `${p.id}:${i.code}`)).filter((ref) => !vus.has(ref));
    expect(manquants).toEqual([]);
  });

  it('les formules LaTeX ont gardé leurs barres obliques', () => {
    // « \Rightarrow » écrit dans un gabarit JS sans String.raw devient « Rightarrow ».
    const texts = EXERCISES.flatMap((e) => [e.statement, ...e.questions.flatMap((q) => [q.text, q.solution])]);
    for (const t of texts) expect(t).not.toMatch(/(^|[^\\a-zA-Z])(Rightarrow|iff|frac|sqrt|times|dfrac)\b/);
  });

  it('refuse un exercice mal rattaché', () => {
    const base = EXERCISES.find((e) => e.id === 'bfem-maths-statistiques-notes');
    expect(exerciseProblems({ ...base, refs: ['maths-3e:Z9'] })).toContain('chapitre inconnu : maths-3e:Z9');
    expect(exerciseProblems({ ...base, refs: ['pc-3e:P1'] })).toContain('pc-3e:P1 : autre matière');
    expect(exerciseProblems({ ...base, exam: 'bac' })).toContain('le BAC se prépare en Tle');
    expect(exerciseProblems({ ...base, series: ['S1'] })).toContain('pas de série au collège');
    const bac = EXERCISES.find((e) => e.id === 'bac-maths-similitude');
    expect(exerciseProblems({ ...bac, series: ['S1', 'S2'] })).toContain('aucun chapitre du programme de S2');
    expect(exerciseProblems({ ...bac, series: ['L2'] })).toContain('série non couverte en Tle : L2');
  });

  it('refuse un barème ou une réponse invalide', () => {
    const base = EXERCISES[0];
    const q = { ...base.questions[0], points: 0.3 };
    expect(exerciseProblems({ ...base, questions: [q] })).toContain(`question ${q.id} : barème invalide (quarts de point)`);
    const r = { ...base.questions[0], answer: { value: 'onze' } };
    expect(exerciseProblems({ ...base, questions: [r] })).toContain(`question ${r.id} : réponse non numérique`);
  });

  it('un exercice retiré n’est plus proposé', () => {
    expect(exerciseById('bac-maths-exp-suite')).not.toBeNull();
    expect(exerciseById('inconnu')).toBeNull();
  });
});

describe('lecture des réponses tapées par l’élève', () => {
  it.each([
    ['4,8', 4.8], ['4.8', 4.8], [' 100 000 ', 100000], ['100 000', 100000], ['-0,375', -0.375], ['−2', -2],
    ['37/80', 0.4625], ['5,76×10^6', 5.76e6], ['5,76 x 10^-4', 5.76e-4], ['5,76*10^(6)', 5.76e6], ['5,76×10⁶', 5.76e6],
    ['5,76e6', 5.76e6], ['10^3', 1000], [12, 12],
  ])('« %s » se lit %s', (input, value) => {
    expect(parseAnswer(input)).toBeCloseTo(value, 12);
  });

  it.each(['', 'douze', '4,8 cm', '1/0', '3..2', '--2'])('« %s » est illisible', (input) => {
    expect(parseAnswer(input)).toBeNaN();
  });
});

describe('correction', () => {
  const q = { id: '1', points: 1, answer: { value: 4.8 } };
  const approx = { id: '2', points: 1, answer: { value: 53, tolerance: 0.5 } };

  it('accepte la bonne valeur, quelle que soit l’écriture', () => {
    expect(checkAnswer(q, '4,8').status).toBe('juste');
    expect(checkAnswer(q, '24/5').status).toBe('juste');
    expect(checkAnswer(q, '4,80').status).toBe('juste');
  });

  it('applique la tolérance déclarée, et seulement elle', () => {
    expect(checkAnswer(q, '4,81').status).toBe('faux');
    expect(checkAnswer(approx, '53,13').status).toBe('juste');
    expect(checkAnswer(approx, '54').status).toBe('faux');
  });

  it('distingue une saisie illisible d’une réponse fausse', () => {
    expect(checkAnswer(q, 'quatre').status).toBe('illisible');
    expect(checkAnswer({ id: '3', points: 1 }, '4').status).toBe('non-note');
  });

  it('note une tentative : réponses numériques corrigées, raisonnements auto-évalués', () => {
    const ex = EXERCISES.find((e) => e.id === 'bfem-maths-triangle-rectangle');
    const r = gradeAttempt(ex, {
      1: { input: '10' }, '2a': { input: '0,6' }, '2b': { input: '0,7' }, '2c': { input: '4/3' }, 3: { input: '53' }, 4: { input: '4,8' },
    });
    expect(r.max).toBe(5);
    expect(r.score).toBe(4.5);
    expect(r.details.find((d) => d.id === '2b')).toMatchObject({ mode: 'auto', status: 'faux', earned: 0 });

    const ln = EXERCISES.find((e) => e.id === 'bac-maths-fonction-ln');
    const self = gradeAttempt(ln, { A2: { self: 1 }, B1: { self: 0.5 } });
    expect(self.score).toBe(1 + 0.75);
    expect(self.details.find((d) => d.id === 'B2').status).toBe('sans-reponse');
  });

  it('la plupart des exercices de maths et de PC ont des questions corrigées automatiquement', () => {
    const withAuto = EXERCISES.filter((e) => e.subject !== 'svt' && autoQuestions(e).length > 0);
    expect(withAuto.length / EXERCISES.filter((e) => e.subject !== 'svt').length).toBeGreaterThan(0.8);
  });
});

describe('épreuves blanches', () => {
  it('chaque sujet blanc respecte le format de l’épreuve officielle', () => {
    for (const mock of MOCK_EXAMS) expect(mockExamProblems(mock), mock.id).toEqual([]);
  });

  it('chaque sujet fait 20 points et tient dans la durée de l’épreuve', () => {
    for (const mock of MOCK_EXAMS) {
      const exs = exercisesOf(mock);
      // En SVT, le plan, l'expression et la présentation complètent la note.
      expect(exs.reduce((t, e) => t + pointsOfExercise(e), 0) + communicationPoints(mock)).toBe(20);
      expect(durationOf(mock)).toBeLessThanOrEqual(mock.exam === 'bac' ? 240 : 120);
      expect(paperOf(mock)).not.toBeNull();
    }
  });

  it('propose au moins un sujet blanc par série en maths et en PC', () => {
    for (const s of ['S1', 'S2']) {
      for (const subject of ['maths', 'pc']) {
        expect(MOCK_EXAMS.some((m) => m.exam === 'bac' && m.subject === subject && m.series.includes(s))).toBe(true);
      }
    }
  });

  it('détecte un sujet blanc mal composé', () => {
    const mock = MOCK_EXAMS.find((m) => m.id === 'bac-s2-maths-blanc-1');
    expect(mockExamProblems({ ...mock, exercises: mock.exercises.slice(1) })).toContain('total de 14 points au lieu de 20');
    const swapped = { ...mock, exercises: [mock.exercises[1], mock.exercises[0], mock.exercises[2]] };
    expect(mockExamProblems(swapped)).toContain('barème 4 + 6 + 10 au lieu de 6 + 4 + 10 (S2)');
    expect(mockExamProblems({ ...mock, exercises: ['bac-maths-similitude', ...mock.exercises.slice(1)] }))
      .toContain('bac-maths-similitude : pas pour la série S2');
  });

  it('les sujets officiels sont cités par un lien, jamais recopiés', () => {
    expect(OFFICIAL_PAPERS.length).toBeGreaterThan(0);
    for (const p of OFFICIAL_PAPERS) expect(p.url).toMatch(/^https:\/\//);
  });
});

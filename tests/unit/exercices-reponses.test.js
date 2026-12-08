// Vérification indépendante des corrigés : chaque réponse numérique de la banque est
// recalculée ici à partir des données de l'énoncé. Une réponse sans calcul ici, ou un
// calcul sans réponse, fait échouer le test : un corrigé ne peut pas être publié
// sans avoir été vérifié. Les identités des corrigés sans réponse numérique
// (factorisations, solutions d'équations) sont vérifiées en quelques points.
import { describe, expect, it } from 'vitest';
import { EXERCISES } from '@/modules/assessments';

const { sqrt, log, exp, PI, E, cos, sin, acos } = Math;
const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i += 1) r = (r * (n - k + i)) / i; return r; };
const bisect = (f, a, b) => { for (let i = 0; i < 200; i += 1) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
const deg = (r) => (r * 180) / PI;
/** Vrai si deux expressions coïncident en plusieurs points. */
const same = (f, g, xs = [-3.1, -1.7, -0.4, 0.3, 1.9, 2.6, 4.2]) => xs.every((x) => Math.abs(f(x) - g(x)) < 1e-9 * (1 + Math.abs(f(x))));

// Réponses recalculées : exercice → question → valeur exacte.
const COMPUTED = {
  'bfem-maths-racines-factorisation': { 2: () => (2 * sqrt(5) + 3) * (2 * sqrt(5) - 3), 3: () => sqrt(585 / 13) / sqrt(5) },
  'bfem-maths-triangle-rectangle': {
    1: () => sqrt(6 ** 2 + 8 ** 2), '2a': () => 6 / 10, '2b': () => 8 / 10, '2c': () => 8 / 6,
    3: () => Math.round(deg(acos(0.6))), 4: () => (6 * 8) / 10,
  },
  'bfem-maths-systeme-tabaski': (() => {
    // 3x + 2y = 440 000 ; 2x + 4y = 480 000 (Cramer)
    const det = 3 * 4 - 2 * 2;
    const x = (440000 * 4 - 2 * 480000) / det;
    const y = (3 * 480000 - 2 * 440000) / det;
    return { 2: () => x, 3: () => y, 4: () => 4 * x + 3 * y };
  })(),
  'bfem-maths-statistiques-notes': (() => {
    const notes = [8, 12, 10, 14, 8, 15, 12, 10, 12];
    const sorted = [...notes].sort((a, b) => a - b);
    return {
      2: () => notes.reduce((a, b) => a + b, 0) / notes.length,
      3: () => sorted[(notes.length - 1) / 2],
      4: () => (notes.filter((n) => n >= 12).length / notes.length) * 100,
    };
  })(),
  'bfem-pc-lentille-convergente': { 1: () => 1 / 0.1, 3: () => 1 / (1 / 10 - 1 / 15), 4: () => 4 * (1 / (1 / 10 - 1 / 15)) / 15 },
  'bfem-pc-energie-electrique': {
    1: () => 5 * 60 + 100, '2a': () => (400 * 4) / 1000, '2b': () => 400 * 4 * 3600, 3: () => 1.6 * 120,
    4: () => ((5 * (60 - 12) * 4) / 1000) * 30 * 120,
  },
  'bfem-pc-solution-bissap': { 1: () => 300 / 2, 2: () => 12 * 12 + 22 + 11 * 16, 3: () => 150 / 342, 4: () => 300 / 3, 5: () => 300 / 60 - 2 },
  'bfem-pc-hydrocarbures-butane': { 1: () => 29 * 2, 2: () => (58 - 2) / 14, 5: () => (6000 / (4 * 12 + 10)) * 4 * 44 / 1000 },
  'bfem-pc-travail-puissance': { 1: () => 50 * 10, 3: () => 500 * 1.2, 4: () => 600 / 2, 5: () => (120 * 600) / 1000 },
  'bfem-svt-quotient-respiratoire': { 1: () => 2 / 2.5, '2a': () => 6 / 6, '2b': () => 57 / 80, '4a': () => 2.5 * 20, '4b': () => 2.5 * 20 * ((24 * 60) / 10) },

  'bac-maths-fonction-ln': {
    A1: () => { const x0 = sqrt(2) / 2; return x0 * x0 + 1 - log(x0); },
    B5: () => bisect((x) => x + log(x) / x, 0.1, 1),
  },
  'bac-maths-exp-suite': (() => {
    const f = (x) => (x - 1) * exp(-x) + 2;
    return { 6: () => Math.ceil(3 * log(10)), 7: () => bisect((x) => f(x) - x, 2, 3) };
  })(),
  'bac-maths-equation-differentielle': { 2: () => 1 },
  'bac-maths-integrales-suite': { '1a': () => 1 - 1 / E, '1b': () => 1 - 2 / E, '2b': () => 2 * (1 - 2 / E) - 1 / E },
  'bac-maths-complexes-rotation': {
    '2a': () => Math.hypot(0, -2 * sqrt(3)),
    3: () => { const a = PI / 3 + (2 * PI) / 3; return Math.abs(2 * sin(a)) < 1e-12 ? 2 * cos(a) : NaN; },
  },
  'bac-maths-lieux-geometriques': { 3: () => Math.hypot(0 - -2, 2 - 0) / 2 },
  'bac-maths-similitude': {
    '1b': () => Math.hypot(0, 2),
    3: () => { let n = 0; while (2 ** n * sqrt(2) <= 100) n += 1; return n; },
  },
  'bac-maths-arithmetique-diophantienne': { 3: () => { let x = 1; while (!(x % 5 === 2 && x % 7 === 3)) x += 1; return x; } },
  'bac-maths-pgcd-nombres-premiers': {
    1: () => { let a = 2024; let b = 750; while (b) [a, b] = [b, a % b]; return a; },
    2: () => {
      const gcd = (a, b) => (b ? gcd(b, a % b) : a);
      let n = 0;
      for (let a = 0; a <= 360; a += 1) if (gcd(a, 360 - a) === 18) n += 1;
      return n;
    },
  },
  'bac-maths-probabilites-urnes': { 2: () => 0.5 * (5 / 8) + 0.5 * (3 / 10), 3: () => (0.5 * (5 / 8)) / (0.5 * (5 / 8) + 0.5 * (3 / 10)) },
  'bac-maths-loi-binomiale': {
    '2a': () => 10 * 0.8, '2b': () => sqrt(10 * 0.8 * 0.2), 3: () => comb(10, 8) * 0.8 ** 8 * 0.2 ** 2,
    4: () => comb(10, 9) * 0.8 ** 9 * 0.2 + 0.8 ** 10,
  },

  'bac-pc-projectile': { 3: () => (15 ** 2 * sin(2 * (PI / 4))) / 10, 4: () => (15 ** 2 * sin(PI / 4) ** 2) / (2 * 10) },
  'bac-pc-satellite-geostationnaire': (() => {
    const r = Math.cbrt((6.67e-11 * 5.98e24 * 86164 ** 2) / (4 * PI ** 2)) / 1000;
    return { 4: () => r, 5: () => r - 6370 };
  })(),
  'bac-pc-pendule-simple': { 2: () => sqrt(9.8 / 1), 3: () => 2 * PI * sqrt(1 / 9.8) },
  'bac-pc-cinetique-pression': { 2: () => ((4.0e3 * 1.0e-3) / (8.31 * 298)) * 1000 },
  'bac-pc-dosage-acide-methanoique': { 2: () => (0.1 * 10) / 20, 4: () => 3.8 },
  'bac-pc-esterification': { 3: () => ((0.5 - 0.17) / 0.5) * 100 },
  'bac-pc-acides-amines': { 3: () => 3 * 12 + 7 * 1 + 14 + 2 * 16, 4: () => (2 * 12 + 5 + 14 + 2 * 16) + 89 - 18 },
  'bac-pc-dipole-rc': { 2: () => 10e3 * 10e-6, 3: () => 10 * (1 - exp(-1)), 4: () => 0.5 * 10e-6 * 10 ** 2 },
  'bac-pc-circuit-lc-rlc': { 2: () => 2 * PI * sqrt(0.1 * 10e-6) * 1000, 3: () => 10 * sqrt(10e-6 / 0.1), 4: () => 2 * sqrt(0.1 / 10e-6) },
  'bac-pc-fission-uranium': (() => {
    const x = 235 + 1 - 94 - 140;
    const mev = -((93.92 + 139.92 + x * 1.0087) - (235.04 + 1.0087)) * 931.5;
    return { 2: () => x, 3: () => mev, 4: () => (1000 / 235.04) * 6.02e23 * mev * 1.602e-13 };
  })(),
  'bac-svt-dihybridisme-drosophile': { 2: () => (87 / 1432) * 100, 4: () => 1432 / 16, 5: () => 400 / 4 },
};

// Identités des corrigés qui ne se notent pas automatiquement.
const IDENTITIES = {
  'bfem-maths-racines-factorisation': {
    '1': () => same(() => (2 * sqrt(5) + 3) ** 2, () => 29 + 12 * sqrt(5)) && same(() => (2 * sqrt(5) - 3) ** 2, () => 29 - 12 * sqrt(5)),
    '4': () => same((x) => (2 * x + 1) ** 2 - 9, (x) => 4 * (x - 1) * (x + 2)) && same((x) => (x - 2) * (2 * x + 3) + x * x - 4, (x) => (x - 2) * (3 * x + 5)),
    '5': () => [2, -5 / 3].every((x) => Math.abs((x - 2) * (3 * x + 5)) < 1e-12),
  },
  'bac-maths-equation-differentielle': {
    // f(x) = (x² + x)e^(−x) : f'' + 2f' + f = 2e^(−x), f(0) = 0, f'(0) = 1.
    '4': () => {
      const f = (x) => (x * x + x) * exp(-x);
      const d1 = (x) => (2 * x + 1 - x * x - x) * exp(-x);
      const d2 = (x) => (2 - 2 * x - 1 - (1 + x - x * x)) * exp(-x);
      const numeric = (x) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
      return same((x) => d2(x) + 2 * d1(x) + f(x), (x) => 2 * exp(-x)) && f(0) === 0 && d1(0) === 1
        && [0.3, 1.7].every((x) => Math.abs(d1(x) - numeric(x)) < 1e-6);
    },
  },
  'bac-maths-exp-suite': {
    '2': () => { const f = (x) => (x - 1) * exp(-x) + 2; return f(-0.4) < 0 && f(-0.3) > 0; },
    '4': () => { const f = (x) => (x - 1) * exp(-x) + 2; return f(3) >= 2 && f(2) <= 3 && Math.abs(2 + exp(-2) - f(2)) < 1e-12; },
  },
  'bac-maths-fonction-ln': {
    'B5': () => { const f = (x) => x + log(x) / x; return f(0.65) < 0 && f(0.66) > 0; },
  },
  'bac-maths-lieux-geometriques': {
    // z = −2 + 2i donne z' = i.
    '4': () => { const [a, b] = [-2, 2]; const nr = a; const ni = b - 2; const dr = a + 2; const di = b; const d = dr * dr + di * di; return Math.abs((nr * dr + ni * di) / d) < 1e-12 && Math.abs((ni * dr - nr * di) / d - 1) < 1e-12; },
  },
  'bac-pc-dosage-acide-methanoique': {
    // pH à l'équivalence ≈ 8,2 : la phénolphtaléine (8,2 – 10) convient.
    '3': () => { const c = (0.1 * 10) / 30; const pH = 14 - (14 - 3.8 - Math.log10(c)) / 2; return pH > 7 && Math.abs(pH - 8.2) < 0.1; },
  },
};

describe('chaque réponse numérique est recalculée indépendamment', () => {
  const cases = EXERCISES.flatMap((ex) => ex.questions.filter((q) => q.answer).map((q) => [ex.id, q.id, q.answer]));

  it.each(cases)('%s, question %s', (exId, qId, answer) => {
    const compute = COMPUTED[exId]?.[qId];
    expect(compute, 'aucun calcul de vérification').toBeTypeOf('function');
    const value = compute();
    const tolerance = Math.max(answer.tolerance ?? 0, Math.abs(value) * 1e-9, 1e-12);
    expect(Math.abs(answer.value - value), `déclaré ${answer.value}, recalculé ${value}`).toBeLessThanOrEqual(tolerance);
  });

  it('aucun calcul ne vise une question disparue ou sans réponse numérique', () => {
    for (const [exId, qs] of Object.entries(COMPUTED)) {
      const ex = EXERCISES.find((e) => e.id === exId);
      expect(ex, exId).toBeDefined();
      for (const qId of Object.keys(qs)) expect(ex.questions.find((q) => q.id === qId)?.answer, `${exId} ${qId}`).toBeDefined();
    }
  });
});

describe('identités des corrigés', () => {
  const cases = Object.entries(IDENTITIES).flatMap(([exId, qs]) => Object.entries(qs).map(([qId, check]) => [exId, qId, check]));
  it.each(cases)('%s, question %s', (exId, qId, check) => {
    expect(EXERCISES.find((e) => e.id === exId)?.questions.some((q) => q.id === qId)).toBe(true);
    expect(check()).toBe(true);
  });
});

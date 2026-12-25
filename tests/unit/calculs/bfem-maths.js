// Recalcul des sujets blancs de mathématiques du BFEM (n° 2 à 5).
import { deg, options, pres, same, somme } from './outils.js';

const { sqrt, PI, sin, atan, acos, hypot, ceil, abs } = Math;

export const calculs = {
  'bfem-maths-statistiques-peche': (() => {
    const bornes = [0, 20, 40, 60, 80, 100]; const n = [4, 10, 14, 8, 4];
    const cumul = (x) => somme(n.map((k, i) => k * Math.min(1, Math.max(0, (x - bornes[i]) / 20))));
    return {
      3: () => somme(n.map((k, i) => (k * (bornes[i] + bornes[i + 1])) / 2)) / somme(n),
      5: () => { let x = 0; while (cumul(x) < 20) x += 1e-4; return x; },
      6: () => ((n[3] + n[4]) / somme(n)) * 100,
    };
  })(),
  'bfem-maths-cone-case': (() => {
    const [h, r] = [4, 3]; const g = hypot(h, r); const V = (PI * r * r * h) / 3; const petit = (PI * (r / 4) ** 2 * 1) / 3;
    return { 1: () => g, 2: () => deg(atan(r / h)), 3: () => PI * r * g, 4: () => ceil((PI * r * g) / 1.5), 5: () => V, 6: () => r / h, 7: () => petit, 8: () => V - petit };
  })(),
  'bfem-maths-calcul-litteral': { A1: () => (3 * sqrt(12) - 2 * sqrt(27) + sqrt(75)) / sqrt(3) },
  'bfem-maths-tarifs-oignons': {
    4: () => { let x = 0; while (150 * x + 5000 > 400 * x) x += 1; return x; },
    5: () => 400 * 35 - (150 * 35 + 5000), 6: () => 40 * 250 + 20 * 150,
  },
  'bfem-maths-cercle-tangente': (() => {
    // Coordonnées : O(0 ; 0), A(−5 ; 0), B(5 ; 0) ; M sur le cercle à 5 cm de A.
    const M = [-2.5, sqrt(25 - 6.25)]; const N = [-3, -4]; const P = [5, (M[1] / 2.5) * 10];
    const angle = (s, a, b) => { const u = [a[0] - s[0], a[1] - s[1]]; const v = [b[0] - s[0], b[1] - s[1]]; return deg(acos((u[0] * v[0] + u[1] * v[1]) / (hypot(...u) * hypot(...v)))); };
    const [A, B, O] = [[-5, 0], [5, 0], [0, 0]];
    return {
      '2b': () => (pres(hypot(M[0] + 5, M[1]), 5) ? hypot(M[0] - 5, M[1]) : NaN), '3a': () => angle(A, B, M), '3b': () => angle(O, B, M), '3c': () => angle(N, B, M),
      '4a': () => P[1], '4b': () => hypot(10, P[1]), 5: () => M[0] + 5,
    };
  })(),
  'bfem-maths-cooperative-inequations': { 5: () => 6 * 2500 + 4 * 4000 },
  'bfem-maths-pyramide-tente': (() => {
    const [c, h] = [6, 4]; const V = (c * c * h) / 3; const cote = (c * (h - 1)) / h; const v = (cote ** 2 * (h - 1)) / 3;
    return {
      1: () => hypot(3, 3), 2: () => hypot(3, 3, 4), 3: () => hypot(3, 4), 4: () => 4 * ((c * hypot(3, 4)) / 2), 5: () => 4 * ((c * hypot(3, 4)) / 2) * 1.1 * 2500,
      6: () => V, 7: () => cote, 8: () => v, 9: () => V - v,
    };
  })(),
};

export const identites = {
  'bfem-maths-calcul-litteral': {
    A2: () => pres((sqrt(3) - 2) ** 2, 7 - 4 * sqrt(3)) && pres(sqrt(7 - 4 * sqrt(3)), 2 - sqrt(3)),
    A3: () => 2 - sqrt(3) > 0.267 && 2 - sqrt(3) < 0.268,
    B1: () => same((x) => (3 * x - 1) ** 2 - (x + 5) ** 2, (x) => 8 * x * x - 16 * x - 24),
    B2: () => same((x) => (3 * x - 1) ** 2 - (x + 5) ** 2, (x) => 8 * (x - 3) * (x + 1)),
    B4: () => [-1, 0, 2.9, 3].every((x) => (3 * x - 1) ** 2 <= (x + 5) ** 2) && [-1.1, 3.1].every((x) => (3 * x - 1) ** 2 > (x + 5) ** 2),
  },
  'bfem-maths-repere-carre': (() => {
    const [A, B, C, D, K] = [[-2, 1], [4, 3], [-4, 7], [2, 9], [0, 5]];
    const d = (p, q) => hypot(p[0] - q[0], p[1] - q[1]);
    return {
      '2a': () => pres(d(A, B), sqrt(40)) && pres(d(A, C), sqrt(40)) && pres(d(B, C), 4 * sqrt(5)),
      3: () => [0, 1].every((i) => pres((B[i] + C[i]) / 2, K[i])),
      '4a': () => [0, 1].every((i) => pres((A[i] + D[i]) / 2, K[i])),
      '4b': () => [d(A, B), d(B, D), d(D, C), d(C, A)].every((x) => pres(x, sqrt(40))) && pres(d(A, D), d(B, C)),
      5: () => [A, B].every(([x, y]) => x - 3 * y + 5 === 0) && C[0] - 3 * C[1] + 5 !== 0,
      '6b': () => [A, B, C, D].every((p) => pres(d(p, K), 2 * sqrt(5))),
    };
  })(),
  'bfem-maths-cooperative-inequations': {
    2: () => 2 * 6 + 3 * 4 === 24 && 6 + 2 * 4 === 14,
    3: () => [[12, 0], [0, 8]].every(([x, y]) => 2 * x + 3 * y === 24) && [[14, 0], [0, 7]].every(([x, y]) => x + 2 * y === 14),
    4: () => 2 * 3 + 3 * 5 <= 24 && 3 + 2 * 5 <= 14,
  },
  'bfem-maths-tarifs-oignons': { 2: () => 150 * 10 + 5000 === 6500 && 400 * 10 === 4000 },
};

const colineaires = ([a, b], [c, d]) => a * d - b * c === 0;
export const choix = {
  'bfem-maths-qcm-1': {
    1: () => options(sqrt(7 - 4 * sqrt(3)), [sqrt(3) - 2, 2 - sqrt(3), sqrt(7) - 2 * sqrt(3)]),
    2: () => options(abs(1 - sqrt(2)), [1 - sqrt(2), 1 + sqrt(2), sqrt(2) - 1]),
    3: () => [(x) => x <= -2, (x) => x >= -2, (x) => x <= 2].map((f) => [-5, -2.1, -2, -1.9, 0, 2, 3].every((x) => f(x) === (-2 * x + 3 >= 7))),
    5: () => options(2 * 35, [17.5, 70, 35]),
    6: () => options(sqrt(1 - 0.6 ** 2), [0.8, 0.4, 0.64]),
    7: () => options(hypot(4 - 1, 6 - 2), [7, sqrt(7), 5]),
    8: () => { const [u, v] = [[2, -3], [-4, 6]]; return [u[0] === v[0], colineaires(u, v), u[0] * v[0] + u[1] * v[1] === 0]; },
  },
  'bfem-maths-qcm-2': {
    1: () => options((2 * sqrt(3)) ** 2, [6, 12, 36]),
    2: () => options(1 / (sqrt(5) - 2), [sqrt(5) + 2, sqrt(5) - 2, (sqrt(5) + 2) / 3]),
    3: () => [[3, -1], [-3, 0.5], [3, -0.5]].map((s) => s.every((x) => (x - 3) * (2 * x + 1) === 0)),
    4: () => [[2, -1], [-1, 2], [0, 4]].map(([x, y]) => 3 * x + 2 * y === 4),
    5: () => options((2 / 5) * 7.5, [4.5, 3, 18.75]),
    6: () => options((PI * 9 * 4) / 3, [36 * PI, 4 * PI, 12 * PI]),
    7: () => [2 === -0.5, 2 * -0.5 === -1, false],
  },
  'bfem-maths-qcm-3': {
    1: () => options(sqrt(50) - sqrt(18) + sqrt(2), [sqrt(34), 2 * sqrt(2), 3 * sqrt(2)]),
    3: () => [(x) => 2.5 * x, (x) => x + 4.5, (x) => 4.5 * x].map((f) => f(3) === 7.5 && f(0) === 0),
    4: () => options((8 + 10) / 2, [8, 9, 10]),
    5: () => options(sqrt(1 - 0.28 ** 2), [0.72, 0.9216, 0.96]),
    8: () => options((1 / 3) ** 3, [1 / 3, 1 / 9, 1 / 27]),
  },
  'bfem-maths-qcm-4': {
    1: () => [[5], [-1, 5], [-5, 1]].map((s) => s.length === 2 && s.every((x) => abs(x - 2) === 3)),
    2: () => [[7, 3], [3, 7], [6, 4]].map(([x, y]) => x + y === 10 && x - y === 4),
    3: () => [[3, 1], [2, -1], [1, 1]].map(([x, y]) => 2 * x - y - 3 < 0),
    4: () => options((10 - 4) / 2, [3, 5, 4]),
    6: () => options(12 * sin(PI / 6), [6 * sqrt(3), 24, 6]),
    7: () => options([(-2 + 4) / 2, (5 + 1) / 2], [[3, -2], [1, 3], [2, 6]]),
    8: () => options([2 + 3, 4 - 1], [[5, 3], [-1, 5], [5, 5]]),
  },
};

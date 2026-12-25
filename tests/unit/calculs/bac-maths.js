// Recalcul des sujets blancs de mathématiques du BAC (n° 3 à 5).
import { bisect, comb, derivee, integrale, pres, same, somme } from './outils.js';

const { sqrt, log, exp, cos, sin, PI, hypot, abs, E } = Math;
const det = (u, v, w) => u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]);
const C = (a, b = 0) => [a, b];
const plus = (...z) => z.reduce(([a, b], [c, d]) => [a + c, b + d]);
const fois = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const quotient = ([a, b], [c, d]) => { const n = c * c + d * d; return [(a * c + b * d) / n, (b * c - a * d) / n]; };
const moins = (z, w) => plus(z, fois(w, C(-1)));
const nul = (z) => hypot(...z) < 1e-9;
const mod = (a, m) => ((a % m) + m) % m;

const fA = (x) => (x <= 0 ? 1 + x * exp(x) : 1 + x - x * log(x));
const fB = (x) => x - (exp(x) - 1) / (exp(x) + 1);
const phi = (x) => (2 * exp(x)) / (exp(x) + 1);
const fC = (x) => -x / 2 + log((x - 1) / x);
const c = (t) => 5 * t * exp(-t / 2);
const mil = (() => {
  const x = [20, 40, 60, 80, 100]; const y = [620, 780, 900, 1060, 1140]; const m = (t) => somme(t) / t.length;
  const cov = m(x.map((v, i) => v * y[i])) - m(x) * m(y); const vx = m(x.map((v) => v * v)) - m(x) ** 2; const vy = m(y.map((v) => v * v)) - m(y) ** 2;
  return { cov, vx, vy, a: cov / vx, b: m(y) - (cov / vx) * m(x), mx: m(x), my: m(y) };
})();

export const calculs = {
  'bac-maths-produit-mixte': (() => {
    const [u, v, w] = [[-1, 2, 0], [-1, 0, 3], [6, 1, 5]];
    return { '1b': () => 0.5 * sqrt(det([1, 0, 0], u, v) ** 2 + det([0, 1, 0], u, v) ** 2 + det([0, 0, 1], u, v) ** 2), 3: () => abs(det(u, v, w)) / 6 };
  })(),
  'bac-maths-courbe-parametree': { 5: () => 16 * 4 * abs(integrale((t) => sin(2 * t) * -sin(t), 0, PI / 2)) },
  'bac-maths-systeme-numeration': (() => {
    const N = () => { for (let n = 100; n < 1000; n += 1) { const [a, b, d] = String(n).split('').map(Number); if (a + b + d === 15 && 100 * d + 10 * b + a - n === 198 && a + b - d === 1) return n; } return NaN; };
    return { 2: N, '3a': () => Number(N().toString(8)), '3b': () => Number(N().toString(2)), 4: () => { let r = 1; for (let i = 0; i < 2026; i += 1) r = (r * 537) % 7; return r; } };
  })(),
  'bac-maths-ellipse-jardinier': { 2: () => sqrt(25 - 9) / 5, 5: () => { const M = [2 + 5 * cos(1), 3 + 3 * sin(1)]; return hypot(M[0] - 6, M[1] - 3) + hypot(M[0] + 2, M[1] - 3) + 8; } },
  'bac-maths-lampes-solaires': (() => {
    const p = 0.6 * 0.02 + 0.4 * 0.05; const b = (k) => comb(20, k) * p ** k * (1 - p) ** (20 - k);
    return { 1: () => p, 2: () => (0.4 * 0.05) / p, '3a': () => somme(Array.from({ length: 21 }, (_, k) => k * b(k))), '3b': () => b(0), '3c': () => 1 - b(0) - b(1), 4: () => { let n = 1; while (1 - (1 - p) ** n < 0.9) n += 1; return n; } };
  })(),
  'bac-maths-mil-engrais': { 3: () => mil.cov, 4: () => mil.cov / sqrt(mil.vx * mil.vy), 6: () => mil.a * 90 + mil.b },
  'bac-maths-spirale-points': (() => {
    const z = [C(8)]; for (let n = 0; n < 200; n += 1) z.push(fois(C(0.5, 0.5), z[n]));
    return { 5: () => z.findIndex((v) => hypot(...v) < 0.01), 6: () => somme(z.slice(1).map((v, i) => hypot(...moins(v, z[i])))) };
  })(),
  'bac-maths-test-paludisme': { 1: () => 0.3 * 0.95 + 0.7 * 0.1, 2: () => 0.285 / (0.3 * 0.95 + 0.7 * 0.1), 3: () => (0.3 * 0.05) / (0.3 * 0.05 + 0.7 * 0.9) },
  'bac-maths-loterie-foyer': (() => {
    // Énumération des 45 tirages.
    const urne = ['o', 'o', 'a', 'a', 'a', 'n', 'n', 'n', 'n', 'n']; const gains = [];
    urne.forEach((x, i) => urne.slice(i + 1).forEach((y) => gains.push({ oo: 9000, aa: 3000, oa: 1500 }[x + y] || 0)));
    const E1 = somme(gains) / gains.length;
    return { 2: () => (gains.length === 45 ? E1 : NaN), 4: () => E1 + 50000 / 200 };
  })(),
  'bac-maths-refroidissement-the': { 3: () => bisect((k) => 30 + 60 * exp(-5 * k) - 60, 0.01, 1), 4: () => bisect((t) => 30 + 60 * exp((-log(2) / 5) * t) - 40, 1, 60) },
  'bac-maths-fonction-morceaux': { 4: () => bisect(fA, 3.5, 3.6), '6b': () => 4 * integrale(fA, 1, E), '7b': () => 1 / derivee(fA, E) },
  'bac-maths-exponentielle-point-fixe': { A6: () => 4 * integrale((x) => fB(x) - (x - 1), 0, log(3)), B4: () => { let n = 0; while (0.4 ** n > 1e-3) n += 1; return n; } },
  'bac-maths-logarithme-quotient': { 6: () => bisect((x) => fC(x) - 2, -4, -3), '8b': () => 4 * integrale((x) => -x / 2 - fC(x), 2, 3), 9: () => { let [s, n] = [0, 1]; while (s >= -5) { n += 1; s += log((n - 1) / n); } return n; } },
  'bac-maths-concentration-medicament': {
    A2: () => { const p = (t) => t * exp(-t / 2); return Math.round(((5 * exp(-0.5)) / (derivee(p, 1) + p(1) / 2)) * 1e6) / 1e6; }, C1: () => { let m = 0; for (let t = 0; t < 10; t += 1e-3) m = Math.max(m, c(t)); return m; },
    C3: () => bisect((t) => c(t) - 2, 2, 10) - bisect((t) => c(t) - 2, 0, 2), C4: () => integrale(c, 0, 6) / 6,
  },
};
// La dérivée numérique donne −1 à une erreur d'arrondi près.
calculs['bac-maths-fonction-morceaux']['7b'] = () => Math.round((1 / derivee(fA, E)) * 1e6) / 1e6;

const P = (z) => plus(fois(z, fois(z, z)), fois(C(-4, -8), fois(z, z)), fois(C(-14, 24), z), C(32, 4));
export const identites = {
  'bac-maths-produit-mixte': {
    2: () => [[1, 0, 0], [0, 2, 0], [0, 0, 3]].every(([x, y, z]) => 6 * x + 3 * y + 2 * z === 6),
    4: () => 6 * 1 + 3 * -2 + 2 * 3 === 6 && [7 - 1, 1 + 2, 5 - 3].join() === '6,3,2',
    5: () => hypot(6, 3, 2) === 7,
  },
  'bac-maths-courbe-parametree': {
    1: () => [0.3, 1.1, 2.5].every((t) => pres(cos(PI - t), -cos(t)) && pres(sin(2 * (PI - t)), -sin(2 * t))),
    5: () => [0.2, 0.7, 1.4].every((t) => pres(sin(2 * t), 2 * cos(t) * sqrt(1 - cos(t) ** 2))),
  },
  'bac-maths-ellipse-jardinier': {
    1: () => [0, 1, 2, 4].every((t) => { const [x, y] = [2 + 5 * cos(t), 3 + 3 * sin(t)]; return abs(9 * x * x + 25 * y * y - 36 * x - 150 * y + 36) < 1e-9; }),
    // La droite 4x + 5y − 48 = 0 coupe l'ellipse en un seul point, P(6 ; 4,8).
    4: () => 4 * 6 + 5 * 4.8 === 48 && [5, 5.9, 6.1, 7].every((x) => { const y = (48 - 4 * x) / 5; return (x - 2) ** 2 / 25 + (y - 3) ** 2 / 9 > 1; }),
  },
  'bac-maths-codage-affine': {
    1: () => (7 * 18 + 5) % 26 === 1,
    2: () => [-2, 0, 3].every((k) => 7 * (15 + 26 * k) - 26 * (4 + 7 * k) === 1),
    3: () => Array.from({ length: 26 }, (_, x) => mod(15 * mod(7 * x + 5, 26) + 3, 26) === x).every(Boolean),
    4: () => [...'DAKAR'].map((l) => String.fromCharCode(65 + mod(7 * (l.charCodeAt(0) - 65) + 5, 26))).join('') === 'AFXFU',
    5: () => mod(5, 26) === mod(13 * 2 + 5, 26),
  },
  'bac-maths-equation-cubique': (() => {
    const [a, b, cc, d] = [C(0, 2), C(3, 1), C(1, 5), C(4, 4)];
    return {
      1: () => nul(P(a)),
      2: () => [C(1, 1), C(-2, 0.5)].every((z) => nul(moins(P(z), fois(moins(z, a), plus(fois(z, z), fois(C(-4, -6), z), C(-2, 16)))))),
      3: () => [a, b, cc].every((z) => nul(P(z))),
      '4b': () => nul(moins(quotient(moins(cc, a), moins(b, a)), C(0, 1))),
      5: () => nul(moins(plus(fois(C(0, 1), b), C(2, 2)), cc)) && nul(moins(plus(fois(C(0, 1), a), C(2, 2)), a)),
      6: () => [[a, b], [b, d], [d, cc], [cc, a]].every(([u, v]) => pres(hypot(...moins(u, v)), sqrt(10))) && pres(hypot(...moins(a, d)), hypot(...moins(b, cc))),
    };
  })(),
  'bac-maths-mil-engrais': { 2: () => mil.mx === 60 && mil.my === 900, 3: () => pres(mil.vx, 800) && pres(mil.vy, 35200), 5: () => pres(mil.a, 6.6) && pres(mil.b, 504), 7: () => pres(6.6 * 400 + 504, 3144) },
  'bac-maths-spirale-points': { 4: () => { const z = C(3, 1); const s = fois(C(0.5, 0.5), z); return nul(moins(quotient(moins(z, s), fois(s, C(-1))), C(0, 1))); } },
  'bac-maths-fonction-morceaux': {
    '3a': () => [-3, -1, -0.2].every((x) => pres(derivee(fA, x), (1 + x) * exp(x), 1e-7)) && [0.4, 1, 3].every((x) => pres(derivee(fA, x), -log(x), 1e-7)),
    4: () => fA(3.5) > 0 && fA(3.6) < 0 && fA(-1) > 0,
    '6a': () => pres(integrale((x) => x * log(x), 1, E), (E * E + 1) / 4, 1e-8),
    '6b': () => pres(4 * integrale(fA, 1, E), E * E + 4 * E - 7, 1e-8),
  },
  'bac-maths-exponentielle-point-fixe': {
    A1: () => same(fB, (x) => -fB(-x)),
    A2: () => same((x) => fB(x) - (x - 1), (x) => 2 / (exp(x) + 1)),
    A3: () => [-2, 0, 1.3].every((x) => pres(derivee(fB, x), (exp(2 * x) + 1) / (exp(x) + 1) ** 2, 1e-7)),
    B1: () => { const a = bisect((x) => fB(x) - 1, 1, 2); return abs(a - 1.688) < 1e-3 && pres(phi(a), a); },
    B2: () => Array.from({ length: 11 }, (_, i) => 1 + i / 10).every((x) => { const d = derivee(phi, x); return d > 0 && d <= 0.4 && phi(x) >= 1 && phi(x) <= 2; }) && abs(phi(1) - 1.46) < 0.005 && abs(phi(2) - 1.76) < 0.005,
  },
  'bac-maths-logarithme-quotient': {
    '4a': () => [-3, -0.5, 1.4, 5].every((x) => pres(derivee(fC, x), (-(x - 2) * (x + 1)) / (2 * x * (x - 1)), 1e-6)),
    5: () => [-3, -0.5, 1.4, 5].every((x) => pres(fC(x) + fC(1 - x), -0.5)),
    '8a': () => [1.5, 2.5, 4].every((x) => pres(derivee((t) => (t - 1) * log(t - 1) - t * log(t), x), log((x - 1) / x), 1e-7)),
    '8b': () => pres(4 * integrale((x) => -x / 2 - fC(x), 2, 3), 12 * log(3) - 16 * log(2), 1e-8),
  },
  'bac-maths-concentration-medicament': {
    A3: () => [0.3, 1, 4].every((t) => pres(derivee(c, t) + c(t) / 2, 5 * exp(-t / 2), 1e-7)) && c(0) === 0,
    B3: () => [1, 4, 6].every((t) => pres(derivee((u) => 5 * (1 - u / 2) * exp(-u / 2), t), 1.25 * (t - 4) * exp(-t / 2), 1e-6)),
    C2: () => c(0.5) < 2 && c(0.6) > 2 && c(5) > 2 && c(5.1) < 2,
  },
};

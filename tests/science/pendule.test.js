// Validation scientifique : pesanteur et pendule simple.
import { describe, expect, it } from 'vitest';
import { getInvestigation } from '@/components/labo/investigations';
import { G_DAKAR, G_SCOLAIRE, pendulumPeriod } from '@/components/labo/models';
import { analyse, gaussian, rng, shareOf, verdicts } from './helpers';

const def = getInvestigation('pendule');
const gResult = def.results.find((r) => r.id === 'g');

/** Formule internationale de la pesanteur (ellipsoïde WGS 84, Somigliana), au niveau de la mer. */
function gAtLatitude(deg) {
  const s2 = Math.sin((deg * Math.PI) / 180) ** 2;
  return (9.7803253359 * (1 + 0.00193185265241 * s2)) / Math.sqrt(1 - 0.00669437999013 * s2);
}

/** Période exacte (s) d'un pendule simple, quelle que soit l'amplitude : T0 / AGM(1, cos(θ/2)). */
function exactPeriod(Lcm, thetaDeg, g) {
  let a = 1;
  let b = Math.cos((thetaDeg * Math.PI) / 360);
  for (let i = 0; i < 20; i += 1) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
  return (2 * Math.PI * Math.sqrt(Lcm / 100 / g)) / a;
}

/** Un élève chronomètre n oscillations : erreur de réaction au départ et à l'arrêt (≈ 0,1 s chacune). */
function measure(rand, { L, m = 50, theta = 10, n = 10 }) {
  const t = n * pendulumPeriod(L, theta) + gaussian(rand, 0.1) - gaussian(rand, 0.1);
  return { L, m, theta, n, t: Math.round(t * 100) / 100 };
}

describe('Pesanteur', () => {
  it('g à Dakar (14,7° N) vaut 9,78 m/s²', () => {
    expect(gAtLatitude(14.7)).toBeCloseTo(9.784, 3);
    expect(Math.abs(G_DAKAR - gAtLatitude(14.7))).toBeLessThan(0.01);
  });

  it('g à Paris (48,86° N) vaut bien 9,81 m/s², comme le dit le texte de l’investigation', () => {
    expect(gAtLatitude(48.86)).toBeCloseTo(9.81, 2);
    expect(def.science.map((s) => s.text).join(' ')).toContain('9,81 m/s²');
  });

  it('la valeur de classe 9,8 N/kg est à moins de 0,3 % de g à Dakar', () => {
    expect(Math.abs(G_SCOLAIRE - G_DAKAR) / G_DAKAR).toBeLessThan(0.003);
  });
});

describe('Pendule simple : modèle de la paillasse', () => {
  it('suit T = 2π √(L / g) pour de petites oscillations', () => {
    for (const L of [10, 25, 50, 100, 200]) {
      expect(pendulumPeriod(L, 1)).toBeCloseTo(2 * Math.PI * Math.sqrt(L / 100 / G_DAKAR), 3);
    }
  });

  it('reste à moins de 0,1 % de la période exacte jusqu’à 30°', () => {
    for (const L of [20, 50, 100, 150]) {
      for (const theta of [5, 10, 20, 30]) {
        const rel = Math.abs(pendulumPeriod(L, theta) - exactPeriod(L, theta, G_DAKAR)) / exactPeriod(L, theta, G_DAKAR);
        expect(rel).toBeLessThan(0.001);
      }
    }
  });

  it('isochronisme : entre 10° et 30°, la période ne change que de 1,5 %', () => {
    const rel = pendulumPeriod(100, 30) / pendulumPeriod(100, 10) - 1;
    expect(rel).toBeGreaterThan(0.01);
    expect(rel).toBeLessThan(0.02);
  });

  it('défi « pendule qui bat la seconde » : L ≈ 99 cm à Dakar donne T = 2 s', () => {
    const L = (G_DAKAR * 4) / (4 * Math.PI ** 2) * 100;
    expect(L).toBeCloseTo(99.1, 1);
    expect(pendulumPeriod(L, 0)).toBeCloseTo(2, 3);
  });
});

describe('Pendule simple : ce que l’élève conclut de ses propres mesures', () => {
  const lengths = [20, 40, 60, 80, 100];

  it('retrouve g à ±5 % (la tolérance du labo) dans au moins 95 % des cas', () => {
    const rand = rng(2024);
    const trials = Array.from({ length: 400 }, () => {
      const ctx = analyse(def, lengths.map((L) => measure(rand, { L })));
      return gResult.expected(ctx);
    });
    expect(shareOf(trials, (g) => Math.abs(g - G_DAKAR) / G_DAKAR <= gResult.tol)).toBeGreaterThanOrEqual(0.95);
    const meanG = trials.reduce((a, b) => a + b, 0) / trials.length;
    expect(Math.abs(meanG - G_DAKAR) / G_DAKAR).toBeLessThan(0.01);
  });

  it('demande au moins 3 longueurs différentes avant de calculer g', () => {
    const rand = rng(7);
    expect(gResult.expected(analyse(def, [measure(rand, { L: 40 }), measure(rand, { L: 80 })]))).toBeNull();
  });

  it('des mesures soignées conduisent aux bonnes conclusions : L agit, ni la masse ni l’angle (jusqu’à 30°)', () => {
    const rand = rng(11);
    let agree = 0;
    const runs = 200;
    for (let k = 0; k < runs; k += 1) {
      const rows = [
        ...lengths.map((L) => measure(rand, { L })),
        measure(rand, { L: 60, m: 20 }),
        measure(rand, { L: 60, m: 200 }),
        measure(rand, { L: 60, theta: 20 }),
        measure(rand, { L: 60, theta: 30 }),
      ];
      const v = verdicts(def, analyse(def, rows));
      if (v.L === 'up' && v.m === 'none' && v.theta === 'none') agree += 1;
    }
    expect(agree / runs).toBeGreaterThanOrEqual(0.95);
  });
});

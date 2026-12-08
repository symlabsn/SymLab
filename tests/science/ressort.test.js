// Validation scientifique : loi de Hooke et limite d'élasticité.
import { describe, expect, it } from 'vitest';
import { getInvestigation } from '@/components/labo/investigations';
import { G_SCOLAIRE, SPRINGS, SPRING_MAX_FACTOR, permanentSet, springLength } from '@/components/labo/models';
import { analyse, gaussian, reading, rng, shareOf, verdicts } from './helpers';

const def = getInvestigation('ressort');
const kResult = def.results.find((r) => r.id === 'kA');
const RULER_CM = 60; // longueur de la règle dessinée sur la paillasse

/** Lecture de la règle à la loupe : au millimètre, avec une petite erreur de parallaxe. */
function measure(rand, ressort, m) {
  return { ressort, m, l: reading(springLength(ressort, m) + gaussian(rand, 0.04), 0.1) };
}

describe('Ressort : modèle de la paillasse', () => {
  it('suit la loi de Hooke sous la limite d’élasticité : Δℓ = m·g / k', () => {
    for (const [id, s] of Object.entries(SPRINGS)) {
      for (const m of [0, 10, 50, 100, s.limit]) {
        const dl = springLength(id, m) - s.l0;
        expect(dl).toBeCloseTo(((m / 1000) * G_SCOLAIRE * 100) / s.k, 9);
      }
    }
  });

  it('au-delà de la limite, le ressort s’allonge plus vite et reste déformé', () => {
    for (const [id, s] of Object.entries(SPRINGS)) {
      const step = 50;
      const below = springLength(id, s.limit) - springLength(id, s.limit - step);
      const above = springLength(id, s.limit + step) - springLength(id, s.limit);
      expect(above).toBeGreaterThan(below * 1.5);
      expect(permanentSet(id, s.limit)).toBe(0);
      expect(permanentSet(id, s.limit + step)).toBeGreaterThan(0);
    }
  });

  it('même à la masse maximale, le ressort reste sur la règle de la paillasse', () => {
    for (const [id, s] of Object.entries(SPRINGS)) {
      const mMax = s.limit * SPRING_MAX_FACTOR;
      expect(springLength(id, mMax, permanentSet(id, mMax))).toBeLessThan(RULER_CM);
    }
  });

  it('les deux ressorts ont des raideurs nettement différentes', () => {
    expect(SPRINGS.B.k / SPRINGS.A.k).toBeGreaterThan(1.15);
  });
});

describe('Ressort : ce que l’élève conclut de ses propres mesures', () => {
  const massesA = [0, 50, 100, 150, 200];
  const massesB = [0, 100, 200, 300, 400];

  it('retrouve la raideur du ressort A à ±6 % (la tolérance du labo)', () => {
    const rand = rng(17);
    const trials = Array.from({ length: 300 }, () =>
      kResult.expected(analyse(def, massesA.map((m) => measure(rand, 'A', m))))
    );
    expect(shareOf(trials, (k) => Math.abs(k - SPRINGS.A.k) / SPRINGS.A.k <= kResult.tol)).toBeGreaterThanOrEqual(0.95);
  });

  it('des mesures soignées conduisent aux bonnes conclusions', () => {
    const rand = rng(3);
    const rows = [...massesA.map((m) => measure(rand, 'A', m)), ...massesB.map((m) => measure(rand, 'B', m))];
    const v = verdicts(def, analyse(def, rows, { bench: { deformedOnce: 'A' } }));
    expect(v.prop).toBe('double'); // l'allongement est proportionnel à la masse
    expect(v.springs).toBe('diff'); // l'un des deux ressorts est plus raide
    expect(v.limite).toBe('deformed'); // une surcharge laisse le ressort déformé
  });
});

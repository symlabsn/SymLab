// Validation scientifique : loi d'Ohm et lampe à filament.
import { describe, expect, it } from 'vitest';
import { OHM_DIPOLES, getInvestigation } from '@/components/labo/investigations';
import { LAMP_MAX_V, OHM_ACTUAL, OHM_X_FACTOR, OHM_X_VALUES, lampCurrent, solveCircuit } from '@/components/labo/models';
import { analyse, gaussian, reading, rng, shareOf, verdicts } from './helpers';

const def = getInvestigation('ohm');
const rxResult = def.results.find((r) => r.id === 'RX');
const CALIBER_200MA = { ra: 1, step: 0.1 }; // résistance interne (Ω) et résolution (mA)
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];

/** Lecture des deux multimètres : U au centième de volt, I au dixième de mA, petit bruit d'affichage. */
function measure(rand, dipole, UG, xR = 330) {
  const { U, I } = solveCircuit({ dipole, UG, closed: true, ra: CALIBER_200MA.ra, xR });
  return {
    dipole,
    U: reading(U + gaussian(rand, 0.004), 0.01),
    I: reading(I * 1000 + gaussian(rand, 0.05), CALIBER_200MA.step),
  };
}

describe('Loi d’Ohm : modèle de la paillasse', () => {
  it('les résistances sont ohmiques : U / I = R, quels que soient la tension et le calibre', () => {
    for (const dipole of ['R1', 'R2', 'R3']) {
      for (const ra of [0.1, 1, 10]) {
        for (const UG of [0.5, 2, 6, 12]) {
          const { U, I } = solveCircuit({ dipole, UG, closed: true, ra });
          expect(U / I).toBeCloseTo(OHM_ACTUAL[dipole], 6);
        }
      }
    }
  });

  it('les valeurs réelles respectent la tolérance ±5 % du fabricant', () => {
    for (const d of OHM_DIPOLES.filter((x) => x.R)) {
      expect(Math.abs(OHM_ACTUAL[d.id] - d.R) / d.R).toBeLessThanOrEqual(0.05);
      expect(OHM_ACTUAL[d.id]).not.toBe(d.R);
    }
  });

  it('la résistance inconnue X est une valeur normalisée E12, à ±5 % près', () => {
    for (const x of OHM_X_VALUES) {
      const mantissa = x / 10 ** Math.floor(Math.log10(x)) * 10;
      expect(E12).toContain(Math.round(mantissa));
    }
    expect(Math.abs(OHM_X_FACTOR - 1)).toBeLessThanOrEqual(0.05);
  });

  it('le voltmètre mesure U aux bornes du dipôle seul : U = UG − ra × I', () => {
    const { U, I } = solveCircuit({ dipole: 'R1', UG: 6, closed: true, ra: 10 });
    expect(U + 10 * I).toBeCloseTo(6, 9);
  });

  it('circuit ouvert ou lampe grillée : aucun courant', () => {
    expect(solveCircuit({ dipole: 'R1', UG: 6, closed: false, ra: 1 })).toEqual({ U: 0, I: 0 });
    expect(solveCircuit({ dipole: 'lampe', UG: 6, closed: true, burnt: true, ra: 1 })).toEqual({ U: 0, I: 0 });
  });
});

describe('Lampe 6 V – 0,3 A : un dipôle non ohmique', () => {
  it('respecte ses valeurs nominales : 0,3 A sous 6 V', () => {
    expect(lampCurrent(6)).toBeCloseTo(0.3, 9);
  });

  it('sa résistance augmente quand le filament chauffe', () => {
    const R = (U) => U / lampCurrent(U);
    expect(R(1)).toBeLessThan(R(3));
    expect(R(3)).toBeLessThan(R(6));
    expect(R(6) / R(0.5)).toBeGreaterThan(2);
  });

  it('le point de fonctionnement calculé vérifie U = UG − ra × I(U)', () => {
    for (const UG of [1, 3, 6, 7]) {
      const { U, I } = solveCircuit({ dipole: 'lampe', UG, closed: true, ra: 10 });
      expect(I).toBeCloseTo(lampCurrent(U), 9);
      expect(U + 10 * I).toBeCloseTo(UG, 6);
    }
  });

  it('grille au-delà de 20 % de surtension', () => {
    expect(LAMP_MAX_V).toBeCloseTo(6 * 1.2, 9);
  });
});

describe('Loi d’Ohm : ce que l’élève conclut de ses propres mesures', () => {
  const tensions = [1.5, 3, 4.5, 6];

  it('retrouve la valeur de la résistance inconnue X à ±5 %', () => {
    const rand = rng(31);
    const trials = OHM_X_VALUES.flatMap((xR) =>
      Array.from({ length: 50 }, () => {
        const rows = tensions.map((u) => measure(rand, 'X', u, xR));
        return { xR, R: rxResult.expected(analyse(def, rows, { bench: { xR } })) };
      })
    );
    expect(shareOf(trials, ({ xR, R }) => Math.abs(R - xR) / xR <= rxResult.tol)).toBe(1);
  });

  it('des mesures soignées conduisent aux bonnes conclusions', () => {
    const rand = rng(5);
    const rows = [
      ...['R1', 'R2', 'R3'].flatMap((d) => tensions.map((u) => measure(rand, d, u))),
      ...[1, 2, 3, 4, 5, 6].map((u) => measure(rand, 'lampe', u)),
    ];
    expect(verdicts(def, analyse(def, rows))).toEqual({
      UI: 'up', // I augmente avec U
      shape: 'origin', // U = f(I) : droite passant par l'origine
      compare: 'less', // plus R est grande, moins le courant est intense
      lampe: 'no', // la lampe n'est pas un conducteur ohmique
    });
  });
});

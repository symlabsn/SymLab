// Validation scientifique : temps de réaction (écran ou règle qui tombe).
import { describe, expect, it } from 'vitest';
import { getInvestigation } from '@/components/labo/investigations';
import { G_SCOLAIRE, REACTION } from '@/components/labo/models';
import { analyse, gaussian, rng, verdicts } from './helpers';

const def = getInvestigation('reaction');
const tr = def.columns.find((c) => c.key === 'tr');

describe('Temps de réaction : mesure à la règle', () => {
  it('convertit la distance de chute en temps : d = ½·g·t², soit t = √(2d / g)', () => {
    for (const d of [5, 10, 18, 30]) {
      expect(tr.fn({ d })).toBeCloseTo(Math.sqrt((2 * d) / 100 / G_SCOLAIRE) * 1000, 9);
    }
    expect(tr.fn({ d: 18 })).toBeCloseTo(192, 0); // une règle rattrapée à 18 cm ≈ 0,19 s
  });

  it('une règle de 30 cm couvre les temps de réaction courants (moins de 0,25 s)', () => {
    expect(tr.fn({ d: 30 })).toBeGreaterThan(245);
  });

  it('le temps mesuré à l’écran est repris tel quel', () => {
    expect(tr.fn({ tm: 231 })).toBe(231);
  });
});

describe('Temps de réaction : règles de la paillasse', () => {
  it('le signal arrive après une attente imprévisible de 1,5 à 4 s', () => {
    expect(REACTION.minDelayMs).toBe(1500);
    expect(REACTION.maxDelayMs).toBe(4000);
  });

  it('moins de 100 ms, c’est une anticipation, pas une réaction', () => {
    expect(REACTION.anticipationMs).toBe(100);
  });
});

describe('Temps de réaction : ce que l’élève conclut de ses propres essais', () => {
  /** n essais autour d'un temps moyen (ms), avec la dispersion habituelle d'un humain. */
  const trials = (rand, condition, mean, sd, n = 6) =>
    Array.from({ length: n }, () => ({ condition, tm: Math.round(mean + gaussian(rand, sd)) }));

  it('des essais réalistes conduisent aux bonnes conclusions', () => {
    const rand = rng(21);
    const rows = [
      ...trials(rand, 'dominante', 240, 25),
      ...trials(rand, 'autre', 244, 25),
      ...trials(rand, 'distrait', 330, 40),
    ];
    expect(verdicts(def, analyse(def, rows))).toMatchObject({
      ordre: 'd2', // de l'ordre de 0,2 s
      main: 'same', // un écart de 4 ms est noyé dans la dispersion
      distrait: 'slower', // le calcul mental ralentit la réaction
    });
  });
});

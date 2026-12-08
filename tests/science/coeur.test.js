// Validation scientifique : fréquences cardiaque et respiratoire pendant un effort.
import { describe, expect, it } from 'vitest';
import { getInvestigation } from '@/components/labo/investigations';
import { EFFORT_MIN, HEART_PROFILES, heartRates } from '@/components/labo/models';
import { analyse, gaussian, rng, verdicts } from './helpers';

const def = getInvestigation('coeur');
const PROFILES = ['sedentaire', 'sportif'];
const EFFORT_START = 1; // min

/** La montre de l'élève virtuel : valeur arrondie, à ±1,5 battement près. */
function measure(rand, profil, phase, t) {
  const v = heartRates(profil, { effortStart: phase === 'repos' ? null : EFFORT_START }, t);
  return { profil, phase, t, fcm: Math.round(v.fc + gaussian(rand, 1.5)), frm: Math.round(v.fr + gaussian(rand, 0.8)) };
}

describe('Cœur et effort : modèle physiologique', () => {
  it('valeurs de repos normales pour un adolescent (FC 60-100, FR 12-20 par minute)', () => {
    for (const p of PROFILES) {
      const { rest, frRest } = HEART_PROFILES[p];
      expect(rest).toBeGreaterThanOrEqual(60);
      expect(rest).toBeLessThanOrEqual(100);
      expect(frRest).toBeGreaterThanOrEqual(12);
      expect(frRest).toBeLessThanOrEqual(20);
    }
  });

  it('le maximum reste sous la fréquence maximale théorique d’un élève (220 − âge, soit 202 à 18 ans)', () => {
    for (const p of PROFILES) {
      expect(HEART_PROFILES[p].peak).toBeLessThan(202);
      expect(HEART_PROFILES[p].frPeak).toBeLessThanOrEqual(50);
    }
  });

  it('le cœur s’accélère pendant l’effort puis ralentit progressivement', () => {
    for (const p of PROFILES) {
      const sim = { effortStart: EFFORT_START };
      const during = [1, 1.25, 1.5, 1.75, 2].map((t) => heartRates(p, sim, t).fc);
      const after = [2.5, 3, 4, 6, 10].map((t) => heartRates(p, sim, t).fc);
      during.slice(1).forEach((v, i) => expect(v).toBeGreaterThan(during[i]));
      after.slice(1).forEach((v, i) => expect(v).toBeLessThan(after[i]));
      // En fin d'effort (1 min), on est à plus de 90 % de la montée maximale.
      const { rest, peak } = HEART_PROFILES[p];
      expect((during.at(-1) - rest) / (peak - rest)).toBeGreaterThan(0.9);
      // Dix minutes après, retour à moins de 5 % du repos.
      expect(heartRates(p, sim, EFFORT_START + EFFORT_MIN + 10).fc).toBeLessThan(rest * 1.05);
    }
  });

  it('l’élève sportif a un cœur plus lent au repos et récupère plus vite', () => {
    expect(HEART_PROFILES.sportif.rest).toBeLessThan(HEART_PROFILES.sedentaire.rest);
    expect(HEART_PROFILES.sportif.tau).toBeLessThan(HEART_PROFILES.sedentaire.tau);
  });
});

describe('Cœur et effort : ce que l’élève conclut de ses propres mesures', () => {
  it('des mesures régulières conduisent aux bonnes conclusions', () => {
    const rand = rng(9);
    const end = EFFORT_START + EFFORT_MIN;
    const rows = PROFILES.flatMap((p) => [
      measure(rand, p, 'repos', 0),
      measure(rand, p, 'repos', 0.5),
      measure(rand, p, 'effort', end),
      ...Array.from({ length: 16 }, (_, i) => measure(rand, p, 'recup', end + 0.5 * (i + 1))),
    ]);
    expect(verdicts(def, analyse(def, rows))).toMatchObject({
      fc: 'up',
      fr: 'up',
      recup: 'minutes', // retour au calme progressif, en quelques minutes
      sport: 'faster', // l'élève sportif récupère plus vite
    });
  });
});

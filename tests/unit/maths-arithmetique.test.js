import { describe, expect, it } from 'vitest';
import {
  additionner,
  comparerFractions,
  criteres,
  diviseurs,
  estPremier,
  facteursPremiers,
  memeDenominateur,
  multiples,
  multiplier,
  pairesDiviseurs,
  partieEntiere,
  pgcd,
  ppcm,
  simplifier,
  soustraire,
} from '@/lib/maths/arithmetique';
import { angleVecteurs, symetriqueCentral } from '@/lib/maths/geometrie';

describe('Multiples et diviseurs', () => {
  it('liste les diviseurs dans l’ordre et par paires', () => {
    expect(diviseurs(36)).toEqual([1, 2, 3, 4, 6, 9, 12, 18, 36]);
    expect(diviseurs(1)).toEqual([1]);
    expect(diviseurs(13)).toEqual([1, 13]);
    expect(diviseurs(0)).toEqual([]);
    expect(diviseurs(2.5)).toEqual([]);
    expect(pairesDiviseurs(36)).toEqual([[1, 36], [2, 18], [3, 12], [4, 9], [6, 6]]);
    expect(multiples(7, 4)).toEqual([7, 14, 21, 28]);
  });

  it('reconnaît les nombres premiers', () => {
    const premiers = Array.from({ length: 30 }, (_, i) => i + 1).filter(estPremier);
    expect(premiers).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
    expect(estPremier(1)).toBe(false);
  });

  it('applique les critères de divisibilité et donne la raison', () => {
    const c = Object.fromEntries(criteres(1260).map((x) => [x.par, x.ok]));
    expect(c).toEqual({ 2: true, 3: true, 4: true, 5: true, 9: true, 10: true });
    const d = Object.fromEntries(criteres(745).map((x) => [x.par, x]));
    expect(d[2].ok).toBe(false);
    expect(d[5].ok).toBe(true);
    expect(d[3].ok).toBe(false);
    expect(d[3].raison).toContain('16');
    // Les critères disent la même chose que la division.
    for (let n = 1; n <= 500; n += 1) {
      for (const x of criteres(n)) expect(x.ok, `${n} par ${x.par}`).toBe(n % x.par === 0);
    }
  });

  it('décompose en facteurs premiers, PGCD et PPCM', () => {
    expect(facteursPremiers(360)).toEqual([2, 2, 2, 3, 3, 5]);
    expect(facteursPremiers(97)).toEqual([97]);
    expect(pgcd(84, 36)).toBe(12);
    expect(ppcm(6, 8)).toBe(24);
  });
});

describe('Fractions', () => {
  it('simplifie et met au même dénominateur', () => {
    expect(simplifier([18, 24])).toEqual([3, 4]);
    expect(simplifier([3, -6])).toEqual([-1, 2]);
    expect(memeDenominateur([1, 6], [3, 4])).toEqual([[2, 12], [9, 12]]);
  });

  it('compare, additionne, soustrait et multiplie', () => {
    expect(comparerFractions([2, 3], [3, 4])).toBe(-1);
    expect(comparerFractions([4, 6], [2, 3])).toBe(0);
    expect(additionner([1, 6], [3, 4])).toEqual([11, 12]);
    expect(soustraire([3, 4], [1, 4])).toEqual([1, 2]);
    expect(multiplier([2, 3], [9, 4])).toEqual([3, 2]);
    expect(partieEntiere([17, 5])).toEqual({ entier: 3, reste: [2, 5] });
  });
});

describe('Symétrie centrale et angles', () => {
  it('O est le milieu de [MM′]', () => {
    expect(symetriqueCentral([1, 2], [3, 3])).toEqual([5, 4]);
    expect(symetriqueCentral([0, 0], [0, 0])).toEqual([0, 0]);
  });

  it('mesure l’angle entre deux vecteurs', () => {
    expect(angleVecteurs([1, 0], [0, 1])).toBeCloseTo(90);
    expect(angleVecteurs([1, 0], [-1, 0])).toBeCloseTo(180);
    expect(angleVecteurs([1, 1], [1, 0])).toBeCloseTo(45);
    expect(Number.isNaN(angleVecteurs([0, 0], [1, 0]))).toBe(true);
  });
});

// Calculs exacts des visualisations de nombres décimaux (6e).
import { describe, expect, it } from 'vitest';
import {
  arrondi, comparer, decomposer, ecrireFr, fractionDecimale, graduations, lireFr, nbDecimales, surGraduation, zoomAutour,
} from '@/lib/maths/nombres';

describe('Nombres décimaux', () => {
  it('compte les décimales', () => {
    expect(nbDecimales(3)).toBe(0);
    expect(nbDecimales(0.125)).toBe(3);
    expect(nbDecimales(12.5)).toBe(1);
    expect(nbDecimales(1e-7)).toBe(7);
  });

  it('arrondit sans dérive binaire', () => {
    expect(arrondi(0.1 + 0.2, 2)).toBe(0.3);
    expect(arrondi(1.005, 2)).toBe(1.01);
    expect(arrondi(2.675, 2)).toBe(2.68);
  });

  it('écrit les nombres à la française', () => {
    expect(ecrireFr(3.04)).toBe('3,04');
    expect(ecrireFr(1250.75)).toBe('1 250,75');
    expect(ecrireFr(-2.5)).toBe('−2,5');
    expect(ecrireFr(12)).toBe('12');
    expect(ecrireFr(7.3, { decimales: 2 })).toBe('7,30');
  });

  it('lit les nombres écrits à la française', () => {
    expect(lireFr('12,5')).toBe(12.5);
    expect(lireFr('1 250,75')).toBe(1250.75);
    expect(lireFr('−3,2')).toBe(-3.2);
    expect(lireFr('abc')).toBeNull();
    expect(lireFr('')).toBeNull();
  });

  it('décompose par rang à partir de l’écriture décimale', () => {
    const r = Object.fromEntries(decomposer(12.345).map((x) => [x.id, x.chiffre]));
    expect(r).toEqual({ milliers: 0, centaines: 0, dizaines: 1, unites: 2, dixiemes: 3, centiemes: 4, milliemes: 5 });
    const z = Object.fromEntries(decomposer(0.07).map((x) => [x.id, x.chiffre]));
    expect(z.centiemes).toBe(7);
    expect(z.dixiemes).toBe(0);
    expect(decomposer(-1)).toBeNull();
  });

  it('donne la fraction décimale', () => {
    expect(fractionDecimale(3.04)).toEqual({ numerateur: 304, denominateur: 100 });
    expect(fractionDecimale(0.5)).toEqual({ numerateur: 5, denominateur: 10 });
    expect(fractionDecimale(7)).toEqual({ numerateur: 7, denominateur: 1 });
  });

  it('place les graduations et accroche une valeur à la plus proche', () => {
    expect(graduations(0, 1, 0.1)).toEqual([0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]);
    expect(graduations(2.3, 2.4, 0.01)).toHaveLength(11);
    expect(graduations(2.3, 2.4, 0.01)[7]).toBe(2.37);
    expect(surGraduation(0.349, 0.1)).toBe(0.3);
    expect(surGraduation(2.376, 0.01)).toBe(2.38);
  });

  it('zoome d’un facteur 10 autour d’une valeur', () => {
    expect(zoomAutour(2.37, 0.1)).toEqual({ min: 2.3, max: 2.4, pas: 0.01 });
    expect(zoomAutour(5, 1)).toEqual({ min: 5, max: 6, pas: 0.1 });
  });

  it('compare des décimaux comme on les écrit', () => {
    expect(comparer(0.1 + 0.2, 0.3)).toBe(0);
    expect(comparer(2.5, 2.45)).toBe(1);
    expect(comparer(2.09, 2.1)).toBe(-1);
  });
});

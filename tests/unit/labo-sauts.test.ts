import { describe, expect, it } from 'vitest';
import { allerScene, arrivee, expression, fenetre, placerDepart, positions, sauter, sautsDepart, segments, sommeAlgebrique } from '../../src/lab-engine/models/sauts/modele';
import { moteurSauts, resoudreSauts } from '../../src/lab-engine/models/sauts/moteur';

const suite = (a: number, ...ss: Parameters<typeof sauter>[1][]) => ss.reduce((x, s) => sauter(x, s).x, sautsDepart(a));

describe('modèle sauts sur la droite des relatifs', () => {
  it('addition et soustraction', () => {
    expect(arrivee(suite(2, { op: '+', b: -5 }))).toBe(-3);
    expect(arrivee(suite(2, { op: '−', b: -5 }))).toBe(7);
    expect(arrivee(suite(2, { op: '+', b: 5 }))).toBe(7);
    const x = suite(-3.5, { op: '+', b: 6 }, { op: '−', b: 4.5 }, { op: '+', b: -2 });
    expect(arrivee(x)).toBe(-4);
    expect(positions(x)).toEqual([-3.5, 2.5, -2, -4]);
    expect(expression(x)).toBe('(−3,5) + (+6) − (+4,5) + (−2)');
    expect(sommeAlgebrique(x)).toBe('−3,5 + 6 − 4,5 − 2');
    expect(arrivee(suite(0.1, { op: '+', b: 0.2 }))).toBe(0.3);
  });
  it('règle des signes et refus', () => {
    expect(arrivee(suite(0, { op: '×', k: 3, b: -2 }))).toBe(-6);
    expect(arrivee(suite(0, { op: '×', k: -3, b: -2 }))).toBe(6);
    expect(arrivee(suite(0, { op: '×', k: -3, b: 2 }))).toBe(-6);
    expect(sauter(sautsDepart(0), { op: '×', k: 0, b: 2 }).refus).toMatch(/entier non nul/);
    expect(sauter(sautsDepart(15), { op: '+', b: 8 }).refus).toMatch(/sortirait/);
    expect(sauter(sautsDepart(0), { op: '+', b: 0 }).refus).toMatch(/non nul/);
  });
  it('mesure', () => {
    const x = suite(-4, { op: '+', b: 6.5 });
    expect(moteurSauts.mesurer(x, resoudreSauts(x)).texte).toBe('(−4) + (+6,5) = 2,5');
  });
  it('scènes : unité, refus, segments animés et fenêtre', () => {
    const y = placerDepart(allerScene(sautsDepart(2), 'altitude'), 6);
    expect(y.scene).toBe('altitude');
    const z = sauter(y, { op: '+', b: -14 }).x;
    expect(moteurSauts.mesurer(z, resoudreSauts(z)).texte).toBe('(+6) + (−14) = −8 m');
    expect(sauter(z, { op: '−', b: 15 }).refus).toMatch(/cabine sortirait/);
    expect(segments(0, { op: '×', k: -3, b: -2 })).toEqual([{ de: 0, a: 2, regard: -1 }, { de: 2, a: 4, regard: -1 }, { de: 4, a: 6, regard: -1 }]);
    expect(segments(2, { op: '−', b: -5 })).toEqual([{ de: 2, a: 7, regard: -1 }]);
    const [a, b] = fenetre(z);
    expect(a).toBeLessThanOrEqual(-10);
    expect(b).toBeGreaterThanOrEqual(8);
    expect(fenetre(sautsDepart(20))).toEqual([-2, 21]);
  });
});

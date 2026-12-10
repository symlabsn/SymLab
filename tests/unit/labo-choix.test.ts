import { describe, expect, it } from 'vitest';
import { NOMBRE, attendre, boiteDepart, compter, probaDepart, regler } from '../../src/lab-engine/models/choix/modele';
import { moteurChoix, resoudreChoix } from '../../src/lab-engine/models/choix/moteur';

/** Moyenne de la part en A sur plusieurs essais. */
const partA = (f: (b: ReturnType<typeof boiteDepart>) => ReturnType<typeof boiteDepart>) => {
  let s = 0;
  for (let g = 1; g <= 30; g++) s += compter(attendre(f(boiteDepart(g)), 10)).A;
  return s / (30 * NOMBRE);
};

describe('modèle boîte à choix', () => {
  it('reproductible pour une même graine, tous les cloportes comptés', () => {
    const a = attendre(boiteDepart(7), 10);
    expect(attendre(boiteDepart(7), 10)).toEqual(a);
    const n = compter(a);
    expect(n.A + n.B).toBe(NOMBRE);
    expect(compter(boiteDepart(7)).milieu).toBe(NOMBRE);
  });
  it('témoin vers 50 % ; préférence pour l’humide et le sombre', () => {
    expect(partA((b) => b)).toBeGreaterThan(0.4);
    expect(partA((b) => b)).toBeLessThan(0.6);
    expect(partA((b) => regler(b, 'A', { humide: true }))).toBeGreaterThan(0.75);
    expect(partA((b) => regler(b, 'A', { sombre: true }))).toBeGreaterThan(0.65);
    expect(partA((b) => regler(b, 'A', { humide: true, sombre: true }))).toBeGreaterThan(0.85);
    expect(probaDepart({ humide: true, sombre: true }, { humide: false, sombre: false })).toBeLessThan(0.05);
  });
  it('mesure et diagnostic des deux facteurs', () => {
    const b = attendre(regler(boiteDepart(3), 'A', { humide: true, sombre: true }), 10);
    const r = resoudreChoix(b);
    expect(r.diagnostics[0]?.code).toBe('deux-facteurs');
    expect(moteurChoix.mesurer(b, r)).toMatchObject({ t: 10, nA: r.A, nB: NOMBRE - r.A });
  });
});

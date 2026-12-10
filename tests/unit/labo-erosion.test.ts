import { describe, expect, it } from 'vitest';
import { averse, maquetteDepart, pluieForte, recommencer, regler, vent } from '../../src/lab-engine/models/erosion/modele';
import { moteurErosion, resoudreErosion } from '../../src/lab-engine/models/erosion/moteur';

const n = <T,>(f: (x: T) => T, x: T, k: number) => Array.from({ length: k }).reduce<T>((a) => f(a), x);

describe('modèle maquette d’érosion', () => {
  it('10 averses : la roche dure résiste, le sable nu s’use, la végétation protège', () => {
    const m = n(averse, maquetteDepart(), 10);
    expect(m.hauteurs.A).toBeCloseTo(9.7, 5);
    expect(m.hauteurs.B).toBeCloseTo(7.5, 5);
    expect(m.hauteurs.C).toBeCloseTo(4, 5);
    expect(m.hauteurs.D).toBeCloseTo(9.1, 5);
    expect(m.bassin).toBeGreaterThan(0);
    expect(n(averse, pluieForte(maquetteDepart(), true), 10).hauteurs.C).toBeCloseTo(0, 5);
  });
  it('le vent déplace le sable en dune', () => {
    const m = n(vent, maquetteDepart(), 5);
    expect(m.hauteurs.C).toBeCloseTo(7.5, 5);
    expect(m.dune).toBeGreaterThan(2);
    expect(m.hauteurs.A).toBeGreaterThan(9.9);
  });
  it('réglages verrouillés ; recommencer ; mesure', () => {
    const m = averse(maquetteDepart());
    expect(regler(m, 'A', { roche: 'sable' })).toBe(m);
    expect(recommencer(m).averses).toBe(0);
    const x = moteurErosion.mesurer(m, resoudreErosion(m));
    expect(x.bandes).toHaveLength(4);
    expect(x.texte).toContain('1 averse');
  });
});

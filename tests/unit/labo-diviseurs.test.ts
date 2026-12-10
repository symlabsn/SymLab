import { describe, expect, it } from 'vitest';
import { carrelage, diviseurs, diviseursDepart, estPremier, pgcd, rangement, regler } from '../../src/lab-engine/models/diviseurs/modele';
import { moteurDiviseurs, resoudreDiviseurs } from '../../src/lab-engine/models/diviseurs/moteur';

describe('modèle jetons et carrelage', () => {
  it('rangement = division euclidienne', () => {
    expect(rangement({ n: 59, colonnes: 7 })).toEqual({ lignes: 8, reste: 3, rectangle: false });
    expect(rangement({ n: 24, colonnes: 6 })).toEqual({ lignes: 4, reste: 0, rectangle: true });
    const ok = Array.from({ length: 24 }, (_, i) => i + 1).filter((c) => rangement({ n: 24, colonnes: c }).rectangle);
    expect(ok).toEqual(diviseurs(24));
    expect(ok).toHaveLength(8);
    expect(estPremier(23)).toBe(true);
    expect(estPremier(1)).toBe(false);
    expect([50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60].filter(estPremier)).toEqual([53, 59]);
  });
  it('carrelage et PGCD', () => {
    expect(carrelage({ L: 84, l: 36, c: 12 })).toMatchObject({ nL: 7, nl: 3, entiers: 21, exact: true });
    expect(carrelage({ L: 84, l: 36, c: 8 })).toMatchObject({ nL: 10, nl: 4, resteL: 4, restel: 4, exact: false });
    const justes = Array.from({ length: 36 }, (_, i) => i + 1).filter((c) => carrelage({ L: 84, l: 36, c }).exact);
    expect(justes).toEqual([1, 2, 3, 4, 6, 12]);
    expect(pgcd(84, 36)).toBe(12);
    expect(pgcd(90, 60)).toBe(30);
  });
  it('réglages bornés et mesure', () => {
    let d = diviseursDepart('jetons', 24, 5);
    d = regler(d, 'n', 200);
    expect(d.n).toBe(60);
    d = regler(d, 'n', 10);
    expect(d.colonnes).toBe(5);
    d = regler(d, 'colonnes', 0);
    expect(d.colonnes).toBe(1);
    d = regler(d, 'c', 2.6);
    expect(d.c).toBe(3);
    const m = moteurDiviseurs.mesurer({ ...d, n: 59, colonnes: 7 }, resoudreDiviseurs({ ...d, n: 59, colonnes: 7 }));
    expect(m.texte).toBe('59 jetons en lignes de 7 : 59 = 7 × 8 + 3');
    const k = { ...d, scene: 'carrelage' as const, c: 8 };
    expect(resoudreDiviseurs(k).diagnostics[0].code).toBe('chute');
  });
});

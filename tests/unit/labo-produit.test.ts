import { describe, expect, it } from 'vitest';
import { comptes, pieces, produitCentiemes, produitDepart, regler } from '../../src/lab-engine/models/produit/modele';

describe('modèle rectangle produit', () => {
  it('2,3 × 1,2 : 2 plaques, 7 barres, 6 petits carrés = 2,76', () => {
    const p = produitDepart(23, 12);
    const c = comptes(p);
    expect(c).toEqual({ plaques: 2, barres: 7, carres: 6 });
    expect(c.plaques * 100 + c.barres * 10 + c.carres).toBe(produitCentiemes(p));
  });
  it('le pavage recouvre exactement le rectangle', () => {
    for (const [L, l] of [[30, 14], [5, 4], [37, 29]]) {
      const p = produitDepart(L, l);
      expect(pieces(p).reduce((s, x) => s + x.w * x.h, 0)).toBe(L * l);
    }
  });
  it('0,5 × 0,4 : vingt petits carrés seulement', () => {
    expect(comptes(produitDepart(5, 4))).toEqual({ plaques: 0, barres: 0, carres: 20 });
    expect(regler(produitDepart(), 'L', 99).L).toBe(40);
  });
});

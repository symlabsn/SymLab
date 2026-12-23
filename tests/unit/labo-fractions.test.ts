import { describe, expect, it } from 'vitest';
import { assembler, choisir, comparer, couper, encadrement, fractionsDepart, irreductible, regrouper, activer, quantites, reglerPersonnes, simplifier, part } from '../../src/lab-engine/models/fractions/modele';
import { moteurFractions, resoudreFractions } from '../../src/lab-engine/models/fractions/moteur';

describe('modèle fractions', () => {
  it('simplifier en regroupant', () => {
    let f = fractionsDepart();
    f = regrouper(f, 'a', 5);
    expect(f.refus).toMatch(/5 doit diviser/);
    expect(f.a).toEqual({ n: 12, d: 18 });
    f = regrouper(f, 'a', 2);
    f = regrouper(f, 'a', 3);
    expect(f.a).toEqual({ n: 2, d: 3 });
    expect(irreductible(f.a)).toBe(true);
  });
  it('comparer et additionner au même dénominateur', () => {
    let f = fractionsDepart({ n: 2, d: 3 }, { n: 3, d: 4 });
    expect(resoudreFractions(f).comparaison).toBe('<');
    f = assembler(f, '+');
    expect(f.refus).toMatch(/même dénominateur/);
    f = couper(f, 'a', 4);
    f = couper(f, 'b', 3);
    expect(f.a).toEqual({ n: 8, d: 12 });
    f = assembler(f, '+');
    expect(f.resultat).toEqual({ n: 17, d: 12, op: '+' });
    expect(encadrement(f.resultat!)).toEqual([1, 2]);
    const m = moteurFractions.mesurer(f, resoudreFractions(f));
    expect(m.texte).toBe('A = 8/12, B = 9/12 : A < B ; A + B = 17/12');
  });
  it('différence, égalité, limites', () => {
    let f = fractionsDepart({ n: 5, d: 6 }, { n: 1, d: 4 });
    f = couper(couper(f, 'a', 2), 'b', 3);
    f = assembler(f, '−');
    expect(f.resultat).toEqual({ n: 7, d: 12, op: '−' });
    expect(comparer({ n: 3, d: 5 }, { n: 12, d: 20 })).toBe(0);
    f = choisir(f, 'b', 99, 80);
    expect(f.b).toEqual({ n: 99, d: 60 });
    f = activer(f, 'b');
    expect(couper(f, 'b', 2).refus).toMatch(/trop petites/);
    f = choisir(fractionsDepart(), 'a', 1, 2);
    expect(assembler({ ...f, b: { n: 2, d: 2 } }, '−').refus).toMatch(/plus grand que A/);
  });
  it('recette : fraction d’une quantité', () => {
    const f = { ...reglerPersonnes(fractionsDepart(), 8), scene: 'recette' as const };
    expect(simplifier(part(f))).toEqual({ n: 2, d: 3 });
    expect(quantites(f).map((x) => x.v)).toEqual([400, 120, 80, 200]);
    expect(moteurFractions.mesurer(f, resoudreFractions(f)).texte).toBe('recette pour 8 : 8/12 = 2/3 des quantités, soit 400 g de farine, 120 g de sucre, 80 g de beurre, 200 mL de lait');
    for (let p = 1; p <= 24; p++) expect(quantites({ personnes: p }).every((x) => Number.isInteger(x.v))).toBe(true);
    expect(quantites({ personnes: 15 })[0].v).toBe(750);
    expect(reglerPersonnes(f, 99).personnes).toBe(24);
  });
});

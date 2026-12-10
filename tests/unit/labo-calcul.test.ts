import { describe, expect, it } from 'vitest';
import { calculDepart, derniereOperation, disposition, effectuer, lire, normaliser, prochaine, type Calcul } from '../../src/lab-engine/models/calcul/modele';
import { moteurCalcul, resoudreCalcul } from '../../src/lab-engine/models/calcul/moteur';

/** Effectue toujours l'opération prioritaire jusqu'au bout. */
const finir = (c: Calcul) => {
  let x = c;
  for (let k = 0; k < 20 && prochaine(x.ligne) >= 0; k++) x = effectuer(x, prochaine(x.ligne));
  return x;
};

describe('modèle arbre de calcul', () => {
  it('3 + 4 × 5 = 23 : la multiplication d’abord, l’addition refusée', () => {
    let c = calculDepart('3 + 4 × 5');
    c = effectuer(c, 1);
    expect(c.erreurs).toBe(1);
    expect(c.refus?.raison).toMatch(/prioritaires/);
    c = effectuer(c, 3);
    expect(c.etapes).toEqual(['4 × 5 = 20']);
    c = effectuer(c, 1);
    expect(resoudreCalcul(c)).toMatchObject({ termine: true, valeur: 23, erreurs: 1 });
  });
  it('parenthèses, gauche à droite, imbrication, décimaux', () => {
    expect(resoudreCalcul(finir(calculDepart('(3 + 4) × 5'))).valeur).toBe(35);
    expect(resoudreCalcul(finir(calculDepart('20 − 8 − 2'))).valeur).toBe(10);
    expect(resoudreCalcul(finir(calculDepart('18 − 6 : 3'))).valeur).toBe(16);
    expect(resoudreCalcul(finir(calculDepart('2 × (10 − (3 + 4))'))).valeur).toBe(6);
    expect(resoudreCalcul(finir(calculDepart('7,5 + 2,5 × 4 − 6 : 2'))).valeur).toBe(14.5);
    let c = calculDepart('20 − 8 − 2');
    c = effectuer(c, 3);
    expect(c.refus?.raison).toMatch(/gauche à droite/);
    c = calculDepart('(3 + 4) × 5');
    c = effectuer(c, 5);
    expect(c.refus?.raison).toMatch(/parenthèses/);
  });
  it('lecture, arbre et mesure', () => {
    expect(lire('3+')).toBeNull();
    expect(lire('(3+4')).toBeNull();
    expect(lire('3 x (2 - 1)')).not.toBeNull();
    const c = finir(calculDepart('(3 + 4) × 5'));
    const d = disposition(c);
    expect(d.feuilles).toBe(3);
    expect(d.profondeur).toBe(2);
    const m = moteurCalcul.mesurer(c, resoudreCalcul(c));
    expect(m).toMatchObject({ expression: '(3 + 4) × 5', valeur: 35, derniere: '×', erreurs: 0 });
  });
  it('puissances (5e, A1) : priorité, écriture, liste', () => {
    expect(normaliser('5^2 + 2^2')).toBe('5² + 2²');
    expect(normaliser('(5+2)²')).toBe('(5 + 2)²');
    expect(lire('2^(3)')).toBeNull();
    expect(lire('2^1,5')).toBeNull();
    expect(lire('2^13')).toBeNull();
    expect(resoudreCalcul(finir(calculDepart('3 × 2²'))).valeur).toBe(12);
    expect(resoudreCalcul(finir(calculDepart('(3 × 2)²'))).valeur).toBe(36);
    expect(resoudreCalcul(finir(calculDepart('5² + 2²'))).valeur).toBe(29);
    expect(resoudreCalcul(finir(calculDepart('(5 + 2)²'))).valeur).toBe(49);
    expect(resoudreCalcul(finir(calculDepart('0,5³'))).valeur).toBe(0.125);
    expect(resoudreCalcul(finir(calculDepart('4,7 × 10³'))).valeur).toBe(4700);
    expect(resoudreCalcul(finir(calculDepart('60 : (2 + 3)² + 1'))).valeur).toBe(3.4);
    expect(resoudreCalcul(finir(calculDepart('2³ × 2²'))).valeur).toBe(32);
    let c = calculDepart('3 × 2²');
    c = effectuer(c, 1);
    expect(c.refus?.raison).toMatch(/puissances se calculent avant/);
    c = effectuer(c, 3);
    expect(c.etapes).toEqual(['2² = 4']);
    const f = finir(calculDepart('5² + 2²', ['2⁵', '5^2 + 2^2']));
    expect(f.liste).toEqual(['2⁵', '5² + 2²']);
    expect(moteurCalcul.mesurer(f, resoudreCalcul(f))).toMatchObject({ expression: '5² + 2²', valeur: 29, derniere: '+' });
    const p = finir(calculDepart('(5 + 2)²'));
    expect(derniereOperation(p)).toBe('^');
  });
});

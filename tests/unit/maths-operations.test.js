import { describe, expect, it } from 'vitest';
import { decomposerAire, lireDecimal, poserAddition, poserDivision, poserMultiplication, poserSoustraction } from '@/lib/maths/operations';

// Valeur exacte (entier × 10^-k) d'un texte « 12,5 » pour comparer sans flottants.
const exact = (t, k = 6) => {
  const [e, d = ''] = t.replace(/\s/g, '').replace('−', '-').split(',');
  return BigInt(e + d.padEnd(k, '0'));
};
const tirer = (max, dec) => {
  const n = Math.floor(Math.random() * max * 10 ** dec);
  const s = String(n).padStart(dec + 1, '0');
  return dec ? `${s.slice(0, -dec)},${s.slice(-dec)}` : s;
};

describe('Lecture des nombres décimaux', () => {
  it('lit les nombres écrits à la française et refuse le reste', () => {
    expect(lireDecimal('12,5')).toMatchObject({ ok: true, n: 125n, k: 1 });
    expect(lireDecimal(' 1 250,75 ').ok).toBe(true);
    expect(lireDecimal('abc').ok).toBe(false);
    expect(lireDecimal('1,2345').ok).toBe(false);
    expect(lireDecimal('-3').ok).toBe(false);
  });
});

describe('Opérations posées', () => {
  it('addition : résultat, retenues et virgules alignées', () => {
    const r = poserAddition('125,7', '38,45');
    expect(r.ok).toBe(true);
    expect(r.resultat).toBe('164,15');
    expect(r.egalite).toBe('125,7 + 38,45 = 164,15');
    expect(r.etapes.length).toBeGreaterThan(4);
    expect(r.lignes[0].marques.length).toBeGreaterThan(0);
    expect(poserAddition('0,5', '0,5').resultat).toBe('1');
  });

  it('soustraction par compensation', () => {
    const r = poserSoustraction('52,3', '17,85');
    expect(r.ok).toBe(true);
    expect(r.resultat).toBe('34,45');
    expect(r.etapes.some((e) => e.texte.includes('J’ajoute dix'))).toBe(true);
    expect(poserSoustraction('3', '5').ok).toBe(false);
  });

  it('multiplication : virgule placée à la fin, zéros inutiles', () => {
    expect(poserMultiplication('2,3', '1,4').resultat).toBe('3,22');
    expect(poserMultiplication('125', '0').resultat).toBe('0');
    expect(poserMultiplication('0,25', '0,4').resultat).toBe('0,1');
    expect(poserMultiplication('347', '26').resultat).toBe('9\u202f022');
  });

  it('les trois opérations donnent le résultat exact sur des nombres tirés au hasard', () => {
    for (let i = 0; i < 200; i++) {
      const a = tirer(5000, i % 4);
      const b = tirer(800, (i + 1) % 4);
      expect(exact(poserAddition(a, b).resultat)).toBe(exact(a) + exact(b));
      const [g, p] = exact(a) >= exact(b) ? [a, b] : [b, a];
      expect(exact(poserSoustraction(g, p).resultat)).toBe(exact(g) - exact(p));
      expect(exact(poserMultiplication(a, b).resultat, 12)).toBe(exact(a) * exact(b));
    }
  });
});

describe('Division posée', () => {
  it('division euclidienne : quotient, reste et égalité', () => {
    const r = poserDivision('127', '4', 0);
    expect(r).toMatchObject({ ok: true, quotient: '31', reste: '3', euclidienne: true });
    expect(r.egalite).toBe('127 = 4 × 31 + 3');
    expect(r.comparaison).toBe('3 < 4');
  });

  it('diviseur décimal : on multiplie par 10 ou 100', () => {
    const r = poserDivision('12,7', '0,4', 2);
    expect(r.ok).toBe(true);
    expect(r.multiplicateur).toBe(10);
    expect(r.quotient).toBe('31,75');
    expect(r.exact).toBe(true);
  });

  it('quotient approché quand la division ne s’arrête pas', () => {
    const r = poserDivision('10', '3', 2);
    expect(r.quotient).toBe('3,33');
    expect(r.exact).toBe(false);
    expect(r.seTermine).toBe(false);
    expect(r.conclusion).toContain('≈');
  });

  it('refuse la division par 0', () => {
    expect(poserDivision('5', '0').ok).toBe(false);
  });
});

describe('Aire d’un produit de décimaux', () => {
  it('décompose 2,3 × 1,4 en unités, bandes et petits carrés', () => {
    const r = decomposerAire('2,3', '1,4');
    expect(r).toMatchObject({ ok: true, unites: 2, bandes: 11, petitsCarres: 12, produit: '3,22' });
    expect(r.unites + r.bandes / 10 + r.petitsCarres / 100).toBeCloseTo(3.22, 9);
    expect(decomposerAire('3,5', '1').ok).toBe(false);
  });
});

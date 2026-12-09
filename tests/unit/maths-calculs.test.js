import { describe, expect, it } from 'vitest';
import { analyserExpression, disposerArbre, etapesDeCalcul, valeurExpression } from '@/lib/maths/expression';
import { appliquerPourcentage, augmenterDe, coefficient, estProportionnel, quatriemeProportionnelle, quotients } from '@/lib/maths/proportionnalite';
import { accrocher, aideCible, ecrireCoordonnees, position } from '@/lib/maths/repere';

const calculs = (t) => etapesDeCalcul(analyserExpression(t).arbre).etapes.map((e) => e.calcul);

describe('Expressions et priorités', () => {
  it('respecte les priorités et l’ordre de gauche à droite', () => {
    expect(valeurExpression('3 + 4 × (5 − 2)').texte).toBe('15');
    expect(valeurExpression('2 + 3 × 4').texte).toBe('14');
    expect(valeurExpression('(2 + 3) × 4').texte).toBe('20');
    expect(valeurExpression('20 − 8 − 2').texte).toBe('10');
    expect(valeurExpression('24 : 4 : 2').texte).toBe('3');
    expect(valeurExpression('2,5 × 4').texte).toBe('10');
    expect(valeurExpression('7 : 2').texte).toBe('3,5');
    expect(valeurExpression('5 - 8').texte).toBe('−3');
    expect(valeurExpression('-3 + 5').texte).toBe('2');
    expect(valeurExpression('12 / 4 * 3').texte).toBe('9');
    expect(valeurExpression('(−4) − (−12)').texte).toBe('8');
    expect(valeurExpression('(+3) − (+7)').texte).toBe('−4');
    expect(valeurExpression('(−8) + (+13)').texte).toBe('5');
  });

  it('donne les étapes dans l’ordre du cours', () => {
    expect(calculs('3 + 4 × (5 − 2)')).toEqual(['5 − 2 = 3', '4 × 3 = 12', '3 + 12 = 15']);
    expect(calculs('2 × 3 + 4 × 5')).toEqual(['2 × 3 = 6', '4 × 5 = 20', '6 + 20 = 26']);
    expect(calculs('(1 + (2 + 3)) × 2')).toEqual(['2 + 3 = 5', '1 + 5 = 6', '6 × 2 = 12']);
  });

  it('signale une valeur approchée', () => {
    const v = valeurExpression('10 : 3');
    expect(v.exact).toBe(false);
    expect(v.texte).toBe('3,333');
  });

  it('refuse proprement les écritures incorrectes', () => {
    for (const t of ['3 +', '(3 + 4', '3 + 4)', '3 $ 4', '', '× 2', '()', '1,2345 + 1']) {
      const r = analyserExpression(t);
      expect(r.ok, t).toBe(false);
      expect(r.erreur.length, t).toBeGreaterThan(10);
    }
    expect(valeurExpression('5 : (2 − 2)').ok).toBe(false);
  });

  it('dispose l’arbre : une colonne par nombre', () => {
    const d = disposerArbre(analyserExpression('3 + 4 × (5 − 2)').arbre);
    expect(d.colonnes).toBe(4);
    expect(d.rangs).toBe(4);
    expect(d.liens).toHaveLength(6);
  });
});

describe('Proportionnalité', () => {
  it('reconnaît un tableau de proportionnalité et son coefficient', () => {
    const t = [[1, 150], [2, 300], [5, 750]];
    expect(estProportionnel(t)).toBe(true);
    expect(coefficient(t)).toBe(150);
    expect(quotients(t)).toEqual([150, 150, 150]);
    expect(estProportionnel([[1, 2], [2, 5]])).toBe(false);
    expect(coefficient([[1, 2], [2, 5]])).toBe(null);
    expect(estProportionnel([[0.1, 0.3], [0.2, 0.6]])).toBe(true);
    expect(coefficient([[0.1, 0.3], [0.2, 0.6]])).toBe(3);
  });

  it('traite la colonne 0', () => {
    expect(estProportionnel([[0, 0], [2, 3]])).toBe(true);
    expect(estProportionnel([[0, 1], [2, 3]])).toBe(false);
    expect(estProportionnel([[0, 0]])).toBe(false);
  });

  it('quatrième proportionnelle et pourcentages', () => {
    expect(quatriemeProportionnelle(3, 450, 7)).toBe(1050);
    expect(quatriemeProportionnelle(0, 1, 2)).toBe(null);
    expect(appliquerPourcentage(2500, 20)).toBe(500);
    expect(augmenterDe(2000, -15)).toBe(1700);
    expect(appliquerPourcentage(0.3, 10)).toBe(0.03);
  });
});

describe('Repérage', () => {
  it('écrit les coordonnées à la française', () => {
    expect(ecrireCoordonnees('A', 2, -1)).toBe('A(2 ; −1)');
    expect(ecrireCoordonnees('B', 0.5, 3)).toBe('B(0,5 ; 3)');
  });

  it('accroche au pas et reste dans le cadre', () => {
    expect(accrocher(1.3, 0.5)).toBe(1.5);
    expect(Object.is(accrocher(-0.2, 1), 0)).toBe(true);
    expect(accrocher(7, 1, -5, 5)).toBe(5);
  });

  it('aide l’élève à placer un point', () => {
    const c = { nom: 'B', x: 3, y: -2 };
    expect(aideCible(c, 3, -2).place).toBe(true);
    const a = aideCible(c, 2, -2);
    expect(a.place).toBe(false);
    expect(a.texte).toContain('abscisse');
    expect(a.texte).not.toContain('ordonnée doit');
    expect(position(0, 0)).toContain('origine');
    expect(position(2, 0)).toContain('abscisses');
  });
});

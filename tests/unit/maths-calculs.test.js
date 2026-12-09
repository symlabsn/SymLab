import { describe, expect, it } from 'vitest';
import { analyserExpression, disposerArbre, ecrireExpression, enExposant, etapesDeCalcul, texteSegments, valeurExpression } from '@/lib/maths/expression';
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

  it('calcule les puissances avant × et :, après les parenthèses', () => {
    expect(valeurExpression('3²').texte).toBe('9');
    expect(valeurExpression('2^5').texte).toBe('32');
    expect(valeurExpression('10⁶').nombre).toBe(1e6);
    expect(valeurExpression('2 × 3²').texte).toBe('18');
    expect(valeurExpression('(2 × 3)²').texte).toBe('36');
    expect(valeurExpression('5 + 2³ × 4').texte).toBe('37');
    expect(valeurExpression('0,5³').texte).toBe('0,125');
    expect(valeurExpression('1,2²').texte).toBe('1,44');
    expect(valeurExpression('7¹').texte).toBe('7');
    expect(valeurExpression('7⁰').texte).toBe('1');
    expect(valeurExpression('(−2)³').texte).toBe('−8');
    expect(valeurExpression('(−3)²').texte).toBe('9');
    expect(valeurExpression('(2 − 5)²').texte).toBe('9');
    expect(valeurExpression('10¹² : 10⁹').nombre).toBe(1000);
    expect(calculs('5 + 2³ × 4')).toEqual(['2³ = 2 × 2 × 2 = 8', '8 × 4 = 32', '5 + 32 = 37']);
    expect(calculs('(1 + 2)² − 4')).toEqual(['1 + 2 = 3', '3² = 3 × 3 = 9', '9 − 4 = 5']);
    expect(calculs('(−2)⁴')).toEqual(['(−2)⁴ = (−2) × (−2) × (−2) × (−2) = 16']);
  });

  it('explique la règle appliquée à chaque étape', () => {
    const raisons = (t) => etapesDeCalcul(analyserExpression(t).arbre).etapes.map((e) => e.raison);
    expect(raisons('5 + 2³ × 4')[0]).toBe('On calcule d’abord les puissances.');
    expect(raisons('(1 + 3²) × 2')[0]).toBe('Dans les parenthèses, on calcule d’abord les puissances.');
    expect(raisons('(1 + 2)² − 4')[0]).toBe('On calcule d’abord ce qui est entre parenthèses.');
  });

  it('écrit les exposants et refuse les puissances mal écrites', () => {
    expect(enExposant(12)).toBe('¹²');
    expect(texteSegments(ecrireExpression(analyserExpression('(−2)^3 + 4^2').arbre))).toBe('(−2)³ + 4²');
    const negatif = analyserExpression('−2²');
    expect(negatif.ok).toBe(false);
    expect(negatif.erreur).toContain('(−2)²');
    for (const t of ['2^', '²', '2²³', '(2²)^13', '3 + ^2', '2^2^3']) {
      const r = analyserExpression(t);
      expect(r.ok, t).toBe(false);
      expect(r.erreur.length, t).toBeGreaterThan(10);
    }
    expect(valeurExpression('0⁰').ok).toBe(false);
    expect(valeurExpression('99999^9').ok).toBe(false);
  });

  it('dispose l’arbre : une colonne par nombre', () => {
    const d = disposerArbre(analyserExpression('3 + 4 × (5 − 2)').arbre);
    expect(d.colonnes).toBe(4);
    expect(d.rangs).toBe(4);
    expect(d.liens).toHaveLength(6);
    // L'exposant n'occupe pas de colonne : la puissance est sous sa base.
    const p = disposerArbre(analyserExpression('5 + 2³').arbre);
    expect(p.colonnes).toBe(2);
    expect(p.noeuds.find((n) => n.op === '^').texte).toBe('³');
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

// Outils numériques du labo : format français, statistiques, régression, effets des facteurs.
import { describe, expect, it } from 'vitest';
import {
  decimalsForStep,
  factorEffects,
  fmt,
  fmtSig,
  isNum,
  linearFit,
  maxOf,
  mean,
  minOf,
  niceTicks,
  oneAtATimeRatio,
  parseNum,
  relGap,
  sd,
} from '@/components/labo/stats';

const NNBSP = ' '; // espace fine insécable : séparateur des milliers en français

describe('Affichage des nombres à la française', () => {
  it('virgule décimale et espace fine pour les milliers', () => {
    expect(fmt(2.5, 1)).toBe('2,5');
    expect(fmt(1234.567, 2)).toBe(`1${NNBSP}234,57`);
    expect(fmt(0.1 + 0.2, 2)).toBe('0,30');
  });

  it('un tiret quand la valeur manque', () => {
    expect(fmt(null)).toBe('—');
    expect(fmt(undefined)).toBe('—');
    expect(fmt(Number.NaN)).toBe('—');
    expect(fmt(Number.POSITIVE_INFINITY)).toBe('—');
  });

  it('chiffres significatifs pour les résultats calculés', () => {
    expect(fmtSig(9.78123, 3)).toBe('9,78');
    expect(fmtSig(0.0040712, 3)).toBe('0,00407');
    expect(fmtSig(101.3, 3)).toBe('101');
    expect(fmtSig(0)).toBe('0');
  });
});

describe('Lecture des nombres saisis par l’élève', () => {
  it('accepte la virgule, le point, les espaces et la notation scientifique', () => {
    expect(parseNum('2,5')).toBe(2.5);
    expect(parseNum(' 12 ')).toBe(12);
    expect(parseNum('1.25')).toBe(1.25);
    expect(parseNum('1 250,5')).toBe(1250.5);
    expect(parseNum('-0,5')).toBe(-0.5);
    expect(parseNum('3e2')).toBe(300);
    expect(parseNum(7)).toBe(7);
  });

  it('refuse ce qui n’est pas un nombre', () => {
    for (const s of ['', '   ', 'abc', '2,5,1', '1..2', '12a', null, undefined]) {
      expect(Number.isNaN(parseNum(s)), String(s)).toBe(true);
    }
  });
});

describe('Statistiques', () => {
  it('ignorent les valeurs manquantes', () => {
    const v = [2, 4, null, 'x', 6, Number.NaN];
    expect(mean(v)).toBe(4);
    expect(sd(v)).toBe(2);
    expect(minOf(v)).toBe(2);
    expect(maxOf(v)).toBe(6);
  });

  it('renvoient NaN quand il n’y a pas assez de valeurs', () => {
    expect(mean([])).toBeNaN();
    expect(sd([5])).toBeNaN();
    expect(minOf([null])).toBeNaN();
  });

  it('écart relatif en pourcentage', () => {
    expect(relGap(9.5, 10)).toBeCloseTo(5, 9);
    expect(relGap(10.5, 10)).toBeCloseTo(5, 9);
    expect(relGap(1, 0)).toBeNaN();
  });

  it('isNum ne reconnaît que les nombres finis', () => {
    expect([1, 0, -2.5].every(isNum)).toBe(true);
    expect([Number.NaN, Number.POSITIVE_INFINITY, '1', null].some(isNum)).toBe(false);
  });
});

describe('Régression linéaire', () => {
  it('retrouve une droite passant par l’origine', () => {
    const f = linearFit([1, 2, 3, 4].map((x) => ({ x, y: 2.5 * x })), { origin: true });
    expect(f.a).toBeCloseTo(2.5, 12);
    expect(f.b).toBe(0);
    expect(f.r2).toBeCloseTo(1, 12);
    expect(f.n).toBe(4);
  });

  it('retrouve une droite affine', () => {
    const f = linearFit([0, 1, 2, 3].map((x) => ({ x, y: 3 * x + 2 })));
    expect(f.a).toBeCloseTo(3, 12);
    expect(f.b).toBeCloseTo(2, 12);
  });

  it('r² baisse quand les points ne sont pas alignés', () => {
    const f = linearFit([{ x: 0, y: 0 }, { x: 1, y: 3 }, { x: 2, y: 1 }, { x: 3, y: 4 }]);
    expect(f.r2).toBeLessThan(0.8);
  });

  it('refuse les cas impossibles', () => {
    expect(linearFit([{ x: 1, y: 2 }])).toBeNull();
    expect(linearFit([{ x: 2, y: 1 }, { x: 2, y: 5 }])).toBeNull();
    expect(linearFit([{ x: 0, y: 1 }, { x: 0, y: 2 }], { origin: true })).toBeNull();
  });

  it('ignore les points incomplets', () => {
    const f = linearFit([{ x: 1, y: 2 }, { x: 2, y: 4 }, { x: null, y: 9 }, { x: 3, y: Number.NaN }], { origin: true });
    expect(f.n).toBe(2);
    expect(f.a).toBeCloseTo(2, 12);
  });
});

describe('Graduations des axes', () => {
  it('donne des valeurs rondes qui couvrent les données', () => {
    expect(niceTicks(0, 10)).toEqual([0, 2, 4, 6, 8, 10]);
    const t = niceTicks(0.13, 0.87);
    expect(t[0]).toBeLessThanOrEqual(0.13);
    expect(t.at(-1)).toBeGreaterThanOrEqual(0.87);
  });

  it('gère un intervalle réduit à une valeur', () => {
    const t = niceTicks(5, 5);
    expect(t[0]).toBeLessThan(5);
    expect(t.at(-1)).toBeGreaterThan(5);
  });

  it('nombre de décimales adapté au pas', () => {
    expect(decimalsForStep(1)).toBe(0);
    expect(decimalsForStep(0.5)).toBe(1);
    expect(decimalsForStep(0.25)).toBe(1);
    expect(decimalsForStep(0.02)).toBe(2);
    expect(decimalsForStep(50)).toBe(0);
  });
});

describe('Effet d’un facteur (toutes choses égales par ailleurs)', () => {
  // La 3e mesure change deux paramètres à la fois (L et m).
  const rows = [
    { L: 20, m: 50, T: 0.9 },
    { L: 80, m: 50, T: 1.8 },
    { L: 20, m: 200, T: 0.91 },
    { L: 80, m: 200, T: 1.81 },
  ];

  it('compare des mesures où seul ce facteur change', () => {
    const e = factorEffects(rows, ['L', 'm'], (r) => r.T);
    expect(e.L.effect).toBe('up');
    expect(e.m.effect).toBe('none');
  });

  it('ne conclut pas quand deux facteurs ont changé en même temps', () => {
    const e = factorEffects([{ L: 20, m: 50, T: 0.9 }, { L: 80, m: 200, T: 1.8 }], ['L', 'm'], (r) => r.T);
    expect(e.L).toEqual({ tested: false, effect: null });
    expect(e.m).toEqual({ tested: false, effect: null });
  });

  it('mesure la part des mesures successives où un seul paramètre change', () => {
    expect(oneAtATimeRatio(rows, ['L', 'm'])).toBeCloseTo(2 / 3, 12);
    expect(oneAtATimeRatio(rows.slice(0, 1), ['L', 'm'])).toBeNull();
  });
});

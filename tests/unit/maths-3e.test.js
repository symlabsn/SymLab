// Calculs des visualisations de 3e : droites du plan, demi-plans, applications affines par
// intervalles, séries en classes, et constats des scènes de la planche de géométrie.
import { describe, expect, it } from 'vitest';
import { antecedent, droiteParDeuxPoints, ecrireDroite, image, intersection, morceauDe, valeurFr, verifieDemiPlan } from '@/lib/maths/droites';
import { classesModales, cumulesCroissants, cumulesDecroissants, hauteurs, mediane, medianeListe, moyenneClasses, quartile } from '@/lib/maths/classes';
import { SCENES } from '@/components/maths/planche/scenes';
import { distance } from '@/lib/maths/geometrie';

const depart = (s) => Object.fromEntries((s.options || []).map((o) => [o.id, o.defaut]));
const jouer = (nom, options = {}, points = {}) => {
  const s = SCENES[nom];
  const o = { ...depart(s), ...options };
  const p = { ...s.points, ...points };
  const q = s.contraindre ? s.contraindre(p, o) : p;
  return { p: q, ...s.texte({ p: q, o }) };
};
const mesure = (r, nom) => r.mesures.find(([n]) => n === nom)?.[1];

describe('droites du plan', () => {
  it('images, antécédents, écriture', () => {
    expect(image({ a: -2, b: 5 }, 3)).toBe(-1);
    expect(antecedent({ a: -2, b: 5 }, -1)).toBe(3);
    expect(antecedent({ a: 0, b: 5 }, 5)).toBe('tous');
    expect(antecedent({ a: 0, b: 5 }, 2)).toBeNull();
    expect(ecrireDroite({ a: 2, b: -1 })).toBe('y = 2x − 1');
    expect(valeurFr(7 / 3)).toBe('≈ 2,33');
    expect(valeurFr(2.5)).toBe('= 2,5');
  });

  it('point commun, parallèles, droites confondues', () => {
    expect(intersection({ a: 1, b: -1 }, { a: -0.5, b: 2 })).toEqual({ type: 'secantes', x: 2, y: 1 });
    expect(intersection({ a: 1, b: -1 }, { a: 1, b: 2 }).type).toBe('paralleles');
    expect(intersection({ a: 1, b: 2 }, { a: 1, b: 2 }).type).toBe('confondues');
    expect(droiteParDeuxPoints([1, 5], [3, 9])).toEqual({ a: 2, b: 3 });
    expect(droiteParDeuxPoints([1, 5], [1, 9])).toEqual({ verticale: 1 });
  });

  it('demi-plans : le bord compte seulement si le signe est large', () => {
    expect(verifieDemiPlan({ a: 1, b: 1, signe: '<=' }, 2, 3)).toBe(true);
    expect(verifieDemiPlan({ a: 1, b: 1, signe: '<' }, 2, 3)).toBe(false);
    expect(verifieDemiPlan({ a: 1, b: 1, signe: '>' }, 0, 3)).toBe(true);
  });

  it('application affine par intervalles', () => {
    const m = [{ jusqua: 5, a: 300, b: 0 }, { jusqua: 12, a: 200, b: 500 }, { a: 100, b: 1700 }];
    expect(image(morceauDe(m, 5), 5)).toBe(1500);
    expect(image(morceauDe(m, 10), 10)).toBe(2500);
    expect(image(morceauDe(m, 20), 20)).toBe(3700);
  });
});

describe('séries en classes', () => {
  const classes = [[0, 10], [10, 20], [20, 30], [30, 40], [40, 50]];
  const eff = [6, 12, 10, 8, 4];
  it('effectifs cumulés, moyenne, classe modale, médiane, quartiles', () => {
    expect(cumulesCroissants(eff)).toEqual([6, 18, 28, 36, 40]);
    expect(cumulesDecroissants(eff)).toEqual([40, 34, 22, 12, 4]);
    expect(moyenneClasses(classes, eff)).toBe(23);
    expect(classesModales(classes, eff)).toEqual([[10, 20]]);
    expect(mediane(classes, eff).valeur).toBeCloseTo(22, 9);
    expect(quartile(classes, eff, 1).valeur).toBeCloseTo(10 + 40 / 12, 9);
    expect(quartile(classes, eff, 3).valeur).toBeCloseTo(32.5, 9);
    expect(medianeListe([5, 1, 3])).toBe(3);
    expect(medianeListe([4, 1, 3, 9])).toBe(3.5);
  });
  it('l’aire des rectangles suit l’effectif quand les amplitudes diffèrent', () => {
    expect(hauteurs([[0, 5], [5, 15]], [6, 8])).toEqual([6, 4]);
    expect(classesModales([[0, 5], [5, 15]], [6, 8])).toEqual([[0, 5]]);
  });
});

describe('scènes de géométrie de 3e', () => {
  it('Thalès : les trois rapports sont égaux, dans les deux configurations', () => {
    for (const M of [[3.5, 4], [6, 8]]) {
      const r = jouer('thales', {}, { M });
      expect(mesure(r, 'AM/AB')).toBe(mesure(r, 'AN/AC'));
      expect(mesure(r, 'AM/AB')).toBe(mesure(r, 'MN/BC'));
    }
    expect(jouer('thales', {}, { M: [6, 8] }).phrases.join(' ')).toMatch(/papillon/);
    expect(jouer('thales', { parallele: false }, { N: [6, 5] }).phrases.join(' ')).toMatch(/ne sont pas parallèles/);
  });

  it('angle inscrit : moitié de l’angle au centre, droit sur un diamètre', () => {
    expect(jouer('angle-inscrit', { diametre: true }).phrases.join(' ')).toMatch(/demi-cercle/);
    expect(jouer('angle-inscrit', { second: true }).phrases.join(' ')).toMatch(/même mesure/);
    expect(jouer('angle-inscrit', { second: true }, { N: [6, 0] }).phrases.join(' ')).toMatch(/supplémentaires/);
  });

  it('trigonométrie : cosinus et sinus s’échangent avec l’angle complémentaire', () => {
    const b = jouer('trigonometrie', { angle: 'B' });
    const c = jouer('trigonometrie', { angle: 'C' });
    expect(mesure(b, 'cos')).toBe(mesure(c, 'sin'));
    expect(mesure(b, 'sin')).toBe(mesure(c, 'cos'));
  });

  it('composées de symétries : translation double, rotation d’angle double, symétrie centrale', () => {
    const t = jouer('composees');
    expect(mesure(t, 'Écart des axes')).toBe('2,5 cm');
    expect(mesure(t, 'AA″')).toBe('5 cm');
    const s = jouer('composees', { axes: 'secants' });
    expect(mesure(s, 'Angle des axes')).toBe('45°');
    expect(mesure(s, 'Angle de la rotation')).toBe('90°');
    expect(mesure(s, 'IA')).toBe(mesure(s, 'IA″'));
    expect(jouer('composees', { axes: 'perpendiculaires' }).phrases[0]).toMatch(/symétrie de centre I/);
    const c = jouer('composees', { axes: 'centres' });
    expect(distance(c.p.P, c.p.R)).toBeCloseTo(Math.hypot(2.5, 1), 9);
  });

  it('repérage : vecteurs orthogonaux et colinéaires reconnus', () => {
    expect(jouer('repere-vecteurs', { mode: 'deux' }).phrases.join(' ')).toMatch(/orthogonaux/);
    expect(jouer('repere-vecteurs', { mode: 'deux' }, { C: [2, 1], D: [6, 4] }).phrases.join(' ')).toMatch(/colinéaires/);
  });
});

// Calculs des visualisations de 4e : identités remarquables, balance et équations,
// inéquations, statistique, géométrie 4e (centres du triangle, Pythagore, translation,
// rotation, polygones réguliers, cercle et droite, section d'une sphère).
import { describe, expect, it } from 'vitest';
import { IDENTITES, rectanglesIdentite, verifierIdentite } from '@/lib/maths/algebre';
import {
  appliquerBalance,
  balance,
  balanceResolue,
  conclusionLineaire,
  ecrireAffine,
  ecrireBalance,
  ecrireQuotient,
  massePlateau,
  operationsBalance,
  resoudreLineaire,
  solutionBalance,
} from '@/lib/maths/equations';
import { contient, ecrireSolutions, etapesInequation, intersection, notationIntervalle, resoudreAffine, solutionsSigne, verifie } from '@/lib/maths/inequations';
import { angles, depouiller, effectifTotal, effectifsCumules, frequences, modes, moyenne, secteurs } from '@/lib/maths/statistique';
import {
  angleAuCentre,
  angleInterieur,
  autreCote,
  centreCirconscrit,
  centreGravite,
  centreInscrit,
  hypotenuse,
  intersectionsDroiteCercle,
  longueurArc,
  orthocentre,
  polygoneRegulier,
  positionDroiteCercle,
  rayonInscrit,
  rayonSection,
  rotation,
  translation,
  vecteursEgaux,
  verifierPythagore,
} from '@/lib/maths/geometrie-4e';
import { distance, distancePointDroite, milieu, projete } from '@/lib/maths/geometrie';

const proche = (P, Q, eps = 1e-9) => Math.abs(P[0] - Q[0]) < eps && Math.abs(P[1] - Q[1]) < eps;
const aire = (r) => r.l * r.h;

describe('identités remarquables', () => {
  it('les deux membres sont égaux pour des valeurs quelconques', () => {
    for (const id of Object.keys(IDENTITES)) {
      for (const [a, b, c, d] of [
        [5, 2, 3, 4],
        [3.5, 1.5, 2, 0.5],
        [7, 3, 1, 6],
      ]) {
        const r = verifierIdentite(id, a, b, c, d);
        expect(r.egales, `${id} ${a} ${b}`).toBe(true);
      }
    }
    expect(verifierIdentite('carre-somme', 5, 2)).toMatchObject({ gauche: 49, droite: 49 });
    expect(verifierIdentite('carre-difference', 5, 2)).toMatchObject({ gauche: 9, droite: 9 });
    expect(verifierIdentite('somme-difference', 5, 2)).toMatchObject({ gauche: 21, droite: 21 });
    expect(verifierIdentite('double-distributivite', 5, 2, 3, 4)).toMatchObject({ gauche: 49, droite: 49 });
    expect(verifierIdentite('inconnue', 1, 1)).toBeNull();
  });

  it('les rectangles du dessin ont les bonnes aires', () => {
    const [a, b] = [5, 2];
    const somme = rectanglesIdentite('carre-somme', a, b);
    expect(somme.reduce((s, r) => s + aire(r), 0)).toBe((a + b) ** 2);
    const diff = rectanglesIdentite('carre-difference', a, b);
    // Le grand carré a² est fait de (a − b)², de deux bandes b(a − b) et du coin b² :
    // (a − b)² = a² − 2b(a − b) − b² = a² − 2ab + b².
    expect(diff.reduce((s, r) => s + aire(r), 0)).toBe(a * a);
    expect(aire(diff.find((r) => r.role === 'commun'))).toBe((a - b) ** 2);
    const sd = rectanglesIdentite('somme-difference', a, b);
    expect(sd.reduce((s, r) => s + aire(r), 0)).toBe(a * a);
    expect(sd.filter((r) => r.role !== 'moins').reduce((s, r) => s + aire(r), 0)).toBe(a * a - b * b);
    const dd = rectanglesIdentite('double-distributivite', a, b, 3, 4);
    expect(dd.reduce((s, r) => s + aire(r), 0)).toBe((a + b) * (3 + 4));
    expect(rectanglesIdentite('autre', 1, 1)).toEqual([]);
  });
});

describe('balance et équations', () => {
  it('écrit et résout l’équation de la balance', () => {
    const e = balance(3, 4, 1, 10);
    expect(ecrireBalance(e)).toBe('3x + 4 = x + 10');
    expect(solutionBalance(e)).toBe(3);
    expect(massePlateau(e.g, 3)).toBe(massePlateau(e.d, 3));
    expect(ecrireBalance(balance(0, 7, 2, 0))).toBe('7 = 2x');
    expect(solutionBalance(balance(2, 1, 2, 5))).toBeNull();
  });

  it('les opérations gardent la balance en équilibre jusqu’à x = 3', () => {
    let e = balance(3, 4, 1, 10);
    const sol = solutionBalance(e);
    e = appliquerBalance(e, { type: 'retirerX', n: 1 });
    expect(ecrireBalance(e)).toBe('2x + 4 = 10');
    e = appliquerBalance(e, { type: 'retirerU', n: 4 });
    expect(ecrireBalance(e)).toBe('2x = 6');
    expect(operationsBalance(e).map((o) => o.type)).toEqual(['partager']);
    e = appliquerBalance(e, { type: 'partager', n: 2 });
    expect(ecrireBalance(e)).toBe('x = 3');
    expect(balanceResolue(e)).toBe(true);
    expect(solutionBalance(e)).toBe(sol);
  });

  it('refuse les opérations impossibles', () => {
    const e = balance(2, 0, 0, 5);
    expect(appliquerBalance(e, { type: 'partager', n: 2 })).toBeNull();
    expect(appliquerBalance(e, { type: 'retirerX', n: 1 })).toBeNull();
    expect(appliquerBalance(e, { type: 'retirerU', n: 1 })).toBeNull();
    expect(operationsBalance(e)).toEqual([]);
    expect(appliquerBalance(e, { type: 'autre', n: 1 })).toBeNull();
  });

  it('résout ax + b = cx + d', () => {
    expect(resoudreLineaire(5, -3, 2, 9)).toEqual({ type: 'unique', x: 4 });
    expect(resoudreLineaire(2, 1, 2, 1)).toEqual({ type: 'tous' });
    expect(resoudreLineaire(2, 1, 2, 4)).toEqual({ type: 'aucune' });
    expect(resoudreLineaire(-4, 0, 0, 6)).toEqual({ type: 'unique', x: -1.5 });
    expect(conclusionLineaire({ type: 'unique', x: -1.5 })).toBe('La solution est −1,5.');
    expect(conclusionLineaire({ type: 'aucune' })).toMatch(/pas de solution/);
  });
});

describe('écritures exactes', () => {
  it('quotients et expressions affines', () => {
    expect(ecrireQuotient(6, -4)).toBe('−1,5');
    expect(ecrireQuotient(7, 3)).toBe('7/3');
    expect(ecrireQuotient(-14, 6)).toBe('−7/3');
    expect(ecrireQuotient(8, 4)).toBe('2');
    expect(ecrireQuotient(1, 0)).toBe('—');
    expect(ecrireAffine(2, 1)).toBe('2x + 1');
    expect(ecrireAffine(-1, -4)).toBe('−x − 4');
    expect(ecrireAffine(0, 5)).toBe('5');
    expect(ecrireAffine(1, 0)).toBe('x');
    expect(ecrireAffine(-3, 0)).toBe('−3x');
  });
});

describe('inéquations', () => {
  it('étapes de résolution de ax + b signe cx + d', () => {
    const r = etapesInequation(-3, 5, '>=', 4, -1);
    expect(r.etapes.map((e) => e.texte)).toEqual(['−3x + 5 ≥ 4x − 1', '−7x + 5 ≥ −1', '−7x ≥ −6', 'x ≤ 6/7']);
    expect(r.change).toBe(true);
    expect(contient(r.solutions, 0)).toBe(true);
    expect(contient(r.solutions, 1)).toBe(false);
    const s = etapesInequation(2, 1, '<', 0, 7);
    expect(s.etapes.map((e) => e.texte)).toEqual(['2x + 1 < 7', '2x < 6', 'x < 3']);
    expect(etapesInequation(3, 3, '<=', 3, 3).solutions).toMatchObject({ min: -Infinity, max: Infinity });
    const sans = etapesInequation(4, -9, '>', 4, 0);
    expect(sans.solutions).toBeNull();
    expect(sans.etapes.map((e) => e.texte)).toEqual(['4x − 9 > 4x', '−9 > 0']);
  });

  it('ensembles de solutions et appartenance', () => {
    const i = solutionsSigne('<=', 3);
    expect(contient(i, 3)).toBe(true);
    expect(contient(i, 3.01)).toBe(false);
    expect(verifie(-10, '>', -2)).toBe(false);
    expect(verifie(0, '>=', 0)).toBe(true);
    expect(ecrireSolutions(solutionsSigne('>', -2))).toBe('x > −2');
    expect(notationIntervalle(solutionsSigne('<', 4))).toBe(']−∞ ; 4[');
  });

  it('change le sens quand on divise par un nombre négatif', () => {
    expect(resoudreAffine(2, 1, '<', 7)).toEqual({ signe: '<', borne: 3 });
    expect(resoudreAffine(-3, 2, '<=', 11)).toEqual({ signe: '>=', borne: -3 });
    expect(resoudreAffine(0, 2, '<', 5)).toEqual({ toujours: true });
    expect(resoudreAffine(0, 2, '>', 5)).toEqual({ toujours: false });
  });

  it('système de deux inéquations : intersection', () => {
    const s = intersection(solutionsSigne('>', -2), solutionsSigne('<=', 3));
    expect(ecrireSolutions(s)).toBe('−2 < x ≤ 3');
    expect(notationIntervalle(s)).toBe(']−2 ; 3]');
    expect(intersection(solutionsSigne('<', 1), solutionsSigne('>', 4))).toBeNull();
    expect(intersection(solutionsSigne('<', 1), solutionsSigne('>=', 1))).toBeNull();
    expect(ecrireSolutions(intersection(solutionsSigne('<=', 1), solutionsSigne('>=', 1)))).toBe('x = 1');
    expect(ecrireSolutions(null)).toBe('aucune solution');
  });
});

describe('statistique', () => {
  const notes = [12, 8, 15, 12, 10, 8, 12, 15, 10, 12];

  it('dépouille, fréquences, cumuls, mode et moyenne', () => {
    const { modalites, effectifs } = depouiller(notes);
    expect(modalites).toEqual([8, 10, 12, 15]);
    expect(effectifs).toEqual([2, 2, 4, 2]);
    expect(effectifTotal(effectifs)).toBe(10);
    expect(frequences(effectifs)).toEqual([20, 20, 40, 20]);
    expect(effectifsCumules(effectifs)).toEqual([2, 4, 8, 10]);
    expect(modes(modalites, effectifs)).toEqual([12]);
    expect(moyenne(modalites, effectifs)).toBe(11.4);
    expect(depouiller(['mangue', 'banane', 'mangue']).modalites).toEqual(['banane', 'mangue']);
  });

  it('diagramme circulaire : 360 × n ÷ N', () => {
    expect(angles([2, 2, 4, 2])).toEqual([72, 72, 144, 72]);
    const s = secteurs([1, 1, 2]);
    expect(s[2]).toEqual({ debut: 180, fin: 360 });
    expect(frequences([1, 2])).toEqual([33.3, 66.7]);
    expect(Number.isNaN(moyenne([], []))).toBe(true);
    expect(modes(['a'], [0])).toEqual([]);
  });
});

describe('géométrie 4e', () => {
  const A = [1, 1];
  const B = [7, 2];
  const C = [3, 6];

  it('les médiatrices, hauteurs, médianes et bissectrices sont concourantes', () => {
    const O = centreCirconscrit(A, B, C);
    expect(distance(O, A)).toBeCloseTo(distance(O, B), 9);
    expect(distance(O, A)).toBeCloseTo(distance(O, C), 9);
    const H = orthocentre(A, B, C);
    // (AH) ⊥ (BC) et (BH) ⊥ (AC)
    expect((H[0] - A[0]) * (C[0] - B[0]) + (H[1] - A[1]) * (C[1] - B[1])).toBeCloseTo(0, 9);
    expect((H[0] - B[0]) * (C[0] - A[0]) + (H[1] - B[1]) * (C[1] - A[1])).toBeCloseTo(0, 9);
    const G = centreGravite(A, B, C);
    const Ap = milieu(B, C);
    expect(distance(A, G)).toBeCloseTo((2 / 3) * distance(A, Ap), 9);
    const I = centreInscrit(A, B, C);
    const r = rayonInscrit(A, B, C);
    for (const [P, Q] of [
      [A, B],
      [B, C],
      [C, A],
    ])
      expect(distancePointDroite(I, P, Q)).toBeCloseTo(r, 9);
    // Droite d'Euler : O, G, H alignés et OH = 3 OG.
    expect(distance(O, H)).toBeCloseTo(3 * distance(O, G), 9);
    expect(centreCirconscrit([0, 0], [1, 1], [2, 2])).toBeNull();
    expect(orthocentre([0, 0], [1, 1], [2, 2])).toBeNull();
    expect(centreInscrit([0, 0], [1, 1], [2, 2])).toBeNull();
  });

  it('triangle rectangle : Pythagore et sa réciproque', () => {
    expect(verifierPythagore(3, 4, 5).rectangle).toBe(true);
    expect(verifierPythagore(5, 12, 13)).toMatchObject({ grand: 13, carreGrand: 169, sommeCarres: 169, rectangle: true });
    expect(verifierPythagore(4, 5, 6).rectangle).toBe(false);
    expect(verifierPythagore(1.5, 2, 2.5).rectangle).toBe(true);
    expect(hypotenuse(6, 8)).toBe(10);
    expect(autreCote(13, 5)).toBe(12);
    expect(autreCote(3, 5)).toBeNull();
    // Le centre du cercle circonscrit à un triangle rectangle est le milieu de l'hypoténuse.
    expect(proche(centreCirconscrit([0, 0], [4, 0], [0, 3]), [2, 1.5])).toBe(true);
  });

  it('translation, vecteurs égaux et parallélogramme', () => {
    const M = [2, 5];
    const Mp = translation(M, A, B);
    expect(Mp).toEqual([8, 6]);
    expect(vecteursEgaux(A, B, M, Mp)).toBe(true);
    // ABM′M est un parallélogramme : [AM′] et [BM] ont le même milieu.
    expect(proche(milieu(A, Mp), milieu(B, M))).toBe(true);
  });

  it('rotation et polygones réguliers', () => {
    const O = [6, 4];
    expect(proche(rotation([8, 4], O, 90), [6, 6])).toBe(true);
    expect(proche(rotation([8, 4], O, -90), [6, 2])).toBe(true);
    expect(distance(rotation(A, O, 37), O)).toBeCloseTo(distance(A, O), 9);
    const hexa = polygoneRegulier(O, [8, 4], 6);
    expect(hexa).toHaveLength(6);
    expect(distance(hexa[0], hexa[1])).toBeCloseTo(2, 9);
    expect(angleAuCentre(6)).toBe(60);
    expect(angleInterieur(5)).toBe(108);
    expect(longueurArc(3, 60)).toBeCloseTo(Math.PI, 9);
  });

  it('droite et cercle : la position dépend de la distance du centre à la droite', () => {
    const O = [6, 4];
    expect(positionDroiteCercle([0, 6], [12, 6], O, 2)).toBe('tangente');
    expect(positionDroiteCercle([0, 5], [12, 5], O, 2)).toBe('secante');
    expect(positionDroiteCercle([0, 7], [12, 7], O, 2)).toBe('exterieure');
    expect(intersectionsDroiteCercle([0, 4], [12, 4], O, 2)).toEqual([
      [4, 4],
      [8, 4],
    ]);
    expect(intersectionsDroiteCercle([0, 6], [12, 6], O, 2)).toHaveLength(1);
    expect(intersectionsDroiteCercle([0, 7], [12, 7], O, 2)).toEqual([]);
    expect(proche(projete(O, [0, 6], [12, 6]), [6, 6])).toBe(true);
  });

  it('section d’une sphère par un plan', () => {
    expect(rayonSection(15, 12)).toBe(9);
    expect(rayonSection(5, 5)).toBe(0);
    expect(rayonSection(5, 6)).toBeNull();
  });
});

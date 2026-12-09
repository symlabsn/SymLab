// Calculs de la planche de géométrie (6e) : distances, angles, droites, symétrie, natures, aires.
import { describe, expect, it } from 'vitest';
import {
  accrocherPoint, airePolygone, aireAlgebrique, alignes, angleDroites, angleSommet, appartientDemiDroite, appartientDroite,
  appartientSegment, bissectrice, clipperDemiDroite, clipperDroite, codageLongueurs, direction, distance, distancePointDroite,
  egalite, enMots, ecrirePoint, etiquetteMesure, intersectionDroites, milieu, natureAngle, natureQuadrilatere, natureTriangle,
  perimetre, positionCercle, positionDroites, projete, segmentsSecants, sontParalleles, sontPerpendiculaires, symetrique,
} from '@/lib/maths/geometrie';

const proche = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

describe('Distances, milieux et angles', () => {
  it('mesure le triangle rectangle 3-4-5', () => {
    const A = [0, 0];
    const B = [4, 0];
    const C = [0, 3];
    expect(distance(A, B)).toBe(4);
    expect(distance(A, C)).toBe(3);
    expect(distance(B, C)).toBe(5);
    expect(milieu(B, C)).toEqual([2, 1.5]);
    expect(angleSommet(B, A, C)).toBeCloseTo(90, 9);
    expect(angleSommet(A, B, C)).toBeCloseTo(36.8699, 3);
    expect(angleSommet(A, C, B)).toBeCloseTo(53.1301, 3);
    expect(angleSommet(B, A, C) + angleSommet(A, B, C) + angleSommet(A, C, B)).toBeCloseTo(180, 9);
    expect(perimetre([A, B, C])).toBe(12);
  });

  it('mesure les angles d’un triangle équilatéral et d’un triangle isocèle', () => {
    const A = [0, 0];
    const B = [2, 0];
    const C = [1, Math.sqrt(3)];
    for (const [P, O, Q] of [[B, A, C], [A, B, C], [A, C, B]]) expect(angleSommet(P, O, Q)).toBeCloseTo(60, 9);
    // Isocèle en D : les angles à la base [AB] sont égaux.
    const D = [1, 3];
    expect(angleSommet(B, A, D)).toBeCloseTo(angleSommet(A, B, D), 9);
    expect(distance(A, D)).toBeCloseTo(distance(B, D), 12);
  });

  it('donne la direction d’une demi-droite et la nature d’un angle', () => {
    expect(direction([0, 0], [1, 0])).toBe(0);
    expect(direction([0, 0], [0, 1])).toBe(90);
    expect(direction([0, 0], [0, -1])).toBe(270);
    expect(natureAngle(0)).toBe('nul');
    expect(natureAngle(47)).toBe('aigu');
    expect(natureAngle(90.3)).toBe('droit');
    expect(natureAngle(120)).toBe('obtus');
    expect(natureAngle(179.8)).toBe('plat');
    expect(angleSommet([1, 0], [0, 0], [-3, 0])).toBe(180);
    expect(Number.isNaN(angleSommet([0, 0], [0, 0], [1, 1]))).toBe(true);
  });

  it('trace la bissectrice d’un angle', () => {
    const b = bissectrice([4, 0], [0, 0], [0, 4]);
    expect(b[0]).toBeCloseTo(Math.SQRT1_2, 12);
    expect(b[1]).toBeCloseTo(Math.SQRT1_2, 12);
    // Angle plat : la bissectrice est perpendiculaire aux côtés.
    const p = bissectrice([3, 0], [0, 0], [-2, 0]);
    expect(p[0]).toBeCloseTo(0, 12);
    expect(Math.abs(p[1])).toBeCloseTo(1, 12);
  });
});

describe('Droites, segments, demi-droites', () => {
  it('teste l’alignement avec tolérance', () => {
    expect(alignes([0, 0], [2, 1], [4, 2])).toBe(true);
    expect(alignes([2, 2], [6, 4], [10, 6])).toBe(true);
    expect(alignes([0, 0], [2, 1], [4, 2.5])).toBe(false);
    expect(alignes([0, 0], [4, 0], [2, 0.04])).toBe(true);
    expect(alignes([0, 0], [4, 0], [2, 0.04], 1e-9)).toBe(false);
    expect(alignes([1, 1], [1, 1], [5, 3])).toBe(true);
  });

  it('dit si un point appartient à une droite, un segment, une demi-droite', () => {
    const A = [2, 2];
    const B = [6, 4];
    expect(appartientDroite([10, 6], A, B)).toBe(true);
    expect(appartientSegment([10, 6], A, B)).toBe(false);
    expect(appartientSegment([4, 3], A, B)).toBe(true);
    expect(appartientDemiDroite([10, 6], A, B)).toBe(true);
    expect(appartientDemiDroite([0, 1], A, B)).toBe(false);
    expect(appartientDroite([0, 1], A, B)).toBe(true);
    expect(appartientDroite([5, 5], A, B)).toBe(false);
    expect(distancePointDroite([0, 5], [0, 0], [4, 0])).toBe(5);
  });

  it('projette orthogonalement sur une droite', () => {
    expect(projete([3, 5], [0, 0], [6, 0])).toEqual([3, 0]);
    const H = projete([5, 6], [2, 2], [10, 4]);
    expect(appartientDroite(H, [2, 2], [10, 4], 1e-9)).toBe(true);
    expect(sontPerpendiculaires([5, 6], H, [2, 2], [10, 4], 1e-9)).toBe(true);
  });

  it('détecte les droites parallèles, perpendiculaires et sécantes', () => {
    expect(sontParalleles([1, 2], [7, 3], [2, 5], [8, 6])).toBe(true);
    expect(sontPerpendiculaires([0, 0], [4, 2], [1, 1], [0, 3])).toBe(true);
    expect(sontParalleles([0, 0], [4, 2], [1, 1], [0, 3])).toBe(false);
    expect(angleDroites([0, 0], [1, 0], [0, 0], [1, 1])).toBeCloseTo(45, 9);
    expect(angleDroites([0, 0], [1, 0], [0, 0], [-1, 1])).toBeCloseTo(45, 9);
    expect(positionDroites([1, 2], [7, 3], [2, 5], [8, 6]).relation).toBe('paralleles');
    expect(positionDroites([0, 0], [2, 1], [4, 2], [6, 3]).relation).toBe('confondues');
    const p = positionDroites([0, 0], [4, 2], [1, 1], [0, 3]);
    expect(p.relation).toBe('perpendiculaires');
    expect(p.intersection[0]).toBeCloseTo(1.2, 9);
    expect(p.intersection[1]).toBeCloseTo(0.6, 9);
    const s = positionDroites([1, 2], [9, 4], [3, 7], [9, 5]);
    expect(s.relation).toBe('secantes');
    expect(s.angle).toBeCloseTo(32.47, 2);
    expect(intersectionDroites([0, 0], [1, 0], [0, 1], [1, 1])).toBeNull();
  });

  it('coupe une droite et une demi-droite au bord de la planche', () => {
    expect(clipperDroite([2, 2], [6, 2])).toEqual([[0, 2], [12, 2]]);
    const d = clipperDroite([2, 2], [6, 4]);
    expect(d[0]).toEqual([0, 1]);
    expect(d[1]).toEqual([12, 7]);
    const r = clipperDemiDroite([2, 2], [6, 4]);
    expect(r[0]).toEqual([2, 2]);
    expect(r[1]).toEqual([12, 7]);
    expect(clipperDroite([1, 1], [1, 1])).toBeNull();
  });

  it('détecte deux segments qui se croisent', () => {
    expect(segmentsSecants([0, 0], [4, 4], [4, 0], [0, 4])).toBe(true);
    expect(segmentsSecants([0, 0], [4, 0], [0, 1], [4, 1])).toBe(false);
  });
});

describe('Symétrie orthogonale', () => {
  const axe = [[6, 1], [6, 7]];
  const oblique = [[1, 1], [9, 5]];

  it('calcule le symétrique par rapport à un axe vertical', () => {
    expect(symetrique([2, 2], ...axe)).toEqual([10, 2]);
    expect(symetrique([6, 3], ...axe)).toEqual([6, 3]);
  });

  it('l’axe est la médiatrice de [AA′]', () => {
    for (const M of [[2, 2], [4.5, 6], [0, 8], [11, 0.5]]) {
      const M2 = symetrique(M, ...oblique);
      expect(distancePointDroite(milieu(M, M2), ...oblique)).toBeCloseTo(0, 9);
      expect(sontPerpendiculaires(M, M2, ...oblique, 1e-7)).toBe(true);
      // Chaque point de l'axe est à égale distance de M et de M′.
      for (const P of oblique) expect(distance(P, M)).toBeCloseTo(distance(P, M2), 9);
      // Le symétrique du symétrique est le point de départ.
      const retour = symetrique(M2, ...oblique);
      expect(retour[0]).toBeCloseTo(M[0], 9);
      expect(retour[1]).toBeCloseTo(M[1], 9);
    }
  });

  it('conserve les longueurs, les angles et les aires', () => {
    const tri = [[2, 2], [4.5, 6], [5, 3]];
    const image = tri.map((M) => symetrique(M, ...oblique));
    for (let i = 0; i < 3; i += 1) {
      expect(distance(image[i], image[(i + 1) % 3])).toBeCloseTo(distance(tri[i], tri[(i + 1) % 3]), 9);
    }
    expect(angleSommet(image[1], image[0], image[2])).toBeCloseTo(angleSommet(tri[1], tri[0], tri[2]), 9);
    expect(airePolygone(image)).toBeCloseTo(airePolygone(tri), 9);
    // L'orientation est retournée.
    expect(Math.sign(aireAlgebrique(image))).toBe(-Math.sign(aireAlgebrique(tri)));
  });
});

describe('Natures des triangles', () => {
  it('reconnaît le triangle rectangle 3-4-5', () => {
    const n = natureTriangle([0, 0], [4, 0], [0, 3]);
    expect(n).toMatchObject({ type: 'rectangle', sommet: 'A', libelle: 'rectangle en A', exacte: true });
    expect(natureTriangle([4, 0], [0, 3], [0, 0]).sommet).toBe('C');
  });

  it('reconnaît un triangle équilatéral dessiné sur la grille, à la précision du dessin', () => {
    const n = natureTriangle([0, 0], [4, 0], [2, 3.5]);
    expect(n.type).toBe('equilateral');
    expect(n.exacte).toBe(false);
    expect(natureTriangle([0, 0], [2, 0], [1, Math.sqrt(3)]).type).toBe('equilateral');
  });

  it('reconnaît les triangles isocèles, rectangles isocèles et quelconques', () => {
    expect(natureTriangle([0, 0], [4, 0], [2, 3])).toMatchObject({ type: 'isocele', sommet: 'C', libelle: 'isocèle en C', exacte: true });
    expect(natureTriangle([3, 4], [0, 0], [6, 0])).toMatchObject({ type: 'isocele', sommet: 'A' });
    expect(natureTriangle([3, 3], [0, 0], [6, 0])).toMatchObject({ type: 'rectangle-isocele', sommet: 'A' });
    expect(natureTriangle([0, 0], [3, 0], [0, 3])).toMatchObject({ type: 'rectangle-isocele', sommet: 'A', libelle: 'rectangle isocèle en A' });
    expect(natureTriangle([2, 1.5], [9, 1.5], [4, 6]).type).toBe('quelconque');
    expect(natureTriangle([0, 0], [2, 1], [4, 2]).type).toBe('aplati');
    expect(natureTriangle([0, 0], [4, 0], [0, 3], { noms: 'RST' }).libelle).toBe('rectangle en R');
  });

  it('accepte un angle droit à 0,5° près, mais pas au-delà', () => {
    // (24 ; 1) et (−1 ; 23) en demi-centimètres : angle de 90,1°.
    const presque = natureTriangle([0, 0], [12, 0.5], [-0.5, 11.5]);
    expect(presque).toMatchObject({ type: 'rectangle', sommet: 'A', exacte: false });
    expect(natureTriangle([0, 0], [6, 0], [0.5, 4]).type).not.toBe('rectangle');
  });
});

describe('Natures des quadrilatères', () => {
  const nature = (...p) => natureQuadrilatere(...p).type;
  it('reconnaît carré, rectangle, losange, parallélogramme, trapèze et quelconque', () => {
    expect(nature([0, 0], [4, 0], [4, 4], [0, 4])).toBe('carre');
    expect(nature([1, 1], [4, 2], [3, 5], [0, 4])).toBe('carre');
    expect(nature([0, 0], [6, 0], [6, 3], [0, 3])).toBe('rectangle');
    expect(nature([0, 0], [4, 2], [8, 0], [4, -2])).toBe('losange');
    expect(nature([0, 0], [5, 0], [7, 3], [2, 3])).toBe('parallelogramme');
    expect(nature([0, 0], [6, 0], [4, 3], [1, 3])).toBe('trapeze');
    expect(nature([0, 0], [5, 1], [6, 5], [1, 3])).toBe('quelconque');
  });

  it('signale un quadrilatère croisé ou aplati', () => {
    expect(nature([0, 0], [4, 4], [4, 0], [0, 4])).toBe('croise');
    expect(nature([0, 0], [2, 0], [4, 0], [2, 3])).toBe('aplati');
  });

  it('indique les côtés parallèles et l’exactitude', () => {
    const t = natureQuadrilatere([0, 0], [6, 0], [4, 3], [1, 3]);
    expect(t.paralleles).toEqual([['AB', 'CD']]);
    expect(t.exacte).toBe(true);
    expect(natureQuadrilatere([0, 0], [5, 0], [7, 3], [2, 3]).paralleles).toHaveLength(2);
    expect(natureQuadrilatere([0, 0], [4, 0], [4, 4], [0, 4]).libelle).toBe('carré');
  });
});

describe('Aires, périmètres et cercle', () => {
  it('calcule l’aire d’un polygone par la formule du lacet', () => {
    expect(airePolygone([[0, 0], [6, 0], [6, 3], [0, 3]])).toBe(18);
    expect(airePolygone([[0, 3], [6, 3], [6, 0], [0, 0]])).toBe(18);
    expect(airePolygone([[0, 0], [4, 0], [0, 3]])).toBe(6);
    expect(airePolygone([[2, 1], [8.5, 1], [8.5, 5.5], [2, 5.5]])).toBe(29.25);
    expect(airePolygone([[0, 0], [5, 0], [7, 3], [2, 3]])).toBe(15);
    expect(perimetre([[0, 0], [6, 0], [6, 3], [0, 3]])).toBe(18);
  });

  it('situe un point par rapport à un cercle', () => {
    const O = [0, 0];
    expect(positionCercle([3, 4], O, 5)).toBe('sur');
    expect(positionCercle([3, 4.04], O, 5)).toBe('sur');
    expect(positionCercle([1, 1], O, 5)).toBe('interieur');
    expect(positionCercle([6, 0], O, 5)).toBe('exterieur');
    expect(positionCercle([1.8, 2.4], O, 3)).toBe('sur');
  });
});

describe('Grille et écriture des mesures', () => {
  it('accroche les points tous les 0,5 cm sur la planche', () => {
    expect(accrocherPoint([3.26, 2.74])).toEqual([3.5, 2.5]);
    expect(accrocherPoint([-1, 9])).toEqual([0, 8]);
    expect(accrocherPoint([12.4, 0.2])).toEqual([12, 0]);
  });

  it('code les longueurs égales', () => {
    expect(codageLongueurs([4, 4, 5])).toEqual([1, 1, 0]);
    expect(codageLongueurs([3, 5, 3, 5])).toEqual([1, 2, 1, 2]);
    expect(codageLongueurs([4, 4.03, 4])).toEqual([1, 1, 1]);
    expect(codageLongueurs([1, 2, 3])).toEqual([0, 0, 0]);
  });

  it('écrit les mesures au millimètre et au degré, avec « environ » si l’arrondi change la valeur', () => {
    expect(egalite('AB', 5)).toBe('AB = 5 cm');
    expect(egalite('AB', Math.hypot(2, 5))).toBe('AB ≈ 5,4 cm');
    expect(egalite('AB', 5.3)).toBe('AB = 5,3 cm');
    expect(etiquetteMesure(angleSommet([1, 0], [0, 0], [1, 1]), 'deg')).toBe('45°');
    expect(etiquetteMesure(angleSommet([4, 0], [0, 0], [4, 4.5]), 'deg')).toBe('≈ 48°');
    expect(enMots(Math.hypot(1, 1))).toBe('environ 1,4 cm');
    expect(enMots(12, 'cm2')).toBe('12 cm²');
    expect(enMots(14.625, 'cm2')).toBe('14,625 cm²');
    expect(ecrirePoint('A', [3, 2])).toBe('A(3 ; 2)');
    expect(ecrirePoint('N', [5.26, -1])).toBe('N(5,3 ; −1)');
  });
});

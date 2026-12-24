import { describe, expect, it } from 'vitest';
import { DIAGONALE, DROITES, PLANS, R, angleMat, bouts, commun, couper, espaceDepart, intersection, juger, orthogonales, placerCouteau, plansParalleles, preuve, rayonSection, relation, repondre } from '../../src/lab-engine/models/espace/modele';
import { jouer } from './outils-4e';

describe('modèle géométrie dans l’espace', () => {
  it('positions de droites : exemples du cours et cohérence', () => {
    expect(relation('AB', 'BC')).toBe('secantes');
    expect(relation('AB', 'EF')).toBe('paralleles');
    expect(relation('AB', 'CG')).toBe('non-coplanaires');
    expect(orthogonales('AB', 'CG')).toBe(true);
    expect(orthogonales('BD', 'BG')).toBe(false);
    for (const x of DROITES) for (const y of DROITES) {
      if (x === y) continue;
      expect(relation(x, y)).toBe(relation(y, x));
      // Dans l'abri, deux droites sont sécantes si et seulement si elles partagent un sommet.
      expect(relation(x, y) === 'secantes').toBe(commun(x, y) !== null);
    }
    const bonnes = DROITES.filter((d) => d !== 'BD' && relation('BD', d) === 'non-coplanaires' && orthogonales('BD', d));
    expect(bonnes).toEqual(['AE', 'CG']);
  });
  it('plans : parallèles ou sécants suivant une arête ou une diagonale', () => {
    expect(plansParalleles('ABC', 'EFG')).toBe(true);
    expect(plansParalleles('ABF', 'DCG')).toBe(true);
    for (const [p] of PLANS) for (const [q] of PLANS) if (p !== q && !plansParalleles(p, q) && !(p === 'BDH' || q === 'BDH')) expect(intersection(p, q)).toHaveLength(2);
    expect(intersection('ABC', 'BDH')).toBe('BD');
  });
  it('mât : 90° dans une direction ne suffit pas', () => {
    expect(angleMat(0, 8, 0)).toBe(90);
    expect(angleMat(0, 8, 90)).toBe(82);
    expect(preuve([{ dir: 0, angle: 90 }, { dir: 180, angle: 90 }])).toBe(false);
    for (let d = 0; d < 360; d += 15) expect(angleMat(0, 0, d)).toBe(90);
  });
  it('section de la sphère et diagonale du pavé', () => {
    expect(rayonSection(9)).toBe(12);
    expect(rayonSection(12)).toBe(9);
    expect(rayonSection(0)).toBe(R);
    expect(rayonSection(15)).toBe(0);
    expect(DIAGONALE).toBeCloseTo(7, 9);
    expect(couper(placerCouteau(espaceDepart('tranche'), 12)).verdict!.juste).toBe(true);
    expect(couper(placerCouteau(espaceDepart('pasteque'), 15)).coupee).toBe(false);
    expect(repondre(espaceDepart('pasteque'), 6).verdict!.juste).toBe(false);
    expect(juger(espaceDepart('faces'), 'secantes').verdict!.juste).toBe(true);
    expect(bouts('AG')[1][2]).toBe(2);
  });
});

describe('atelier geometrie-espace-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('geometrie-espace-4e');
    j.voirTout();
    j.a.poste('droites');
    j.a.juger('paralleles');
    expect(j.message()).toContain('point commun');
    j.a.juger('secantes');
    expect(j.message()).toContain('se coupent en B');
    j.a.choisirDroite('AB');
    j.a.choisirDroite('EF');
    expect(j.m().d1).toBe('BC');
    j.a.juger('secantes');
    expect(j.message()).toContain('l’une passe derrière');
    j.a.juger('non-coplanaires');
    j.a.regler('d1', 'AB');
    j.a.juger('paralleles');
    j.affichage();
    j.a.poste('faces');
    j.a.juger('paralleles');
    expect(j.message()).toContain('(BC)');
    j.a.juger('secantes');
    j.a.regler('p2', 'EFG');
    j.a.juger('paralleles');
    expect(j.message()).toContain('même droite');
    j.affichage();
    j.a.poste('mat');
    j.a.mesurerAngle();
    expect(j.message()).toContain('ne suffit pas');
    j.a.tourner(90);
    j.a.mesurerAngle();
    expect(j.message()).toContain('82°');
    j.a.incliner('iy', 0);
    j.a.mesurerAngle();
    j.a.tourner(30);
    j.a.mesurerAngle();
    expect(j.message()).toContain('perpendiculaire au plan');
    j.mesurer();
    j.affichage();
    j.a.poste('pasteque');
    j.a.couper();
    j.a.transparence();
    j.a.repondre('17,5');
    expect(j.message()).toContain('hypoténuse');
    j.a.repondre('12');
    j.a.couteau(12);
    j.a.repondre('9');
    j.mesurer();
    j.affichage();
    expect(j.reste()).toEqual([]);
  });
  it('défis', async () => {
    const j = await jouer('geometrie-espace-4e');
    let juge = j.defi('orthogonale');
    j.a.juger('orthogonale');
    expect(j.message()).toContain('coplanaires');
    j.a.choisirDroite('EF');
    j.a.juger('orthogonale');
    expect(j.message()).toContain('n’est pas orthogonale');
    j.a.choisirDroite('CG');
    j.a.juger('orthogonale');
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('diagonale');
    j.a.repondre('11');
    expect(j.message()).toContain('deux fois');
    j.a.repondre('7');
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('tranche');
    j.a.couper();
    expect(j.message()).toContain('Éloigne');
    j.a.couteau(12);
    j.a.couper();
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
  });
});

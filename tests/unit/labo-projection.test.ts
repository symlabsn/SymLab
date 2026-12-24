import { describe, expect, it } from 'vitest';
import { dist, pt } from '../../src/lab-engine/models/commun/plan';
import { MUR, ZONE_P, angleH, boutB, bouts, centre, deplacer, lanterne, longueurOmbre, perpendiculaire, piedLampe, pointH, projectionDepart, repondre, surRampe, verifier } from '../../src/lab-engine/models/projection/modele';
import { jouer } from './outils-4e';

describe('modèle projection orthogonale', () => {
  it('pied de la perpendiculaire : angle droit et plus courte distance', () => {
    const m = projectionDepart('point');
    const t = piedLampe(m);
    const n = deplacer(m, 'H', surRampe(t + 0.05).x, surRampe(t + 0.05).y);
    expect(perpendiculaire(n)).toBe(true);
    expect(angleH(n)).toBeCloseTo(90, 6);
    const d = dist(n.m, pointH(n));
    for (const k of [-1, -0.3, 0.3, 1]) expect(dist(n.m, surRampe(t + k))).toBeGreaterThan(d);
    expect(deplacer(m, 'M', 4, 0.5).m.y).toBeGreaterThan(surRampe(((4 + 5.5) * 13) / 12).y);
  });
  it('échelle : longueur gardée, aimants à 0° et 90°, toujours dans la zone', () => {
    let m = projectionDepart('segment');
    for (const [x, y] of [[-3, 9], [5, 2.05], [-9, 0], [0, -4], [1, 5]]) {
      m = deplacer(m, 'B', x, y);
      expect(dist(m.a, boutB(m))).toBeCloseTo(5, 9);
      for (const p of bouts(m)) {
        expect(p.x).toBeGreaterThanOrEqual(ZONE_P[0] - 1e-9);
        expect(p.y).toBeGreaterThanOrEqual(ZONE_P[1] - 1e-9);
        expect(p.y).toBeLessThanOrEqual(ZONE_P[3] + 1e-9);
      }
    }
    m = deplacer(projectionDepart('segment'), 'B', -3, 9);
    expect(m.angle).toBe(90);
    expect(longueurOmbre(m)).toBe(0);
  });
  it('le milieu se projette au milieu, le quart au quart', () => {
    for (const angle of [0, 17, 40, 73]) {
      const m = projectionDepart('milieu', { angle });
      expect(centre(m).x - m.a.x).toBeCloseTo(boutB(m).x - centre(m).x, 9);
      const q = projectionDepart('quart', { angle });
      expect(lanterne(q).x - q.a.x).toBeCloseTo((boutB(q).x - q.a.x) / 4, 9);
    }
  });
  it('coordonnées du milieu', () => {
    expect(repondre(projectionDepart('repere'), -1, 2.5).verdict!.juste).toBe(true);
    expect(repondre(projectionDepart('repere'), 2.5, -1).verdict!.juste).toBe(false);
    const b = pt(2 * MUR.symetrique.m.x - MUR.symetrique.a.x, 2 * MUR.symetrique.m.y - MUR.symetrique.a.y);
    expect(verifier(deplacer(projectionDepart('symetrique'), 'B', b.x, b.y)).verdict!.juste).toBe(true);
  });
});

describe('atelier projection-orthogonale-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('projection-orthogonale-4e');
    j.voirTout();
    j.a.poste('point');
    j.a.verifier();
    expect(j.message()).toContain('fil à plomb');
    const h = surRampe(piedLampe(j.m()));
    j.a.deplacer('H', h.x, h.y);
    j.a.verifier();
    expect(j.message()).toContain('plus courte distance');
    j.mesurer();
    j.affichage();
    j.a.poste('segment');
    j.a.verifier();
    j.a.heure('matin');
    j.a.verifier();
    expect(j.message()).toContain('Reviens à midi');
    j.a.heure('midi');
    j.a.deplacer('B', 4, j.m().a.y);
    j.a.verifier();
    expect(j.message()).toContain('garde la longueur');
    j.a.deplacer('B', j.m().a.x, 9);
    j.a.verifier();
    expect(j.message()).toContain('trois cas');
    j.affichage();
    j.a.poste('milieu');
    j.a.verifier();
    expect(j.message()).toContain('Descends');
    j.a.deplacer('I′', centre(j.m()).x, 0);
    j.a.verifier();
    j.a.deplacer('B', 5, j.m().a.y);
    j.a.deplacer('I′', centre(j.m()).x, 0);
    j.a.verifier();
    expect(j.message()).toContain('conserve le milieu');
    j.mesurer();
    j.affichage();
    j.a.poste('repere');
    j.a.repondre('-2', '2,5');
    expect(j.message()).toContain('divisée par 2');
    j.a.repondre('−1', '2,5');
    j.affichage();
    expect(j.reste()).toEqual([]);
  });
  it('défis', async () => {
    const j = await jouer('projection-orthogonale-4e');
    let juge = j.defi('ombre');
    j.a.verifier();
    j.mesurer();
    expect(juge().ok).toBe(false);
    const { a } = j.m();
    j.a.deplacer('B', a.x + 3, a.y + 4);
    j.a.verifier();
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('quart');
    j.a.verifier();
    j.a.deplacer('L′', lanterne(j.m()).x, 0);
    j.a.verifier();
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('symetrique');
    j.a.verifier();
    j.a.deplacer('B', 3, 1.5);
    j.a.verifier();
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
  });
});

import { describe, expect, it } from 'vitest';
import { dist, distDroite } from '../../src/lab-engine/models/commun/plan';
import { A, C, FA, FB, M, N, O, ROUTE, SENTIER, distanceDepart, egaux, juger, longueurs, noter, placer, positionCercle, sommet, surRoute } from '../../src/lab-engine/models/distance/modele';
import { jouer } from './outils-4e';

describe('modèle distances', () => {
  it('inégalité triangulaire partout, égalité sur le segment', () => {
    for (const [x, y] of [[-3, 3], [0, -2], [5, 4]]) {
      const [ab, bc, ac] = longueurs(placer(distanceDepart(), x, y)).valeurs;
      expect(ab + bc).toBeGreaterThan(ac);
    }
    expect(longueurs(placer(distanceDepart(), (A.x + C.x) / 2 + 0.1, (A.y + C.y) / 2)).ok).toBe(true);
  });
  it('la plus courte distance à la route est sur la perpendiculaire', () => {
    expect(distDroite(M, ...ROUTE)).toBeCloseTo(5, 9);
    for (let s = -6; s <= 6; s += 0.5) expect(dist(M, surRoute(s))).toBeGreaterThanOrEqual(5 - 1e-9);
    const t = (s: number) => dist(M, surRoute(s)) + dist(surRoute(s), N);
    for (let s = -6; s <= 6; s += 0.25) expect(t(s)).toBeGreaterThanOrEqual(t(3.5) - 1e-9);
  });
  it('cordes et cercle', () => {
    expect(sommet([3, 4, 5])!.y + 2).toBeCloseTo(2.4, 9);
    expect(sommet([2, 3, 5])).toBeNull();
    expect(sommet([2, 2, 7])).toBeNull();
    expect([2, O.y - SENTIER, 5].map(positionCercle)).toEqual(['disjointe', 'tangente', 'secante']);
    expect(juger(distanceDepart('cordes', { cordes: [3, 4, 7] }), 'non').verdict!.juste).toBe(true);
  });
  it('trois points éloignés à égale distance', () => {
    let m = distanceDepart('fontaine');
    for (const k of [-3, 0, 3]) {
      const [mx, my] = [(FA.x + FB.x) / 2, (FA.y + FB.y) / 2];
      m = noter(placer(m, mx - 0.6 * k + 0.05, my + 0.8 * k));
      expect(longueurs(m).ok).toBe(true);
    }
    expect(egaux(m, 'fontaine')).toHaveLength(3);
    expect(m.resolues).toContain('fontaine');
  });
});

describe('atelier terrain-distances-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('terrain-distances-4e');
    j.voirTout();
    j.a.poste('chemin');
    j.a.noter();
    expect(j.message()).toContain('plus long');
    j.a.deplacer(0, -0.5);
    j.a.noter();
    j.affichage();
    j.a.poste('cordes');
    j.a.juger('non');
    expect(j.message()).toContain('Compare');
    j.a.juger('oui');
    j.a.corde(2, 8);
    j.a.juger('non');
    j.a.poste('route');
    j.a.noter();
    j.a.deplacer(0.9, -1.6);
    j.a.noter();
    expect(j.message()).toContain('perpendiculaire');
    j.mesurer();
    j.a.poste('arroseur');
    j.a.juger('disjointe');
    for (let k = 0; k < 3; k++) j.a.rayon(0.5);
    j.a.juger('tangente');
    j.a.rayon(0.5);
    j.a.juger('secante');
    j.affichage();
    j.a.poste('fontaine');
    for (const k of [-3, 0, 3]) {
      j.a.deplacer(-0.8 - 0.6 * k, 0.4 + 0.8 * k);
      j.a.noter();
    }
    expect(j.message()).toContain('médiatrice');
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('terrain-distances-4e');
    let juge = j.defi('lampe');
    const t = (25 * Math.PI) / 180;
    for (const d of [3, 6, 9]) {
      j.a.deplacer(-5 + d * Math.cos(t), -2.5 + d * Math.sin(t));
      j.a.noter();
    }
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('detour');
    j.a.noter();
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.deplacer(surRoute(3.4).x, surRoute(3.4).y);
    j.a.noter();
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('egalite');
    j.a.corde(2, 7);
    j.a.juger('non');
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

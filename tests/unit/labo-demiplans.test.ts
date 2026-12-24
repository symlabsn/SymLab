import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/demiplans/modele';
import { ecrireCalcul, ecrireContrainte, ecrireFrontiere } from '../../src/lab-engine/models/demiplans/moteur';
import { jouer } from './outils-4e';

describe('modèle « jardin et contraintes »', () => {
  it('coupe le cadre du bon côté', () => {
    for (const c of Object.values(M.CONTRAINTES)) {
      const dedans = M.couper(M.CADRE, c, M.bonCote(c));
      expect(dedans.length).toBeGreaterThan(2);
      for (const [x, y] of dedans) expect(M.valeur(c, x, y) * M.bonCote(c)).toBeGreaterThanOrEqual(c.c * M.bonCote(c) - 1e-9);
      for (const [x, y] of M.frontiere(c)!) expect(M.valeur(c, x, y)).toBeCloseTo(c.c, 9);
    }
  });
  it('trouve la meilleure recette', () => {
    expect(M.meilleur(M.jardinDepart('recette'))).toEqual({ x: 4, y: 6, r: 170 });
  });
  it('écrit les contraintes et les calculs', () => {
    expect(Object.values(M.CONTRAINTES).map(ecrireContrainte)).toEqual(['3x + 2y ≤ 24', 'x + y ≤ 10', 'x − y ≤ 0', 'x + y < 9', 'x > 2']);
    expect(ecrireFrontiere(M.CONTRAINTES.plus2)).toBe('x = 2');
    expect(ecrireCalcul(M.CONTRAINTES.eau, 2, 3)).toBe('3 × 2 + 2 × 3 = 12');
    expect(ecrireCalcul(M.CONTRAINTES.autant, 2, 5)).toBe('2 − 5 = −3');
    expect(ecrireCalcul(M.CONTRAINTES.plus2, 3, 5)).toBe('3');
  });
  it('un essai suffit pour choisir le demi-plan', () => {
    const m = M.placer(M.jardinDepart('eau'), 0, 0);
    expect(M.colorier(m, 0, true).cotes).toEqual([-1]);
    expect(M.colorier(M.placer(m, 12, 12), 0, false).cotes).toEqual([-1]);
    expect(M.colorier(M.placer(m, 4, 6), 0, true).cotes).toEqual([null]);
  });
});

describe('atelier « Le jardin maraîcher et ses contraintes »', () => {
  const resoudre = (j: Awaited<ReturnType<typeof jouer>>, id: string | null, points: [number, number][], front: boolean[]) => {
    if (id) j.a.regle(id);
    points.forEach(([x, y], i) => {
      j.a.viser(i);
      j.a.placer(x, y);
      j.a.colorier(true);
      j.a.frontiere(front[i]);
    });
  };
  it('joue le protocole en entier', async () => {
    const j = await jouer('jardin-contraintes-3e');
    expect(j.reste().length).toBe(6);
    j.voirTout();
    j.a.essayer();
    j.a.placer(8, 8);
    j.a.essayer();
    expect(j.r().reste).toBe(-16);
    j.a.colorier(false);
    j.a.frontiere(false);
    expect(j.r().complet).toBe(false);
    j.a.frontiere(true);
    expect(j.r().complet).toBe(true);
    resoudre(j, 'jardin', [[1, 1], [1, 1]], [true, true]);
    j.mesurer();
    resoudre(j, 'strict', [[3, 3], [3, 3]], [false, false]);
    expect(j.reste()).toEqual([]);
    expect(() => j.affichage()).not.toThrow();
  });
  it('juge les défis', async () => {
    const j = await jouer('jardin-contraintes-3e');
    let ok = j.defi('recette');
    expect(ok().ok).toBe(false);
    j.a.placer(4, 6);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('commande');
    resoudre(j, null, [[1, 3], [1, 3]], [true, true]);
    j.a.placer(4, 6);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('strict');
    j.a.placer(3, 5);
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});

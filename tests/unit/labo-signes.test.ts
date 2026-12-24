import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/signes/modele';
import { ecrireCalcul, ecrireEnonce, ecrireSolutions } from '../../src/lab-engine/models/signes/moteur';
import { jouer } from './outils-4e';

describe('modèle « équations et inéquations à une inconnue »', () => {
  it('trouve les racines de chaque phrase', () => {
    expect(M.racines(M.enonceDe('abs1'))).toEqual([-1, 7]);
    expect(M.racines(M.enonceDe('abs2'))).toEqual([-4, 1]);
    expect(M.racines(M.enonceDe('vide'))).toEqual([]);
    expect(M.racines(M.enonceDe('carre'))).toEqual([-4, 4]);
    expect(M.racines(M.enonceDe('prod'))).toEqual([-3, 2]);
    expect(M.racines(M.enonceDe('signe2'))).toEqual([2.5, 4]);
  });
  it('la phrase garde la même réponse dans tout un intervalle', () => {
    for (const e of M.ENONCES.filter((k) => M.estInequation(k))) {
      const vus: Record<number, boolean> = {};
      for (let x = -M.XMAX; x <= M.XMAX; x += 0.5) {
        const rang = M.rangDe(e, x);
        if (rang === null) continue;
        const v = M.compare(M.membreGauche(e, x), e.rel, e.c);
        vus[rang] ??= v;
        expect(vus[rang], `${e.id} en ${x}`).toBe(v);
      }
      expect(Object.keys(vus).length).toBe(M.racines(e).length + 1);
    }
  });
  it('écrit les phrases, les calculs et les ensembles de solutions', () => {
    expect(ecrireEnonce(M.enonceDe('abs2'))).toBe('|2x + 3| = 5');
    expect(ecrireEnonce(M.enonceDe('signe2'))).toBe('(2x − 5)(4 − x) ≥ 0');
    expect(ecrireCalcul(M.enonceDe('abs1'), 0)).toBe('|−3| = 3');
    expect(ecrireSolutions(M.enonceDe('vide'))).toBe('∅');
    expect(ecrireSolutions(M.enonceDe('zone'))).toBe('[−1 ; 7]');
    expect(ecrireSolutions(M.enonceDe('loin'))).toBe(']−∞ ; −7[ ∪ ]3 ; +∞[');
    expect(ecrireSolutions(M.enonceDe('signe'))).toBe(']−3 ; 2[');
    expect(ecrireSolutions(M.enonceDe('carre2'))).toBe(']−∞ ; −3] ∪ [3 ; +∞[');
  });
});

describe('atelier « La route, l’antenne et la balance »', () => {
  const resoudre = (j: Awaited<ReturnType<typeof jouer>>, id: string, drapeaux: number[], essais: number[] = [], bornes: boolean | null = null) => {
    j.a.enonce(id);
    for (const x of drapeaux) j.a.placer(x), j.a.planter();
    for (const x of essais) j.a.placer(x), j.a.essayer();
    if (bornes !== null) j.a.bornes(bornes);
  };
  it('joue le protocole en entier', async () => {
    const j = await jouer('route-solutions-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.placer(5);
    j.a.planter();
    expect(j.m().drapeaux).toEqual([]);
    resoudre(j, 'abs1', [-1, 7]);
    expect(j.r().solution).toBe('{−1 ; 7}');
    resoudre(j, 'zone', [-1, 7], [-4, 0, 8], false);
    expect(j.r().solution).toBe(null);
    j.a.bornes(true);
    expect(j.r().solution).toBe('[−1 ; 7]');
    j.mesurer();
    resoudre(j, 'prod', [2, -3]);
    resoudre(j, 'signe', [2, -3], [-5, 0, 5], false);
    j.a.enonce('vide');
    j.a.vide();
    expect(j.reste()).toEqual([]);
    expect(() => j.affichage()).not.toThrow();
  });
  it('juge les défis', async () => {
    const j = await jouer('route-solutions-3e');
    const juge = j.defi('loin');
    expect(juge().ok).toBe(false);
    resoudre(j, 'loin', [-7, 3], [-8, 0, 5], false);
    j.mesurer();
    expect(juge().ok).toBe(true);
    const j2 = j.defi('signe2');
    resoudre(j, 'signe2', [2.5, 4], [0, 3, 6], true);
    j.mesurer();
    expect(j2().ok).toBe(true);
    const j3 = j.defi('carre2');
    resoudre(j, 'carre2', [-3, 3], [-5, 0, 5], true);
    j.mesurer();
    expect(j3().ok).toBe(true);
  });
});

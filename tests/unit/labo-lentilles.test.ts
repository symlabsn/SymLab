import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/lentilles/modele';
import { jouer } from './outils-4e';

describe('modèle « lentilles minces »', () => {
  it('respecte la relation de conjugaison et le grandissement', () => {
    for (const f of [10, 12.5, 20, -20]) for (const OA of [5, 15, 30, 40, 90]) {
      const i = M.conjuguer(f, OA)!;
      expect(1 / i, `${f} ${OA}`).toBeCloseTo(1 / f - 1 / OA, 10);
    }
    expect(M.conjuguer(20, 20)).toBeNull();
    const m = M.lentillesDepart('image', { xo: 0, xl: 60, xe: 90 });
    expect(M.image(m)).toMatchObject({ OAi: 30, gamma: -0.5, taille: 3, reelle: true, nette: true });
    expect(M.image({ ...m, xe: 95 }).nette).toBe(false);
    expect(M.image({ ...m, xo: 50 })).toMatchObject({ OAi: -20, gamma: 2, reelle: false, nette: false });
    expect(M.image({ ...m, lentille: 'l3' }).reelle).toBe(false);
  });
  it('une image nette existe toujours sur le rail quand la relation la place là', () => {
    for (const lentille of ['l1', 'l2', 'x'] as const) for (let xo = 0; xo < 55; xo += 0.5) {
      const m = M.lentillesDepart('image', { lentille, xo, xl: 60 });
      const { OAi } = M.image(m);
      if (OAi === null || OAi < 4 || OAi > 60) continue;
      expect(M.image(M.placer(m, 'xe', 60 + OAi)).nette, `${lentille} ${xo}`).toBe(true);
    }
  });
  it('mesure la distance focale avec le faisceau parallèle', () => {
    const m = M.lentillesDepart('foyer');
    const nets = Array.from({ length: 160 }, (_, i) => M.placer(m, 'xe', 40 + i / 2)).filter(M.auFoyer).map((x) => x.xe - x.xl);
    expect([...new Set(nets)]).toEqual([20]);
    expect(M.tache({ ...m, lentille: 'l3', xe: 80 })).toBeGreaterThan(8);
  });
  it('corrige chaque défaut avec le bon signe', () => {
    expect(M.prescription('awa')).toBe(-2);
    expect(M.prescription('lamine')).toBe(3);
    expect(M.prescription('marie')).toBe(2);
    expect(M.vision('awa', 'loin', 0)).toMatchObject({ nette: false, ecart: -2 });
    expect(M.vision('awa', 'pres', 0).nette).toBe(true);
    expect(M.vision('lamine', 'loin', 0)).toMatchObject({ nette: true, effort: 3 });
    expect(M.vision('lamine', 'pres', 0).nette).toBe(false);
    for (const p of ['awa', 'lamine'] as const) for (const v of ['loin', 'pres'] as const) expect(M.vision(p, v, M.prescription(p)).nette).toBe(true);
    expect(M.vision('marie', 'loin', 2).nette).toBe(false);
  });
});

describe('atelier « De la loupe aux lunettes »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('banc-lentilles-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.placer('xe', 60);
    expect(j.mesurer().nette).toBe(true);
    j.a.lentille('l3');
    j.a.placer('xe', 80);
    j.mesurer();
    j.a.poste('image');
    j.a.lentille('l1');
    j.a.placer('xo', 0);
    j.a.placer('xe', 90);
    expect(j.mesurer().taille).toBeCloseTo(3);
    j.a.placer('xo', 30);
    j.a.placer('xe', 120);
    expect(j.mesurer().taille).toBeCloseTo(12);
    j.a.placer('xo', 48);
    j.a.vue('loupe');
    expect(j.mesurer().virtuelle).toBe(true);
    j.a.poste('oeil');
    j.a.patient('awa');
    j.a.verre(-2);
    j.a.trouble('hypermetropie');
    j.a.prescrire();
    expect(j.message()).toContain('pas le bon défaut');
    j.a.trouble('myopie');
    j.a.prescrire();
    j.a.patient('marie');
    j.a.trouble('presbytie');
    j.a.regarder('pres');
    j.a.verre(3);
    j.a.prescrire();
    expect(j.message()).toContain('le plus faible');
    j.a.verre(2);
    j.a.prescrire();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('réussit les trois défis', async () => {
    const j = await jouer('banc-lentilles-3e');
    let f = j.defi('egale');
    j.a.placer('xo', 40);
    j.a.placer('xe', 80);
    j.mesurer();
    expect(f().ok).toBe(true);
    f = j.defi('mystere');
    expect(j.a.proposer(12.5)).toBe(false);
    expect(j.a.proposer(8)).toBe(true);
    expect(f().ok).toBe(true);
    f = j.defi('lamine');
    j.a.trouble('hypermetropie');
    j.a.verre(3);
    j.a.prescrire();
    expect(f().ok).toBe(true);
  });
});

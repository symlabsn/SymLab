import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/systeme/modele';
import { ecrireLigne } from '../../src/lab-engine/models/systeme/moteur';
import { jouer } from './outils-4e';

describe('modèle « deux commandes, deux prix »', () => {
  it('annonce la bonne solution de chaque système', () => {
    for (const s of M.SYSTEMES) {
      const [u, v] = s.lignes;
      const det = u.a * v.b - v.a * u.b;
      if (s.sol) {
        expect(s.lignes.every((l) => M.verifie(l, s.sol!.x, s.sol!.y)), s.id).toBe(true);
        expect(det).not.toBe(0);
        for (const p of [s.sol.x, s.sol.y]) expect(p % 50).toBe(0);
      } else {
        expect(det).toBe(0);
        expect(s.genre).toBe(u.a * v.c === v.a * u.c ? 'infinite' : 'aucune');
      }
    }
  });
  it('garde les mêmes solutions à chaque opération', () => {
    for (const s of M.SYSTEMES.filter((k) => k.sol)) {
      let m = M.systemeDepart(s.id);
      const suite = [(k: M.Montage) => M.multiplier(k, 0, 2), (k: M.Montage) => M.multiplier(k, 1, 3), (k: M.Montage) => M.retrancher(k, 1), (k: M.Montage) => M.partager(k, 1), (k: M.Montage) => M.payer(k, 0)];
      for (const f of suite) {
        m = f(m);
        for (const l of m.lignes) expect(M.verifie(l, s.sol!.x, s.sol!.y), `${s.id} ${ecrireLigne(l)}`).toBe(true);
      }
    }
  });
  it('trace les droites dans le cadre', () => {
    expect(M.segment({ a: 1, b: 2, c: 900 })).toEqual([[0, 450], [900, 0]]);
    expect(M.segment({ a: 1, b: 0, c: 500 })).toEqual([[500, 0], [500, 1000]]);
    expect(M.segment({ a: 0, b: 1, c: 200 })).toEqual([[0, 200], [1000, 200]]);
  });
  it('refuse une opération impossible', () => {
    const m = M.systemeDepart('simple');
    expect(M.retrancher(m, 1)).toBe(m);
    expect(M.payer(m, 1)).toBe(m);
    expect(M.multiplier(M.multiplier(m, 0, 4), 0, 2).lignes[0].a).toBe(12);
    expect(M.conclure(m, 'aucune')).toBe(m);
  });
  it('écrit les équations', () => {
    expect(ecrireLigne({ a: 3, b: 2, c: 1900 })).toBe('3x + 2y = 1 900');
    expect(ecrireLigne({ a: 0, b: 0, c: 100 })).toBe('0 = 100');
  });
});

describe('atelier « Les deux commandes du marché »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('commandes-marche-3e');
    expect(j.reste().length).toBe(8);
    j.voirTout();
    j.a.placer(100, 400);
    j.a.verifier();
    expect(j.reste().length).toBe(6);
    j.a.placer(500, 200);
    j.a.verifier();
    j.a.retrancher(0);
    j.a.partager(0);
    j.a.payer(1);
    j.a.partager(1);
    expect(j.r().solution).toBe('(500 ; 200)');
    j.mesurer();
    j.a.systeme('double');
    j.a.multiplier(0, 2);
    j.a.retrancher(0);
    j.a.partager(0);
    expect(j.r().connus.x).toBe(300);
    j.a.payer(1);
    j.a.partager(1);
    expect(j.r().connus.y).toBe(450);
    j.a.systeme('erreur');
    j.a.multiplier(0, 2);
    j.a.retrancher(1);
    j.a.conclure('infinite');
    expect(j.m().conclu).toBe(null);
    j.a.conclure('aucune');
    expect(j.reste()).toEqual([]);
    expect(() => j.affichage()).not.toThrow();
  });
  it('juge les défis', async () => {
    const j = await jouer('commandes-marche-3e');
    let ok = j.defi('croise');
    expect(ok().ok).toBe(false);
    j.a.multiplier(0, 2);
    j.a.multiplier(1, 3);
    j.a.retrancher(1);
    j.a.payer(0);
    j.a.partager(0);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('prix');
    j.a.multiplier(1, 3);
    j.a.retrancher(1);
    j.a.partager(1);
    j.a.payer(0);
    j.a.partager(0);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('jumeau');
    j.a.multiplier(0, 2);
    j.a.retrancher(1);
    j.a.conclure('infinite');
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/racine/modele';
import { ecrireR } from '../../src/lab-engine/models/racine/moteur';
import { jouer } from './outils-4e';

describe('modèle « racine carrée »', () => {
  it('extrait le plus grand carré', () => {
    expect(M.extraire(72)).toEqual({ a: 6, b: 2 });
    expect(M.extraire(30)).toEqual({ a: 1, b: 30 });
    for (const n of [1, 8, 12, 18, 45, 48, 50, 75, 98, 200]) {
      const { a, b } = M.extraire(n);
      expect(a * a * b).toBe(n);
      expect(M.extraire(b).a).toBe(1);
    }
    expect([ecrireR(16), ecrireR(2), ecrireR(18)]).toEqual(['4', '√2', '3√2']);
  });
  it('range les côtés essayés et reconnaît un encadrement au centième', () => {
    let m = M.racineDepart('carre', { aire: 2, pas: 1 });
    for (const cm of [100, 200, 140, 150, 142, 141]) m = M.noterCote(M.reglerCote(m, cm));
    expect([m.bas, m.haut]).toEqual([141, 142]);
    expect(m.resolues).toEqual(['dixieme:2', 'centieme:2']);
  });
  it('n’accepte que la forme la plus simple', () => {
    const m = M.racineDepart('partage', { aire: 72 });
    expect(M.ecrireRacine(m, 3, 8).ecriture).toMatchObject({ juste: true, reduite: false });
    expect(M.ecrireRacine(m, 6, 2).resolues).toEqual(['simple:72']);
    expect(M.carreCherche(M.racineDepart('somme', { paire: 2 }))).toBe(50);
    expect(M.carreCherche(M.racineDepart('somme', { paire: 0 }))).toBe(49);
  });
});

describe('atelier « Le potager carré »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('potager-racine-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.poste('carre');
    j.a.regler(400);
    j.a.noter();
    expect(j.message()).toContain('√16 = 4');
    j.a.poste('gazon');
    j.a.gazon();
    j.a.gazon();
    j.a.poste('carre');
    j.a.aire(2);
    j.a.pas(1);
    for (const cm of [141, 142]) j.a.regler(cm), j.a.noter();
    j.mesurer();
    j.a.poste('partage');
    j.a.partager(1);
    j.a.partager(1);
    expect(j.r().part).toBe(2);
    expect(j.a.ecrire({ a: '3', b: '2' })).toBe(true);
    j.a.poste('somme');
    j.a.comparer();
    expect(j.reste()).toEqual([]);
    expect(() => j.affichage()).not.toThrow();
  });
  it('juge les défis', async () => {
    const j = await jouer('potager-racine-3e');
    let ok = j.defi('trente');
    j.a.pas(1);
    for (const cm of [547, 548]) j.a.regler(cm), j.a.noter();
    expect(ok().ok).toBe(false);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('soixante-douze');
    expect(j.a.ecrire({ a: '6', b: '2' })).toBe(true);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('bout-a-bout');
    expect(j.a.ecrire({ a: '1', b: '26' })).toBe(false);
    expect(j.a.ecrire({ a: '5', b: '2' })).toBe(true);
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});

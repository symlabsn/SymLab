import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/thales/modele';
import { jouer } from './outils-4e';

describe('modèle « Thalès sur le terrain »', () => {
  it('les ombres se superposent quand OM/OA = MN/AB', () => {
    for (const objet of Object.keys(M.OBJETS) as M.ObjetId[])
      for (const heure of Object.keys(M.HEURES)) {
        const m = M.thalesDepart('ombre', { objet, heure });
        const k = M.HEURES[heure].k;
        const p = M.placerJalon(m, M.ombre(m).OA - M.JALON * k);
        const o = M.ombre(p);
        expect(o.aligne).toBe(true);
        expect(o.OM / o.OA).toBeCloseTo(M.JALON / o.AB, 6);
        expect(o.AB / M.JALON).toBeCloseTo(M.OBJETS[objet].h / 1.5, 9);
      }
    expect(M.ombre(M.thalesDepart()).aligne).toBe(false);
  });
  it('la visée au-dessus du fleuve donne toujours 24 m', () => {
    for (const ob of [6, 8, 12, 16]) for (const od of [2, 3, 4, 6]) {
      const m = M.placerPiquet(M.placerPiquet(M.thalesDepart('fleuve'), 'ob', ob), 'od', od);
      const juste = M.fleuve(m).juste;
      expect((juste * ob) / od).toBeCloseTo(M.LARGEUR, 9);
      if (juste >= 2 && juste <= 16 && Math.abs(juste * 10 - Math.round(juste * 10)) < 0.4) expect(M.fleuve(M.placerPiquet(m, 'de', juste)).aligne).toBe(true);
    }
  });
  it('le plateau de l’étal est horizontal pour un seul cran', () => {
    const plats = M.CRANS.filter((c) => M.etal(M.changerCran(M.thalesDepart('etal'), c)).parallele);
    expect(plats).toEqual([50]);
    const e = M.etal(M.changerCran(M.thalesDepart('etal'), 50));
    expect(e.pente).toBe(0);
    expect(e.AC / M.ETAL.BE).toBeCloseTo(50 / 60, 9);
    expect(Math.hypot(e.A[0], e.A[1])).toBeCloseTo(60, 9);
    expect(M.etal(M.changerCran(M.thalesDepart('etal'), 40)).pente).not.toBe(0);
  });
});

describe('atelier « La hauteur du rônier »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('thales-terrain-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    expect(j.a.repondre('hauteur', 9)).toBe(false);
    expect(j.message()).toContain('Superpose');
    j.a.jalon(9);
    expect(j.r().ok).toBe(true);
    j.a.metre();
    expect(j.a.repondre('hauteur', 10.5)).toBe(false);
    expect(j.a.repondre('hauteur', 9)).toBe(true);
    j.mesurer();
    j.a.objet('antenne');
    j.a.heure('h10');
    j.a.jalon(9.6 - 1.2);
    expect(j.a.repondre('hauteur', 12)).toBe(true);
    j.a.mode('fleuve');
    expect(j.a.repondre('largeur', 24)).toBe(false);
    j.a.piquet('de', 8);
    expect(j.a.repondre('largeur', 24)).toBe(true);
    j.a.mode('etal');
    j.a.cran(45);
    expect(j.a.repondre('cran', 50)).toBe(true);
    j.a.cran(50);
    expect(j.reste()).toEqual([]);
    expect(() => j.affichage()).not.toThrow();
  });
  it('juge les défis', async () => {
    const j = await jouer('thales-terrain-3e');
    let ok = j.defi('minaret');
    j.a.jalon(18 - 1.8);
    j.a.repondre('hauteur', 15);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('autre');
    j.a.piquet('ob', 16);
    j.a.piquet('od', 4);
    j.a.piquet('de', 6);
    j.a.repondre('largeur', 24);
    expect(ok().ok).toBe(true);
    ok = j.defi('aires');
    j.a.objet('ronier');
    j.a.jalon(9);
    j.a.repondre('aires', 6);
    expect(ok().ok).toBe(false);
    j.a.repondre('aires', 36);
    expect(ok().ok).toBe(true);
    expect(() => j.affichage()).not.toThrow();
  });
});

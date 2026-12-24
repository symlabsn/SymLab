import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/calibre/modele';
import { mediane as medianeLib, moyenneClasses, quartile as quartileLib } from '../../src/lib/maths/classes.js';
import { jouer } from './outils-4e';

describe('modèle « mangues par calibre »', () => {
  const plein = (lot: string, amplitude: 50 | 100 = 50) => M.changerAmplitude(M.peser(M.calibreDepart(lot), 999), amplitude);
  it('fabrique 40 masses fidèles aux effectifs annoncés', () => {
    for (const l of M.LOTS) {
      const m = plein(l.id);
      expect(M.masses(m)).toHaveLength(40);
      expect(M.effectifs(m)).toEqual(l.effectifs);
      expect(M.masses(m).every((v) => v >= 200 && v < 500)).toBe(true);
    }
  });
  it('calcule moyenne, médiane et quartiles comme la bibliothèque du cours', () => {
    for (const l of M.LOTS)
      for (const amp of [50, 100] as const) {
        const m = plein(l.id, amp);
        const [c, e] = [M.classes(amp), M.effectifs(m)];
        expect(M.moyenne(m)).toBeCloseTo(moyenneClasses(c, e)!, 9);
        expect(M.mediane(m)).toBeCloseTo(medianeLib(c, e)!.valeur, 9);
        for (const k of [1, 3]) expect(M.quartile(m, k)).toBeCloseTo(quartileLib(c, e, k)!.valeur, 9);
      }
    expect([M.moyenne(plein('A')), M.mediane(plein('A')), M.quartile(plein('A'), 1), M.quartile(plein('A'), 3)]).toEqual([342.5, 337.5, 306.25, 380]);
    expect([M.mediane(plein('B')), M.quartile(plein('B'), 1), M.quartile(plein('B'), 3)]).toEqual([337.5, 275, 400]);
    expect(M.moyenne(plein('A', 100))).toBe(345);
  });
  it('lit le polygone des effectifs cumulés dans les deux sens', () => {
    const m = plein('A');
    for (const n of [1, 8, 20, 30, 40]) expect(M.cumulEn(m, M.masseAuRang(m, n)!)).toBeCloseTo(n, 9);
  });
});

describe('atelier « La pesée des mangues »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('pesee-mangues-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.peser();
    expect(j.message()).toContain(' g : cette mangue va dans la classe [');
    expect(j.a.repondre('modale', 2)).toBe(false);
    j.a.peserTout();
    j.a.repondre('modale', 1);
    expect(j.m().trouve.modale).toBeUndefined();
    j.a.repondre('modale', 2);
    expect(j.a.repondre('moyenne', 340)).toBe(false);
    expect(j.a.repondre('moyenne', 342.5)).toBe(true);
    j.a.vue('cumules');
    j.a.curseur(337.5);
    expect(j.r().auCurseur).toBe(20);
    expect(j.a.repondre('mediane', 337)).toBe(true);
    expect(j.a.repondre('q1', 306)).toBe(true);
    expect(j.a.repondre('q3', 380)).toBe(true);
    j.mesurer();
    j.a.amplitude(100);
    expect(j.reste()).toEqual([]);
    expect(() => j.affichage()).not.toThrow();
  });
  it('juge les défis', async () => {
    const j = await jouer('pesee-mangues-3e');
    let ok = j.defi('B');
    expect(ok().ok).toBe(false);
    j.a.peserTout();
    j.a.vue('cumules');
    j.a.repondre('mediane', 337.5);
    j.a.repondre('q1', 275);
    j.a.repondre('q3', 400);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('perso');
    j.a.perso(4, 6);
    j.a.repondre('modale', 4);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('A');
    j.a.peserTout();
    j.a.amplitude(100);
    j.a.repondre('moyenne', 345);
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});

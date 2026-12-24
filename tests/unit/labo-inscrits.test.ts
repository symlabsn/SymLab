import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/inscrits/modele';
import { jouer } from './outils-4e';

describe('modèle « angles inscrits »', () => {
  it('sur le cercle, l’angle au centre est le double de l’angle inscrit de même arc', () => {
    for (const arc of [20, 80, 130, 180, 250, 320])
      for (let d = 0; d < 360; d += 7) {
        const m = M.tournerM(M.changerArc(M.areneDepart(), arc), d);
        const v = M.mesures(m);
        expect(v.inscrit * 2, `arc ${arc}, M ${m.m}`).toBeCloseTo(v.centre, 0);
      }
  });
  it('hors du cercle l’angle diminue, dedans il augmente', () => {
    const m = M.areneDepart();
    expect(M.mesures(M.eloignerM(m, 1.4)).inscrit).toBeLessThan(40);
    expect(M.mesures(M.eloignerM(m, 0.5)).inscrit).toBeGreaterThan(40);
  });
  it('M ne se place jamais sur A ni sur B', () => {
    for (let d = 0; d < 360; d++) {
      const m = M.tournerM(M.areneDepart(), d);
      const v = M.mesures(m);
      expect(Math.min(Math.hypot(v.M[0] - v.A[0], v.M[1] - v.A[1]), Math.hypot(v.M[0] - v.B[0], v.M[1] - v.B[1]))).toBeGreaterThan(0.5);
    }
  });
  it('les énigmes ont des réponses entières', () => {
    expect(M.ENIGMES.map((_, i) => M.attendu(M.choisirEnigme(M.areneDepart('enigme'), i), 'enigme'))).toEqual([55, 64, 110]);
  });
});

describe('atelier « Les caméras de l’arène »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('cameras-arene-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    for (const d of [270, 300, 215]) {
      j.a.tourner(d);
      j.a.relever();
    }
    expect(j.message()).toContain('Trois positions');
    expect(j.a.repondre('rapport', 0.5)).toBe(false);
    expect(j.a.repondre('rapport', 2)).toBe(true);
    j.mesurer();
    expect(j.a.repondre('inscrit', 40)).toBe(false);
    j.a.masquer();
    j.a.arc(100);
    expect(j.a.repondre('inscrit', 50)).toBe(true);
    j.a.arc(180);
    j.a.eloigner(1.3);
    j.a.relever();
    expect(j.message()).toContain('pas sur le cercle');
    j.a.eloigner(0.6);
    j.a.eloigner(1);
    j.a.arc(100);
    j.a.tourner(95);
    j.a.relever();
    expect(j.r().inscrit).toBe(130);
    expect(j.reste()).toEqual([]);
  });
  it('les trois défis sont réalisables', async () => {
    const j = await jouer('cameras-arene-3e');
    const cadre = j.defi('cadre');
    j.a.arc(150);
    j.mesurer();
    expect(cadre().ok).toBe(true);
    const obtus = j.defi('obtus');
    j.a.arc(130);
    j.a.tourner(90);
    j.mesurer();
    expect(obtus().ok).toBe(true);
    const k = await jouer('cameras-arene-3e');
    const fin = k.defi('enigmes');
    expect(fin().ok).toBe(false);
    [55, 64, 110].forEach((v, i) => {
      k.a.enigme(i);
      expect(k.a.repondre('enigme', v)).toBe(true);
    });
    expect(fin().ok).toBe(true);
  });
});

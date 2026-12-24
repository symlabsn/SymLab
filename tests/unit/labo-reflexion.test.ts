import { describe, expect, it } from 'vitest';
import { lu, noter, rayonBloc, reflexionDepart, refracte, sortie, vuePiece } from '../../src/lab-engine/models/reflexion/modele';
import { jouer } from './outils-4e';

describe('modèle réflexion et réfraction', () => {
  it('angles de réfraction et réflexion totale', () => {
    expect(lu(refracte(40, 1, 1.33))).toBe(29);
    expect(refracte(0, 1, 1.62)).toBe(0);
    expect(refracte(48, 1.33, 1)).not.toBeNull();
    expect(refracte(49, 1.33, 1)).toBeNull();
    // retour inverse de la lumière
    expect(refracte(refracte(55, 1, 1.49)!, 1.49, 1)).toBeCloseTo(55, 9);
  });
  it('reflet : 2 % sur l’eau de face, tout en réflexion totale, croissant avec l’angle', () => {
    const f = (i: number, sens: any = 'entre') => rayonBloc({ i, bloc: 'eau', sens }).reflet;
    expect(f(0)).toBeCloseTo((0.33 / 2.33) ** 2, 9);
    expect(f(60)).toBeGreaterThan(f(30));
    expect(f(60, 'sort')).toBe(1);
  });
  it('la pièce est cachée sans eau et visible avec 8 cm d’eau', () => {
    expect(vuePiece(0).visible).toBe(false);
    expect([4, 6].map((e) => vuePiece(e).visible)).toEqual([false, false]);
    expect([8, 9, 10].map((e) => vuePiece(e).visible)).toEqual([true, true, true]);
    const v = vuePiece(10);
    expect(v.image[1]).toBeGreaterThan(1);
    // loi de la réfraction au point de sortie
    const x = sortie(47.5, 30, 10);
    expect(x / Math.hypot(x, 30)).toBeCloseTo((1.33 * (47.5 - x)) / Math.hypot(47.5 - x, 10), 6);
  });
  it('pas de doublon dans les notes', () => {
    const m = reflexionDepart({ i: 35 });
    expect(noter(noter(m)).notesM).toEqual([{ i: 35, r: 35 }]);
    expect(noter(reflexionDepart({ poste: 'bloc', sens: 'sort', i: 60 })).notesR[0].r).toBeNull();
  });
});

describe('atelier reflexion-refraction-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('reflexion-refraction-4e');
    j.voirTout();
    j.a.poste('miroir');
    for (const i of [20, 40, 60]) {
      j.a.angle(i);
      j.a.noter();
    }
    j.a.loi('double');
    expect(j.message()).toContain('Compare');
    j.a.loi('egal');
    j.mesurer();
    for (const d of [20, 35]) {
      j.a.objet(d);
      j.a.temoin(d);
      expect(j.message()).toContain('semble allumée');
      j.a.noter();
    }
    j.a.bloc('eau');
    for (const i of [20, 40, 60]) {
      j.a.angle(i);
      j.a.noter();
    }
    j.a.bloc('verre');
    j.a.noter();
    j.a.bloc('eau');
    j.a.sens();
    expect(j.m().i).toBe(60);
    j.a.noter();
    j.a.angle(30);
    j.a.noter();
    j.a.poste('piece');
    j.a.noter();
    j.a.eau(8);
    expect(j.message()).toContain('apparaît');
    j.a.noter();
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/undefined|NaN/);
  });
  it('les trois défis', async () => {
    const j = await jouer('reflexion-refraction-4e');
    let ok = j.defi('angle-droit');
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.angle(45);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('mystere');
    j.a.angle(60);
    j.a.noter();
    j.a.mystere('verre');
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('limite');
    j.a.angle(50);
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.angle(49);
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});

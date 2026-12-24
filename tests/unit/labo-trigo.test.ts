import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/trigo/modele';
import { jouer } from './outils-4e';

describe('modèle « trigonométrie sur le terrain »', () => {
  it('les rapports ne dépendent que de l’angle et les triangles sont rectangles', () => {
    for (let angle = 40; angle <= 80; angle += 5) {
      const rapports = M.ECHELLES.map((longueur) => M.triangle(M.trigoDepart('echelle', { longueur, angle })));
      for (const t of rapports) {
        expect(t.oppose / t.hypotenuse).toBeCloseTo(rapports[0].oppose / rapports[0].hypotenuse, 9);
        expect(t.adjacent ** 2 + t.oppose ** 2).toBeCloseTo(t.hypotenuse ** 2, 9);
      }
    }
  });
  it('l’angle lu au clinomètre suffit pour retrouver 20 m, de partout', () => {
    for (let d = 10; d <= 40; d += 0.5) {
      const m = M.placerClinometre(M.trigoDepart('phare'), d);
      const t = M.triangle(m);
      expect(M.juste(m, 'hauteur', M.arrondi(d * M.tan(t.angle) + M.OEIL, 2)), `à ${d} m`).toBe(true);
    }
  });
  it('l’angle de visée du gardien suffit pour retrouver la distance des pirogues', () => {
    for (const d of M.PIROGUES) {
      const m = M.choisirPirogue(M.trigoDepart('pirogue'), d);
      expect(M.juste(m, 'large', M.arrondi(M.GARDIEN / M.tan(M.triangle(m).angle), 1)), `${d} m`).toBe(true);
    }
  });
});

describe('atelier « Le phare et l’échelle »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('phare-echelle-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    for (const l of [3, 4, 6]) {
      j.a.echelle(l);
      j.a.relever();
    }
    expect(j.message()).toContain('ne dépendent que de l’angle');
    j.a.echelle(5);
    j.a.incliner(70);
    expect(j.a.repondre('pied', 1.71)).toBe(false);
    j.a.metre();
    expect(j.a.repondre('pied', 4.7)).toBe(false);
    expect(j.a.repondre('pied', 1.71)).toBe(true);
    j.a.mode('planche');
    j.a.tourner(20);
    j.a.relever();
    j.a.tourner(70);
    j.a.relever();
    expect(j.message()).toContain('complémentaires');
    expect(j.a.repondre('carres', 1)).toBe(true);
    j.a.mode('phare');
    j.mesurer();
    expect(j.a.repondre('hauteur', 18.5)).toBe(false);
    expect(j.a.repondre('hauteur', 20)).toBe(true);
    j.a.mode('pirogue');
    expect(j.a.repondre('large', 40)).toBe(true);
    expect(j.reste()).toEqual([]);
  });
  it('les trois défis sont réalisables', async () => {
    const j = await jouer('phare-echelle-3e');
    const fenetre = j.defi('fenetre');
    j.a.echelle(5);
    j.a.incliner(70);
    j.mesurer();
    expect(fenetre().ok).toBe(true);
    const k = await jouer('phare-echelle-3e');
    const demi = k.defi('demi-droit');
    k.a.placer(18.5);
    expect(k.r().angle).toBe(45);
    k.mesurer();
    expect(demi().ok).toBe(true);
    const l = await jouer('phare-echelle-3e');
    const inconnu = l.defi('inconnu');
    expect(inconnu().ok).toBe(false);
    expect(l.a.repondre('cos', 0.8)).toBe(true);
    expect(l.a.repondre('tan', 0.75)).toBe(true);
    expect(inconnu().ok).toBe(true);
  });
});

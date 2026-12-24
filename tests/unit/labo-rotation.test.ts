import { describe, expect, it } from 'vitest';
import { dist, tourner } from '../../src/lab-engine/models/commun/plan';
import { O, PERDU, PERDU_IMAGES, RAYON, angleCentre, angleInterieur, cote, imageJuste, longueurArc, motifs, peindre, pointsReport, polaire, regler, reporter, rotationDepart, sommets, tour, deplacer, OM } from '../../src/lab-engine/models/rotation/modele';
import { jouer } from './outils-4e';

describe('modèle rotations et polygones', () => {
  it('image d’un point : même distance, bon angle, bon sens', () => {
    const m = rotationDepart('image');
    const p = tourner(polaire(OM, 20), O, 70);
    expect(imageJuste(deplacer(m, 'M′', p.x, p.y))).toBe(true);
    const q = tourner(polaire(OM, 20), O, -70);
    expect(imageJuste(deplacer(m, 'M′', q.x, q.y))).toBe(false);
    const s = tourner(polaire(OM, 20), O, -120);
    expect(imageJuste(deplacer({ ...m, consigne: 1 }, 'M′', s.x, s.y))).toBe(true);
  });
  it('rosace : fermée seulement si l’angle divise 360', () => {
    for (let alpha = 20; alpha <= 120; alpha++) {
      const m = peindre(regler(rotationDepart('rosace'), 'alpha', alpha), true);
      expect(m.verdict!.juste).toBe(360 % alpha === 0);
      if (360 % alpha === 0) expect(m.k * alpha).toBe(360);
      else expect((m.k - 1) * alpha).toBeLessThan(360);
    }
    expect(motifs(40)).toBe(9);
  });
  it('polygone régulier et hexagone au compas', () => {
    for (let n = 3; n <= 12; n++) {
      const s = sommets(n);
      expect(dist(s[0], s[1])).toBeCloseTo(cote(n), 9);
      expect(n * angleInterieur(n)).toBeCloseTo(180 * (n - 2), 9);
      expect(angleCentre(n) + angleInterieur(n)).toBeCloseTo(180, 9);
    }
    expect(cote(6)).toBeCloseTo(RAYON, 9);
    let m = rotationDepart('compas', { corde: 4 });
    for (let i = 0; i < 6; i++) m = reporter(m);
    expect(m.verdict!.juste).toBe(true);
    const l = pointsReport(m);
    expect(dist(l[0], l[6])).toBeLessThan(1e-6);
    expect(Math.abs(tour(4.7).ecart)).toBeGreaterThan(0.005);
    expect(tour(3).ecart).toBeCloseTo(dist(pointsReport(rotationDepart('compas', { corde: 3, reports: 8 }))[8], pointsReport(m)[0]) * Math.sign(tour(3).ecart), 6);
  });
  it('arc et centre perdu', () => {
    expect(longueurArc(360)).toBeCloseTo(2 * Math.PI * 4, 9);
    expect(dist(PERDU.c, PERDU.a)).toBeCloseTo(dist(PERDU.c, PERDU_IMAGES[0]), 9);
    // Un seul point du quadrillage convient.
    let n = 0;
    for (let x = -4; x <= 4; x += 0.5) for (let y = -4; y <= 4; y += 0.5) if (Math.abs(dist({ x, y }, PERDU.a) - dist({ x, y }, PERDU_IMAGES[0])) < 1e-9 && Math.abs(dist({ x, y }, PERDU.b) - dist({ x, y }, PERDU_IMAGES[1])) < 1e-9) n++;
    expect(n).toBe(1);
  });
});

describe('atelier rotations-polygones-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('rotations-polygones-4e');
    j.voirTout();
    j.a.poste('image');
    j.a.verifier();
    expect(j.message()).toContain('même cercle');
    let p = polaire(OM, 90);
    j.a.deplacer('M′', p.x, p.y);
    j.a.verifier();
    expect(j.message()).toContain('sans se déformer');
    j.affichage();
    j.a.sens(1);
    j.a.verifier();
    expect(j.message()).toContain('sens indirect');
    p = polaire(OM, 260);
    j.a.deplacer('M′', p.x, p.y);
    j.a.verifier();
    j.a.poste('rosace');
    j.a.peindre(true);
    expect(j.message()).toContain('chevauche');
    j.a.regler('alpha', 60);
    for (let i = 0; i < 5; i++) j.a.peindre();
    expect(j.message()).toContain('Rosace fermée');
    j.a.regler('alpha', 45);
    j.a.peindre(true);
    j.mesurer();
    j.affichage();
    j.a.poste('polygone');
    j.a.repondre('72', '100');
    expect(j.message()).toContain('180°');
    j.a.repondre('72', '108');
    j.a.regler('n', 7);
    j.a.repondre('51,4', '128,6');
    j.affichage();
    j.a.poste('compas');
    for (let i = 0; i < 8; i++) j.a.reporter();
    expect(j.message()).toMatch(/cm/);
    j.a.regler('corde', 4);
    for (let i = 0; i < 6; i++) j.a.reporter();
    expect(j.message()).toContain('hexagone');
    j.affichage();
    j.a.poste('arc');
    j.a.repondre('18,85');
    expect(j.message()).toContain('fraction');
    j.a.repondre('9,42');
    j.affichage();
    expect(j.reste()).toEqual([]);
  });
  it('défis', async () => {
    const j = await jouer('rotations-polygones-4e');
    let juge = j.defi('neuf');
    j.a.regler('alpha', 60);
    j.a.peindre(true);
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.regler('alpha', 40);
    j.a.peindre(true);
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('centre');
    j.a.verifier();
    j.a.deplacer('O', PERDU.c.x, PERDU.c.y);
    j.a.verifier();
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('angle140');
    j.a.verifier();
    j.a.regler('n', 9);
    j.a.verifier();
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
  });
});

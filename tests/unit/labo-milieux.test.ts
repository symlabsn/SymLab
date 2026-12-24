import { describe, expect, it } from 'vitest';
import { dist, milieu, tourner } from '../../src/lab-engine/models/commun/plan';
import { auxMilieux, deplacer, ecart, hausser, largeur, milieuxChamp, milieuxDepart, milieuxFanion, noter, penteIJ, pointI, pointJ, repondre } from '../../src/lab-engine/models/milieux/modele';
import { jouer } from './outils-4e';

const planter = (m: ReturnType<typeof milieuxDepart>) => {
  const { A, B, C } = m.pts;
  const [i, j] = [milieu(A, B), milieu(A, C)];
  return deplacer(deplacer(m, 'I', i.x + 0.05, i.y), 'J', j.x, j.y + 0.05);
};
describe('modèle droites des milieux', () => {
  it('IJ vaut la moitié de BC et reste parallèle, où que soit A', () => {
    for (const [x, y] of [[-4, -4], [0, -3], [4, -2]]) {
      const m = planter(deplacer(milieuxDepart(), 'A', x, y));
      expect(auxMilieux(m)).toBe(true);
      expect(dist(pointI(m), pointJ(m))).toBeCloseTo(3.75, 9);
      expect(ecart(m)).toBeCloseTo(0, 6);
    }
    expect(largeur(milieuxDepart())).toBeCloseTo(7.5, 9);
    expect(largeur(milieuxDepart('etang'))).toBeCloseTo(6.5, 9);
    expect(ecart(milieuxDepart())).toBeGreaterThan(5);
  });
  it('charpente : horizontale seulement au milieu', () => {
    let m = hausser(milieuxDepart('charpente'), 2.2);
    expect(Math.abs(penteIJ(m))).toBeGreaterThan(5);
    m = deplacer(m, 'J', 1.2, 3.5);
    expect(m.tj).toBe(0.5);
    expect(penteIJ(m)).toBeCloseTo(0, 9);
    expect(deplacer(m, 'I', 0, 0)).toBe(m);
  });
  it('les coins pivotés recouvrent le triangle central', () => {
    const m = milieuxDepart('fanion');
    const { I, J, K } = milieuxFanion(m);
    expect(dist(tourner(m.pts.A, milieu(I, J), 180), K)).toBeCloseTo(0, 9);
    expect(dist(tourner(m.pts.B, milieu(K, I), 180), J)).toBeCloseTo(0, 9);
    expect(dist(tourner(m.pts.C, milieu(J, K), 180), I)).toBeCloseTo(0, 9);
  });
  it('champ : toujours un parallélogramme', () => {
    let m = milieuxDepart('champ');
    m = noter(noter(m));
    expect(m.essais).toHaveLength(1);
    m = noter(deplacer(m, 'A', -1, 1));
    m = noter(deplacer(m, 'C', 5, -1));
    const [i, j, k, l] = milieuxChamp(m);
    expect(dist(i, j)).toBeCloseTo(dist(k, l), 9);
    expect(repondre(m, 'parallelogramme').verdict!.juste).toBe(true);
  });
});

describe('atelier droites-milieux-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('droites-milieux-4e');
    j.voirTout();
    j.a.poste('marigot');
    j.a.noter();
    expect(j.message()).toContain('pas encore');
    const placer = () => {
      const { A, B, C } = j.m().pts;
      j.a.deplacer('I', (A.x + B.x) / 2, (A.y + B.y) / 2);
      j.a.deplacer('J', (A.x + C.x) / 2, (A.y + C.y) / 2);
    };
    placer();
    j.a.noter();
    j.a.deplacer('A', 2, -3);
    j.a.noter();
    j.mesurer();
    j.affichage();
    expect(j.a.largeur('3,75')).toBe(false);
    expect(j.a.largeur('7,5')).toBe(true);
    j.a.poste('charpente');
    j.a.noter();
    expect(j.message()).toContain('penche');
    placer();
    j.a.noter();
    j.mesurer();
    j.affichage();
    j.a.poste('fanion');
    j.a.noter();
    expect(j.message()).toContain('pivoter');
    for (const s of ['A', 'B', 'C']) j.a.pivoter(s);
    expect(j.message()).toContain('superposables');
    j.a.noter();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('droites-milieux-4e');
    let juge = j.defi('etang');
    j.a.largeur('6.5');
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('champ');
    j.a.nature('parallelogramme');
    expect(j.message()).toContain('trois formes');
    j.a.noter();
    j.a.deplacer('A', -1, 1);
    j.a.noter();
    j.a.deplacer('C', 1.2, -1);
    j.a.noter();
    j.a.nature('rectangle');
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.nature('parallelogramme');
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('commande');
    j.mesurer();
    expect(juge().ok).toBe(false);
    let trouve = false;
    for (let x = -5.4; x < -2 && !trouve; x += 0.1)
      for (let y = -3.6; y < 0 && !trouve; y += 0.1) {
        j.a.deplacer('B', x, y);
        trouve = Math.abs(j.r().pm - 9) <= 0.04;
      }
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

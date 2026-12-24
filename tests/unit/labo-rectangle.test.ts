import { describe, expect, it } from 'vitest';
import { dist } from '../../src/lab-engine/models/commun/plan';
import { MURS, angleArene, attendu, cuves, deplacer, eaux, egalite, grandAngle, hauteurEchelle, noeud, poteau, rectangleDepart, remplir, troisieme } from '../../src/lab-engine/models/rectangle/modele';
import { machine } from '../../src/lab-engine/web/rectangle/figure';
import { jouer } from './outils-4e';

const aire = (l: { x: number; y: number }[]) => Math.abs(l.reduce((s, p, i) => s + p.x * l[(i + 1) % l.length].y - p.y * l[(i + 1) % l.length].x, 0)) / 2;
describe('modèle triangle rectangle', () => {
  it('cuves : égalité seulement pour 90°, eau conservée', () => {
    const m = rectangleDepart();
    expect(troisieme(3, 4, 90)).toBe(5);
    expect(eaux(m, 1)).toEqual([0, 9, 16]);
    for (const angle of [75, 90, 105]) {
      const k = { ...m, angle };
      for (const f of [0, 0.4, 1]) expect(eaux(k, f).reduce((s, v) => s + v, 0)).toBeCloseTo(troisieme(3, 4, angle) ** 2, 9);
    }
    expect(eaux({ ...m, angle: 105 }, 1)[0]).toBeGreaterThan(5);
    expect(eaux({ ...m, angle: 75 }, 1)[2]).toBeLessThan(16);
    const c = cuves(m);
    expect([c.bc, c.ab, c.ac].map(aire).map(Math.round)).toEqual([25, 9, 16]);
    const r = machine({ ...m, angle: 75 }, 180, 1);
    expect(aire(r.eau[2])).toBeCloseTo(eaux({ ...m, angle: 75 }, 1)[2], 3);
    expect(remplir(c.ab, 0)).toEqual([]);
  });
  it('échelles, poteau, murs', () => {
    expect(attendu(rectangleDepart('echelle'))).toBeCloseTo(1.4, 9);
    expect(attendu(rectangleDepart('pompiers'))).toBeCloseTo(1.6, 9);
    expect(hauteurEchelle(rectangleDepart('echelle', { d: 1.4 }))).toBeCloseTo(4.8, 9);
    expect(poteau()).toBeCloseTo(2.88, 9);
    expect(MURS.map(([, l]) => egalite(l).vraie)).toEqual([true, false, true]);
    expect(grandAngle([3, 4, 5])).toBe(90);
    expect(grandAngle([3, 4, 5.2])).toBeGreaterThan(90);
  });
  it('arène et corde', () => {
    const m = deplacer(rectangleDepart('arene'), 'A', 3.1, 4.05);
    expect(Math.hypot(m.a.x, m.a.y)).toBeCloseTo(5, 9);
    expect(angleArene(m)).toBe(90);
    expect(angleArene(deplacer(m, 'A', 0, 2))).toBeGreaterThan(90);
    expect(angleArene(deplacer(m, 'A', 0, 5.6))).toBeLessThan(90);
    expect(noeud(noeud(rectangleDepart('corde'), 0, 3), 1, 4).noeuds).toEqual([3, 4, 5]);
    expect(dist(m.a, m.a)).toBe(0);
  });
});

describe('atelier triangle-rectangle-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('triangle-rectangle-4e');
    j.voirTout();
    j.a.poste('cuves');
    j.a.retourner();
    expect(j.message()).toContain('9 + 16 = 25');
    j.mesurer();
    j.affichage();
    for (const g of [75, 105]) {
      j.a.cote('angle', g);
      j.a.retourner();
      j.affichage();
    }
    expect(j.message()).toContain('obtus');
    j.a.poste('echelle');
    j.a.noter();
    j.a.deplacer('P', 2, 0);
    j.a.noter();
    expect(j.a.repondre('2')).toBe(false);
    expect(j.a.repondre('1,4')).toBe(true);
    j.affichage();
    j.a.poste('corde');
    j.a.juger('non');
    j.a.noeud(0, 3);
    j.a.noeud(1, 4);
    j.a.juger('non');
    expect(j.message()).toContain('Compare');
    j.a.juger('oui');
    j.affichage();
    j.a.poste('arene');
    j.a.noter();
    for (const t of [30, 80, 140]) {
      j.a.deplacer('A', 5 * Math.cos((t * Math.PI) / 180), 5 * Math.sin((t * Math.PI) / 180));
      j.a.noter();
    }
    expect(j.message()).toContain('cercle de diamètre');
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('triangle-rectangle-4e');
    let juge = j.defi('murs');
    for (const [i, c] of [[0, 'oui'], [1, 'non'], [2, 'oui']] as const) {
      j.a.mur(i);
      j.a.juger(c);
      j.affichage();
    }
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('poteau');
    expect(j.a.repondre('3')).toBe(false);
    j.a.repondre('2,88');
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    juge = j.defi('pompiers');
    j.a.repondre('1,6');
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

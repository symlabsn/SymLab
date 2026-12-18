// Animaux sculptés : champs de distance (formes de base, unions douces) et fichiers de maillage
// générés (public/modeles/animaux), qui doivent correspondre aux squelettes d'animation.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cone, ellipsoide, scene, smin } from '../../src/lab-engine/web/svt3d/sculpture/sdf.js';
import cheval, { AV, AR } from '../../src/lab-engine/web/svt3d/sculpture/cheval.js';
import mouton from '../../src/lab-engine/web/svt3d/sculpture/mouton.js';

function entete(nom: string) {
  const b = readFileSync(`public/modeles/animaux/${nom}.bin`);
  expect(b.subarray(0, 4).toString()).toBe('SYMA');
  const l = b.readUInt32LE(8);
  return JSON.parse(b.subarray(12, 12 + l).toString());
}

describe('sculpture par champs de distance', () => {
  it('ellipsoïde : nulle sur la surface, négative dedans, positive dehors', () => {
    const e = ellipsoide([1, 2, 3], [0.3, 0.2, 0.1]);
    expect(e.d(1.3, 2, 3)).toBeCloseTo(0, 6);
    expect(e.d(1, 2.2, 3)).toBeCloseTo(0, 6);
    expect(e.d(1, 2, 3)).toBeLessThan(0);
    expect(e.d(2, 2, 3)).toBeCloseTo(0.7, 2);
  });
  it('cône arrondi : distance exacte aux deux bouts et sur le côté', () => {
    const c = cone([0, 0, 0], [1, 0, 0], 0.2, 0.1);
    expect(c.d(-0.5, 0, 0)).toBeCloseTo(0.3, 6);
    expect(c.d(1.4, 0, 0)).toBeCloseTo(0.3, 6);
    expect(c.d(0.5, 0.15, 0)).toBeCloseTo(0, 2);
  });
  it('union douce : jamais au-dessus du minimum, égale loin du raccord', () => {
    expect(smin(0.3, 0.1, 0.05)).toBeCloseTo(0.1, 9);
    expect(smin(0.1, 0.12, 0.05)).toBeLessThan(0.1);
  });
  it('scène : le saut des formes lointaines ne change pas le résultat (au millimètre)', () => {
    const formes = cheval.formes();
    const s = scene(formes);
    const brut = (x: number, y: number, z: number) => {
      let d = 1e9;
      for (const e of s.elements) {
        const v = e.d(x, y, z);
        d = e.op === '-' ? -smin(-d, v, e.k) : e.op === '&' ? -smin(-d, -v, e.k) : smin(d, v, e.k);
      }
      return d;
    };
    const points: [number, number, number][] = [[0, 1.15, 0], [0.6, 0.3, 0.17], [1.4, 1.6, 0.03], [-0.9, 1.3, 0.1], [0.2, 2.5, 0.5]];
    for (const [x, y, z] of points) expect(s.d(x, y, z)).toBeCloseTo(brut(x, y, z), 3);
  });
  it('cheval : les articulations des membres sont dans la peau', () => {
    const s = scene(cheval.formes());
    for (const j of [AV.coude, AV.carpe, AV.boulet, AR.grasset, AR.jarret, AR.boulet]) expect(s.d(j[0], j[1], 0.17)).toBeLessThan(0);
    // Sabots posés au sol, garrot vers 1,5 m.
    expect(s.d(0.6, 0.004, 0.17)).toBeLessThan(0);
    expect(s.d(0.6, -0.01, 0.17)).toBeGreaterThan(0);
    let y = 2;
    while (s.d(0.42, y, 0) > 0) y -= 0.002;
    expect(y).toBeGreaterThan(1.46);
    expect(y).toBeLessThan(1.58);
  });
});

describe('fichiers des animaux sculptés', () => {
  it.each([
    ['cheval', cheval],
    ['mouton', mouton],
  ])('%s : en-tête, os du squelette et taille raisonnable', (nom, def) => {
    const h = entete(nom);
    expect(h.os).toEqual(def.os);
    expect(h.n).toBeGreaterThan(5000);
    expect(h.ni / 3).toBeLessThanOrEqual(def.triangles);
    expect(h.min[1]).toBeGreaterThanOrEqual(-0.001);
    const taille = readFileSync(`public/modeles/animaux/${nom}.bin`).length;
    expect(taille).toBeLessThan(450 * 1024);
  });
});

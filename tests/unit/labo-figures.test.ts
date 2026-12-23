import { describe, expect, it } from 'vitest';
import * as F from '../../src/lab-engine/models/figures/modele';
import { moteurFigures, resoudreFigures } from '../../src/lab-engine/models/figures/moteur';

const hasard = (graine: number) => {
  let a = graine;
  return () => {
    a = (a * 16807) % 2147483647;
    return a / 2147483647;
  };
};
/** Suite de déplacements au hasard, avec et sans calage sur le quadrillage. */
function promener(f: F.Planche, n = 200, graine = 7): F.Planche[] {
  const r = hasard(graine);
  const vus: F.Planche[] = [];
  for (let k = 0; k < n; k++) {
    f = F.deplacer({ ...f, aimant: r() > 0.4 }, Math.floor(r() * f.points.length), { x: (r() - 0.5) * 22, y: (r() - 0.5) * 14 });
    if (k % 9 === 0) f = F.tourner(f, 15);
    vus.push(f);
  }
  return vus;
}
const QUADRIS = ['parallelogramme', 'trapeze', 'rectangle', 'losange', 'carre'] as const;

describe('modèle figures mobiles', () => {
  it.each(QUADRIS)('%s : la figure garde sa nature et reste sur la planche', (famille) => {
    const vus = promener(F.plancheDepart(famille));
    expect(new Set(vus.map((v) => JSON.stringify(v.points))).size).toBeGreaterThan(20);
    for (const v of vus) {
      expect(F.analyserQuadri(v.points).natures, JSON.stringify(v.points)).toContain(famille);
      expect(v.points.every(F.dansPlanche)).toBe(true);
    }
  });
  it.each([['trapeze', 'isocele'], ['trapeze', 'rectangle'], ['triangle', 'isocele'], ['triangle', 'equilateral'], ['triangle', 'rectangle']] as const)('%s %s : la variante est gardée', (famille, variante) => {
    const vus = promener(F.choisirVariante(F.plancheDepart(famille), variante));
    expect(new Set(vus.map((v) => JSON.stringify(v.points))).size).toBeGreaterThan(10);
    for (const v of vus) {
      if (famille === 'triangle') expect(F.analyserTriangle(v.points).nature).toContain(variante);
      else {
        const q = F.analyserQuadri(v.points);
        if (variante === 'isocele') expect(q.diagonales[0]).toBeCloseTo(q.diagonales[1], 6);
        else expect(q.angles[0]).toBeCloseTo(90, 6);
      }
    }
  });
  it.each(Object.keys(F.A_JUGER).filter((f) => f !== 'libre') as F.Famille[])('%s : chaque propriété « toujours vraie » l’est partout, les autres ont un contre-exemple', (famille) => {
    const vus = promener(F.plancheDepart(famille), 300).map((v, k) => (famille === 'symetrie' && k % 2 ? F.deplacerCentre(v, { x: (k % 9) - 4, y: (k % 5) - 2 }) : v));
    for (const [id, toujours] of F.A_JUGER[famille]) {
      const vrais = vus.filter((v) => F.PROPRIETES[id].verifie(v.points, v.centre)).length;
      if (toujours) expect(vrais, id).toBe(vus.length);
      else expect(vrais, id).toBeLessThan(vus.length);
    }
  });
  it('losange à barres rigides : le côté ne change pas', () => {
    const f = { ...F.plancheDepart('losange'), rigide: true, aimant: false };
    const c = F.distance(f.points[0], f.points[1]);
    const g = F.deplacer(f, 0, { x: -3, y: 1 });
    expect(g.points[0]).toEqual({ x: -3, y: 1 });
    expect(F.distance(g.points[1], g.points[2])).toBeCloseTo(c, 9);
    // Au-delà de la longueur des barres, le mouvement est impossible.
    expect(F.deplacer(f, 0, { x: -9, y: 0 })).toBe(f);
  });
  it('natures : un carré est aussi rectangle et losange ; un cerf-volant n’a pas de nom', () => {
    expect(F.analyserQuadri(F.plancheDepart('carre').points).natures).toEqual(['trapeze', 'parallelogramme', 'rectangle', 'losange', 'carre']);
    expect(F.natureDe([{ x: 0, y: -4 }, { x: 3, y: 0 }, { x: 0, y: 2 }, { x: -3, y: 0 }])).toBe('libre');
    expect(F.analyserQuadri([{ x: 0, y: 0 }, { x: 4, y: 4 }, { x: 4, y: 0 }, { x: 0, y: 4 }]).croise).toBe(true);
  });
  it('triangle : construction avec trois données', () => {
    const t = F.construireTriangle({ type: 'ccc', ab: 5, ac: 4, bc: 3 }).points!;
    expect(F.analyserTriangle(t).angles[2]).toBeCloseTo(90, 6);
    expect(F.construireTriangle({ type: 'ccc', ab: 9, ac: 3, bc: 4 })).toMatchObject({ points: null });
    expect(F.construireTriangle({ type: 'ccc', ab: 7, ac: 3, bc: 4 }).raison).toContain('7');
    const u = F.construireTriangle({ type: 'aca', ab: 6, a: 50, b: 70 }).points!;
    expect(F.analyserTriangle(u).angles[2]).toBeCloseTo(60, 6);
    expect(F.construireTriangle({ type: 'aca', ab: 6, a: 110, b: 70 }).points).toBeNull();
    const v = F.construireTriangle({ type: 'cac', ab: 6, ac: 6, a: 60 }).points!;
    expect(F.analyserTriangle(v).nature).toContain('equilateral');
  });
  it('triangle rectangle 6-8-10 : orthocentre au sommet, centre du cercle au milieu de l’hypoténuse', () => {
    const t = F.analyserTriangle([{ x: 0, y: 0 }, { x: 8, y: 0 }, { x: 0, y: 6 }]);
    expect(t.rayon).toBeCloseTo(5, 9);
    expect(t.circonscrit.x).toBeCloseTo(4, 9);
    expect(t.orthocentre.x).toBeCloseTo(0, 9);
    // Centre du cercle inscrit à la même distance des trois côtés : (6 + 8 − 10) : 2 = 2.
    expect(t.inscrit.x).toBeCloseTo(2, 9);
    expect(t.inscrit.y).toBeCloseTo(2, 9);
  });
  it('symétrie : A′ placé par l’élève, figure confondue avec son image', () => {
    let f = F.plancheDepart('symetrie');
    expect(F.essaiJuste(f)).toBe(false);
    f = F.deplacerEssai(f, { x: 7, y: 1 });
    expect(F.essaiJuste(f)).toBe(true);
    expect(moteurFigures.mesurer(f, resoudreFigures(f)).texte).toContain('A′ est le symétrique');
    const p = F.plancheDepart('parallelogramme').points;
    expect(F.aCentreDeSymetrie(p, F.milieu(p[0], p[2]))).toBe(true);
    expect(F.aCentreDeSymetrie(f.points, f.centre)).toBe(false);
  });
  it('avis : tous justes, puis un faux', () => {
    let f = F.plancheDepart('rectangle');
    for (const [id, v] of F.A_JUGER.rectangle) f = F.juger(f, id, v ? 'toujours' : 'pas-toujours');
    expect(F.avisTousJustes(f)).toBe(true);
    expect(F.avisTousJustes(F.juger(f, 'quatre-cotes', 'toujours'))).toBe(false);
  });
  it('mesures : rectangle 8 × 5, aire 40, périmètre 26', () => {
    const f = F.plancheDepart('rectangle');
    const r = resoudreFigures(f);
    expect(r).toMatchObject({ aire: 40, perimetre: 26, hauteur: 5, nature: 'rectangle' });
    expect(moteurFigures.mesurer(f, r).texte).toContain('AB = 8 cm');
    expect(F.nf(10)).toBe('10');
    expect(F.nf(0.5)).toBe('0,5');
    expect(F.deg(60)).toBe('60°');
    expect(F.nf(100, 0)).toBe('100');
  });
});

import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/fouilles/modele';
import { equation } from '../../src/lab-engine/models/fouilles/moteur';
import { jouer } from './outils-4e';

describe('modèle « repérage dans le plan »', () => {
  it('les douze pierres sont à 5 unités du centre et ABCD est un carré', () => {
    expect(M.COURONNE).toHaveLength(12);
    for (const p of M.COURONNE) expect(M.distance(M.CENTRE, p)).toBeCloseTo(M.RAYON, 12);
    const [A, B, C] = [M.point('A'), M.point('B'), M.point('C')];
    for (const p of [A, B, C, M.ENFOUIE]) expect(M.COURONNE.some((q) => M.egal(p, q))).toBe(true);
    expect(M.vecteur(A, M.ENFOUIE)).toEqual(M.vecteur(B, C));
    expect(M.produit(M.vecteur(B, A), M.vecteur(B, C))).toBe(0);
    expect(M.distance(A, B)).toBeCloseTo(M.distance(B, C), 12);
    expect(M.milieu(A, C)).toEqual(M.CENTRE);
  });
  it('les fiches du carnet mènent aux bons points', () => {
    const p = Object.fromEntries(M.OBJETS.map((o) => [o.id, o.p]));
    expect(M.vecteur(p.jarre, p.lance)).toEqual([-4.5, -2]);
    expect(M.milieu(p.jarre, p.perles)).toEqual(p.bracelet);
  });
  it('les tracés passent par les points annoncés', () => {
    for (const t of M.TRACES) for (const [x, y] of Object.values(t.points)) expect(t.a * x + t.b).toBeCloseTo(y, 12);
    const [t0, t1, t2] = M.TRACES;
    expect(t0.a * t1.a).toBe(-1);
    expect(t2.a).toBe(t0.a);
    expect(t2.a * M.point('A')[0] + t2.b).toBe(M.point('A')[1]);
    expect([equation(0.5, -1), equation(-1, 0), equation(0, 2), equation(1, 3)]).toEqual(['y = 0,5x − 1', 'y = −x', 'y = 2', 'y = x + 3']);
  });
});

describe('atelier « Le cercle de pierres »', () => {
  const creuser = (j: Awaited<ReturnType<typeof jouer>>, ...points: number[][]) => points.forEach(([x, y]) => { j.a.placer(x, y); j.a.fouiller(); });
  it('joue le protocole en entier', async () => {
    const j = await jouer('fouilles-reperage-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    creuser(j, [3, -2], [-5, 2]);
    expect(j.message()).toContain('Perles trouvées en (−5 ; 2)');
    creuser(j, [-1.5, -4], [-1, 0], [0, 3]);
    expect(j.message()).toContain('Rien ici');
    j.a.mode('mesure');
    expect(j.a.repondre('vecteur', [-6, 8])).toBe(false);
    expect(j.a.repondre('vecteur', [6, -8])).toBe(true);
    expect(j.a.repondre('distance', [10])).toBe(true);
    expect(j.a.repondre('milieu', [1, -1])).toBe(true);
    expect(j.a.repondre('produit', [0])).toBe(true);
    j.mesurer();
    j.a.mode('laser');
    j.a.regler('a', 0.5);
    j.a.allumer();
    expect(j.message()).toContain('Cherche b');
    j.a.regler('b', -1);
    j.a.allumer();
    j.a.trace('1');
    j.a.regler('a', -2);
    j.a.regler('b', 4);
    j.a.allumer();
    j.a.mode('cercle');
    j.a.tendre();
    expect(j.message()).toContain('différentes');
    j.a.placer(1, -1);
    j.a.tendre();
    expect(j.message()).toContain('égales');
    expect(j.reste()).toEqual([]);
  });
  it('les trois défis sont réalisables', async () => {
    const j = await jouer('fouilles-reperage-3e');
    const pierre = j.defi('pierre');
    creuser(j, [-3, -4]);
    expect(pierre().ok).toBe(true);
    const k = await jouer('fouilles-reperage-3e');
    const parallele = k.defi('parallele');
    k.a.regler('a', 0.5);
    k.a.regler('b', 4);
    k.a.allumer();
    expect(parallele().ok).toBe(true);
    const l = await jouer('fouilles-reperage-3e');
    const precision = l.defi('precision');
    creuser(l, [0, 0], [1, 1], [3, -2], [-5, 2], [-1.5, -4], [-1, 0]);
    expect(precision().ok).toBe(false);
    l.a.reboucher();
    creuser(l, [3, -2], [-5, 2], [-1.5, -4], [-1, 0]);
    expect(precision().ok).toBe(true);
  });
});

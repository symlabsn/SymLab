import { describe, expect, it } from 'vitest';
import { dist, distDroite, milieu } from '../../src/lab-engine/models/commun/plan';
import { angles, concours, dedans, deplacer, distances, droite, ecartPoints, noter, penche, placer, point, remarquablesDepart, tracer, typeTriangle, type Famille, type PosteR } from '../../src/lab-engine/models/remarquables/modele';
import { jouer } from './outils-4e';

const tout = (p: PosteR) => placer(tracer(tracer(tracer(remarquablesDepart(p), 'A'), 'B'), 'C'));
describe('modèle droites remarquables', () => {
  it('les trois droites de chaque famille sont concourantes', () => {
    const t = remarquablesDepart('quatre').pts;
    for (const f of ['mediatrices', 'hauteurs', 'medianes', 'bissectrices'] as Famille[]) {
      const [p, u] = droite(t, f, 'C');
      expect(distDroite(concours(t, f), p, { x: p.x + u.x, y: p.y + u.y })).toBeCloseTo(0, 9);
    }
  });
  it('propriétés des quatre points', () => {
    const [a, b, c] = distances(tout('puits'));
    expect(a).toBeCloseTo(b, 9);
    expect(b).toBeCloseTo(c, 9);
    const d = distances(tout('plaque'));
    expect(d[0] / d[2]).toBeCloseTo(2 / 3, 9);
    const r = distances(tout('bassin'));
    expect(r[0]).toBeCloseTo(r[2], 9);
    expect(penche(remarquablesDepart('plaque'))).toBeGreaterThan(5);
    expect(penche(tout('plaque'))).toBe(0);
  });
  it('angle droit accroché, position du point selon le triangle', () => {
    let m = tout('puits');
    expect(typeTriangle(m.pts)).toBe('aigu');
    expect(dedans(m.pts, m.p)).toBe(true);
    const c = milieu(m.pts.B, m.pts.C);
    m = deplacer(m, 'A', c.x, c.y + dist(m.pts.B, m.pts.C) / 2);
    expect(typeTriangle(m.pts)).toBe('rectangle');
    expect(dist(m.p, c)).toBeCloseTo(0, 6);
    m = deplacer(m, 'A', 0, 0.6);
    expect(typeTriangle(m.pts)).toBe('obtus');
    expect(dedans(m.pts, m.p)).toBe(false);
    expect(angles(m.pts).reduce((s, v) => s + v, 0)).toBeCloseTo(180, 6);
    expect(noter(m).resolues).toContain('puits:obtus');
  });
  it('équilatéral : les quatre points sont confondus', () => {
    let m = remarquablesDepart('quatre');
    m = deplacer(deplacer(deplacer(m, 'B', -3, -2), 'C', 3, -2), 'A', 0, -2 + 3 * Math.sqrt(3));
    expect(ecartPoints(m.pts)).toBeLessThan(0.12);
  });
});

describe('atelier droites-remarquables-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('droites-remarquables-4e');
    j.voirTout();
    j.a.poste('puits');
    j.a.placer();
    expect(j.message()).toContain('au moins deux');
    for (const s of ['A', 'B']) j.a.tracer(s);
    const o = point(j.m());
    j.a.deplacer('P', o.x + 0.1, o.y);
    j.a.noter();
    expect(j.message()).toContain('troisième');
    j.a.tracer('C');
    expect(j.message()).toContain('concourantes');
    j.a.noter();
    j.mesurer();
    j.affichage();
    const { B, C } = j.m().pts;
    j.a.deplacer('A', (B.x + C.x) / 2, (B.y + C.y) / 2 + dist(B, C) / 2);
    j.a.noter();
    expect(j.message()).toContain('hypoténuse');
    j.a.deplacer('A', 0, 0.6);
    j.a.noter();
    for (const p of ['sentiers', 'plaque', 'bassin']) {
      j.a.poste(p);
      j.a.noter();
      for (const s of ['A', 'B', 'C']) j.a.tracer(s);
      j.a.placer();
      j.a.noter();
      j.mesurer();
      j.affichage();
    }
    expect(j.reste()).toEqual([]);
  });
  it('défis', async () => {
    const j = await jouer('droites-remarquables-4e');
    let juge = j.defi('metre');
    j.mesurer();
    expect(juge().ok).toBe(false);
    const o = point(j.m());
    j.a.deplacer('P', o.x, o.y);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('rayon');
    for (const s of ['A', 'B', 'C']) j.a.tracer(s);
    j.a.placer();
    j.mesurer();
    expect(juge().ok).toBe(false);
    for (let y = 4; y > 0.5 && Math.abs(Math.min(...j.r().d) - 1.5) > 0.04; y -= 0.1) j.a.deplacer('A', -1.4, y);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('confondus');
    j.a.deplacer('B', -3, -2);
    j.a.deplacer('C', 3, -2);
    j.a.deplacer('A', 0, 3.2);
    j.a.noter();
    expect(j.message()).toContain('équilatéral');
    j.mesurer();
    expect(juge().ok).toBe(true);
    j.affichage();
    j.a.autrePlaque();
    expect(j.m().plaque).toBe(1);
  });
});

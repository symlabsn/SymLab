import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/pagne/modele';
import { jouer } from './outils-4e';

const TOILE = (p: M.V2) => Math.abs(p[0]) + M.RAYON_MOTIF <= 7.05 && Math.abs(p[1]) + M.RAYON_MOTIF <= 5.05;
describe('modèle « transformations du plan »', () => {
  it('la figure transformée est l’image point par point', () => {
    const pts: M.V2[] = [[0, 0], M.BEC, [-0.7, 0.4]];
    for (const e of M.ENIGMES) {
      const g = M.transformer(e.depart, e.t);
      for (const q of pts) {
        const [a, b] = [M.pointMotif(g, q), M.image(M.pointMotif(e.depart, q), e.t)];
        expect(a[0]).toBeCloseTo(b[0], 9);
        expect(a[1]).toBeCloseTo(b[1], 9);
      }
      expect(TOILE(e.depart.p) && TOILE(g.p), e.nom).toBe(true);
    }
  });
  it('deux symétries successives valent la transformation unique, pour tous les réglages', () => {
    for (const config of ['paralleles', 'secants', 'centres'] as const) for (const ecart of [1.5, 3, 5]) for (const theta of [15, 45, 75, 90]) {
      const m = { ...M.pagneDepart('deux'), config, ecart, theta, etapes: 2 };
      const f = M.figures(m);
      expect(M.memePose(f[2].pose, M.transformer(f[0].pose, M.composee(m))), `${config} ${ecart} ${theta}`).toBe(true);
      expect(f.every((x) => TOILE(x.pose.p)), `${config} ${ecart} ${theta}`).toBe(true);
    }
  });
});

describe('atelier « Le pagne au pochoir »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('pagne-pochoir-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.regler({ u: [6, 3] });
    j.a.appliquer();
    expect(j.message()).toContain('pas la bonne place');
    j.a.regler({ u: [6, -3] });
    j.a.appliquer();
    j.a.enigme('1');
    j.a.appliquer();
    expect(j.message()).toContain('retournée');
    j.a.regler({ type: 'symetrie', c: [1, 3], phi: 90 });
    j.a.appliquer();
    j.a.enigme('2');
    j.a.regler({ type: 'rotation', c: [-1, -1], angle: 90 });
    j.a.appliquer();
    expect(j.message()).toContain('orientation');
    j.a.regler({ angle: -90 });
    j.a.appliquer();
    j.a.mode('deux');
    expect(j.a.repondre(8)).toBe(false);
    const composer = (config: string, nature: string, v: number) => {
      j.a.config(config);
      j.a.symetrie();
      j.a.symetrie();
      j.a.nature(nature);
      return j.a.repondre(v);
    };
    expect(composer('paralleles', 'translation', 4)).toBe(false);
    expect(j.a.repondre(8)).toBe(true);
    j.mesurer();
    expect(composer('secants', 'rotation', 90)).toBe(true);
    j.a.deux({ theta: 90 });
    j.a.symetrie();
    j.a.symetrie();
    j.a.nature('centrale');
    expect(j.a.repondre(NaN)).toBe(true);
    expect(composer('centres', 'translation', 8)).toBe(true);
    expect(j.reste()).toEqual([]);
  });
  it('les trois défis sont réalisables', async () => {
    const j = await jouer('pagne-pochoir-3e');
    const biais = j.defi('biais');
    j.a.regler({ type: 'symetrie', c: [2, 2], phi: 45 });
    j.a.appliquer();
    expect(biais().ok).toBe(true);
    const k = await jouer('pagne-pochoir-3e');
    const tour = k.defi('angle150');
    k.a.deux({ theta: 75 });
    k.a.symetrie();
    k.a.symetrie();
    k.a.nature('rotation');
    k.a.repondre(150);
    expect(tour().ok).toBe(true);
    const l = await jouer('pagne-pochoir-3e');
    const rosace = l.defi('rosace');
    l.a.alpha(90);
    for (let i = 0; i < 5; i++) l.a.tourner();
    expect(rosace().ok).toBe(false);
    l.a.alpha(60);
    for (let i = 0; i < 5; i++) l.a.tourner();
    expect(rosace().ok).toBe(true);
  });
});

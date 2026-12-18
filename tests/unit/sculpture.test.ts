// Animaux sculptés : champs de distance (formes de base, unions douces) et fichiers de maillage
// générés (public/modeles/animaux), qui doivent correspondre aux squelettes d'animation.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cone, ellipsoide, groupe, scene, smin } from '../../src/lab-engine/web/svt3d/sculpture/sdf.js';
import cheval, { AV, AR } from '../../src/lab-engine/web/svt3d/sculpture/cheval.js';
import mouton from '../../src/lab-engine/web/svt3d/sculpture/mouton.js';
import pigeon from '../../src/lab-engine/web/svt3d/sculpture/pigeon.js';
import pigeonPlis from '../../src/lab-engine/web/svt3d/sculpture/pigeon-plis.js';
import pigeonAile from '../../src/lab-engine/web/svt3d/sculpture/pigeon-aile.js';
import tilapia, { osDe } from '../../src/lab-engine/web/svt3d/sculpture/tilapia.js';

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
  it('groupe : sous-scène gonflée, boîte réduite par une coupe', () => {
    const g = groupe([ellipsoide([0, 0, 0], [0.1, 0.1, 0.1])], { decalage: 0.02 });
    expect(g.d(0.12, 0, 0)).toBeCloseTo(0, 6);
    const coupe = scene([ellipsoide([0, 0, 0], [1, 1, 1]), { ...ellipsoide([0.5, 0, 0], [0.2, 0.2, 0.2]), op: '&', k: 0 }]);
    expect(coupe.boite()[0]).toBeCloseTo(0.3, 6);
    expect(coupe.boite()[3]).toBeCloseTo(0.7, 6);
  });
  it('pigeon : articulations dans la peau, doigts posés, ailes repliées au-dessus du flanc', () => {
    const s = scene(pigeon.formes());
    // Cou, genou, cheville (repère du squelette d'animation).
    for (const [x, y, z] of [[0.058, 0.022, 0], [0.092, 0.056, 0], [0.016, -0.034, 0.015], [-0.004, -0.06, 0.016]]) expect(s.d(x, y, z)).toBeLessThan(0);
    // Doigt médian : dessous au niveau de l'articulation du pied (le sol quand l'oiseau est posé).
    expect(s.d(0.014, -0.0832, 0.016)).toBeLessThan(0);
    expect(s.d(0.014, -0.0856, 0.016)).toBeGreaterThan(0);
    // Bout du bec vers 14 cm devant le corps.
    expect(s.d(0.14, 0.052, 0)).toBeLessThan(0);
    expect(s.d(0.146, 0.052, 0)).toBeGreaterThan(0);
    const plis = scene(pigeonPlis.formes());
    const bord = (sc: ReturnType<typeof scene>, x: number, y: number) => {
      let z = 0.08;
      while (z > 0 && sc.d(x, y, z) > 0) z -= 0.0002;
      return z;
    };
    for (const [x, y] of [[0.0, 0.01], [-0.03, 0.01], [-0.05, 0.005]]) expect(bord(plis, x, y) - bord(s, x, y)).toBeGreaterThan(0.003);
    // Queue fermée : environ 11 cm de rectrices.
    expect(plis.d(-0.18, 0.004, 0)).toBeLessThan(0);
    expect(plis.d(-0.19, 0.004, 0)).toBeGreaterThan(0);
  });
  it('tilapia : chaîne de la queue dans le corps, corps haut et comprimé, lèvres en avant', () => {
    const s = scene(tilapia.formes());
    for (const x of [0.04, 0.02, -0.02, -0.055, -0.085, -0.1]) expect(s.d(x, 0.003, 0)).toBeLessThan(0);
    expect(osDe(0.1)).toBe('tete');
    expect(osDe(-0.09)).toBe('q4');
    let y = 0.1;
    while (s.d(0.02, y, 0) > 0) y -= 0.0005;
    expect(y).toBeGreaterThan(0.058);
    expect(y).toBeLessThan(0.07);
    let z = 0.05;
    while (s.d(0.02, 0.008, z) > 0) z -= 0.0005;
    expect(z).toBeLessThan(0.026);
    // Lèvres au bout du museau, bouche ouverte entre elles.
    expect(s.d(0.152, -0.0094, 0)).toBeLessThan(0);
    expect(s.d(0.151, -0.0126, 0)).toBeGreaterThan(0);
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
  it.each([
    ['pigeon', pigeon],
    ['pigeon-plis', pigeonPlis],
    ['pigeon-aile', pigeonAile],
    ['tilapia', tilapia],
  ])('%s : en-tête, os du squelette et taille raisonnable', (nom, def) => {
    const h = entete(nom);
    expect(h.os).toEqual(def.os);
    expect(h.n).toBeGreaterThan(3000);
    expect(h.ni / 3).toBeLessThanOrEqual(def.triangles);
    expect(readFileSync(`public/modeles/animaux/${nom}.bin`).length).toBeLessThan(300 * 1024);
  });
});

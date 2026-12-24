import { describe, expect, it } from 'vitest';
import { CLASSES, LIEUX, STATIONS, VILLES, classeDe, degats, distanceDepuisEcart, distanceStation, ecartSP, energie, intensite, intensiteVille, signal } from '../../src/lab-engine/models/seisme/modele';
import { COUCHES, rayons, vitesse } from '../../src/lab-engine/models/seisme/ondes';
import { jouer } from './outils-4e';

describe('modèle des séismes', () => {
  it('magnitude, intensité, dégâts', () => {
    expect(energie(6)).toBeCloseTo(31.6, 1);
    expect(energie(7)).toBeCloseTo(1000);
    expect(intensite(7, 10, 0)).toBe(10);
    expect(intensite(7, 10, 200)).toBeLessThan(intensite(7, 10, 20));
    expect(new Set(VILLES.map((v) => classeDe(intensiteVille(v.id)).id)).size).toBe(3);
    for (let i = 1; i <= 12; i++) expect(CLASSES.filter((c) => i >= c.de && i <= c.a).length).toBe(1);
    expect([degats('banco', 9), degats('parasismique', 9), degats('parasismique', 12) < 0.55]).toEqual([1, 0, true]);
  });
  it('stations et signal', () => {
    for (const s of STATIONS) { const d = distanceStation(s.id); expect(distanceDepuisEcart(ecartSP(d))).toBeCloseTo(d); expect(signal(d / 6 - 1, d)).toBe(0); expect(d / 3).toBeLessThan(110); }
  });
  it('vitesses et rayons', () => {
    expect(vitesse(3500, 'S')).toBe(0);
    expect(vitesse(2880, 'P')).toBeGreaterThan(13);
    expect(vitesse(2900, 'P')).toBeLessThan(9);
    const r = rayons();
    for (const x of r) expect(x.pts.every(Number.isFinite)).toBe(true);
    const P = r.filter((x) => x.onde === 'P' && x.sort !== null).map((x) => x.sort as number);
    expect(P.some((a) => a > 60 && a < 103)).toBe(true);
    expect(P.some((a) => a > 142)).toBe(true);
    expect(P.some((a) => a > 106 && a < 138)).toBe(false);
    const S = r.filter((x) => x.onde === 'S');
    expect(S.some((x) => x.sort === null)).toBe(true);
    expect(S.every((x) => x.sort === null || x.sort < 104)).toBe(true);
    const direct = r.find((x) => x.onde === 'P' && (x.sort ?? 0) > 150)!;
    expect(direct.t[direct.t.length - 1]).toBeGreaterThan(19);
    expect(direct.t[direct.t.length - 1]).toBeLessThan(21);
  });
});
describe('atelier seismes-globe-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('seismes-globe-4e');
    j.voirTout();
    j.a.comprimer(); for (let i = 0; i < 60; i++) j.a.passer(0.25); j.mesurer();
    j.a.magnitude(5); j.a.rompre(); j.mesurer();
    expect(j.a.nommer('P')).toBe(false);
    for (const s of STATIONS) { j.a.station(s.id); j.a.finSismo(); }
    expect(j.a.nommer('L')).toBe(false); for (const g of ['P', 'S', 'L']) expect(j.a.nommer(g)).toBe(true); j.mesurer();
    for (const o of ['P', 'S']) for (const m of ['solide', 'liquide']) { j.a.onde(o); j.a.milieu(m); j.a.finOnde(); } j.mesurer();
    for (const v of VILLES) { j.a.ville(v.id); expect(j.a.degre('i')).toBe(false); j.a.finVille(); expect(j.a.degre(classeDe(intensiteVille(v.id)).id)).toBe(true); } j.mesurer();
    j.a.finGlobe(); j.a.sonde(1500); expect(j.a.noterLimite()).toBe(false); j.a.sonde(2900); expect(j.a.noterLimite()).toBe(true); j.a.sonde(5100); expect(j.a.noterLimite()).toBe(true);
    for (const c of COUCHES) expect(j.a.toucherCouche((c.de + c.a) / 2)).toBe(true); j.mesurer();
    for (const l of LIEUX) { j.a.lieu(l.id); expect(j.a.risque(l.souvent)).toBe(true); } j.a.plaques(); j.mesurer();
    expect(j.reste()).toEqual([]);
    const a = j.defi('mille'); j.a.magnitude(7); j.a.rompre(); j.mesurer(); expect(a()).toMatchObject({ ok: true });
    const b = j.defi('profond'); j.a.profondeur(50); j.a.rompre(); j.mesurer(); expect(b()).toMatchObject({ ok: true });
    const c = j.defi('limites'); for (const z of [30, 2890, 5150]) { j.a.sonde(z); j.a.noterLimite(); } j.mesurer(); expect(c()).toMatchObject({ ok: true });
    for (const p of ['faille', 'sismographe', 'ondes', 'villes', 'globe', 'monde']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});

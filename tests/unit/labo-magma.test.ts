import { describe, expect, it } from 'vitest';
import { ECHANTILLONS, composition, cristallise, rocheObtenue, tailleSoufre, temperatureSoufre, textureObtenue } from '../../src/lab-engine/models/magma/modele';
import { LAMES, cristaux, eclat, couleurCristal, plusGrand, viser } from '../../src/lab-engine/models/magma/lames';
import { jouer } from './outils-4e';

describe('modèle des roches magmatiques', () => {
  it('soufre', () => {
    expect(tailleSoufre('eau', 90)).toBe(0);
    expect(tailleSoufre('air', 90)).toBeGreaterThan(1);
    expect(tailleSoufre('air', 90)).toBeLessThan(2);
    expect(tailleSoufre('etuve', 90)).toBeGreaterThan(8);
    expect(temperatureSoufre('air', 90, 0)).toBe(130);
    expect(cristallise('etuve', 90, 0)).toBe(0);
    for (const b of ['eau', 'air', 'etuve'] as const) expect(cristallise(b, 90, 10)).toBe(1);
  });
  it('lames minces', () => {
    for (const l of LAMES) {
      const c = cristaux(l.id);
      for (const x of c) { expect(x.pts.every(Number.isFinite)).toBe(true); expect(couleurCristal(x, true, 30)).toMatch(/^rgb\(\d+,\d+,\d+\)$/); }
      if (l.texture === 'vitreuse') expect([c.length, plusGrand(l.id)]).toEqual([0, 0]);
      if (l.texture === 'grenue') for (let x = -0.6; x < 0.7; x += 0.2) for (let y = -0.6; y < 0.7; y += 0.2) expect(viser(l.id, x, y)).not.toBeNull();
    }
    expect(new Set(cristaux('granite').filter((c) => Math.hypot(c.pts[0], c.pts[1]) < 0.9).map((c) => c.mineral)).size).toBe(3);
    const c = cristaux('granite')[0];
    expect(eclat(c, 0)).toBeCloseTo(eclat(c, 90));
  });
  it('textures et altération', () => {
    expect([textureObtenue(0, 'profondeur'), textureObtenue(1000, 'coulee'), textureObtenue(0, 'eau'), textureObtenue(100000, 'eau')]).toEqual(['grenue', 'microlitique', 'vitreuse', 'grenue']);
    expect(rocheObtenue('sombre', 1000, 'coulee')).toBe('basalte');
    for (const a of [0, 50000, 200000]) { const c = composition(a); expect(c.quartz + c.feldspath + c.mica + c.argile + c.dissous).toBeCloseTo(100); }
  });
});
describe('atelier roches-magmatiques-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('roches-magmatiques-4e');
    j.voirTout();
    j.a.verser(); for (let i = 0; i < 45; i++) j.a.passer(0.25);
    j.a.milieu('air'); j.a.finSoufre(); j.a.milieu('etuve'); j.a.finSoufre(); j.mesurer();
    expect(j.a.ranger('aucun')).toBe(false);
    for (const x of ECHANTILLONS) { j.a.roche(x.id); expect(j.a.ranger(x.structure)).toBe(true); }
    j.mesurer();
    j.a.lame('granite'); j.a.polariser(); j.a.tourner(); j.a.passer(1); j.a.tourner();
    for (let x = -0.7; x < 0.8; x += 0.1) for (let y = -0.7; y < 0.8; y += 0.1) j.a.viser(x, y);
    j.mesurer();
    for (const l of LAMES.slice(0, 4)) { j.a.lame(l.id); expect(j.a.texture(l.texture)).toBe(true); }
    expect(j.a.viser(0, 0)).toBeNull(); j.mesurer();
    j.a.sejour(1000); for (const s of ['profondeur', 'coulee', 'eau']) { j.a.sortie(s); j.a.finMagma(); j.mesurer(); }
    j.a.laver(); j.a.alterer(); for (let i = 0; i < 40; i++) j.a.passer(0.25); j.a.laver(); j.mesurer();
    expect(j.reste()).toEqual([]);
    const s = j.defi('soufre'); j.a.etuve(80); j.a.finSoufre(); j.mesurer(); expect(s()).toMatchObject({ ok: true });
    const y = j.defi('mystere'); j.a.polariser(); j.a.texture('microlitique'); j.mesurer(); expect(y()).toMatchObject({ ok: true });
    const x = j.defi('six'); for (const g of ['claire', 'sombre']) { j.a.origine(g); for (const k of ['profondeur', 'coulee', 'eau']) { j.a.sortie(k); j.a.finMagma(); } } j.mesurer(); expect(x()).toMatchObject({ ok: true });
    for (const p of ['soufre', 'echantillons', 'lames', 'magma', 'alteration']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});

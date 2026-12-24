import { describe, expect, it } from 'vitest';
import { MICROBES, OBJETS, SITUATIONS, issue, plaie, population } from '../../src/lab-engine/models/microbes/modele';
import { jouer } from './outils-4e';

describe('modèle des microbes', () => {
  it('prolifération', () => {
    expect(population(37, 3)).toBe(640);
    expect(population(37, 6)).toBe(40960);
    expect(population(37, 10)).toBe(10485760);
    expect(population(30, 10)).toBe(10240);
    expect(population(20, 10)).toBe(320);
    expect(population(4, 10)).toBe(10);
    expect(population(70, 10)).toBe(0);
  });
  it('issues de la plaie', () => {
    const fin = (g: 'staphylocoque' | 'tetanos', d: boolean, s: number | null) => issue(plaie(g, d, s, 24), 24);
    expect(fin('staphylocoque', true, null)).toBe('guerison');
    expect(fin('staphylocoque', false, null)).toBe('septicemie');
    expect(fin('staphylocoque', false, 2)).toBe('guerison');
    expect(fin('tetanos', true, null)).toBe('toxemie');
    expect(fin('tetanos', true, 2)).toBe('guerison');
    const pic = Math.max(...Array.from({ length: 25 }, (_, t) => plaie('staphylocoque', true, null, t).microbes));
    expect(pic).toBeGreaterThan(90);
    expect(pic).toBeLessThan(130);
  });
});
describe('atelier contamination-microbes-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('contamination-microbes-4e');
    j.voirTout();
    expect(j.a.classer('virus')).toBe(false);
    for (const x of MICROBES) { j.a.microbe(x.id); expect(j.a.classer(x.groupe)).toBe(true); }
    j.mesurer();
    SITUATIONS.forEach((s, i) => { j.a.situation(i); j.a.voie('peau'); j.a.voie(s.voie); j.a.mode(s.mode); });
    j.mesurer();
    j.a.temperature(37); j.a.lancerCulture(); for (let i = 0; i < 40; i++) j.a.passer(0.25);
    expect(j.r().bacteries).toBe(10485760);
    j.mesurer();
    for (const T of [4, 70]) { j.a.temperature(T); j.a.avancer(10); j.mesurer(); }
    j.a.germe('staphylocoque'); j.a.finPlaie(); j.mesurer();
    j.a.recommencer(); j.a.lancerPlaie(); for (let i = 0; i < 4; i++) j.a.passer(0.25); j.a.soigner(); expect(j.m().soin).toBe(2); j.a.finPlaie(); j.mesurer();
    j.a.defenses(); j.a.finPlaie(); expect(j.r().issue).toBe('septicemie'); j.mesurer();
    j.a.defenses(); j.a.germe('tetanos'); j.a.finPlaie(); expect(j.r().issue).toBe('toxemie'); j.mesurer();
    for (const x of OBJETS) { j.a.objetProtection(x.id); expect(j.a.ranger(x.bac)).toBe(true); }
    j.mesurer();
    expect(j.reste()).toEqual([]);
    const t = j.defi('milliers');
    j.a.temperature(37); j.a.lancerCulture(); while (j.r().bacteries < 1000) j.a.passer(0.05); j.a.lancerCulture(); j.mesurer();
    expect(t()).toMatchObject({ ok: true });
    const h = j.defi('tard');
    j.a.lancerPlaie(); while (j.m().temps < 6.5) j.a.passer(0.1); j.a.soigner(); j.a.finPlaie(); j.mesurer();
    expect(h()).toMatchObject({ ok: true });
    const d = j.defi('doux');
    j.a.temperature(20); j.a.avancer(10); j.mesurer();
    expect(d()).toMatchObject({ ok: true });
    for (const p of ['observer', 'entrer', 'culture', 'plaie', 'proteger']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});

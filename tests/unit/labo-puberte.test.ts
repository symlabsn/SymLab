import { describe, expect, it } from 'vitest';
import { CHANGEMENTS, ORGANES, caractere, corpsJaune, follicule, jourOvulation, muqueuse, phase, taille, temperature } from '../../src/lab-engine/models/puberte/modele';
import { jouer } from './outils-4e';

describe('modèle de la puberté', () => {
  it('les filles sont devant vers 12 ans, les garçons après 14 ans', () => {
    expect(taille('fille', 12)).toBeGreaterThan(taille('garcon', 12));
    expect(taille('garcon', 15)).toBeGreaterThan(taille('fille', 15));
  });
  it('seule l’ablation fait régresser le caractère', () => {
    expect(caractere('coq', 'ablation', 8)).toBeLessThan(2);
    for (const t of ['temoin', 'greffe', 'hormone'] as const) expect(caractere('coq', t, 8)).toBe(6);
  });
  it.each([24, 28, 32])('cycle de %i jours', (d) => {
    const o = jourOvulation(d);
    expect(d - o).toBe(14);
    expect(temperature(o + 2, d, false) - temperature(o - 2, d, false)).toBeGreaterThan(0.35);
    expect(follicule(o, d, false)).toBeCloseTo(20, 1);
    expect(follicule(o + 1, d, false)).toBe(0);
    expect(corpsJaune(o + 4, d, false)).toBeGreaterThan(10);
    expect(phase(d + 1, d, false)).toBe('regles');
    expect(phase(d + 1, d, true)).toBe('grossesse');
    expect(muqueuse(5, d, false)).toBeLessThan(3);
    expect(muqueuse(d, d, false)).toBeGreaterThan(9);
  });
});
describe('atelier puberte-organes-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('puberte-organes-4e');
    j.voirTout();
    j.a.classer('fille');
    expect(j.m().carte).toBe(0);
    for (const c of CHANGEMENTS) { expect(CHANGEMENTS[j.m().carte].id).toBe(c.id); j.a.classer(c.qui); }
    expect(j.r().classes).toBe(9);
    j.mesurer();
    j.a.toucher('vagin');
    expect(j.m().trouves).toEqual([]);
    for (const o of ORGANES) j.a.toucher(o.id);
    j.mesurer();
    for (const t of ['ablation', 'greffe', 'hormone']) { j.a.traitement(t); for (let i = 0; i < 60; i++) if (j.m().marche) j.a.passer(0.25); expect(j.m().semaine).toBe(8); j.mesurer(); }
    j.a.jour(10);
    expect(j.a.marquer()).toBe(false);
    j.a.jour(14);
    expect(j.a.marquer()).toBe(true);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    const s = j.defi('souris');
    for (const t of ['ablation', 'greffe']) { j.a.traitement(t); j.a.semaine(8); j.mesurer(); }
    expect(s()).toMatchObject({ ok: true });
    const l = j.defi('long');
    j.a.duree(32); j.a.jour(18); j.a.marquer(); j.mesurer();
    expect(l()).toMatchObject({ ok: true });
    for (const p of ['croissance', 'organes', 'ablation', 'cycle']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});

import { describe, expect, it } from 'vitest';
import { SERIES, concentration, coupe, digerer, fehling, iode, presente, surfaceA, vitesse } from '../../src/lab-engine/models/digestion/modele';
import { jouer } from './outils-4e';

const apres = (s: keyof typeof SERIES) => SERIES[s].tubes.map((t) => digerer(t, 60));
describe('modèle digestion', () => {
  it('température : 37 °C digère, 0 °C ralentit, 100 °C et l’ébullition détruisent', () => {
    const l = apres('temperature');
    expect(l.map(iode)).toEqual([false, true, true, false, true]);
    expect(l.map(fehling)).toEqual([true, false, false, true, false]);
  });
  it('spécificité, mastication, bile', () => {
    expect(apres('specificite').map((t) => t.x > 0.9)).toEqual([false, true, false, false, true]);
    const m = apres('morceaux');
    expect(m[0].x).toBeLessThan(0.7);
    expect(m[1].x).toBeGreaterThan(0.95);
    expect(apres('bile').map((t) => t.x > 0.9)).toEqual([false, false, false, true]);
    expect(vitesse({ ...SERIES.specificite.tubes[1], acide: false })).toBeLessThan(0.01);
  });
  it('voyage : les fibres restent, le glucose part', () => {
    expect(coupe('fibres', 6, true)).toBe(0);
    expect(coupe('amidon', 1, true)).toBeGreaterThan(0);
    expect(coupe('protides', 1, true)).toBe(0);
    expect(coupe('lipides', 3, true)).toBe(0);
    expect(presente('amidon', 5, true)).toBe(0);
    expect(presente('fibres', 6, true)).toBe(1);
    expect(presente('amidon', 5, false)).toBeGreaterThan(0.3);
  });
  it('surface et sang', () => {
    expect(surfaceA(0)).toBeCloseTo(0.33, 6);
    expect(surfaceA(2)).toBeCloseTo(9.9, 6);
    expect(surfaceA(3)).toBeCloseTo(198, 6);
    expect(concentration('glucose', 45, false)).toBeGreaterThan(1.5);
    expect(concentration('glucose', 45, true)).toBeLessThan(1.2);
    expect(concentration('glucose', 300, false)).toBeLessThan(1);
  });
});
describe('atelier digestion-absorption-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('digestion-absorption-4e');
    j.voirTout();
    j.a.poste('voyage');
    for (let i = 0; i < 4; i++) j.a.avancer();
    expect(j.message()).toContain('bile');
    j.a.suivre('fibres');
    expect(j.message()).toContain('Aucune enzyme');
    j.mesurer();
    j.a.serie('temperature');
    j.a.lancer();
    j.a.passer(20);
    expect(j.m().minutes).toBe(20);
    j.a.passer(50);
    expect(j.m().minutes).toBe(60);
    expect(j.m().marche).toBe(false);
    j.a.iode();
    expect(j.message()).toContain('2, 3, 5');
    j.a.fehling();
    expect(j.message()).toContain('1, 4');
    j.mesurer();
    for (const s of ['specificite', 'morceaux', 'bile']) { j.a.serie(s); j.a.attendre(); j.mesurer(); }
    j.a.iode();
    expect(j.message()).toContain('n’y en a pas');
    j.a.poste('paroi');
    j.a.zoom(0); j.a.zoomer(); j.a.zoomer(); j.a.zoomer();
    j.mesurer();
    j.a.repas(45);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/);
    const sauver = j.defi('sauver');
    j.a.tube(2); j.a.modifier({ T: 37 }); j.a.attendre(); j.mesurer();
    expect(sauver()).toMatchObject({ ok: true });
    const glouton = j.defi('glouton');
    j.a.etape(4); j.mesurer(); expect(glouton().ok).toBe(false); j.a.macher(); j.mesurer();
    expect(glouton()).toMatchObject({ ok: true });
    const maladie = j.defi('maladie');
    j.a.repas(45); j.mesurer(); j.a.aplatir(); j.mesurer();
    expect(maladie()).toMatchObject({ ok: true });
  });
});

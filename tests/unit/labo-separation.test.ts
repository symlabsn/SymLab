import { describe, expect, it } from 'vitest';
import { AMPOULE, BALLON, ebullition, passer, separationDepart, testerGaz, verser } from '../../src/lab-engine/models/separation/modele';
import { jouer } from './outils-4e';

const pas = (m: any, n: number, dt: number) => {
  for (let i = 0; i < n; i++) m = passer(m, dt);
  return m;
};
describe('modèle séparation', () => {
  it('décantation, filtration et filtre bouché', () => {
    const clair = pas(verser(pas(separationDepart(), 40, 7.5)), 30, 7.5);
    expect(clair.filtrat).toBeCloseTo(180, 6);
    const sale = pas(verser(separationDepart()), 30, 7.5);
    expect(sale.colmate).toBe(true);
    expect(sale.filtrat).toBeLessThan(60);
  });
  it('l’ampoule conserve les volumes et laisse couler l’eau d’abord', () => {
    let m = pas(separationDepart({ poste: 'ampoule' }), 60, 0.25);
    expect(m.agite).toBe(0);
    m = { ...m, robinet: 2 };
    for (let i = 0; i < 200 && m.robinet; i++) {
      m = passer(m, 0.25);
      expect(m.haut + m.bas + m.recuEau + m.recuHuile).toBeCloseTo(AMPOULE.eau + AMPOULE.huile, 9);
      if (m.bas > 0) expect(m.recuHuile).toBe(0);
    }
    expect(m.recuHuile).toBeCloseTo(AMPOULE.huile, 9);
  });
  it('distillation : volumes conservés, palier pour l’eau pure seulement', () => {
    expect(ebullition(100, 'pure')).toBe(100);
    expect(ebullition(100)).toBeGreaterThan(100.4);
    expect(ebullition(20)).toBeGreaterThan(102.5);
    let m = separationDepart({ poste: 'distillation', chauffe: true, froid: true });
    m = pas(m, 200, 7.5);
    expect(m.chauffe).toBe(false);
    expect(m.ballon + m.distillat + m.perdu).toBeCloseTo(BALLON.V, 9);
    expect(m.ballon).toBeCloseTo(BALLON.reste, 6);
    const perdu = pas(separationDepart({ poste: 'distillation', chauffe: true }), 80, 7.5);
    expect(perdu.distillat).toBe(0);
    expect(perdu.perdu).toBeGreaterThan(10);
  });
  it('électrolyse : deux volumes pour un', () => {
    const m = pas(separationDepart({ poste: 'electrolyse', courant: true }), 90, 0.25);
    expect([m.h2, m.o2, m.courant]).toEqual([20, 10, false]);
    expect(testerGaz(m, 'h2', 'flamme').essaisGaz[0].resultat).toContain('détonation');
    expect(testerGaz(separationDepart(), 'h2', 'flamme').essaisGaz).toEqual([]);
  });
});
describe('atelier separation-melanges-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('separation-melanges-4e');
    j.voirTout();
    j.a.poste('tests');
    j.a.echantillon('distillat');
    expect(j.message()).toContain('Pas encore');
    j.a.poste('filtre');
    for (let i = 0; i < 5; i++) j.a.attendre();
    j.a.verser();
    for (let i = 0; i < 4; i++) j.a.attendre();
    expect(j.message()).toContain('Filtration finie');
    j.mesurer();
    j.a.poste('ampoule');
    for (let i = 0; i < 4; i++) j.a.attendre();
    j.a.robinet(2);
    while (j.m().bas > 1) j.a.passer(0.2);
    j.a.robinet(0);
    expect(j.message()).toContain('Bien séparé');
    j.mesurer();
    j.a.poste('distillation');
    j.a.eauFroide();
    j.a.chauffer();
    for (let i = 0; i < 10; i++) j.a.attendre();
    j.mesurer();
    j.a.poste('tests');
    for (const e of ['depart', 'filtrat', 'distillat', 'huile'])
      if (j.r().dispo.includes(e)) for (const t of ['sulfate', 'coupelle']) j.a.tester(t, e);
    j.a.pur('filtrat');
    expect(j.message()).toContain('coupelle');
    j.a.pur('distillat');
    j.mesurer();
    j.a.poste('electrolyse');
    j.a.testerGaz('h2', 'flamme');
    expect(j.message()).toContain('Il faut au moins');
    j.a.courant();
    for (let i = 0; i < 12; i++) j.a.attendre();
    j.a.testerGaz('h2', 'buchette');
    j.a.testerGaz('h2', 'flamme');
    j.a.testerGaz('o2', 'buchette');
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/undefined|NaN/);
  });
  it('les trois défis', async () => {
    const j = await jouer('separation-melanges-4e');
    let ok = j.defi('goutte');
    for (let i = 0; i < 4; i++) j.a.attendre();
    j.a.robinet(2);
    while (j.m().bas > 5) j.a.passer(0.25);
    j.a.robinet(0);
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.robinet(1);
    while (j.m().bas > 0.9) j.a.passer(0.25);
    j.a.robinet(0);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('palier');
    j.a.remplir('pure');
    j.a.eauFroide();
    j.a.chauffer();
    for (let i = 0; i < 6; i++) j.a.attendre();
    j.mesurer();
    expect(ok().ok).toBe(false);
    for (let i = 0; i < 2; i++) j.a.attendre();
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('huit');
    j.a.courant();
    while (j.m().o2 < 8) j.a.passer(0.25);
    j.a.courant();
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});

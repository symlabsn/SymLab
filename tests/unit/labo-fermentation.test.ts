import { describe, expect, it } from 'vitest';
import { GAZ, T_FERMENTS, T_LEVURE, activite, bandelette, dansRectangle, fermentationDepart, flacon, heurePrise, lait, marquer, population, preparer, tester, tic, lancer, valider, proposer, volumePate, cuire, semer } from '@/lab-engine/models/fermentation/modele';
import { jouer } from './outils-4e';

describe('fermentation (SVT 3e, L5)', () => {
  it('température : rien au froid ni au-dessus du maximum, tout à l’optimum', () => {
    expect(activite(35, T_LEVURE)).toBeCloseTo(1, 9);
    expect(activite(43, T_FERMENTS)).toBeCloseTo(1, 9);
    for (const t of [0, 2, 47, 60]) expect(activite(t, T_LEVURE)).toBe(0);
    expect(activite(20, T_LEVURE)).toBeGreaterThan(0.4);
    expect(activite(20, T_LEVURE)).toBeLessThan(0.6);
  });
  it('bilan de masse : rien ne se perd', () => {
    const f = flacon({ levures: 'vivantes', glucose: true, air: false, T: 35 }, 8);
    expect(f.utilise).toBeCloseTo(2, 9);
    expect(f.alcool + (f.co2 / 24) * 44).toBeCloseTo(2, 9);
    expect(f.co2).toBeCloseTo(2 * GAZ.sansAir, 9);
    const a = flacon({ levures: 'vivantes', glucose: true, air: true, T: 35 }, 8);
    expect(a.alcool).toBe(0);
    expect(a.co2 / f.co2).toBeCloseTo(3, 9);
    expect(a.energie / f.energie).toBeGreaterThan(10);
  });
  it('témoins : sans levures vivantes, sans glucose ou trop chaud, rien ne se passe', () => {
    for (const p of [{ levures: 'tuees' }, { levures: 'aucune' }, { glucose: false }, { T: 60 }] as const) expect(flacon({ levures: 'vivantes', glucose: true, air: false, T: 35, ...p }, 8).co2).toBe(0);
    expect(bandelette(0)).toBe(false);
    let m = tester({ ...fermentationDepart('flacon'), tf: 8 }, 'alcool');
    expect(m.tests.alcool?.plus).toBe(true);
    m = tester(m, 'glucose');
    expect(m.tests.glucose?.plus).toBe(false);
    expect(preparer(m, { air: true }).tests).toEqual({});
  });
  it('pâte et lait', () => {
    expect(volumePate(35, 45) / 40).toBeGreaterThan(1.9);
    expect(volumePate(60, 120)).toBe(40);
    expect(cuire(fermentationDepart('pate')).refus).toContain('lever');
    const h = heurePrise(43) as number;
    expect(h).toBeGreaterThan(3.9);
    expect(h).toBeLessThan(4.3);
    expect(lait(43, h + 0.01, true).pris).toBe(true);
    expect(lait(43, h - 0.05, true).pris).toBe(false);
    expect(lait(43, 8, false).pH).toBe(6.6);
    expect(heurePrise(60)).toBeNull();
    expect(semer(semer(fermentationDepart('lait'))).refus).not.toBe('');
  });
  it('comptage : marques, vérification, avantage à la respiration', () => {
    expect(population('air', 0)).toBeCloseTo(10, 9);
    expect(dansRectangle('air', 0)).toBe(5);
    expect(dansRectangle('air', 12)).toBeGreaterThan(3 * dansRectangle('sansAir', 12));
    let m = fermentationDepart('comptage', { tc: 4 });
    m = marquer(marquer(marquer(m, 'air', 0), 'air', 1), 'air', 0);
    expect(m.propose.air).toBe(1);
    expect(marquer(m, 'air', 500)).toBe(m);
    expect(valider(m).refus).not.toBe('');
    m = proposer(proposer(m, 'air', dansRectangle('air', 4)), 'sansAir', dansRectangle('sansAir', 4));
    expect(valider(m).valide).toBe(true);
  });
  it('l’horloge s’arrête seule à la fin', () => {
    let m = lancer(fermentationDepart('pate'));
    for (let i = 0; i < 200; i++) m = tic(m, 0.1);
    expect(m.tp).toBe(120);
    expect(m.marche).toBe(false);
    expect(lancer(m).refus).toContain('fin');
  });
  it('protocole et défis', async () => {
    const j = await jouer('fermentation-3e');
    j.voirTout();
    j.a.placer(2.25); j.a.tester('glucose'); j.a.tester('alcool'); j.mesurer();
    j.a.levures('tuees'); j.a.placer(3); j.a.tester('glucose'); j.a.tester('alcool');
    expect(j.r().f.co2).toBe(0);
    j.mesurer();
    j.a.levures('vivantes'); j.a.air('oui'); j.a.placer(5.25); j.a.tester('glucose'); j.a.tester('alcool');
    expect(j.m().tests.alcool.plus).toBe(false);
    j.mesurer();
    j.a.poste('pate'); j.a.placer(60); j.a.cuire(); j.mesurer();
    j.a.poste('lait'); j.a.semer(); j.a.placer(5);
    expect(j.r().message).toContain('caillé');
    j.a.pencher(); j.mesurer();
    j.a.poste('comptage'); j.a.placer(8);
    j.a.proposer('air', 20); j.a.proposer('sansAir', j.r().sansAir.n); j.a.valider();
    expect(j.r().message).toContain('Recompte');
    j.a.proposer('air', j.r().air.n); j.a.valider(); j.mesurer();
    expect(j.reste()).toEqual([]);
    const gaz = j.defi('demi-litre');
    j.a.chauffer(35); j.a.placer(2.25); j.mesurer();
    expect(gaz().ok).toBe(true);
    const express = j.defi('yaourt-rapide');
    j.a.semer(); j.a.chaufferLait(43); j.a.placer(4.25); j.mesurer();
    expect(express().ok).toBe(true);
    const triple = j.defi('triple');
    j.a.placer(9); j.a.proposer('air', j.r().air.n); j.a.proposer('sansAir', j.r().sansAir.n); j.a.valider(); j.mesurer();
    expect(triple().ok).toBe(true);
  });
});

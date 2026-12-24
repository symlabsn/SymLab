import { describe, expect, it } from 'vitest';
import { LOTS, POSTES, affichage, chronometrer, jugerLecture, metrologieDepart, moyenneDe, volumeLu } from '../../src/lab-engine/models/metrologie/modele';
import { jouer } from './outils-4e';

describe('modèle métrologie', () => {
  it('chaque instrument est jugé à sa précision', () => {
    const m = metrologieDepart();
    const avec = (i: string, g: any = 'longueur') => ({ ...m, grandeur: g, oeil: 0 as const, instruments: { ...m.instruments, [g]: i } });
    expect(jugerLecture(avec('ruban'), '8', 8)).toBe('juste');
    expect(jugerLecture(avec('ruban'), '10', 10)).toBe('valeur');
    expect(jugerLecture(avec('ruban'), '8,4', 8.4)).toBe('decimales');
    for (const v of [8.4, 8.5]) expect(jugerLecture(avec('regle'), String(v), v)).toBe('juste');
    expect(jugerLecture(avec('regle'), '8.3', 8.3)).toBe('valeur');
    expect(jugerLecture(avec('coulisse'), '8,47', 8.47)).toBe('juste');
    expect(jugerLecture(avec('eprouvette', 'volume'), '63', 63)).toBe('juste');
    expect(jugerLecture({ ...avec('eprouvette', 'volume'), oeil: 1 }, '67', 67)).toBe('oeil');
    expect(volumeLu({ ...m, oeil: 1 })).toBe(67);
    expect(volumeLu({ ...m, oeil: -1 })).toBe(59);
  });
  it('les afficheurs arrondissent à leur pas', () => {
    expect(affichage(128.4, POSTES[1].instruments[0])).toBe(130);
    expect(affichage(128.4, POSTES[1].instruments[1])).toBe(128.4);
  });
  it('dix oscillations donnent une période plus sûre qu’une seule, une fois la valeur fausse écartée', () => {
    for (const lot of ['A', 'B']) {
      let m = metrologieDepart({ lot });
      for (let i = 0; i < 8; i++) m = chronometrer(chronometrer(m, 1), 10);
      const T = LOTS[lot].duree;
      const bonnes = m.series[10].filter((_, i) => i !== 3);
      expect(m.series[10][3]).toBeLessThan(Math.min(...bonnes) - 0.5);
      for (const v of bonnes) expect(Math.abs(v / 10 - T)).toBeLessThanOrEqual(0.023);
      expect(Math.max(...m.series[1].map((v) => Math.abs(v - T)))).toBeGreaterThan(0.2);
      expect(Math.abs(moyenneDe(bonnes) / 10 - T)).toBeLessThan(0.01);
      expect(chronometrer(m, 10).series[10]).toHaveLength(8);
    }
  });
});

const fmt = (x: number, d = 2) => x.toFixed(d).replace('.', ',');
describe('atelier metrologie-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('metrologie-4e');
    j.voirTout();
    expect(j.m().grandeur).toBe('duree');
    j.a.poste('longueur');
    j.a.instrument('ruban');
    expect(j.a.lireMesure('8,47')).toBe(false);
    expect(j.message()).toContain('décimales');
    expect(j.a.lireMesure('8')).toBe(true);
    j.a.autre();
    expect(j.a.lireMesure('8,5')).toBe(true);
    j.a.autre();
    expect(j.a.lireMesure('84,7')).toBe(false);
    expect(j.message()).toContain('millimètres');
    expect(j.a.lireMesure('8,47')).toBe(true);
    expect(j.a.scientifique('84,7', '-3')).toBe(false);
    expect(j.a.scientifique('8,47', '−2')).toBe(true);
    j.mesurer();
    j.affichage();
    j.a.poste('masse');
    j.a.instrument('cuisine');
    expect(j.a.lireMesure('130')).toBe(true);
    j.a.autre();
    expect(j.a.lireMesure('128,4')).toBe(true);
    j.mesurer();
    j.a.poste('volume');
    j.a.instrument('eprouvette');
    expect(j.a.lireMesure('67')).toBe(false);
    expect(j.message()).toContain('œil');
    j.a.oeil(-1);
    expect(j.a.lireMesure('63')).toBe(true);
    j.mesurer();
    j.a.poste('temperature');
    j.a.instrument('cadran');
    expect(j.a.lireMesure('45')).toBe(true);
    j.a.autre();
    expect(j.a.lireMesure('43')).toBe(true);
    j.mesurer();
    expect(j.a.moyenne('12')).toBe(false);
    for (let i = 0; i < 4; i++) j.a.chronometrer();
    j.a.compter(10);
    for (let i = 0; i < 5; i++) j.a.chronometrer();
    j.mesurer();
    j.a.ecarter(3);
    expect(j.a.moyenne('12')).toBe(false);
    expect(j.a.moyenne(fmt(j.r().moyenne))).toBe(true);
    expect(j.a.periode('1,58')).toBe(true);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('metrologie-4e');
    let juge = j.defi('objets-b');
    for (const [g, i, v] of [['longueur', 'coulisse', '6,28'], ['masse', 'precision', '86,2'], ['temperature', 'verre', '57']]) {
      j.a.poste(g);
      j.a.instrument(i);
      expect(j.a.lireMesure(v)).toBe(true);
    }
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.poste('volume');
    j.a.instrument('eprouvette');
    j.a.oeil(-1);
    expect(j.a.lireMesure('41')).toBe(true);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('pendule-b');
    for (let i = 0; i < 6; i++) j.a.chronometrer();
    j.a.ecarter(3);
    expect(j.a.moyenne(fmt(j.r().moyenne))).toBe(true);
    expect(j.a.periode('1,26')).toBe(true);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('puissance-b');
    j.a.instrument('coulisse');
    expect(j.a.lireMesure('6,28')).toBe(true);
    expect(j.a.scientifique('6,28', '-2')).toBe(true);
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

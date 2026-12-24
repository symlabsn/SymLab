import { describe, expect, it } from 'vitest';
import { IDS, METAUX, OXYDES, attaque, corrosion, masseLame, metauxDepart, oxydation, tube } from '@/lab-engine/models/metaux/modele';
import { jouer } from './outils-4e';

describe('métaux usuels (PC 3e, C3)', () => {
  it('lames : masses pour 20 cm³ et usure à l’air', () => {
    expect(IDS.map(masseLame)).toEqual([54, 142, 158, 226, 178]);
    expect(masseLame('X')).toBe(142);
    // Le fer s'use plus que les autres, plus vite sur la côte, et finit percé.
    for (const id of IDS) {
      expect(corrosion(id, 'mer', 1).perte).toBeGreaterThan(corrosion(id, 'sec', 1).perte);
      if (id !== 'fer') expect(corrosion(id, 'mer', 20).reste).toBeGreaterThan(75);
    }
    expect(corrosion('fer', 'mer', 5)).toMatchObject({ percee: true, perte: 1000, couche: 'rouille', protege: false });
    expect(corrosion('fer', 'sec', 20).percee).toBe(false);
    expect(corrosion('cuivre', 'mer', 10).couche).toBe('vert-de-gris');
    expect(corrosion('aluminium', 'mer', 20).aspect).toBe('presque inchangée');
  });
  it('oxydation : la masse gagnée est celle du dioxygène de l’équation', () => {
    const M: Record<string, [number, number]> = { fer: [3 * 56, 64], aluminium: [4 * 27, 96], zinc: [2 * 65, 32], cuivre: [2 * 63.5, 32], plomb: [2 * 207, 32] };
    for (const id of IDS) {
      expect(OXYDES[id].k).toBeCloseTo(M[id][1] / M[id][0], 9);
      const o = oxydation({ metal: id, mC: 4, gaz: 'o2', tC: 10 });
      expect(o.fini).toBe(true);
      expect(o.total).toBeCloseTo(4 + o.mO2, 2);
      expect(o.oxyde).toBeCloseTo(o.total, 2);
    }
    expect(oxydation({ metal: 'fer', mC: 2.1, gaz: 'o2', tC: 1 }).oxyde).toBe(2.9);
    expect(oxydation({ metal: 'cuivre', mC: 4, gaz: 'air', tC: 3 }).x).toBe(0.25);
  });
  it('acide : Al, Zn et Fe réagissent, Cu et Pb non ; volumes de gaz', () => {
    expect(IDS.filter((id) => attaque(id, 0.1, 1, 15, 60).h2 > 0)).toEqual(['aluminium', 'zinc', 'fer']);
    expect(attaque('zinc', 0.65, 1, 50, 60)).toMatchObject({ h2: 240, reste: 0, fini: true, limitant: 'metal' });
    expect(attaque('zinc', 0.65, 1, 20, 60).limitant).toBe('les deux');
    expect(attaque('aluminium', 0.18, 1, 50, 60).h2).toBe(240);
    const manque = attaque('zinc', 0.65, 0.1, 100, 60);
    expect(manque.limitant).toBe('acide');
    expect(manque.h2max).toBe(120);
    // L'alumine retarde le départ : rien avant deux minutes.
    expect(attaque('aluminium', 0.1, 1, 15, 2).h2).toBe(0);
    expect(attaque('aluminium', 0.1, 1, 15, 5).h2).toBeGreaterThan(attaque('zinc', 0.1, 1, 15, 5).h2);
    // Le métal perdu et le gaz vont ensemble.
    const a = attaque('fer', 0.56, 1, 100, 8);
    expect(((0.56 - a.reste) / METAUX.fer.M) * 24000).toBeCloseTo(a.h2, -1);
    expect(tube(metauxDepart('tubes', { metal: 'zinc' })).h2).toBe(0);
  });
  it('protocole et défis', async () => {
    const j = await jouer('metaux-usuels-3e');
    j.voirTout();
    for (const id of ['fer', 'cuivre']) {
      j.a.lame(id);
      j.a.essayer('aimant');
      j.a.essayer('peser');
      j.mesurer();
    }
    j.a.lame('fer');
    for (let k = 0; k < 5; k++) j.a.vieillir();
    expect(j.r().message).toContain('percée');
    j.mesurer();
    j.a.lame('aluminium');
    j.mesurer();
    j.a.poste('chauffer');
    j.a.lame('fer');
    j.a.regler({ gaz: 'o2' });
    j.a.chauffer(1);
    j.mesurer();
    j.a.chauffer(1);
    expect(j.message()).toContain('déjà oxydé');
    j.a.poste('tubes');
    j.a.enflammer();
    expect(j.message()).toContain('Verse d’abord');
    j.a.verser();
    j.a.lame('zinc');
    j.a.attendre(1);
    j.a.attendre(10);
    j.mesurer();
    j.a.enflammer();
    expect(j.message()).toContain('dihydrogène');
    j.mesurer();
    j.a.lame('cuivre');
    j.a.enflammer();
    expect(j.message()).toContain('pas de dihydrogène');
    j.mesurer();
    j.a.poste('volume');
    j.a.lame('zinc');
    j.a.plonger();
    j.a.attendre(10);
    j.a.attendre(10);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
    const x = j.defi('mystere');
    j.a.essayer('peser');
    j.a.regler({ reponse: 'fer' });
    j.mesurer();
    expect(x().ok).toBe(false);
    j.a.regler({ reponse: 'zinc' });
    j.mesurer();
    expect(x().ok).toBe(true);
    const o = j.defi('oxyde');
    j.a.chauffer(5);
    j.mesurer();
    expect(o().ok).toBe(false);
    j.a.regler({ mC: 2.1 });
    j.a.chauffer(5);
    j.mesurer();
    expect(o().ok).toBe(true);
    const g = j.defi('gaz');
    j.a.regler({ mV: 0.18, C: 0.1, V: 100 });
    j.a.plonger();
    for (let k = 0; k < 6; k++) j.a.attendre(10);
    j.mesurer();
    expect(g().ok).toBe(false);
    j.a.regler({ C: 1, V: 50 });
    j.a.plonger();
    for (let k = 0; k < 3; k++) j.a.attendre(10);
    j.mesurer();
    expect(g().ok).toBe(true);
  });
});

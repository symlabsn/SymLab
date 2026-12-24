import { describe, expect, it } from 'vitest';
import { DOSSIERS, HABS, MALADIES, SEUIL_CAILLOT, avisTension, debitArtere, pressionArtere, retrecissement, tensionAge, vraie } from '../../src/lab-engine/models/tension/modele';
import { jouer } from './outils-4e';

describe('modèle de la tension', () => {
  it('onde de pression entre les deux valeurs', () => {
    const l = Array.from({ length: 101 }, (_, i) => pressionArtere(12, 8, i / 100));
    expect(Math.max(...l)).toBeCloseTo(12, 1);
    expect(Math.min(...l)).toBeGreaterThanOrEqual(8);
    expect(avisTension(12, 8)).toBe('normale');
    expect(avisTension(17, 10)).toBe('élevée');
    expect(avisTension(9, 5)).toBe('basse');
  });
  it('les habitudes accélèrent le rétrécissement', () => {
    expect(retrecissement(75, [])).toBeLessThan(25);
    expect(retrecissement(65, HABS)).toBeGreaterThan(SEUIL_CAILLOT);
    for (const h of HABS) expect(retrecissement(60, [h])).toBeGreaterThan(retrecissement(60, []));
    expect(debitArtere(40)).toBeGreaterThan(90);
    expect(tensionAge(60, []).max).toBeLessThan(14);
    expect(tensionAge(60, HABS).max).toBeGreaterThan(14);
  });
  it('un dossier par trouble', () => expect(new Set(DOSSIERS.map((d) => d.maladie)).size).toBe(Object.keys(MALADIES).length));
});
describe('atelier pression-arterielle-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('pression-arterielle-4e');
    j.voirTout();
    const mesure = (p: string, s: string, auto = false) => {
      j.a.personne(p); j.a.situation(s);
      const v = vraie(p as never, s as never);
      for (let i = 0; i < 5; i++) j.a.gonfler();
      expect(j.r().son).toBe('aucun');
      if (auto) {
        j.a.degonfler();
        while (j.r().son === 'aucun') j.a.passer(0.25);
        j.a.noter('max');
        while (j.r().son === 'bat') j.a.passer(0.25);
      } else { j.a.pression(v.max); j.a.noter('max'); j.a.pression(v.min - 0.5); }
      j.a.noter('min');
      expect(j.r().juste, `${p} ${s}`).toBe(true);
      j.mesurer();
    };
    mesure('adulte', 'repos', true);
    mesure('adulte', 'course');
    expect(j.message()).toBeTruthy();
    j.a.muscle(); j.a.valvules();
    expect(j.message()).toContain('varice');
    j.a.age(60); j.mesurer();
    j.a.toutesHabitudes(); j.mesurer();
    j.a.caillot();
    expect(j.r().serre).toBe(100);
    for (const d of DOSSIERS) { j.a.dossier(DOSSIERS.indexOf(d)); expect(j.a.repondre(d.maladie)).toBe(true); }
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/);
    const hyper = j.defi('hyper');
    mesure('agee', 'repos');
    expect(hyper()).toMatchObject({ ok: true });
    const age = j.defi('age');
    if (j.m().habitudes.length) j.a.toutesHabitudes();
    j.a.age(75); j.mesurer();
    expect(age()).toMatchObject({ ok: true });
    for (const p of ['mesure', 'vaisseaux', 'habitudes', 'dossiers']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});

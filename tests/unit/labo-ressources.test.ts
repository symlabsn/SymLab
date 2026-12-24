import { describe, expect, it } from 'vitest';
import { BESOINS, RESSOURCES, journee, recommencer, renouvellement, ressourcesDepart, soleilHeure, unAn } from '../../src/lab-engine/models/ressources/modele';
import { jouer } from './outils-4e';

const vingt = (p = {}) => { let m = recommencer(ressourcesDepart(p)); for (let i = 0; i < 20; i++) m = unAn(m); return m; };
describe('modèle ressources naturelles', () => {
  it('la pêche : durable avec 10 pirogues, effondrée avec 25', () => {
    expect(vingt({ pirogues: 10 }).stock).toBeGreaterThan(450);
    expect(vingt({ pirogues: 25 }).stock).toBeLessThan(150);
    expect(vingt({ pirogues: 0 }).stock).toBeGreaterThan(990);
    expect(vingt({ pirogues: 10, petits: true }).stock).toBeLessThan(vingt({ pirogues: 10 }).stock);
    expect(renouvellement({ stock: 1000, repos: true, petits: false })).toBe(0);
  });
  it('le gisement : 15 ans sans recyclage', () => {
    let m = recommencer(ressourcesDepart({ exploitee: 'gisement' }));
    for (let i = 0; i < 14; i++) m = unAn(m);
    expect(m.reserve).toBe(40);
    expect(unAn(m).reserve).toBe(0);
    expect(vingt({ exploitee: 'gisement', recyclage: 50 }).reserve).toBe(200);
  });
  it('l’énergie : bilan de la journée', () => {
    expect(BESOINS.reduce((a, b) => a + b, 0)).toBe(60);
    expect(Array.from({ length: 24 }, (_, h) => soleilHeure(h)).reduce((a, b) => a + b, 0)).toBeCloseTo(2, 1);
    const seul = journee(ressourcesDepart());
    expect(seul.groupe).toBeCloseTo(60, 6);
    expect(seul.partRenouvelable).toBeCloseTo(0, 6);
    expect(journee(ressourcesDepart({ groupe: false })).coupures).toBe(24);
    for (const p of [{ panneaux: 12, eoliennes: 2, batterie: 30 }, { panneaux: 24, batterie: 60, lieu: 'interieur' as const }]) {
      const j = journee(ressourcesDepart(p));
      expect(j.solaire + j.eolien + j.groupe - j.perdu, 'conservation').toBeCloseTo(60, 0);
    }
  });
  it('les douze ressources ont une place au Sénégal ou au large', () => {
    expect(RESSOURCES).toHaveLength(12);
    RESSOURCES.forEach((r) => { expect(r.lon).toBeGreaterThan(-18); expect(r.lon).toBeLessThan(-11.3); expect(r.lat).toBeGreaterThan(12.2); expect(r.lat).toBeLessThan(16.8); });
  });
});
describe('atelier ressources-naturelles-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('ressources-naturelles-4e');
    j.voirTout();
    j.a.poste('carte');
    j.a.classer('eau', true);
    expect(j.message()).toContain('Touche d’abord');
    for (let i = 0; i < 12; i++) {
      j.a.suivante();
      const x = RESSOURCES.find((r) => r.id === j.m().choisie)!;
      if (!i) { j.a.classer(x.famille, !x.renouvelable); expect(j.r().justes).toBe(0); }
      j.a.classer(x.famille, x.renouvelable);
    }
    expect(j.r().justes).toBe(12);
    j.mesurer();
    j.a.exploiter('poissons');
    j.a.regler({ pirogues: 24 });
    j.a.annees(5); j.a.annees(5);
    expect(j.message()).toMatch(/affaibli|effondré/);
    j.mesurer();
    j.a.recommencer();
    j.a.regler({ pirogues: 9 });
    for (let i = 0; i < 4; i++) j.a.annees(5);
    j.mesurer();
    j.a.exploiter('gisement');
    for (let i = 0; i < 3; i++) j.a.annees(5);
    expect(j.message()).toContain('épuisé');
    j.mesurer();
    j.a.recommencer();
    j.a.regler({ recyclage: 60 });
    for (let i = 0; i < 4; i++) j.a.annees(5);
    j.mesurer();
    j.a.energie({ panneaux: 16 }); j.a.energie({ eoliennes: 2 }); j.a.energie({ batterie: 40 });
    j.a.heure(20);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/);
    const record = j.defi('record');
    j.a.exploiter('poissons'); j.a.regler({ pirogues: 11 }); j.a.regler({ repos: true });
    for (let i = 0; i < 4; i++) j.a.annees(5);
    j.mesurer();
    expect(record(), `${j.m().stock} ${j.m().prises.reduce((a: number, b: number) => a + b, 0)}`).toMatchObject({ ok: true });
    const loin = j.defi('interieur');
    expect(j.m().lieu).toBe('interieur');
    j.a.energie({ panneaux: 24 }); j.a.energie({ eoliennes: 3 }); j.a.energie({ batterie: 60 }); j.a.energie({ groupe: false });
    j.mesurer();
    expect(loin(), JSON.stringify(j.r().jour.coupures)).toMatchObject({ ok: true });
    for (const p of ['carte', 'gestion', 'energie']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});

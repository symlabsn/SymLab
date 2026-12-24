import { describe, expect, it } from 'vitest';
import { CAS, METHODES, contraceptionDepart, grossesses, joursFeconds, oublies } from '../../src/lab-engine/models/contraception/modele';
import { jouer } from './outils-4e';

describe('modèle de la contraception', () => {
  it('jours féconds : 72 h avant, 48 h après', () => {
    expect(joursFeconds(14)).toEqual([11, 12, 13, 14, 15, 16]);
    expect(oublies(contraceptionDepart({ feconds: joursFeconds(14) }))).toEqual([]);
    expect(oublies(contraceptionDepart({ feconds: joursFeconds(14), suivant: true }))).toHaveLength(5);
  });
  it('grossesses pour 100 couples', () => {
    expect(grossesses('aucune', 12)).toBe(85);
    expect(grossesses('aucune', 0)).toBe(0);
    expect(grossesses('abstinence', 12)).toBe(0);
    expect(grossesses('preservatif', 12)).toBe(13);
    expect(METHODES.filter((m) => m.ist).map((m) => m.id)).toEqual(['abstinence', 'preservatif']);
  });
});
describe('atelier eviter-grossesse-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('eviter-grossesse-4e');
    j.voirTout();
    for (const x of METHODES) { j.a.methode(x.id); expect(j.a.placer(x.site === 'uterus' ? 'trompe' : 'uterus')).toBe(false); expect(j.a.placer(x.site)).toBe(true); }
    j.mesurer();
    j.a.femme('a');
    j.a.colorier();
    expect(j.m().feconds).toEqual([]);
    j.a.toucher(12);
    expect(j.r().bonneMarque).toBe(false);
    j.a.toucher(14);
    for (const d of joursFeconds(14)) j.a.toucher(d);
    expect(j.r().juste).toBe(true);
    j.mesurer();
    j.a.cycleSuivant();
    expect(j.r().oublies).toBe(5);
    j.mesurer();
    for (const x of ['aucune', 'pilule', 'preservatif']) { j.a.essai(x); j.a.annee(); }
    j.a.essai('spermicide'); j.a.lecture(); for (let i = 0; i < 60; i++) j.a.passer(0.25);
    expect(j.r().grossesses).toBe(21);
    expect(j.m().comparees).toHaveLength(4);
    j.mesurer();
    CAS.forEach((c, i) => { j.a.cas(i); expect(j.a.conseiller('spermicide')).toBe(false); expect(j.a.conseiller(c.bonnes[0])).toBe(true); });
    j.mesurer();
    expect(j.reste()).toEqual([]);
    const s = j.defi('sures');
    for (const x of ['implant', 'sterilet']) { j.a.essai(x); j.a.annee(); }
    j.mesurer();
    expect(s()).toMatchObject({ ok: true });
    const c = j.defi('court');
    j.a.toucher(11); joursFeconds(11).forEach((d) => j.a.toucher(d)); j.mesurer();
    expect(c()).toMatchObject({ ok: true });
    for (const p of ['methodes', 'fecondite', 'efficacite', 'conseils']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});

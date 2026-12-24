import { describe, expect, it } from 'vitest';
import { allume, chaine, chute, cumul, energieDepart, lacher, maison, plage, prix, regler } from '@/lab-engine/models/energie/modele';
import { jouer } from './outils-4e';

describe('énergie et rendement (PC 3e, P7)', () => {
  it('chute : Ep + Ec ne change pas, v = √(2gh), et tout passe dans le choc', () => {
    const m = energieDepart('chute', { hauteur: 5, y: 5 });
    expect(chute(m)).toMatchObject({ P: 4, Ep: 20, Ec: 0, Em: 20, v: 0 });
    const bas = regler(m, { y: 0 });
    expect(chute(bas)).toMatchObject({ Ep: 0, Ec: 20, v: 10 });
    for (const y of [0.5, 1.3, 2, 4.9]) {
      const c = chute(regler(m, { y }));
      expect(c.Ep + c.Ec).toBeCloseTo(20, 6);
      expect(0.5 * 0.4 * c.v ** 2).toBeCloseTo(c.Ec, 1);
    }
    expect(chute(lacher(m))).toMatchObject({ Ep: 0, Ec: 0, v: 0, Q: 20 });
    expect(chute(regler(regler(m, { objet: 'coco' }), { y: 0 })).v).toBe(10);
  });
  it('chaîne : les rendements se multiplient, aucune énergie ne disparaît', () => {
    const c = chaine({ source: 'batterie', recepteur: 'incandescence', duree: 10 });
    expect(c).toMatchObject({ P: 20, Putile: 1, E: 12000, Eutile: 600, rendement: 0.045 });
    const d = chaine({ source: 'batterie', recepteur: 'del', duree: 10 });
    expect(d).toMatchObject({ P: 2.5, Putile: 1, E: 1500, Eutile: 600, rendement: 0.36 });
    for (const source of ['batterie', 'panneau', 'dynamo'] as const)
      for (const recepteur of ['incandescence', 'del', 'moteur', 'resistance'] as const) {
        const k = chaine({ source, recepteur, duree: 7 });
        expect(k.Putile + k.perteRecepteur + k.perteSource).toBeCloseTo(k.Pabs, 1);
        expect(k.R * k.I ** 2).toBeCloseTo(k.P, 0);
      }
  });
  it('effet Joule : 60 W pendant 10 min chauffent 0,5 kg d’eau d’environ 15 °C, jamais au-delà de 100 °C', () => {
    const k = chaine({ source: 'batterie', recepteur: 'resistance', duree: 10 });
    expect(k).toMatchObject({ I: 5, R: 2.4, Eutile: 30600 });
    expect(k.T).toBeCloseTo(39.6, 1);
    expect(chaine({ source: 'batterie', recepteur: 'resistance', duree: 60 }).T).toBe(100);
  });
  it('maison : kWh par jour et par mois, prix par tranches', () => {
    const m = maison(energieDepart('maison'));
    expect(m.lignes.map((l) => l.kWh)).toEqual([1.2, 0.8, 1.2, 0.32, 0.6]);
    expect(m.jour).toBeCloseTo(4.12, 3);
    expect(m.mois).toBeCloseTo(123.6, 1);
    expect(m.prix).toBe(Math.round(123.6 * 82));
    expect(prix(150)).toBe(12300);
    expect(prix(200)).toBe(Math.round(12300 + 50 * 136.49));
    expect(prix(300)).toBe(Math.round(12300 + 13649 + 50 * 159.36));
    expect(plage('ventilateur', 24)).toEqual([0, 24]);
    expect(plage('lampes', 5)).toEqual([19, 24]);
    // Le compteur du film arrive exactement à la consommation du jour.
    const e = energieDepart('maison');
    expect(cumul(e, 0)).toBe(0);
    expect(cumul(e, 24)).toBeCloseTo(m.jour, 6);
    expect(allume('lampes', 5, 20)).toBe(true);
    expect(allume('lampes', 5, 12)).toBe(false);
    expect(allume('refrigerateur', 10, 0.5)).toBe(true);
    expect(allume('refrigerateur', 10, 1.5)).toBe(false);
  });
  it('protocole et défis', async () => {
    const j = await jouer('energie-rendement-3e');
    j.voirTout();
    j.mesurer();
    j.a.regler({ y: 3 });
    j.mesurer();
    j.a.regler({ y: 1 });
    j.mesurer();
    j.a.poste('chaine');
    j.a.marche();
    j.mesurer();
    j.a.regler({ recepteur: 'del' });
    j.mesurer();
    j.a.regler({ recepteur: 'resistance' });
    j.mesurer();
    j.a.poste('maison');
    j.mesurer();
    j.a.regler({ lampes: 'del' });
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
    const v = j.defi('vitesse');
    j.a.regler({ y: 0 });
    j.mesurer();
    expect(v().ok).toBe(false);
    j.a.regler({ hauteur: 5 });
    j.a.regler({ y: 0 });
    j.mesurer();
    expect(v().ok).toBe(true);
    const l = j.defi('chaine-lumiere');
    j.a.regler({ recepteur: 'del' });
    if (!j.m().marche) j.a.marche();
    j.mesurer();
    expect(l().ok).toBe(false);
    j.a.regler({ source: 'batterie' });
    if (!j.m().marche) j.a.marche();
    j.mesurer();
    expect(l().ok).toBe(true);
    const f = j.defi('facture');
    j.a.regler({ lampes: 'del' });
    j.mesurer();
    expect(f().ok).toBe(true);
  });
});

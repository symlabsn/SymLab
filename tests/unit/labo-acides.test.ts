import { describe, expect, it } from 'vitest';
import { IDS, SOLUTIONS, acidesDepart, attaque, attendre, bbt, bilanClassement, classer, couler, dosage, nature, papier, plonger, choisir, tester } from '@/lab-engine/models/acides/modele';
import { jouer } from './outils-4e';

describe('acides et bases (PC 3e, C2)', () => {
  it('reconnaître : couleurs du BBT, papier et nature', () => {
    expect([2.3, 5.6, 7, 9.8].map(bbt)).toEqual(['jaune', 'jaune', 'vert', 'bleu']);
    expect([2.3, 5.6, 12.4].map(papier)).toEqual([2, 6, 12]);
    expect([5.6, 7, 9.8].map(nature)).toEqual(['acide', 'neutre', 'basique']);
    let m = acidesDepart('classer');
    for (const id of IDS) m = classer(tester(choisir(m, id), 'phmetre'), nature(SOLUTIONS[id].pH));
    expect(bilanClassement(m)).toEqual({ testees: 9, classees: 9, justes: 9 });
  });
  it('dosage : l’équivalence est à Ca × Va ÷ Cb, le pH y vaut 7', () => {
    const m = acidesDepart('doser', { C: 0.08, V: 20 });
    expect(dosage(m)).toMatchObject({ pH: 1.1, teinte: 'jaune', veq: 16, etat: 'avant' });
    expect(dosage(m, 16)).toMatchObject({ pH: 7, teinte: 'vert', etat: 'equivalence', H: 0, OH: 0 });
    expect(dosage(m, 15.9).teinte).toBe('jaune');
    expect(dosage(m, 16.1).teinte).toBe('bleu');
    // Le pH monte toujours quand on verse la soude ; il descend dans le dosage inverse.
    const p = Array.from({ length: 26 }, (_, v) => dosage(m, v).pH);
    expect(p.every((x, i) => !i || x >= p[i - 1])).toBe(true);
    const inv = acidesDepart('doser', { becher: 'base', C: 0.1, V: 10 });
    expect(dosage(inv)).toMatchObject({ pH: 13, teinte: 'bleu', veq: 10 });
    expect(dosage(inv, 15).teinte).toBe('jaune');
    // Na⁺ et Cl⁻ ne réagissent pas.
    expect(dosage(m, 20)).toMatchObject({ Cl: 1.6, Na: 2 });
    expect(couler(m, 40).v).toBe(25);
  });
  it('mélange de 25 mL d’acide à 0,1 mol/L et de soude : électroneutralité à chaque instant', () => {
    const m = acidesDepart('doser', { C: 0.1, V: 20 });
    for (let v = 0; v <= 25; v += 2.5) {
      const d = dosage(m, v);
      expect(d.H + d.Na).toBeCloseTo(d.OH + d.Cl, 6);
    }
  });
  it('calcaire : une mole de CaCO₃ consomme deux moles de H⁺', () => {
    const fin = (p: object) => attaque({ ...plonger(acidesDepart('calcaire', p)), t: 30 });
    expect(fin({ Ca: 0.5, Va: 100 }).dissous).toBeCloseTo(2.5, 2);
    expect(fin({ Ca: 0.5, Va: 100 }).co2).toBeCloseTo(0.6, 2);
    expect(fin({ Ca: 1, Va: 200 }).reste).toBe(0);
    expect(fin({ acide: 'pluie', Va: 200 }).dissous).toBeLessThan(0.002);
    const m = attendre(plonger(acidesDepart('calcaire')), 5);
    expect(attaque(m).dissous).toBeLessThan(attaque(attendre(m, 5)).dissous);
  });
  it('protocole et défis', async () => {
    const j = await jouer('acides-bases-3e');
    j.voirTout();
    for (const id of ['citron', 'pure', 'savon']) {
      j.a.solution(id);
      j.a.tester('bbt');
      j.mesurer();
    }
    j.a.solution('bissap');
    j.a.tester('bbt');
    expect(j.message()).toContain('cache celle du BBT');
    j.a.tester('papier');
    j.mesurer();
    j.a.poste('doser');
    j.a.couler(5);
    j.mesurer();
    j.a.couler(5);
    j.a.couler(5);
    j.a.couler(5);
    j.mesurer();
    j.a.couler(1);
    j.mesurer();
    j.a.poste('calcaire');
    j.a.plonger();
    j.a.attendre(1);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
    const c = j.defi('classement');
    j.a.classer('acide');
    expect(j.message()).toContain('test');
    for (const id of IDS) {
      j.a.solution(id);
      j.a.tester('phmetre');
      j.a.classer(id === 'pluie' ? 'neutre' : nature(SOLUTIONS[id].pH));
    }
    j.mesurer();
    expect(c().ok).toBe(false);
    j.a.solution('pluie');
    j.a.classer('acide');
    j.mesurer();
    expect(c().ok).toBe(true);
    const i = j.defi('inconnue');
    j.a.couler(5);
    j.a.couler(5);
    j.a.couler(1);
    j.a.couler(1);
    j.mesurer();
    expect(i().ok).toBe(false);
    j.a.regler({ reponse: 0.06 });
    expect(j.m().v).toBe(12);
    j.mesurer();
    expect(i().ok).toBe(true);
    const p = j.defi('pierre');
    j.a.regler({ Ca: 1, Va: 100 });
    j.a.plonger();
    for (let k = 0; k < 6; k++) j.a.attendre(5);
    j.mesurer();
    expect(p().ok).toBe(false);
    j.a.regler({ Va: 50 });
    j.a.plonger();
    for (let k = 0; k < 6; k++) j.a.attendre(5);
    j.mesurer();
    expect(p().ok).toBe(true);
  });
});

// Modèle « plantes sous cloche » : déamidonnage, cache, partie blanche, décoloration nécessaire,
// rôle du CO₂ (potasse, air enrichi), de l'eau, de l'intensité lumineuse ; capteurs de CO₂.
import { describe, expect, it } from 'vitest';
import {
  CO2_AIR,
  attendre,
  basculerCache,
  differences,
  lampes,
  mettreObscurite,
  paillasseDepart,
  prelever,
  rangerFeuille,
  reglerAir,
  reglerArrosage,
  reglerLumiere,
  traiter,
  type EtapeTest,
  type Paillasse,
} from '../../src/lab-engine/models/amidon/modele';
import { moteurAmidon, resoudreAmidon } from '../../src/lab-engine/models/amidon/moteur';

const testComplet = (p: Paillasse, etapes: EtapeTest[] = ['eau-bouillante', 'alcool', 'rincage', 'eau-iodee']) => etapes.reduce(traiter, p);
const tester = (p: Paillasse, id: string) => resoudreAmidon(testComplet(prelever(rangerFeuille(p), id))).couleurs[id];
const depart = () => lampes(mettreObscurite(paillasseDepart()), true);

describe('plantes sous cloche : amidon d’une feuille', () => {
  it('protocole du cache : bleu-noir seulement dans la partie verte éclairée', () => {
    let p = mettreObscurite(paillasseDepart());
    p = basculerCache(p, 'A1');
    p = attendre(lampes(p, true), 4);
    p = testComplet(prelever(p, 'A1'));
    const r = resoudreAmidon(p);
    expect(r.couleurs.A1).toEqual({ 'verte-eclairee': 'bleu-noir', 'verte-cachee': 'brun-jaune', blanche: 'brun-jaune' });
    const obs = moteurAmidon.mesurer(p, r);
    expect(obs.feuille).toMatchObject({ id: 'A1', cloche: 'A', obscuritePrealable: true, cache: true, heuresLumiere: 4, lisible: true, air: 'normal', lumiere: 100 });
    expect(obs.co2.A).toBeLessThan(CO2_AIR);
  });

  it('sans obscurité préalable, la partie verte cachée contient encore de l’amidon', () => {
    let p = basculerCache(paillasseDepart(), 'A1');
    p = attendre(lampes(p, true), 4);
    expect(tester(p, 'A1')['verte-cachee']).toBe('bleu-noir');
    expect(resoudreAmidon(p).diagnostics.map((d) => d.code)).toContain('sans-deamidonnage');
  });

  it('l’amidon s’accumule peu à peu : 2 h brun-jaune, 3 h bleu pâle, 4 h bleu-noir', () => {
    const p = depart();
    expect(tester(attendre(p, 2), 'A2')['verte-eclairee']).toBe('brun-jaune');
    expect(tester(attendre(p, 3), 'A2')['verte-eclairee']).toBe('bleu-pale');
    expect(tester(attendre(p, 4), 'A2')['verte-eclairee']).toBe('bleu-noir');
  });

  it('lampes éteintes : le temps passe mais les feuilles ne fabriquent rien', () => {
    const p = attendre(mettreObscurite(paillasseDepart()), 8);
    expect(tester(p, 'A3')['verte-eclairee']).toBe('brun-jaune');
  });

  it('potasse : sans CO₂, pas d’amidon, et le capteur tombe presque à zéro', () => {
    let p = reglerAir(depart(), 'B', 'potasse');
    expect(differences(p)).toEqual(['air']);
    p = attendre(p, 6);
    expect(p.cloches.B.co2).toBeLessThan(20);
    expect(tester(p, 'B1')['verte-eclairee']).toBe('brun-jaune');
    expect(tester(p, 'A1')['verte-eclairee']).toBe('bleu-noir');
  });

  it('air enrichi en CO₂ : bleu-noir dès 3 h, quand le témoin n’est encore que bleu pâle', () => {
    const p = attendre(reglerAir(depart(), 'B', 'enrichi'), 3);
    expect(tester(p, 'B1')['verte-eclairee']).toBe('bleu-noir');
    expect(tester(p, 'A1')['verte-eclairee']).toBe('bleu-pale');
  });

  it('sol sec : la plante flétrit et ne fabrique pas d’amidon', () => {
    const p = attendre(reglerArrosage(depart(), 'B', 'seche'), 6);
    expect(p.cloches.B.turgescence).toBeLessThan(0.5);
    expect(tester(p, 'B2')['verte-eclairee']).toBe('brun-jaune');
    expect(resoudreAmidon(p).diagnostics.map((d) => d.code)).toContain('fletrie-B');
  });

  it('lumière faible : moins d’amidon pour la même durée', () => {
    const p = attendre(reglerLumiere(depart(), 'B', 25), 4);
    expect(tester(p, 'B1')['verte-eclairee']).toBe('brun-jaune');
    expect(tester(attendre(p, 4), 'B2')['verte-eclairee']).toBe('bleu-pale');
  });

  it('capteurs : le CO₂ baisse à la lumière et remonte la nuit ; dioxygène rejeté', () => {
    let p = attendre(depart(), 6);
    const jour = p.cloches.A.co2;
    expect(jour).toBeLessThan(CO2_AIR);
    expect(p.cloches.A.o2).toBeGreaterThan(0);
    p = attendre(lampes(p, false), 12);
    expect(p.cloches.A.co2).toBeGreaterThan(jour);
    expect(p.releves.length).toBe(1 + 18 * 2);
  });

  it('plusieurs facteurs changés : diagnostic « plusieurs différences »', () => {
    const p = reglerArrosage(reglerAir(depart(), 'B', 'potasse'), 'B', 'seche');
    expect(resoudreAmidon(p).diagnostics.map((d) => d.code)).toContain('plusieurs-differences');
  });

  it('eau iodée sans décoloration : la chlorophylle masque le résultat', () => {
    let p = attendre(depart(), 6);
    p = testComplet(prelever(p, 'A1'), ['eau-iodee']);
    const r = resoudreAmidon(p);
    expect(r.couleurs.A1['verte-eclairee']).toBe('verte-masquee');
    expect(r.diagnostics.map((d) => d.code)).toContain('feuille-non-decoloree');
    expect(moteurAmidon.mesurer(p, r).feuille?.lisible).toBe(false);
  });

  it('une feuille prélevée ne reçoit plus de lumière', () => {
    let p = prelever(depart(), 'A1');
    p = attendre(p, 6);
    expect(p.feuilles.find((f) => f.id === 'A1')!.heuresLumiere).toBe(0);
    expect(p.feuilles.find((f) => f.id === 'A2')!.heuresLumiere).toBe(6);
  });
});

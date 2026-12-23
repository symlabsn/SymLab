import { describe, expect, it } from 'vitest';
import { respirationAnimaux5e } from '../../src/lab-engine/experiences/respiration-animaux-5e';
import * as R from '../../src/lab-engine/models/respiration/modele';
import { moteurRespiration, resoudreRespiration } from '../../src/lab-engine/models/respiration/moteur';

const suivre = (r: R.Respiration, a: R.Animal) => R.INFO[a].trajet.reduce((x, l) => R.toucherLieu(x, l.id), R.choisirAnimal(r, a));

describe('respiration : trajets', () => {
  it('le trajet n’avance que dans l’ordre ; un piège ne change rien', () => {
    let r = R.choisirAnimal(R.respirationInitiale(), 'tilapia');
    expect(R.toucherLieu(r, 'branchies')).toBe(r);
    expect(R.toucherLieu(r, 'ouies')).toBe(r);
    r = suivre(r, 'tilapia');
    expect(R.trajetComplet(r, 'tilapia')).toBe(true);
    expect(r.transparent).toBe(true);
    expect(R.prochain(r)).toBeNull();
    expect(R.trajetComplet(R.recommencerTrajet(r), 'tilapia')).toBe(false);
  });
  it('chaque animal a un trajet, des pièges à part et un organe', () => {
    for (const a of R.ANIMAUX) {
      const i = R.INFO[a];
      const ids = [...i.trajet, ...i.pieges].map((l) => l.id);
      expect(new Set(ids).size, a).toBe(ids.length);
      expect(i.trajet.length).toBeGreaterThanOrEqual(3);
      const r = R.noterOrgane(suivre(R.respirationInitiale(), a), i.organe);
      expect(R.ficheJuste(r, a)).toBe(true);
    }
    // Chez le criquet seul, le sang n'est pas sur le trajet.
    expect(R.ANIMAUX.filter((a) => !R.INFO[a].trajet.some((l) => l.id === 'sang'))).toEqual(['criquet']);
  });
});

describe('respiration : rythmes', () => {
  it('les ouïes battent plus vite dans l’eau chaude', () => {
    expect(R.battementsOuies(18)).toBe(77);
    expect(R.battementsOuies(28)).toBe(119);
    for (let t = R.TEMPERATURE_MIN; t < R.TEMPERATURE_MAX; t++) expect(R.battementsOuies(t + 1)).toBeGreaterThan(R.battementsOuies(t));
  });
  it('un comptage juste est noté par minute, un faux est refusé', () => {
    let r = R.respirationInitiale();
    r = R.noterCompte(r, 5);
    expect(R.rythmeNote(r, 'enfant-repos')).toBe(20);
    r = R.noterCompte(R.changerEffort(r, true), 5);
    expect(R.rythmeNote(r, 'enfant-effort')).toBeNull();
    r = R.changerTemperature(R.choisirAnimal(r, 'tilapia'), 28);
    r = R.noterCompte(r, 30);
    expect(R.rythmeNote(r, 'tilapia-28')).toBe(120);
    expect(R.rythmeNote(r, 'pigeon')).toBeNull();
  });
});

describe('respiration : milieux et surfaces', () => {
  it('l’eau froide contient plus de dioxygène, l’air bien davantage', () => {
    expect(R.o2Dissous(20)).toBeCloseTo(9.09, 1);
    expect(R.o2Dissous(25)).toBeCloseTo(8.26, 1);
    expect(R.o2Dissous(35)).toBeCloseTo(6.95, 1);
    expect(R.o2Air(25)).toBeCloseTo(274, 0);
    expect(R.o2Air(25) / R.o2Dissous(25)).toBeGreaterThan(30);
  });
  it('passage : 100 % au mieux, divisé par l’épaisseur, presque nul hors du milieu', () => {
    for (const s of R.SURFACES) {
      const n = R.reglageNormal(s);
      expect(R.passage(s, n)).toBe(100);
      expect(R.passage(s, { ...n, epaisseur: 2 })).toBe(50);
      expect(R.passage(s, { ...n, epaisseur: 3 })).toBe(33);
      expect(R.passage(s, { ...n, replis: 40 })).toBe(40);
      expect(R.passage(s, { ...n, courant: 0 })).toBe(0);
      expect(R.passage(s, { ...n, milieu: R.INFO_SURFACE[s].milieux[1] })).toBeLessThan(10);
    }
  });
  it('un milieu impossible est refusé, les réglages sont bornés', () => {
    let r = R.choisirSurface(R.respirationInitiale(), 'peau');
    r = R.reglerSurface(r, { milieu: 'eau', replis: 0, epaisseur: 40, courant: 900 });
    expect(r.reglages.peau).toEqual({ milieu: 'humide', replis: 10, epaisseur: 10, courant: 100 });
    expect(R.remettreSurface(r).reglages.peau).toEqual(R.reglageNormal('peau'));
  });
});

describe('respiration : enceinte', () => {
  it('le dioxygène baisse, le dioxyde de carbone monte, le témoin ne change pas', () => {
    for (const c of R.CONTENUS) {
      const [a, b] = [R.lecture(c, 0, 26), R.lecture(c, 120, 26)];
      expect(b.o2, c).toBeLessThan(a.o2);
      expect(b.co2, c).toBeGreaterThan(a.co2);
      expect(R.lecture(c, 120, 26, true)).toEqual(R.lecture(c, 0, 26, true));
    }
  });
  it('l’aquarium s’arrête au seuil de sécurité ; changer l’eau remet le temps à zéro', () => {
    let r = R.choisirContenu(R.changerTemperature(R.respirationInitiale(), 36), 'tilapia');
    for (let i = 0; i < 9; i++) r = R.attendre(r);
    expect(r.minutes.tilapia).toBe(R.MINUTES_MAX);
    expect(R.lecture('tilapia', 180, 36).o2).toBeGreaterThanOrEqual(R.O2_SECURITE);
    expect(R.changerTemperature(r, 20).minutes.tilapia).toBe(0);
    expect(R.aerer(r).minutes.tilapia).toBe(0);
  });
});

describe('respiration : expérience', () => {
  const etat = (l: R.Respiration[]) => ({ montage: l.at(-1), mesures: l.map((m, i) => ({ n: i + 1, donnees: moteurRespiration.mesurer(m, resoudreRespiration(m)) })) }) as never;
  const defi = (id: string) => respirationAnimaux5e.defis.find((d) => d.id === id)!;
  it('les trois défis ont une solution et refusent un essai vide', () => {
    for (const d of respirationAnimaux5e.defis) expect(d.reussi(etat([R.respirationInitiale()])).ok).toBe(false);
    let t = R.changerTemperature(R.choisirAnimal(R.respirationInitiale(), 'tilapia'), 25);
    t = R.noterCompte(t, Math.round(R.battementsOuies(25) / 4));
    expect(defi('aquarium').reussi(etat([t])).ok).toBe(true);
    expect(R.o2Dissous(26)).toBeGreaterThan(8);
    const e = R.reglerSurface(R.choisirSurface(R.respirationInitiale(), 'alveole'), { epaisseur: 3 });
    expect(defi('epais').reussi(etat([e])).ok).toBe(true);
    let m = R.choisirContenu(R.changerTemperature(R.respirationInitiale(), 34), 'tilapia');
    for (let i = 0; i < 3; i++) m = R.attendre(m);
    expect(defi('mare').reussi(etat([m])).ok).toBe(true);
  });
  it('la mesure de l’enceinte cite le témoin', () => {
    const r = R.attendre(R.choisirContenu(R.respirationInitiale(), 'criquets'));
    expect(moteurRespiration.mesurer(r, resoudreRespiration(r)).texte).toContain('témoin 20,9 %');
  });
});

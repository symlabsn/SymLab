// Modèles du matériel virtuel de SVT 5e : respiration (eau de chaux, BBT), sol
// (sédimentation, perméabilité), roches sédimentaires et aliments.
import { describe, expect, it } from 'vitest';
import { AIR, MONTAGES_RESPIRATION, avancement, co2MisEnEvidence, etatReactif } from '@/lib/svt/respiration';
import { FRACTIONS_SOL, PERMEABILITE, REPERES_SEDIMENTATION, SOLS, sedimentation, tempsDeDepot, vitesseStokes, volumeRecueilli, volumeRetenu } from '@/lib/svt/sol';
import { ROCHES, SABLES, TESTS_ROCHE, TYPES_GRAINS, contientDuCalcaire, resultatTest, typeDeGrains } from '@/lib/svt/roches';
import { ALIMENTS, REACTIFS, enKilocalories, observationTest, testPositif, valeurEnergetique, valeurRepas } from '@/lib/svt/aliments';

describe('respiration : eau de chaux et BBT', () => {
  it('l’air expiré contient environ 100 fois plus de dioxyde de carbone que l’air inspiré', () => {
    expect(AIR.expire.dioxydeCarbone / AIR.inspire.dioxydeCarbone).toBeCloseTo(100, 6);
    expect(AIR.expire.dioxygene).toBeLessThan(AIR.inspire.dioxygene);
  });

  it('à débit égal, l’air de la salle met 100 fois plus de temps que l’air expiré', () => {
    expect(MONTAGES_RESPIRATION['air-ambiant'].minutes / MONTAGES_RESPIRATION['air-expire'].minutes).toBeCloseTo(100, 6);
    expect(etatReactif('air-expire', 1)).toBe('troublée');
    expect(etatReactif('air-ambiant', 1)).toBe('limpide');
  });

  it('les témoins ne changent jamais', () => {
    for (const t of [0, 10, 600, 6000]) {
      expect(etatReactif('bocal-temoin', t)).toBe('limpide');
      expect(etatReactif('eau-temoin', t)).toBe('bleu-vert');
      expect(co2MisEnEvidence('bocal-temoin', t)).toBe(false);
    }
  });

  it('le changement est progressif puis complet', () => {
    expect(avancement('bocal-criquets', 0)).toBe(0);
    expect(etatReactif('bocal-criquets', 30)).toBe('légèrement troublée');
    expect(etatReactif('bocal-criquets', 60)).toBe('troublée');
    expect(etatReactif('eau-poisson', 5)).toBe('bleu-vert');
    expect(etatReactif('eau-poisson', 15)).toBe('vert');
    expect(etatReactif('eau-poisson', 30)).toBe('jaune');
    expect(avancement('eau-poisson', 1000)).toBe(1);
  });
});

describe('sol : sédimentation et perméabilité', () => {
  it('la loi de Stokes donne des vitesses croissantes avec la taille des grains', () => {
    const v = FRACTIONS_SOL.map((f) => vitesseStokes(f.diametre));
    for (let i = 1; i < v.length; i++) expect(v[i]).toBeLessThan(v[i - 1]);
    // Sable de 0,2 mm : quelques centimètres par seconde.
    expect(vitesseStokes(2e-4)).toBeGreaterThan(0.02);
    expect(vitesseStokes(2e-4)).toBeLessThan(0.05);
  });

  it('ordre de dépôt : graviers, sables, limons, puis argiles (plus d’un jour)', () => {
    const t = FRACTIONS_SOL.map((f) => tempsDeDepot(f));
    for (let i = 1; i < t.length; i++) expect(t[i]).toBeGreaterThan(t[i - 1]);
    expect(tempsDeDepot('sables')).toBeLessThan(5);
    expect(tempsDeDepot('limons')).toBeGreaterThan(600);
    expect(tempsDeDepot('limons')).toBeLessThan(1800);
    expect(tempsDeDepot('argiles')).toBeGreaterThan(86400);
    expect(tempsDeDepot('argiles')).toBeLessThan(172800);
  });

  it('les compositions d’exemple font 100 %', () => {
    for (const s of Object.values(SOLS)) expect(Object.values(s.composition).reduce((a, b) => a + b, 0)).toBe(100);
  });

  it('l’eau s’éclaircit quand les argiles se sont déposées', () => {
    const debut = sedimentation('argileux', 0);
    expect(debut.couches).toHaveLength(0);
    expect(debut.eau).toBe('trouble');
    const t5 = sedimentation('argileux', 5);
    expect(t5.couches.map((c) => c.id)).toEqual(['sables']);
    const t30 = sedimentation('jardin', 1800);
    expect(t30.couches.map((c) => c.id)).toEqual(['graviers', 'sables', 'limons']);
    expect(t30.eau).toBe('trouble');
    const fin = sedimentation('jardin', REPERES_SEDIMENTATION.at(-1).t);
    expect(fin.couches.map((c) => c.id)).toEqual(['graviers', 'sables', 'limons', 'argiles']);
    expect(fin.eau).toBe('claire');
    expect(fin.flottants).toBe(10);
  });

  it('perméabilité : le sable laisse passer l’eau le plus vite, l’argile le plus lentement', () => {
    for (const t of [1, 5, 10, 30]) {
      expect(volumeRecueilli('sableux', t)).toBeGreaterThan(volumeRecueilli('jardin', t));
      expect(volumeRecueilli('jardin', t)).toBeGreaterThan(volumeRecueilli('argileux', t));
    }
    expect(volumeRecueilli('sableux', 0)).toBe(0);
    expect(volumeRetenu('sableux', 0)).toBe(100);
  });

  it('rétention : à la fin, l’argile a retenu le plus d’eau et le sable le moins', () => {
    const fin = (s) => 100 - PERMEABILITE[s].retenue;
    expect(volumeRecueilli('sableux', 1e6)).toBeCloseTo(fin('sableux'), 6);
    expect(PERMEABILITE.argileux.retenue).toBeGreaterThan(PERMEABILITE.jardin.retenue);
    expect(PERMEABILITE.jardin.retenue).toBeGreaterThan(PERMEABILITE.sableux.retenue);
    expect(volumeRecueilli('argileux', 10)).toBeLessThan(10);
  });
});

describe('roches sédimentaires', () => {
  it('seules les roches calcaires font effervescence à l’acide', () => {
    expect(Object.keys(ROCHES).filter(contientDuCalcaire).sort()).toEqual(['calcaire', 'craie', 'marne']);
    expect(resultatTest('calcaire', 'acide').observation).toMatch(/vive/);
    expect(resultatTest('marne', 'acide').observation).toMatch(/faible/);
    expect(resultatTest('gres', 'acide').observation).toBe('Pas de bulles.');
  });

  it('le grès n’est pas rayé par l’acier (quartz), les autres roches le sont', () => {
    expect(Object.keys(ROCHES).filter((r) => !ROCHES[r].rayee)).toEqual(['gres']);
    expect(resultatTest('gres', 'acier').observation).toMatch(/sans rayer/);
  });

  it('chaque test donne une observation et une interprétation pour chaque roche', () => {
    for (const r of Object.keys(ROCHES)) {
      for (const t of TESTS_ROCHE) {
        const res = resultatTest(r, t.id);
        expect(res.observation.length).toBeGreaterThan(5);
        expect(res.interpretation.length).toBeGreaterThan(5);
      }
    }
    expect(resultatTest('inconnue', 'acide')).toBeNull();
    expect(resultatTest('calcaire', 'inconnu')).toBeNull();
  });

  it('le sel gemme est d’origine chimique et soluble', () => {
    expect(ROCHES['sel-gemme'].origine).toBe('chimique');
    expect(resultatTest('sel-gemme', 'eau').observation).toMatch(/dissout/);
  });

  it('forme des grains de sable selon le transport', () => {
    expect(typeDeGrains('vent')).toBe('rond-mat');
    expect(typeDeGrains('eau')).toBe('emousse-luisant');
    expect(typeDeGrains('aucun')).toBe('non-use');
    for (const s of Object.values(SABLES)) expect(TYPES_GRAINS[s.type]).toBeTruthy();
  });
});

describe('aliments', () => {
  it('le témoin (eau distillée) ne donne aucun test positif', () => {
    for (const r of Object.keys(REACTIFS)) expect(testPositif('eau', r)).toBe(false);
  });

  it('le lait contient sucres, lipides, protides et chlorures, mais pas d’amidon', () => {
    expect(testPositif('lait', 'eau-iodee')).toBe(false);
    for (const r of ['fehling', 'papier', 'biuret', 'nitrate-argent']) expect(testPositif('lait', r)).toBe(true);
  });

  it('chaque échantillon pur ne réagit qu’à son réactif', () => {
    const attendu = { huile: 'papier', glucose: 'fehling', amidon: 'eau-iodee', sel: 'nitrate-argent' };
    for (const [a, r0] of Object.entries(attendu)) {
      for (const r of Object.keys(REACTIFS)) expect(testPositif(a, r)).toBe(r === r0);
    }
    expect(observationTest('amidon', 'eau-iodee')).toBe('coloration bleu-noir');
    expect(observationTest('huile', 'eau-iodee')).toBe('reste brun-jaune');
    expect(observationTest('inconnu', 'eau-iodee')).toBeNull();
    expect(Object.keys(ALIMENTS)).toContain('eau');
  });

  it('valeur énergétique : 17 kJ/g pour les glucides et les protides, 38 kJ/g pour les lipides', () => {
    expect(valeurEnergetique({ glucides: 10 })).toBe(170);
    expect(valeurEnergetique({ lipides: 10 })).toBe(380);
    expect(valeurEnergetique({ glucides: 60, lipides: 10, protides: 12 })).toBe(1604);
    expect(valeurEnergetique()).toBe(0);
    expect(enKilocalories(1604)).toBe(384);
  });

  it('valeur d’un repas : somme des portions', () => {
    const r = valeurRepas([
      { nom: 'Plat', glucides: 80, lipides: 15, protides: 30 },
      { nom: 'Fruit', glucides: 20, lipides: 0, protides: 1 },
    ]);
    expect(r.detail[0].energie).toBe(2440);
    expect(r.detail[1].energie).toBe(357);
    expect(r.total).toBe(2797);
  });
});

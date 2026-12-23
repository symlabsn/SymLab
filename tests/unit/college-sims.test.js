// Chaque ancienne simulation de SVT de 6e et de 5e ouvre un atelier du nouveau laboratoire, celui de sa leçon.
import { describe, expect, it } from 'vitest';
import { REMPLACANTS } from '../../src/components/college/remplacants.js';
import { EXPERIENCES } from '../../src/lab-engine/experiences/index.ts';
import { svt6eData as svt6e } from '../../src/app/courses/data/svt6e.js';
import { svt5eData as svt5e } from '../../src/app/courses/data/svt5e.js';
import * as math5e from '../../src/app/courses/data/math5e.js';


describe.each([['6e', svt6e], ['5e', svt5e]])('« Lancer en 3D » en SVT %s', (classe, donnees) => {
  it('chaque leçon a son atelier du nouveau laboratoire', () => {
    const avecSim = JSON.stringify(donnees).match(/"simulation":\{"id":"[^"]+"/g) || [];
    expect(avecSim.length).toBe(12);
    for (const m of avecSim) {
      const id = m.match(/"id":"([^"]+)"/)[1];
      const exp = REMPLACANTS[id];
      expect(exp, id).toBeTruthy();
      expect(EXPERIENCES[exp] || Object.values(EXPERIENCES).find((e) => e.id === exp), exp).toBeTruthy();
    }
  });

  it('dans l’ordre des leçons L1 à L12', () => {
    const ids = [...JSON.stringify(donnees).matchAll(/"simulation":\{"id":"([^"]+)"/g)].map((m) => m[1]);
    ids.forEach((id, i) => {
      const exp = Object.values(EXPERIENCES).find((e) => e.id === REMPLACANTS[id]);
      expect(JSON.stringify(exp.chapitres || exp.chapitre), id).toContain(`svt-${classe}:L${i + 1}`);
    });
  });
});

describe('redirections des anciennes activités de SVT', () => {
  it('next.config.mjs reprend la même liste', async () => {
    const { ACTIVITES_REMPLACEES } = await import('../../src/components/college/remplacants.js');
    const config = (await import('../../next.config.mjs')).default;
    const redirections = await config.redirects();
    for (const [id, exp] of Object.entries(ACTIVITES_REMPLACEES)) {
      expect(redirections).toContainEqual(
        expect.objectContaining({ source: `/laboratoire/activites/${id}`, destination: `/laboratoire/experiences/${exp}` }),
      );
    }
  });
});

describe('« Lancer en 3D » en Maths 5e', () => {
  it('chaque ancienne simulation a son atelier', () => {
    const ids = [...JSON.stringify(math5e).matchAll(/"simulation":\{"id":"([^"]+)"/g)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) expect(Object.values(EXPERIENCES).some((e) => e.id === REMPLACANTS[id]), id).toBe(true);
  });
});

const MATHS_5E = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9'].map((c) => `maths-5e:${c}`);
describe('chaque chapitre terminé a sa simulation 3D visible dans le cours', async () => {
  const { existsSync } = await import('node:fs');
  const { experiencesDuChapitre } = await import('../../src/lab-engine/experiences/index.ts');
  it.each(Array.from({ length: 12 }, (_, i) => `svt-6e:L${i + 1}`).concat(MATHS_5E, Array.from({ length: 12 }, (_, i) => `svt-5e:L${i + 1}`)))('%s', (ref) => {
    const exps = experiencesDuChapitre(ref);
    expect(exps.length).toBeGreaterThan(0);
    for (const e of exps) expect(existsSync(`public/images/labo/apercus/${e.id}.webp`), e.id).toBe(true);
  });
});

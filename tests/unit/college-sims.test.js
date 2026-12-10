// Chaque ancienne simulation de SVT 6e ouvre un atelier du nouveau laboratoire, celui de sa leçon.
import { describe, expect, it } from 'vitest';
import { REMPLACANTS } from '../../src/components/college/remplacants.js';
import { EXPERIENCES } from '../../src/lab-engine/experiences/index.ts';
import { svt6eData as svt6e } from '../../src/app/courses/data/svt6e.js';


describe('« Lancer en 3D » en SVT 6e', () => {
  it('chaque leçon a son atelier du nouveau laboratoire', () => {
    const avecSim = JSON.stringify(svt6e).match(/"simulation":\{"id":"[^"]+"/g) || [];
    expect(avecSim.length).toBe(12);
    for (const m of avecSim) {
      const id = m.match(/"id":"([^"]+)"/)[1];
      const exp = REMPLACANTS[id];
      expect(exp, id).toBeTruthy();
      expect(EXPERIENCES[exp] || Object.values(EXPERIENCES).find((e) => e.id === exp), exp).toBeTruthy();
    }
  });

  it('dans l’ordre des leçons L1 à L12', () => {
    const ids = [...JSON.stringify(svt6e).matchAll(/"simulation":\{"id":"([^"]+)"/g)].map((m) => m[1]);
    ids.forEach((id, i) => {
      const exp = Object.values(EXPERIENCES).find((e) => e.id === REMPLACANTS[id]);
      expect(JSON.stringify(exp.chapitres || exp.chapitre), id).toContain(`svt-6e:L${i + 1}`);
    });
  });
});

describe('redirections des anciennes activités de SVT 6e', () => {
  it('next.config.mjs reprend la même liste', async () => {
    const { ACTIVITES_6E_REMPLACEES } = await import('../../src/components/college/remplacants.js');
    const config = (await import('../../next.config.mjs')).default;
    const redirections = await config.redirects();
    for (const [id, exp] of Object.entries(ACTIVITES_6E_REMPLACEES)) {
      expect(redirections).toContainEqual(
        expect.objectContaining({ source: `/laboratoire/activites/${id}`, destination: `/laboratoire/experiences/${exp}` }),
      );
    }
  });
});

describe('chaque leçon de SVT 6e a sa simulation 3D visible dans le cours', async () => {
  const { existsSync } = await import('node:fs');
  const { experiencesDuChapitre } = await import('../../src/lab-engine/experiences/index.ts');
  it.each(Array.from({ length: 12 }, (_, i) => `svt-6e:L${i + 1}`))('%s', (ref) => {
    const exps = experiencesDuChapitre(ref);
    expect(exps.length).toBeGreaterThan(0);
    for (const e of exps) expect(existsSync(`public/images/labo/apercus/${e.id}.webp`), e.id).toBe(true);
  });
});

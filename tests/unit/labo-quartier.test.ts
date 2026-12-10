import { describe, expect, it } from 'vitest';
import { DUREE, avancer, basculer, quartierDepart, recommencer, simuler } from '../../src/lab-engine/models/quartier/modele';
import { moteurQuartier, resoudreQuartier } from '../../src/lab-engine/models/quartier/moteur';

const cas = (m: 'paludisme' | 'ascaridiase' | 'cholera', ids: string[], graine = 1) => {
  let q = { ...quartierDepart(m), graine };
  for (const i of ids) q = basculer(q, i);
  return simuler(q, DUREE[m]).historique.at(-1)!.cas;
};

describe('modèle quartier et santé', () => {
  it('paludisme : chaque mesure réduit nettement les cas', () => {
    for (const g of [1, 2, 3]) {
      const sans = cas('paludisme', [], g);
      expect(sans).toBeGreaterThan(40);
      for (const m of ['moustiquaires', 'eaux', 'soins']) expect(cas('paludisme', [m], g)).toBeLessThan(sans / 2);
    }
  });
  it('ascaridiase : les latrines comptent plus que le déparasitage seul ; toutes les mesures ensemble', () => {
    expect(cas('ascaridiase', ['latrines'])).toBeLessThan(cas('ascaridiase', []) / 2);
    expect(cas('ascaridiase', ['deparasitage'])).toBeGreaterThan(cas('ascaridiase', []));
    expect(cas('ascaridiase', ['latrines', 'mains', 'legumes', 'deparasitage'])).toBeLessThan(15);
  });
  it('choléra : l’eau traitée arrête l’épidémie ; mesures verrouillées ; mesure', () => {
    expect(cas('cholera', [])).toBeGreaterThan(40);
    expect(cas('cholera', ['eau'])).toBe(2);
    let q = avancer(quartierDepart('cholera'), 6);
    expect(basculer(q, 'eau')).toBe(q);
    q = recommencer(q);
    expect(q.jour).toBe(0);
    const m = moteurQuartier.mesurer(q, resoudreQuartier(q));
    expect(m.cas).toBe(2);
    expect(m.texte).toContain('aucune mesure');
  });
});

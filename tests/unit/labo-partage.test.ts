import { describe, expect, it } from 'vitest';
import { bloque, casser, distribuer, partageDepart } from '../../src/lab-engine/models/partage/modele';
import { moteurPartage, resoudrePartage } from '../../src/lab-engine/models/partage/moteur';

describe('modèle partage décimal', () => {
  it('7,5 en 3 parts : 2,5 chacune, sans reste', () => {
    let p = distribuer(partageDepart(750, 3), 'unites');
    expect(p.parPart.unites).toBe(2);
    expect(p.tas.unites).toBe(1);
    p = distribuer(casser(p, 'unites'), 'dixiemes');
    const r = resoudrePartage(p);
    expect(r.part).toBe(250);
    expect(r.reste).toBe(0);
    expect(r.termine).toBe(true);
  });
  it('1 en 3 parts : 0,33 chacune, reste 0,01', () => {
    let p = casser(partageDepart(100, 3), 'unites');
    p = distribuer(p, 'dixiemes');
    p = distribuer(casser(p, 'dixiemes'), 'centiemes');
    const r = resoudrePartage(p);
    expect([r.part, r.reste, r.termine]).toEqual([33, 1, true]);
    expect(moteurPartage.mesurer(p, r).texte).toBe('1 partagé en 3 : chaque part a 3 dixièmes 3 centièmes (0,33), reste 0,01');
  });
  it('division euclidienne : 17 en 5, reste 2 unités tant qu’on ne casse pas', () => {
    const p = distribuer(casser(distribuer(partageDepart(1700, 5), 'dizaines'), 'dizaines'), 'unites');
    expect(p.parPart.unites).toBe(3);
    expect(p.tas.unites).toBe(2);
    expect(bloque(p)).toBe(false);
  });
});

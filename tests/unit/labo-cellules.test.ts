import { describe, expect, it } from 'vitest';
import { cellulesSurDiametre, champ, colorer, compteVrai, deplacer, microscopeDepart, nette, noter, objectif, objets, placer, tourner } from '../../src/lab-engine/models/cellules/modele';
import { moteurCellules, resoudreCellules } from '../../src/lab-engine/models/cellules/moteur';

describe('modèle microscope optique', () => {
  it('champ et mise au point', () => {
    expect(champ(10)).toBe(1800);
    expect(cellulesSurDiametre(10)).toBe(6);
    let m = placer(microscopeDepart(), 'oignon');
    expect(nette(m)).toBe(false);
    m = tourner(m, 20);
    expect(nette(m)).toBe(true);
    m = objectif(m, 40);
    expect(nette(m)).toBe(false);
    expect(nette(tourner(m, 7))).toBe(true);
  });
  it('objets stables d’un objectif à l’autre, changés en déplaçant la lame', () => {
    const a = objets('levure', 1, 75);
    expect(objets('levure', 1, 225).filter((o) => Math.abs(o.x) <= 75 && Math.abs(o.y) <= 75)).toEqual(a);
    expect(objets('levure', 2, 75)).not.toEqual(a);
    const v = compteVrai(objectif(placer(microscopeDepart(), 'levure'), 40))!;
    expect(v.individus).toBeGreaterThan(4);
    expect(v.individus).toBeLessThan(20);
    expect(v.division).toBeLessThanOrEqual(v.individus);
    const p = compteVrai(objectif(placer(microscopeDepart(), 'paramecie'), 10))!;
    expect(p.individus).toBeGreaterThan(2);
    expect(compteVrai(deplacer(objectif(placer(microscopeDepart(), 'paramecie'), 10)))).not.toEqual(null);
  });
  it('mesure : taille par le diamètre, comptes effacés quand on change', () => {
    let m = tourner(objectif(placer(microscopeDepart(), 'oignon'), 10), 24);
    m = colorer(noter(m, 'compteDiametre', 6));
    const r = moteurCellules.mesurer(m, resoudreCellules(m));
    expect(r.taille).toBe(300);
    expect(r.grossissement).toBe(100);
    expect(r.nette).toBe(true);
    expect(r.colorant).toBe(true);
    expect(objectif(m, 40).compteDiametre).toBeNull();
    expect(placer(m, 'levure').colorant).toBe(false);
  });
});

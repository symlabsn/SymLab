import { describe, expect, it } from 'vitest';
import { chaineMax, effets, reseauDepart, toucher, type Reseau } from '../../src/lab-engine/models/reseau/modele';
import { moteurReseau, resoudreReseau } from '../../src/lab-engine/models/reseau/moteur';

const relier = (r: Reseau, de: string, vers: string) => toucher(toucher(r, de), vers);

describe('modèle réseau alimentaire', () => {
  it('accepte les vraies relations, refuse et explique les autres', () => {
    let r = relier(reseauDepart(), 'herbe', 'criquet');
    expect(r.fleches).toEqual([{ de: 'herbe', vers: 'criquet' }]);
    r = relier(r, 'margouillat', 'criquet');
    expect(r.refus).toMatch(/à l’envers/);
    r = relier(r, 'herbe', 'mil');
    expect(r.refus).toMatch(/végétal/);
    r = relier(r, 'souris', 'margouillat');
    expect(r.refus).toMatch(/ne mange pas/);
    expect(r.erreurs).toBe(3);
  });
  it('plus longue chaîne depuis un producteur', () => {
    let r = reseauDepart();
    for (const [a, b] of [['mil', 'criquet'], ['criquet', 'margouillat'], ['margouillat', 'serpent'], ['serpent', 'epervier']]) r = relier(r, a, b);
    expect(chaineMax(r.fleches)).toEqual(['mil', 'criquet', 'margouillat', 'serpent', 'epervier']);
  });
  it('perturbations : de proche en proche', () => {
    expect(effets('insecticide').prives).toEqual(['margouillat']);
    expect(effets('feu').prives).toEqual([]);
    expect(effets('recolte').prives).toEqual(['souris']);
    const r = { ...reseauDepart(), perturbation: 'insecticide' as const };
    expect(moteurReseau.mesurer(r, resoudreReseau(r)).texte).toMatch(/Margouillat/);
  });
});

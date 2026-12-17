import { describe, expect, it } from 'vitest';
import { RELATIONS_RECYCLAGE, RELATIONS_TOTALES, agir, avancer, chaineMax, effets, perturber, relation, reseauDepart, toucher, trajectoire, variation, type Reseau } from '../../src/lab-engine/models/reseau/modele';
import { moteurReseau, resoudreReseau } from '../../src/lab-engine/models/reseau/moteur';

const relier = (r: Reseau, de: string, vers: string) => toucher(toucher(r, de), vers);
const apres = (r: Reseau) => {
  const t = trajectoire(r.action, r.saison);
  return t[t.length - 1];
};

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
    r = relier(r, 'decomposeurs', 'criquet');
    expect(r.refus).toMatch(/sels minéraux/);
    expect(r.erreurs).toBe(4);
  });
  it('recyclage : restes vers les décomposeurs, sels minéraux vers les végétaux', () => {
    expect(RELATIONS_TOTALES).toBe(11);
    expect(RELATIONS_RECYCLAGE).toBe(10);
    expect(relation('epervier', 'decomposeurs')).toBe('decomposition');
    expect(relation('decomposeurs', 'mil')).toBe('mineraux');
    expect(relation('decomposeurs', 'souris')).toBeNull();
    let r = reseauDepart();
    for (const [a, b] of [['herbe', 'criquet'], ['criquet', 'decomposeurs'], ['herbe', 'decomposeurs'], ['serpent', 'decomposeurs']]) r = relier(r, a, b);
    let res = resoudreReseau(r);
    expect(res.fleches).toBe(1);
    expect(res.recyclage).toBe(3);
    expect(res.mineraux).toBe(false);
    expect(res.diagnostics.map((d) => d.code)).toEqual(['cycle-ouvert']);
    r = relier(r, 'decomposeurs', 'herbe');
    res = resoudreReseau(r);
    expect(res.mineraux).toBe(true);
    // Les flèches de recyclage n'allongent pas la chaîne alimentaire.
    expect(chaineMax(r.fleches)).toEqual(['herbe', 'criquet']);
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
    expect(effets('sol').prives).toEqual([]);
    const r = perturber(reseauDepart(), 'insecticide');
    expect(moteurReseau.mesurer(r, resoudreReseau(r)).texte).toMatch(/Margouillat/);
  });
  it('populations : équilibre sans action, disparition immédiate', () => {
    const t = trajectoire(null, 12);
    for (const v of Object.values(t[12])) expect(v).toBeCloseTo(1, 6);
    const r = perturber(reseauDepart(), 'insecticide');
    expect(apres(r).criquet).toBe(0);
    expect(apres(r).margouillat).toBe(1);
  });
  it('cascade après l’insecticide : le margouillat s’éteint, l’herbe augmente, la poule baisse', () => {
    const r = avancer(perturber(reseauDepart(), 'insecticide'), 12);
    const p = apres(r);
    expect(p.margouillat).toBe(0);
    expect(variation(p.herbe)).toBeGreaterThan(20);
    expect(variation(p.poule)).toBeLessThan(-15);
    expect(variation(p.souris)).toBeGreaterThan(10);
  });
  it('récolte du mil : la souris s’éteint, l’épervier baisse', () => {
    const p = apres(avancer(perturber(reseauDepart(), 'recolte'), 12));
    expect(p.souris).toBe(0);
    expect(variation(p.epervier)).toBeLessThan(-30);
  });
  it('plus de serpents : souris et margouillats baissent, criquets montent', () => {
    const p = apres(avancer(agir(reseauDepart(), { cible: 'serpent', type: 'augmentation' }), 12));
    expect(variation(p.serpent)).toBeGreaterThan(50);
    expect(variation(p.souris)).toBeLessThan(-10);
    expect(variation(p.margouillat)).toBeLessThan(-10);
    expect(variation(p.criquet)).toBeGreaterThan(0);
  });
  it('sans décomposeurs : végétaux puis animaux baissent', () => {
    const p = apres(avancer(perturber(reseauDepart(), 'sol'), 12));
    expect(variation(p.herbe)).toBeLessThan(-30);
    expect(variation(p.mil)).toBeLessThan(-30);
    expect(variation(p.epervier)).toBeLessThan(-20);
  });
  it('mesure : saison, effectifs et variations', () => {
    const r = avancer(agir(reseauDepart(), { cible: 'poule', type: 'augmentation' }), 6);
    const m = moteurReseau.mesurer(r, resoudreReseau(r));
    expect(m.saison).toBe(6);
    expect(m.populations.epervier).toBeGreaterThan(6);
    expect(m.variations.poule).toBeGreaterThan(50);
    expect(m.texte).toMatch(/après 6 saison/);
    expect(avancer(r, 99).saison).toBe(12);
  });
});

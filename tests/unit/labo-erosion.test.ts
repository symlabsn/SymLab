import { describe, expect, it } from 'vitest';
import { averse, maquetteDepart, pluieForte, recommencer, regler, vent } from '../../src/lab-engine/models/erosion/modele';
import { moteurErosion, resoudreErosion } from '../../src/lab-engine/models/erosion/moteur';
import * as P from '../../src/lab-engine/models/erosion/paysages';
import { ARBRES, BATIMENTS, L, P as PROFONDEUR, couleurSol, hauteur } from '../../src/lab-engine/web/erosion/terrains';

const n = <T,>(f: (x: T) => T, x: T, k: number) => Array.from({ length: k }).reduce<T>((a) => f(a), x);

describe('modèle maquette d’érosion', () => {
  it('10 averses : la roche dure résiste, le sable nu s’use, la végétation protège', () => {
    const m = n(averse, maquetteDepart(), 10);
    expect(m.hauteurs.A).toBeCloseTo(9.7, 5);
    expect(m.hauteurs.B).toBeCloseTo(7.5, 5);
    expect(m.hauteurs.C).toBeCloseTo(4, 5);
    expect(m.hauteurs.D).toBeCloseTo(9.1, 5);
    expect(m.bassin).toBeGreaterThan(0);
    expect(n(averse, pluieForte(maquetteDepart(), true), 10).hauteurs.C).toBeCloseTo(0, 5);
  });
  it('le vent déplace le sable en dune', () => {
    const m = n(vent, maquetteDepart(), 5);
    expect(m.hauteurs.C).toBeCloseTo(7.5, 5);
    expect(m.dune).toBeGreaterThan(2);
    expect(m.hauteurs.A).toBeGreaterThan(9.9);
  });
  it('réglages verrouillés ; recommencer ; mesure', () => {
    const m = { ...averse(maquetteDepart()), station: 'bac' as const };
    expect(regler(m, 'A', { roche: 'sable' })).toBe(m);
    expect(recommencer(m).averses).toBe(0);
    const x = moteurErosion.mesurer(m, resoudreErosion(m));
    expect(x.bandes).toHaveLength(4);
    expect(x.texte).toContain('1 averse');
  });
});

describe('modèle paysages du Sénégal', () => {
  it('quatre paysages, quatre catégories, au moins trois transformations chacun', () => {
    for (const l of P.LIEUX) {
      const p = P.PAYSAGES[l];
      expect(new Set(p.elements.map((e) => e.id)).size).toBe(p.elements.length);
      for (const c of P.CATEGORIES) expect(p.elements.some((e) => e.categorie === c), `${l} ${c}`).toBe(true);
      expect(P.nombreTransformations(l)).toBeGreaterThanOrEqual(3);
      // Un élément présent à une seule époque est toujours une transformation.
      for (const e of p.elements) if (e.quand) expect(e.change, `${l} ${e.id}`).toBeTruthy();
    }
    expect(new Set(P.LIEUX.flatMap((l) => P.PAYSAGES[l].elements.map((e) => e.change?.cause).filter(Boolean)))).toEqual(new Set(['nature', 'homme']));
  });
  it('relever, se tromper, corriger ; fiche complète', () => {
    let o = P.observationDepart();
    o = P.annoter(o, 'dune', 'vegetation');
    expect(P.bilan(o, 'littoral').justes).toBe(0);
    o = P.annoter(o, 'dune', 'relief');
    expect(P.bilan(o, 'littoral').parCategorie.relief).toEqual(['Dune']);
    // Un élément absent à cette époque ne se relève pas.
    expect(P.annoter(P.choisirEpoque(o, 'avant'), 'filaos', 'vegetation').releves.littoral).not.toHaveProperty('filaos');
    for (const e of P.PAYSAGES.littoral.elements) o = P.annoter(o, e.id, e.categorie);
    const b = P.bilan(o, 'littoral');
    expect(b.justes).toBe(b.total);
    expect(P.ficheComplete(b)).toBe(true);
    expect(P.ficheComplete(P.bilan(o, 'ville'))).toBe(false);
  });
  it('transformations : la cause compte, « inchangé » aussi', () => {
    let o = P.observationDepart();
    o = P.jugerChangement(o, 'filaos', 'nature');
    expect(P.transformationsTrouvees(o, 'littoral')).toHaveLength(0);
    o = P.jugerChangement(o, 'filaos', 'homme');
    o = P.jugerChangement(o, 'ocean', 'inchange');
    expect(P.transformationsTrouvees(o, 'littoral').map((e) => e.id)).toEqual(['filaos']);
    expect(P.changementJuste(o, 'littoral', 'ocean')).toBe(true);
  });
  it('comparaison : toujours deux paysages différents ; points de vue comptés', () => {
    let o = P.observationDepart();
    o = P.choisirComparaison(o, 0, 'savane');
    expect(o.comparaison).toEqual(['savane', 'littoral']);
    o = P.choisirPoint(P.choisirPoint(P.choisirPoint(o, 'sol'), 'ciel'), 'sol');
    expect(o.points).toEqual(['hauteur', 'sol', 'ciel']);
  });
  it('mesure d’un paysage et d’une comparaison ; recommencer garde les relevés', () => {
    let m = P.annoter(maquetteDepart(), 'plage', 'relief');
    expect(moteurErosion.mesurer(m, resoudreErosion(m))).toMatchObject({ type: 'paysage', epoque: 'apres', bilans: [{ lieu: 'littoral', justes: 1 }] });
    m = P.allerStation(m, 'comparer');
    expect(moteurErosion.mesurer(m, resoudreErosion(m)).bilans).toHaveLength(2);
    expect(recommencer(averse(m)).releves.littoral).toEqual({ plage: 'relief' });
  });
  it('terrain : l’eau est dans les creux, arbres et bâtiments sur la terre ferme', () => {
    for (const l of P.LIEUX)
      for (const t of [0, 1]) {
        for (const e of P.PAYSAGES[l].elements) {
          expect(Math.abs(e.pos[0])).toBeLessThan(L / 2);
          expect(Math.abs(e.pos[1])).toBeLessThan(PROFONDEUR / 2);
          const y = hauteur(l, e.pos[0], e.pos[1], t);
          expect(Number.isFinite(y)).toBe(true);
          if (e.categorie === 'eau') expect(y, `${l} ${e.id} ${t}`).toBeLessThan(0);
          if (e.categorie === 'relief') expect(y, `${l} ${e.id} ${t}`).toBeGreaterThan(0);
          expect(e.haut, `${l} ${e.id}`).toBeGreaterThan(y);
        }
        for (const a of ARBRES[l]) if (t ? a.apres : a.avant) expect(hauteur(l, a.x, a.z, t), `${l} ${a.type} ${a.x} ${a.z}`).toBeGreaterThan(0);
        for (const b of BATIMENTS[l] as [string, number, number, number, number, number, number][]) if (b[t ? 6 : 5]) expect(hauteur(l, b[1], b[2], t), `${l} ${b[0]}`).toBeGreaterThan(0.05);
        for (const v of couleurSol(l, 0.3, 0.2, 0.1, t)) expect(v).toBeGreaterThanOrEqual(0);
      }
    // La mer a gagné sur la plage ; la rizière n'existe qu'aujourd'hui.
    expect(hauteur('littoral', -2.4, -0.7, 1)).toBeLessThan(hauteur('littoral', -2.4, -0.7, 0));
  });
});

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { reproductionAnimaux5e } from '../../src/lab-engine/experiences/reproduction-animaux-5e';
import * as R from '../../src/lab-engine/models/reproduction/modele';
import { moteurReproduction, resoudreReproduction } from '../../src/lab-engine/models/reproduction/moteur';
import { VIGNETTES } from '../../src/lab-engine/web/reproduction/vignettes.js';

const espece = (e: R.Espece) => R.choisirEspece(R.reproductionInitiale(), e);
const ranger = (r: R.Reproduction, e: R.Espece) => R.CYCLES[e].reduce((x, c) => R.poserCarte(x, c.id), R.choisirEspece(r, e));

describe('reproduction : mâle et femelle', () => {
  it('le couple n’est reconnu qu’avec les deux sexes justes et deux caractères utiles', () => {
    for (const e of R.ESPECES) {
      let r = espece(e);
      const c = R.COUPLES[e];
      expect(new Set([c.a, c.b]).size).toBe(2);
      r = R.noterSexe(R.noterSexe(r, 'a', c.a), 'b', c.b);
      expect(R.coupleReconnu(r, e)).toBe(false);
      for (const i of c.indices.filter((x) => !x.sexe)) r = R.toucherIndice(r, i.id);
      expect(R.indicesUtiles(r, e)).toBe(0);
      for (const i of c.indices.filter((x) => x.sexe).slice(0, 2)) r = R.toucherIndice(r, i.id);
      expect(R.coupleReconnu(r, e), e).toBe(true);
      expect(R.coupleReconnu(R.noterSexe(r, 'a', c.b), e)).toBe(false);
    }
  });
  it('un caractère utile indique bien le sexe de l’animal qui le porte', () => {
    for (const e of R.ESPECES) for (const i of R.COUPLES[e].indices) if (i.sexe) expect(R.COUPLES[e][i.porteur], i.id).toBe(i.sexe);
    const r = espece('vache');
    expect(R.toucherIndice(r, 'ergots')).toBe(r);
  });
});

describe('reproduction : fécondation', () => {
  it('nommer, réunir, puis diviser en 2, 4 et 8 cellules', () => {
    let r = espece('vache');
    expect(R.feconder(r)).toBe(r);
    expect(R.diviser(r)).toBe(r);
    r = R.feconder(R.nommerGametes(r));
    const n = [0, 1, 2, 3, 4].map(() => { const c = R.CELLULES(r.etapes.vache); r = R.diviser(r); return c; });
    expect(n).toEqual([1, 2, 4, 8, 8]);
    expect(R.refaireFecondation(r).etapes.vache).toBe(0);
    expect(r.etapes.poule).toBe(0);
  });
});

describe('reproduction : développement', () => {
  it('l’embryon de poulet et le fœtus de vache grandissent sans jamais rétrécir', () => {
    for (let j = 3; j < 25; j++) expect(R.masseEmbryon(j + 1)).toBeGreaterThan(R.masseEmbryon(j));
    for (let j = 15; j < 285; j++) expect(R.longueurFoetus(j + 1)).toBeGreaterThan(R.longueurFoetus(j));
    expect(R.masseEmbryon(10)).toBeCloseTo(2.2, 5);
    expect(R.longueurFoetus(183)).toBeCloseTo(50, 5);
  });
  it('couveuse trop froide ou trop chaude : l’embryon s’arrête', () => {
    expect(R.stadePoule(10, 37.5).id).toBe('membres');
    expect(R.stadePoule(10, 30).id).toBe('arrete');
    expect(R.stadePoule(10, 41).id).toBe('arrete');
    expect(R.stadePoule(21, 37.5).id).toBe('poussin');
    expect(R.stadePoule(21, 37.5, false).id).toBe('clair');
    expect(R.tailleDuJour(R.changerTemperature(R.changerJour(espece('poule'), 10), 30))).toBeNull();
  });
  it('le mirage tranche dès le 4e jour, pas avant', () => {
    const r = R.changerVue(espece('poule'), 'mirage');
    expect(R.mirageLisible(R.changerJour(r, 3))).toBe(false);
    expect(R.mirageLisible(R.changerJour(r, 4))).toBe(true);
    expect(R.mirageLisible(R.changerTemperature(R.changerJour(r, 7), 30))).toBe(false);
  });
  it('criquet : la chaleur du sol avance l’éclosion, le froid l’arrête', () => {
    expect(R.incubationCriquet(35)).toBe(10);
    expect(R.incubationCriquet(25)).toBe(20);
    expect(R.incubationCriquet(15)).toBe(Infinity);
    expect(R.etatCriquet(60, 14).phase).toBe('arrete');
    expect(R.etatCriquet(19, 25).phase).toBe('oeuf');
    expect(R.etatCriquet(20, 25)).toEqual({ phase: 'larve', part: 0, larve: 1 });
    expect(R.etatCriquet(20 + R.DUREE_LARVE, 25).phase).toBe('adulte');
  });
  it('on ne touche que les structures visibles', () => {
    let v = R.changerJour(espece('vache'), 90);
    expect(R.toucherStructure(v, 'placenta')).toBe(v);
    v = R.changerVue(v, 'dedans');
    expect(R.toucherStructure(v, 'placenta').structures).toContain('vache:placenta');
    expect(R.structuresVisibles(R.changerJour(v, 10))).toEqual(['uterus']);
    expect(R.structuresVisibles(R.changerJour(R.changerVue(espece('poule'), 'dedans'), 21))).toEqual([]);
  });
});

describe('reproduction : lignes du temps', () => {
  it('une carte fausse compte une erreur, le bon ordre complète le cycle', () => {
    for (const e of R.ESPECES) {
      const faux = R.poserCarte(espece(e), 'adulte');
      expect([faux.ordre[e], faux.erreurs[e]]).toEqual([0, 1]);
      expect(R.cycleComplet(ranger(faux, e), e)).toBe(true);
      const jours = R.CYCLES[e].map((c) => c.jour);
      expect([...jours].sort((a, b) => a - b)).toEqual(jours);
      expect([...R.MELANGE[e]].sort()).toEqual([0, 1, 2, 3, 4, 5]);
      expect(R.dureeCycle(e)).toBeGreaterThanOrEqual(jours[5]);
    }
  });
});

describe('reproduction : expérience', () => {
  const etat = (l: R.Reproduction[]) => ({ montage: l.at(-1), mesures: l.map((m, i) => ({ n: i + 1, donnees: moteurReproduction.mesurer(m, resoudreReproduction(m)) })) }) as never;
  const defi = (id: string) => reproductionAnimaux5e.defis.find((d) => d.id === id)!;
  it('les trois défis ont une solution et refusent un essai vide', () => {
    for (const d of reproductionAnimaux5e.defis) expect(d.reussi(etat([R.reproductionInitiale()])).ok).toBe(false);
    const dev = (e: R.Espece) => R.changerPoste(espece(e), 'developpement');
    const v = R.changerVue(R.changerJour(dev('vache'), 183), 'dedans');
    expect(defi('cinquante').reussi(etat([v])).ok).toBe(true);
    expect(defi('cinquante').reussi(etat([R.changerVue(v, 'dehors')])).ok).toBe(false);
    const c = R.changerJour(R.changerSol(dev('criquet'), 25), 20);
    expect(defi('vingt').reussi(etat([c])).ok).toBe(true);
    const f = R.changerPoste(espece('criquet'), 'frise');
    expect(defi('sans-faute').reussi(etat([ranger(f, 'criquet')])).ok).toBe(true);
    expect(defi('sans-faute').reussi(etat([ranger(R.poserCarte(f, 'adulte'), 'criquet')])).ok).toBe(false);
  });
  it('chaque vignette 2D a son image', () => {
    const l = Object.keys(VIGNETTES);
    expect(l.length).toBeGreaterThan(12);
    for (const n of l) expect(readFileSync(`public/modeles/vignettes/${n}.webp`).length).toBeGreaterThan(500);
  });
});

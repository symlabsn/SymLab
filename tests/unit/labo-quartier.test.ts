import { describe, expect, it } from 'vitest';
import { DUREE, MESURES, avancer, basculer, complete, poser, protection, quartierDepart, recommencer, simuler, texteMesures } from '../../src/lab-engine/models/quartier/modele';
import { moteurQuartier, resoudreQuartier } from '../../src/lab-engine/models/quartier/moteur';

import * as A from '../../src/lab-engine/models/quartier/atelier';
import * as C from '../../src/lab-engine/models/quartier/chaine';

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

describe('quartier : mesures lieu par lieu', () => {
  it('valeurs de contrôle (tirage 1)', () => {
    expect([cas('paludisme', []), cas('paludisme', ['moustiquaires', 'eaux', 'soins'])]).toEqual([51, 4]);
    expect([cas('ascaridiase', []), cas('ascaridiase', ['latrines']), cas('ascaridiase', ['deparasitage'])]).toEqual([58, 21, 67]);
    expect(cas('cholera', [])).toBe(58);
  });
  it('poser maison par maison revient à équiper partout ; une maison équipée est mieux protégée', () => {
    let q = quartierDepart('paludisme');
    for (let k = 0; k < 12; k++) q = poser(q, 'moustiquaires', k);
    expect(q.poses).toEqual(basculer(quartierDepart('paludisme'), 'moustiquaires').poses);
    expect(complete(q, 'moustiquaires')).toBe(true);
    q = poser(q, 'moustiquaires', 3);
    expect(q.poses.moustiquaires).toHaveLength(11);
    expect(protection(q, 3)).toBeGreaterThan(protection(q, 4));
    expect(texteMesures(q)).toBe('moustiquaires (11 maisons sur 12)');
    expect(poser(q, 'eaux', 8)).toBe(q);
    expect(poser(avancer(q, 1), 'eaux', 2).poses.eaux).toHaveLength(0);
  });
  it('défi : six moustiquaires suffisent si d’autres mesures les complètent', () => {
    let q = basculer(basculer(quartierDepart('paludisme'), 'eaux'), 'soins');
    for (let k = 0; k < 6; k++) q = poser(q, 'moustiquaires', k);
    const total = (x: typeof q) => simuler(x, DUREE.paludisme).historique.at(-1)!.cas;
    expect(total(q)).toBeLessThan(15);
    let seules = quartierDepart('paludisme');
    for (let k = 0; k < 6; k++) seules = poser(seules, 'moustiquaires', k);
    expect(total(seules)).toBeGreaterThan(20);
  });
});

describe('chaîne de transmission', () => {
  it.each(['paludisme', 'ascaridiase', 'cholera'] as const)('%s : boucle complète, chaque barrière coupe une étape, cycle à ranger', (m) => {
    let c = C.chaineDepart(m);
    for (let k = 0; k < 5; k++) c = C.suivre(m, c).chaine;
    expect(c.vues).toHaveLength(5);
    expect(c.etape).toBe(0);
    for (const b of C.BARRIERES[m]) {
      let x = C.basculerBarriere(m, C.chaineDepart(m), b.id);
      let arret = null;
      for (let k = 0; k < 6 && !arret; k++) ({ chaine: x, arret } = C.suivre(m, x));
      expect(arret).toEqual(b);
      expect(x.arrets).toEqual([b.id]);
      for (const e of b.coupe) expect(C.ETAPES[m].some((y) => y.id === e)).toBe(true);
    }
    expect(C.cartes(m).map((e) => e.id).sort()).toEqual(C.ETAPES[m].map((e) => e.id).sort());
    let o = C.ranger(m, c, C.ETAPES[m][2].id).chaine;
    expect(o).toMatchObject({ ordre: 0, fautes: 1 });
    for (const e of C.ETAPES[m]) o = C.ranger(m, o, e.id).chaine;
    expect(o.ordre).toBe(5);
    expect(MESURES[m].length).toBeGreaterThan(2);
  });
  it('on ne revoit que les étapes déjà suivies', () => {
    const c = C.chaineDepart('paludisme');
    expect(C.allerEtape('paludisme', c, 3)).toBe(c);
    expect(C.allerEtape('paludisme', C.suivre('paludisme', c).chaine, 0).etape).toBe(0);
  });
});

describe('seau d’eau oublié', () => {
  const depart = () => A.atelierDepart('paludisme') as A.Gite;
  it('œufs, larves, nymphes puis adultes vers le dixième jour', () => {
    const stade = (j: number) => A.stadeMoustique(j).id;
    expect([0, 1, 2, 7, 8, 10, 14].map(stade)).toEqual(['oeuf', 'oeuf', 'larve', 'larve', 'nymphe', 'adulte', 'adulte']);
    expect(A.peuplement(depart()).oeuf).toBe(24);
    expect(A.peuplement(A.avancerGite(depart(), 10)).adulte).toBe(12);
    expect(A.avancerGite(depart(), 30).jour).toBe(A.JOURS_GITE);
  });
  it('vidé ou couvert avant le jour 10 : aucun envol ; trop tard : ils sont partis', () => {
    const a7 = A.avancerGite(depart(), 7);
    expect(A.peuplement(A.avancerGite(A.agirGite(a7, 'videe'), 7))).toMatchObject({ adulte: 0, larve: 0 });
    const c = A.avancerGite(A.agirGite(a7, 'couverte'), 7);
    expect(A.peuplement(c)).toMatchObject({ adulte: 0, prisonniers: 12 });
    expect(c.acquis).toEqual(['agi']);
    const tard = A.agirGite(A.avancerGite(depart(), 12), 'videe');
    expect(A.peuplement(tard).adulte).toBe(12);
    expect(tard.acquis).toEqual(['libre']);
    expect(A.peuplement(A.agirGite(depart(), 'couverte')).oeuf).toBe(0);
    expect(A.recommencerGite(tard)).toMatchObject({ jour: 0, eau: 'libre', acquis: ['libre'] });
  });
});

describe('sol et eau (L10, L11)', () => {
  it('œuf d’ascaris : conditions réglées au départ, acquis mûr puis bloqué, organes nommés', () => {
    let s = A.atelierDepart('ascaridiase') as A.Sol;
    s = A.avancerSol(s, 14);
    expect(A.reglerSol(s, { humide: false }).humide).toBe(true);
    s = A.avancerSol(s, 7);
    expect([s.jour, A.maturation(s), s.acquis]).toEqual([21, 1, ['mur']]);
    s = A.reglerSol(A.recommencerSol(s), { ombre: false });
    s = A.avancerSol(s, 14);
    expect(s.acquis).toEqual(['mur']);
    s = A.avancerSol(s, 100);
    expect([s.jour, s.acquis, s.essai]).toEqual([A.JOURS_SOL, ['mur', 'bloque'], 2]);
    expect(A.nommerPartie(A.nommerPartie(s, 'foie'), 'foie').parties).toEqual(['foie']);
  });
  const sol = (x: Partial<A.Sol>) => ({ ...(A.atelierDepart('ascaridiase') as A.Sol), ...x });
  it('l’œuf mûrit en trois semaines dans un sol chaud, humide et ombragé ; pas dans un sol sec', () => {
    expect(A.maturation(sol({ jour: 21 }))).toBe(1);
    expect(A.maturation(sol({ jour: 21, chaud: false }))).toBe(0.5);
    expect(A.maturation(sol({ jour: 42, humide: false }))).toBe(0);
  });
  it('échantillon d’eau : traitements uniques, examen noté une fois, avis de l’élève', () => {
    let e = A.choisirSource(A.atelierDepart('cholera') as A.Eau, 'marigot');
    e = A.traiterEau(A.traiterEau(e, 'filtre'), 'filtre');
    expect(e.traitements).toEqual(['filtre']);
    e = A.examinerEau(A.examinerEau(e, true), false);
    expect(e.essais).toHaveLength(1);
    expect([e.essais[0].avis, A.potable(e.essais[0])]).toEqual([true, false]);
    e = A.examinerEau(A.traiterEau(e, 'javel'));
    expect([e.essais.length, A.potable(e.essais[1]), A.nomEau(e)]).toEqual([2, true, 'eau du marigot, filtrée, javellisée']);
    expect(A.choisirSource(e, 'puits')).toMatchObject({ traitements: [], vu: false });
  });
  it('filtrer rend l’eau claire mais pas sûre ; filtrer puis javelliser, ou bouillir, la rend sûre', () => {
    const f = A.qualiteEau({ source: 'marigot', traitements: ['filtre'] });
    expect(f).toMatchObject({ claire: true, sure: false });
    expect(A.qualiteEau({ source: 'marigot', traitements: ['javel'] }).sure).toBe(false);
    expect(A.qualiteEau({ source: 'marigot', traitements: ['filtre', 'javel'] })).toMatchObject({ claire: true, sure: true });
    expect(A.qualiteEau({ source: 'puits', traitements: ['ebullition'] }).sure).toBe(true);
    expect(A.qualiteEau({ source: 'robinet', traitements: [] })).toMatchObject({ claire: true, sure: true });
  });
});

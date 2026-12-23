import { describe, expect, it } from 'vitest';
import { rochesSedimentaires5e as EXP } from '../../src/lab-engine/experiences/roches-sedimentaires-5e';
import * as S from '../../src/lab-engine/models/sediments/modele';
import { moteurSediments, resoudreSediments } from '../../src/lab-engine/models/sediments/moteur';
import { etapeEnfouissement, legendesVisibles, vitesseTexte } from '../../src/lab-engine/web/sediments/affichage.js';

const debut = S.sedimentsInitiaux;
const zones = (q: number, p: number) => Object.values(S.trier(q, p)).map((d) => d.zone);

describe('sédiments : le voyage', () => {
  it('l’eau ralentit de la montagne au large', () => {
    for (const [q, p] of [[10, 0.2], [100, 1], [600, 5]]) {
      const v = Array.from({ length: 21 }, (_, i) => S.vitesse(q, p, i / 20));
      v.slice(1).forEach((x, i) => expect(x).toBeLessThan(v[i]));
    }
  });
  it('plus un grain est fin, plus il va loin, quel que soit le réglage', () => {
    for (const q of [10, 50, 100, 300, 600])
      for (const p of [0.2, 1, 5]) {
        const d = S.GRAINS.map((g) => S.trier(q, p)[g.id].s);
        d.slice(1).forEach((x, i) => expect(x).toBeGreaterThanOrEqual(d[i]));
        expect(S.vitesse(q, p, d[2])).toBeCloseTo(0.2, 2);
      }
  });
  it('témoin et crue', () => {
    expect(zones(100, 1)).toEqual(['riviere', 'embouchure', 'embouchure', 'large', 'large']);
    expect(zones(300, 1)[0]).toBe('embouchure');
    expect(zones(10, 0.2).slice(0, 2)).toEqual(['torrent', 'torrent']);
  });
  it('changer la rivière oblige à lâcher de nouveaux grains', () => {
    expect(S.changerRiviere(S.lacher(debut()), { debit: 9000 })).toMatchObject({ lache: false, debit: 600 });
  });
});

describe('sédiments : les grains', () => {
  it('l’eau polit, le vent dépolit et use plus vite', () => {
    expect(S.typeGrain('eau', 0)).toBe('non-use');
    expect(S.typeGrain('eau', 1000)).toBe('emousse-luisant');
    expect(S.typeGrain('vent', 1000)).toBe('rond-mat');
    for (const km of [50, 200, 600]) expect(S.usure('vent', km)).toBeGreaterThan(S.usure('eau', km));
  });
  it('trois sables, trois réponses proposées', () => {
    expect(S.SABLES.map((q) => q.reponse).sort()).toEqual([...S.REPONSES_SABLE].sort());
    const s = S.SABLES.reduce((x, q) => S.nommerSable(x, q.id, q.reponse), debut());
    expect(S.sablesJustes(s)).toBe(3);
  });
});

describe('sédiments : le bassin', () => {
  const pile: S.TypeCouche[] = ['galets', 'sable', 'argile', 'coquilles', 'sel'];
  it('les couches se suivent sans trou, la plus ancienne en bas', () => {
    for (const m of [0, 800, 3000]) {
      const l = S.empiler(pile, m);
      expect(l[0].de).toBe(0);
      l.slice(1).forEach((x, i) => {
        expect(x.de).toBeCloseTo(l[i].a);
        expect(x.age).toBeLessThan(l[i].age);
      });
    }
  });
  it('l’argile se tasse le plus ; la pile s’amincit sans disparaître', () => {
    const e = (m: number) => S.empiler(pile, m).map((x) => x.a - x.de);
    const perte = e(0).map((x, i) => 1 - e(3000)[i] / x);
    expect(Math.max(...perte)).toBe(perte[2]);
    expect(S.empiler(pile, 3000).at(-1)!.a).toBeGreaterThan(20);
  });
  it('on ne dépose plus rien dans un bassin enfoui, ni plus de 7 couches', () => {
    const plein = Array.from({ length: 9 }).reduce<S.Sediments>((s) => S.deposer(s, 'sable'), debut());
    expect(plein.pile).toHaveLength(S.COUCHES_MAX);
    const f = S.enfouir(S.deposer(debut(), 'sable'), 1000);
    expect(S.deposer(f, 'sel').pile).toEqual(['sable']);
    expect(S.retirer(f).pile).toEqual(['sable']);
    expect(S.enfouir(debut(), 1000).enfoui).toBe(0);
  });
  it('les noms changent à 2 000 m', () => {
    const s = { ...debut(), poste: 'bassin' as const, pile };
    const noms = (m: number) => legendesVisibles({ ...s, enfoui: m }, resoudreSediments({ ...s, enfoui: m })).map((l: { nom: string }) => l.nom);
    expect(noms(1900)[1]).toBe('Sable');
    expect(noms(2000)).toEqual(['Conglomérat', 'Grès', 'Argile compacte', 'Calcaire coquillier', 'Sel gemme']);
    expect(new Set([0, 300, 1000, 2500].map(etapeEnfouissement)).size).toBe(4);
  });
});

describe('sédiments : expérience', () => {
  const etat = (...m: S.Sediments[]) => ({ montage: m.at(-1), mesures: m.map((x, i) => ({ n: i + 1, donnees: moteurSediments.mesurer(x, resoudreSediments(x)) })) }) as never;
  const defi = (id: string) => EXP.defis.find((d) => d.id === id)!;
  it('cinq roches de trois origines', () => {
    expect(S.ROCHES.map((r) => r.origine)).toEqual(['detritique', 'detritique', 'biologique', 'biologique', 'chimique']);
    const s = S.ROCHES.reduce((x, r) => S.dire(x, r.id, r.origine), debut());
    expect(S.originesJustes(s)).toBe(true);
    expect(S.originesJustes(debut())).toBe(false);
    expect(S.testsDe(S.tester(S.tester(debut(), 'acide'), 'acide'), 'gres')).toEqual(['acide']);
  });
  it('les défis ont une solution et refusent un essai vide', () => {
    for (const d of EXP.defis) expect(d.reussi(etat(debut())).ok).toBe(false);
    const r = (debit: number) => defi('galets-embouchure').reussi(etat(S.lacher(S.changerRiviere(debut(), { debit })))).ok;
    expect([250, 260, 270, 280, 290].filter(r)).toEqual([270, 280]);
    const b = (pile: S.TypeCouche[]) => S.enfouir(pile.reduce(S.deposer, S.changerPoste(debut(), 'bassin')), 2000);
    expect(defi('coupe-falaise').reussi(etat(b(['galets', 'sable', 'argile', 'coquilles', 'sel']))).ok).toBe(true);
    expect(defi('coupe-falaise').reussi(etat(b(['sel', 'coquilles', 'argile', 'sable', 'galets']))).ok).toBe(false);
    const g = (a: S.Agent, km: number) => defi('grain-dune').reussi(etat(S.changerKm(S.changerAgent(S.changerPoste(debut(), 'grains'), a), km))).ok;
    expect([g('vent', 150), g('vent', 100), g('eau', 150)]).toEqual([true, false, false]);
  });
  it('les vitesses se lisent dans une unité simple', () => {
    expect([1.25, 0.04, 0.002].map(vitesseTexte)).toEqual(['1,3 m/s', '4 cm/s', '2 mm/s']);
  });
});

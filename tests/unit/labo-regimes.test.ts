/** Atelier « régimes alimentaires » (SVT 5e, L3) : dents, mastication, trajet, intestins, convergences. */
import { describe, expect, it } from 'vitest';
import * as R from '@/lab-engine/models/regimes/modele';
import { moteurRegimes, resoudreRegimes } from '@/lab-engine/models/regimes/moteur';
import { regimes5e } from '@/lab-engine/experiences/regimes-5e';

const essai = (animal: R.Animal, aliment: R.Aliment, mv: R.Mouvement, fois: number) => {
  let r = R.donner(R.choisirAnimal(R.depart(), animal), aliment);
  for (let i = 0; i < fois; i++) r = R.macher(r, mv);
  return r;
};

describe('mastication', () => {
  it('la vache broie l’herbe de côté bien mieux que de haut en bas', () => {
    const [h, v] = [essai('vache', 'herbe', 'lateral', 4), essai('vache', 'herbe', 'vertical', 4)];
    const [th, tv] = [resoudreRegimes(h).taille!, resoudreRegimes(v).taille!];
    expect(th).toBeLessThan(5);
    expect(tv).toBeGreaterThan(40);
    expect(R.verdict(h)).toBe('adapte');
    expect(R.verdict(v)).toBe('peu');
  });
  it('changer de mouvement reprend un aliment entier', () => {
    const r = R.macher(essai('vache', 'herbe', 'lateral', 2), 'vertical');
    expect([r.coups, r.mouvement]).toEqual([10, 'vertical']);
  });
  it('le lion découpe la viande et n’entame presque pas l’herbe ; il ne mâche pas de côté', () => {
    expect(R.verdict(essai('lion', 'viande', 'vertical', 1))).toBe('adapte');
    expect(R.verdict(essai('lion', 'herbe', 'vertical', 2))).toBe('peu');
    expect(essai('lion', 'herbe', 'lateral', 2).coups).toBe(0);
  });
  it('plus on mâche, plus les morceaux sont petits, jamais sous la limite de l’outil', () => {
    for (const a of R.ANIMAUX)
      for (const al of R.ALIMENTS)
        for (const mv of R.INFO[a].mouvements) {
          const t = [0, 10, 20, 30, 40].map((n) => R.taille(a, al, mv, n));
          if (t[0] === null) continue;
          t.slice(1).forEach((x, i) => expect(x === null || x <= t[i]!).toBe(true));
        }
  });
  it('le moustique aspire, la poule avale les graines entières', () => {
    expect(R.verdict(R.donner(R.choisirAnimal(R.depart(), 'moustique'), 'sang'))).toBe('adapte');
    expect(R.verdict(R.donner(R.choisirAnimal(R.depart(), 'moustique'), 'herbe'))).toBe('impossible');
    expect(R.verdict(R.donner(R.choisirAnimal(R.depart(), 'poule'), 'graines'))).toBe('avale');
    expect(R.verdict(R.donner(R.depart(), 'sang'))).toBe('impossible');
  });
});

describe('tube digestif et intestins', () => {
  it('chez la vache, la bouchée remonte pour être ruminée avant la caillette', () => {
    const l = R.INFO.vache.digestion.map((x) => x.id);
    expect(l.indexOf('panse')).toBeLessThan(l.indexOf('rumination'));
    expect(l.indexOf('rumination')).toBeLessThan(l.indexOf('caillette'));
  });
  it('suivre jusqu’au bout note l’animal', () => {
    const n = R.INFO.lion.digestion.length;
    const r = R.avancer(R.choisirAnimal(R.depart(), 'lion'), n);
    expect([r.etape, r.suivis]).toEqual([n - 1, ['lion']]);
  });
  it('rapportés au corps : la vache 20 fois, l’Homme entre les deux, le lion environ 4', () => {
    expect(R.rapport('vache')).toBe(20);
    expect(R.rapport('lion')!).toBeGreaterThan(3);
    expect(R.rapport('lion')!).toBeLessThan(R.rapport('homme')!);
    expect(R.rapport('homme')!).toBeLessThan(R.rapport('vache')!);
    expect(R.rapport('moustique')).toBeNull();
  });
  it('la mesure de la piste ne garde que les intestins déroulés', () => {
    const r = R.derouler(R.derouler(R.changerPoste(R.depart(), 'piste'), 'vache'), 'lion', 0.5);
    const m = moteurRegimes.mesurer(r, resoudreRegimes(r));
    expect(m.intestins.map((x) => x.animal)).toEqual(['vache']);
  });
});

describe('tableau et convergences', () => {
  it('la ligne juste demande régime, outil et mouvement', () => {
    let r = R.depart();
    for (const a of R.LIGNES) {
      const i = R.INFO[a];
      expect(i.outils.some((x) => x.id === i.cle)).toBe(true);
      r = R.remplir(R.remplir(R.remplir(r, a, 'regime', i.regime), a, 'outil', i.cle), a, 'mouvement', i.mouvementCle);
    }
    expect(R.lignesJustes(r)).toBe(R.LIGNES.length);
    expect(R.lignesJustes(R.remplir(r, 'lion', 'mouvement', 'lateral'))).toBe(R.LIGNES.length - 1);
  });
  it('convergence : même régime, groupes différents et outils qui font le même travail', () => {
    expect(R.converge('vache', 'criquet')).toBe(true);
    expect(R.converge('lion', 'epervier')).toBe(true);
    expect(R.converge('vache', 'lion')).toBe(false);
    expect(R.converge('homme', 'poule')).toBe(false);
  });
});

it('les réponses de la fiche suivent le modèle', () => {
  const q = regimes5e.questions.find((x) => x.id === 'q2')!;
  expect(q.type === 'nombre' ? q.attendu?.({} as never) : null).toBe(R.rapport('vache'));
  expect(R.INFO.vache.intestin! / R.INFO.vache.corps).toBeCloseTo(20, 6);
});

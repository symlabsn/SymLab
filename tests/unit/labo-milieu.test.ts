import { describe, expect, it } from 'vitest';
import { ELEMENTS, aller, basculer, classer, milieuDepart, presents, ramasser, type Milieu } from '../../src/lab-engine/models/milieu/modele';
import { moteurMilieu, resoudreMilieu } from '../../src/lab-engine/models/milieu/moteur';

const toutClasser = (m: Milieu) => presents(m).reduce((x, e) => classer(x, e.id, e.categorie), m);

describe('modèle inventaire d’un milieu', () => {
  it('classe, compte les erreurs, ne ramasse que les déchets', () => {
    let m = classer(milieuDepart(), 'sable', 'vivant');
    expect(m.erreurs).toBe(1);
    m = classer(m, 'sable', 'naturel');
    expect(resoudreMilieu(m)).toMatchObject({ presents: 4, classes: 1, justes: 1 });
    expect(ramasser(m, 'lezard').ramasses).toEqual([]);
    expect(ramasser(m, 'sachet').ramasses).toEqual(['sachet']);
  });
  it('les instruments ne lisent que s’ils sont posés ; lectures par station', () => {
    let m = aller(milieuDepart(), 'ombre');
    expect(resoudreMilieu(m).temperature).toBeNull();
    m = basculer(basculer(basculer(m, 'thermometre-air'), 'hygrometre'), 'luxmetre');
    expect(resoudreMilieu(m)).toMatchObject({ temperature: 32, humidite: 45, eclairement: 9000 });
    const s = aller(m, 'soleil');
    expect(resoudreMilieu(s).temperature).toBeGreaterThan(resoudreMilieu(m).temperature!);
    expect(resoudreMilieu(aller(m, 'mare')).humidite).toBeGreaterThan(resoudreMilieu(s).humidite!);
  });
  it('mesure d’une station inventoriée', () => {
    let m = toutClasser(aller(basculer(milieuDepart(), 'thermometre-air'), 'mare'));
    const d = moteurMilieu.mesurer(m, resoudreMilieu(m));
    expect(d).toMatchObject({ station: 'mare', temperature: 30, vivants: 3, nonVivants: 3, inventaireComplet: true, dechets: 1 });
    m = ramasser(m, 'bouteille');
    expect(moteurMilieu.mesurer(m, resoudreMilieu(m)).dechets).toBe(0);
    expect(ELEMENTS.filter((e) => e.categorie === 'vivant').length).toBe(7);
  });
});

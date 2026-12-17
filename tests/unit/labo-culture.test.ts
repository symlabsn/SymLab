import { describe, expect, it } from 'vitest';
import {
  ENCLOS,
  PARCELLES,
  avancer,
  croissance,
  eauApportee,
  fermeDepart,
  gmqMesure,
  grainsParcelle,
  hauteurs,
  moyenne,
  nouvelleSaison,
  poids,
  recolter,
  reglerEnclos,
  reglerParcelle,
  rendement,
  stade,
  texteRendement,
} from '../../src/lab-engine/models/culture/modele';
import { moteurCulture, resoudreCulture } from '../../src/lab-engine/models/culture/moteur';
import { culture6e } from '../../src/lab-engine/experiences/culture-6e';

/** Plan du mode guidé : B compost, C goutte-à-goutte, D ombrière ; enclos 2 ration d'embouche. */
const plan = () => {
  let f = fermeDepart();
  f = reglerParcelle(f, 'B', { fumure: 'compost' });
  f = reglerParcelle(f, 'C', { eau: 'goutte' });
  f = reglerParcelle(f, 'D', { lumiere: 'ombre' });
  return reglerEnclos(f, '2', { alimentation: 'ration' });
};
const moyennes = (f: ReturnType<typeof fermeDepart>) => PARCELLES.map((p) => moyenne(hauteurs(f, p)));

describe('modèle mini-ferme', () => {
  it('croissance : 0 au semis, toujours croissante, 1 à la semaine 12 ; stades du mil', () => {
    expect(croissance(0)).toBe(0);
    for (let w = 1; w <= 12; w++) expect(croissance(w)).toBeGreaterThan(croissance(w - 1));
    expect(croissance(12)).toBeCloseTo(1, 6);
    expect([0, 1, 3, 6, 8, 10, 12].map(stade)).toEqual(['semis', 'levée', 'tallage', 'montaison', 'épiaison', 'remplissage des grains', 'maturité']);
    const f = fermeDepart();
    expect(hauteurs(f, 'A').every((h) => h === 0)).toBe(true);
    expect(hauteurs(avancer(f, 6), 'B')).toEqual(hauteurs(avancer(f, 6), 'B'));
    expect(hauteurs(avancer(nouvelleSaison(f), 6), 'B')).not.toEqual(hauteurs(avancer(f, 6), 'B'));
  });

  it('valeurs de contrôle (saison 1, plan guidé)', () => {
    const f = plan();
    expect(moyennes(avancer(f, 4))).toEqual([45.1, 52.8, 50.6, 48.1]);
    expect(moyennes(avancer(f, 8))).toEqual([178.6, 208.9, 200, 190.8]);
    const r = recolter(avancer(f, 12));
    expect(PARCELLES.map((p) => rendement(r, p))).toEqual([760, 1080, 860, 380]);
    expect(grainsParcelle(760)).toBe(246);
    expect(texteRendement(1080)).toBe('1 080 kg/ha');
    expect(ENCLOS.map((e) => moyenne(poids(avancer(f, 12), e)))).toEqual([27.7, 37.3]);
    expect(gmqMesure(avancer(f, 12), '2')).toBe(148);
    expect(eauApportee(avancer(f, 12), 'A')).toBe(2160);
    expect(eauApportee(avancer(f, 12), 'C')).toBe(1440);
  });

  it('effets des pratiques sur le rendement (même saison, même tirage)', () => {
    const r = (v: Parameters<typeof reglerParcelle>[2]) => rendement(recolter(avancer(reglerParcelle(fermeDepart(), 'B', v), 12)), 'B')!;
    const temoin = r({});
    expect(r({ eau: 'aucun' })).toBeLessThan(r({ eau: 'peu' }));
    expect(r({ eau: 'peu' })).toBeLessThan(temoin);
    expect(r({ eau: 'exces' })).toBeLessThan(temoin);
    expect(r({ eau: 'goutte' })).toBeGreaterThan(temoin);
    expect(r({ fumure: 'compost' })).toBeGreaterThan(temoin);
    expect(r({ fumure: 'engrais' })).toBeGreaterThan(temoin);
    expect(r({ semence: 'amelioree' })).toBeGreaterThan(temoin);
    expect(r({ lumiere: 'ombre' })).toBeLessThan(temoin);
    expect(r({ eau: 'goutte', fumure: 'engrais', semence: 'amelioree' })).toBeGreaterThan(1500);
  });

  it('embouche : ration > fane > pâturage ; eau limitée, absence de soins et plein soleil réduisent le gain', () => {
    const p = (v: Parameters<typeof reglerEnclos>[2]) => moyenne(poids(avancer(reglerEnclos(fermeDepart(), '2', v), 12), '2'));
    expect(p({ alimentation: 'ration' })).toBeGreaterThan(p({ alimentation: 'fane' }));
    expect(p({ alimentation: 'fane' })).toBeGreaterThan(p({}));
    for (const v of [{ abreuvement: 'limite' }, { soins: 'non' }, { abri: 'soleil' }] as const) expect(p({ alimentation: 'ration', ...v })).toBeLessThan(p({ alimentation: 'ration' }));
  });

  it('pratiques verrouillées après le semis ; récolte seulement à maturité', () => {
    const f = avancer(fermeDepart(), 1);
    expect(reglerParcelle(f, 'B', { fumure: 'compost' })).toBe(f);
    expect(reglerEnclos(f, '1', { soins: 'non' })).toBe(f);
    expect(recolter(f)).toBe(f);
    expect(rendement(f, 'A')).toBeNull();
    const r = recolter(avancer(f, 20));
    expect(r.semaine).toBe(12);
    expect(r.recolte).toBe(true);
    expect(avancer(r, 1)).toBe(r);
  });

  it('diagnostics : parcelles identiques, plusieurs pratiques changées, récolte à faire', () => {
    expect(resoudreCulture(fermeDepart()).diagnostics.map((d) => d.code)).toEqual(['identiques']);
    const f = reglerParcelle(reglerParcelle(fermeDepart(), 'B', { fumure: 'compost' }), 'B', { eau: 'goutte' });
    expect(resoudreCulture(f).diagnostics.map((d) => d.code)).toContain('plusieurs-B');
    expect(resoudreCulture(avancer(plan(), 12)).diagnostics.map((d) => d.code)).toEqual(['recolte']);
  });

  it('mesure enregistrée et analyse : tableau comparatif et interprétation', () => {
    const f = recolter(avancer(plan(), 12));
    const m = moteurCulture.mesurer(f, resoudreCulture(f));
    expect(m.parcelles.map((p) => p.rendement)).toEqual([760, 1080, 860, 380]);
    expect(m.texte).toContain('B 1 080 kg/ha');
    const a = culture6e.analyse!({ mesures: [{ n: 1, donnees: m }], montage: f } as never);
    expect(a.lignes[0]).toEqual(['1', '12', 'récolte', '760 kg/ha', '1 080 kg/ha', '860 kg/ha', '380 kg/ha', '27,7 kg', '37,3 kg']);
    expect(a.interpretation.join(' ')).toContain('parcelle B, qui ne diffère du témoin que par la fumure');
  });
});

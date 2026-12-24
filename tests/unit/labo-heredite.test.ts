import { describe, expect, it } from 'vitest';
import { A_RANGER, CARACTERES, DOSSIERS, FAMILLE, NAISSANCES_MAX, chromosomes, compter, enfantSurprise, personne, robeDuPetit, sensible, type Dossier } from '../../src/lab-engine/models/heredite/modele';
import { jouer } from './outils-4e';

describe('modèle de l’hérédité', () => {
  it('la famille respecte la transmission des versions', () => {
    for (const p of FAMILLE.filter((x) => x.pere)) {
      const [a, b] = [personne(p.pere!).versions, personne(p.mere!).versions];
      expect([...a].some((x) => [...b].some((y) => [x, y].sort().join('') === [...p.versions].sort().join('')))).toBe(true);
    }
    expect(enfantSurprise().id).toBe('astou');
    expect(FAMILLE.filter((p) => sensible(p.versions))).toHaveLength(6);
  });
  it('caryotypes', () => {
    expect(chromosomes('a')).toHaveLength(46);
    expect(chromosomes('b').slice(-2)).toEqual(['X', 'X']);
    expect(chromosomes('c')).toHaveLength(47);
    expect(robeDuPetit('blanche')).toBe('blanche');
  });
  it('200 naissances : moitié de filles, un quart sans goût', () => {
    const c = compter(NAISSANCES_MAX);
    expect(c.filles + c.garcons).toBe(200);
    expect(c.filles).toBeGreaterThan(88);
    expect(c.filles).toBeLessThan(112);
    expect(c.sans).toBeGreaterThan(40);
    expect(c.sans).toBeLessThan(60);
  });
});
describe('atelier heredite-4e', () => {
  it('protocole guidé et défis', async () => {
    const j = await jouer('heredite-4e');
    j.voirTout();
    expect(j.a.classer('vie')).toBe(false);
    for (const c of CARACTERES.slice(1)) j.a.classer(c.bac);
    j.a.corriger(); expect(j.a.classer(CARACTERES[0].bac)).toBe(true);
    j.mesurer();
    for (let i = 0; i < FAMILLE.length; i++) j.a.testerSuivant();
    expect(j.a.surprise()).toBe(false);
    j.a.tester('astou'); expect(j.a.surprise()).toBe(true);
    j.mesurer();
    j.a.noyau('blanche'); j.a.prevoir('grise');
    for (let k = 0; k < 4; k++) { j.a.etape(); for (let i = 0; i < 12; i++) j.a.passer(0.25); }
    expect(j.r().petit).toBe('blanche');
    j.mesurer();
    j.a.noyau('grise'); j.a.finir(); j.mesurer();
    for (const d of Object.keys(DOSSIERS) as Dossier[]) {
      j.a.dossier(d);
      j.a.prendre(); j.a.poser(A_RANGER.find((n) => n !== j.m().pris)); expect(j.m().ranges).toHaveLength(0);
      for (const n of A_RANGER) { j.a.prendre(n); j.a.poser(n); }
      expect(j.a.conclure(DOSSIERS[d].reponse)).toBe(true);
    }
    j.mesurer();
    j.a.poste('loterie'); j.a.lecture(); for (let i = 0; i < 90; i++) j.a.passer(0.25);
    expect(j.m().naissances).toBe(200);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    const t = j.defi('controle');
    j.a.noyau('grise'); j.a.prevoir('grise'); j.a.finir(); j.mesurer();
    expect(t()).toMatchObject({ ok: true });
    const h = j.defi('hasard');
    j.a.dix(); j.mesurer(); for (let i = 0; i < 9; i++) j.a.dix(); j.mesurer();
    expect(h()).toMatchObject({ ok: true });
    for (const p of ['caracteres', 'famille', 'noyau', 'caryotype', 'loterie']) { j.a.poste(p); expect(JSON.stringify(j.affichage())).not.toMatch(/NaN|undefined|Infinity/); }
  });
});

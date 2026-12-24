import { describe, expect, it } from 'vitest';
import { ANIONS, CATIONS, MOLECULES, charge, compter, formuleDe, formuleIonique, ionDe, liaisons, natureDe, puissance, total } from '../../src/lab-engine/models/matiere/modele';
import { jouer } from './outils-4e';

describe('modèle structure de la matière', () => {
  it('formules des molécules', () => {
    const f = Object.fromEntries(MOLECULES.map((m) => [m.id, formuleDe(m)]));
    expect(f).toEqual({
      eau: 'H₂O', dioxygene: 'O₂', dihydrogene: 'H₂', diazote: 'N₂', 'dioxyde-carbone': 'CO₂', 'monoxyde-carbone': 'CO', methane: 'CH₄', ammoniac: 'NH₃', ozone: 'O₃', dichlore: 'Cl₂', 'chlorure-hydrogene': 'HCl', 'dioxyde-soufre': 'SO₂', ethanol: 'C₂H₆O', butane: 'C₄H₁₀',
    });
    expect(MOLECULES.filter((m) => natureDe(m) === 'simple').map((m) => m.id).sort()).toEqual(['diazote', 'dichlore', 'dihydrogene', 'dioxygene', 'ozone']);
  });
  it('géométrie : bon nombre de liaisons par atome, aucun atome superposé', () => {
    for (const m of MOLECULES) {
      const l = liaisons(m.places);
      // molécules sans cycle : une liaison de moins que d'atomes
      expect(l.length, m.id).toBe(m.places.length - 1);
      m.places.forEach(([s], i) => {
        const n = l.filter((x) => x.includes(i)).length;
        if (s === 'H') expect(n, m.id).toBe(1);
        if (s === 'C' && ['methane', 'ethanol', 'butane'].includes(m.id)) expect(n, m.id).toBe(4);
      });
      for (let i = 0; i < m.places.length; i++)
        for (let j = 0; j < i; j++) expect(Math.hypot(...[1, 2, 3].map((k) => (m.places[i][k] as number) - (m.places[j][k] as number)))).toBeGreaterThan(0.7);
    }
    expect(total(compter(MOLECULES[13].places))).toBe(14);
  });
  it('solides ioniques neutres', () => {
    expect(formuleIonique('Na', 'Cl')).toBe('NaCl');
    expect(formuleIonique('Cu', 'Cl')).toBe('CuCl₂');
    expect(formuleIonique('Fe3', 'OH')).toBe('Fe(OH)₃');
    expect(formuleIonique('Na', 'OH')).toBe('NaOH');
    for (const c of CATIONS) for (const a of ANIONS) expect(charge({ cation: c.id, anion: a.id, nc: 1, na: ionDe(c.id).q })).toBe(0);
    expect(puissance(-10)).toBe('10⁻¹⁰');
  });
});
describe('atelier structure-matiere-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('structure-matiere-4e');
    j.voirTout();
    for (let e = -2; e >= -10; e--) j.a.zoom(e);
    expect(j.message()).toContain('10⁻¹⁰');
    j.a.atome('-6');
    expect(j.message()).toContain('règle');
    j.a.atome('-10');
    j.mesurer();
    j.a.poste('etats');
    for (const [T, e] of [[-10, 'solide'], [20, 'liquide'], [110, 'gaz']] as const) {
      j.a.temperature(T);
      j.a.decrire(e);
      j.a.pousser();
    }
    expect(j.m().V).toBe(0.5);
    j.a.temperature(20);
    expect(j.m().V).toBe(1);
    j.mesurer();
    j.a.poste('molecules');
    j.a.ajouter('C');
    j.a.ajouter('H');
    j.a.assembler();
    expect(j.message()).toContain('aucune des molécules');
    for (const m of MOLECULES.slice(0, 6)) {
      j.a.vider();
      m.places.forEach(([s]) => j.a.ajouter(s));
      j.a.assembler();
      expect(j.m().assemblee).toBe(m.id);
      j.a.classer(natureDe(m));
    }
    j.mesurer();
    j.a.poste('ions');
    j.a.poser('na', 1);
    expect(j.message()).toContain('NaCl');
    j.a.ion('cation', 'Cu');
    j.a.poser('na', 1);
    j.a.poser('na', 1);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/undefined|NaN/);
  });
  it('les trois défis', async () => {
    const j = await jouer('structure-matiere-4e');
    let ok = j.defi('bouteille');
    j.a.ajouter('C', 4);
    j.a.ajouter('H', 9);
    j.a.assembler();
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.ajouter('H');
    j.a.assembler();
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('neuf');
    j.a.poser('na', 2);
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.poser('nc', 2);
    j.a.poser('na', 4);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('serre');
    j.a.pousser(0.4);
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.temperature(120);
    j.a.pousser(0.4);
    j.mesurer();
    expect(ok().ok).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import { EQS, IDS_EQ, MODELES, bilanAtomes, bilanFer, ecrireEquation, gazForme, masseBouteille, passer, reactionDepart } from '../../src/lab-engine/models/reaction/modele';
import { composition } from '../../src/lib/pc/chimie';
import { jouer } from './outils-4e';

describe('modèle réaction chimique', () => {
  it('les amas dessinés ont la bonne composition et les équations attendues sont équilibrées', () => {
    for (const [f, l] of Object.entries(MODELES)) {
      const c: Record<string, number> = {};
      l.forEach(([e]) => { c[e] = (c[e] ?? 0) + 1; });
      expect(c, f).toEqual(composition(f));
    }
    for (const id of IDS_EQ) {
      const b = bilanAtomes(id, EQS[id].attendu);
      expect(b.equilibree, id).toBe(true);
      expect(b.masseReactifs).toBeCloseTo(b.masseProduits, 6);
    }
    expect(ecrireEquation('methane', [1, 2, 1, 2])).toBe('CH₄ + 2 O₂ → CO₂ + 2 H₂O');
  });
  it('conservation de la masse', () => {
    let m = reactionDepart({ melange: true });
    m = passer(m, 20);
    expect(m.xb).toBe(1);
    expect(masseBouteille(m)).toBe(132);
    expect(gazForme(m)).toBeCloseTo(44 / 84, 6);
    for (const [fe, s] of [[14, 10], [21, 10], [28, 16]]) for (const xf of [0, 0.4, 1]) {
      const b = bilanFer({ fe, s, xf });
      expect(b.fe + b.s + b.mFeS).toBeCloseTo(fe + s, 1);
    }
  });
  it('fourneau : l’air reste sain fenêtre ouverte, devient dangereux fenêtre fermée', () => {
    const ouvert = passer(reactionDepart({ poste: 'fourneau', allume: true }), 60);
    expect(ouvert.co).toBeLessThan(8);
    let ferme = reactionDepart({ poste: 'fourneau', allume: true, fenetre: false });
    ferme = passer(ferme, 30);
    expect(ferme.co).toBeGreaterThan(8);
    expect(passer({ ...ferme, fenetre: true }, 25).co).toBeLessThan(8);
  });
});
describe('atelier reaction-chimique-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('reaction-chimique-4e');
    j.voirTout();
    j.a.poste('bouteille');
    j.a.chaux();
    expect(j.message()).toContain('mélange d’abord');
    j.mesurer();
    j.a.melanger();
    j.a.passer(3);
    j.a.passer(30);
    expect(j.message()).toContain('dure');
    j.mesurer();
    j.a.chaux();
    expect(j.message()).toContain('laiteuse');
    j.mesurer();
    j.a.doser({ fe: 14, s: 8 });
    j.a.aimant();
    expect(j.message()).toContain('mélange');
    j.a.chauffer();
    j.a.passer(20);
    j.a.aimant();
    expect(j.message()).toContain('corps nouveau');
    j.mesurer();
    j.a.doser({ fe: 14, s: 10 });
    expect(j.a.prevoir('24')).toBe(false);
    expect(j.a.prevoir('22')).toBe(true);
    j.a.chauffer();
    j.a.passer(20);
    expect(j.message()).toContain('2 g de soufre');
    j.mesurer();
    j.a.equation('carbone');
    j.a.lancer();
    j.a.equation('eau');
    j.a.lancer();
    expect(j.message()).toContain('Impossible');
    [4, 2, 4].forEach((v, i) => j.a.coef(i, v));
    j.a.lancer();
    expect(j.message()).toContain('simplifie');
    [2, 1, 2].forEach((v, i) => j.a.coef(i, v));
    j.a.lancer();
    j.a.equation('methane');
    [1, 2, 1, 2].forEach((v, i) => j.a.coef(i, v));
    j.a.lancer();
    j.mesurer();
    j.a.poste('fourneau');
    j.a.fenetre();
    j.a.allumer();
    for (let i = 0; i < 40 && j.r().danger === 'aucun'; i++) j.a.passer(1);
    expect(j.message()).toContain('Bip');
    j.mesurer();
    j.a.fenetre();
    for (let i = 0; i < 30 && j.r().danger !== 'aucun'; i++) j.a.passer(1);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/undefined|NaN/);
  });
  it('défis', async () => {
    const j = await jouer('reaction-chimique-4e');
    const [q, al, gaz] = ['quarante-quatre', 'aluminium', 'gaz-prisonnier'].map((id) => j.defi(id));
    j.a.doser({ fe: 28, s: 16 });
    j.a.chauffer();
    j.a.passer(20);
    j.mesurer();
    expect(q().ok).toBe(true);
    j.a.equation('aluminium');
    [4, 3, 2].forEach((v, i) => j.a.coef(i, v));
    expect(al().ok).toBe(false);
    j.a.lancer();
    j.mesurer();
    expect(al().ok).toBe(true);
    j.a.pincees(4);
    j.a.melanger();
    j.a.passer(20);
    j.mesurer();
    expect(gaz().ok).toBe(true);
  });
});

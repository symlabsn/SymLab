import { describe, expect, it } from 'vitest';
import { EQUATIONS, PROBLEMES, balanceDepart, bouger, ecart, ecrireEq, equationValide, essayer, nature, partager, solution, traduire, ouvrirProbleme } from '../../src/lab-engine/models/balance/modele';
import { jouer } from './outils-4e';

describe('modèle balance et équations', () => {
  it('solutions exactes', () => {
    expect(EQUATIONS.map((q) => solution(q))).toEqual([{ n: 3, d: 1 }, { n: 3, d: 1 }, { n: 2, d: 1 }, { n: 5, d: 3 }, { n: 2, d: 1 }, null, null]);
    expect(EQUATIONS.map(nature)).toEqual(['une', 'une', 'une', 'une', 'une', 'aucune', 'toutes']);
    expect(PROBLEMES.map((p) => solution(p.eq)!.n)).toEqual([4, 6, 3]);
    for (const q of [...EQUATIONS, ...PROBLEMES.map((p) => p.eq)]) expect(equationValide(q), ecrireEq(q)).toBe(true);
    expect(equationValide({ a: 1, b: 9, c: 2, d: 12 })).toBe(false);
  });
  it('enlever d’un seul côté fait pencher, des deux côtés garde l’équilibre', () => {
    const m = balanceDepart();
    expect(ecart(m)).toBe(0);
    const s = bouger(m, 'g', 'sac', -1)!;
    expect(ecart(s)).toBe(-3);
    expect(s.journal).toEqual(['3x + 2 = x + 8']);
    const t = bouger(s, 'd', 'sac', -1)!;
    expect(ecart(t)).toBe(0);
    expect(t.journal).toEqual(['3x + 2 = x + 8', '2x + 2 = 8']);
    expect(bouger(t, 'd', 'sac', -1)).toBeNull();
    expect(partager(t)).toBeNull();
  });
  it('essais et traduction', () => {
    expect(essayer(balanceDepart(), { n: 2, d: 1 }).essais[0]).toMatchObject({ gauche: 8, droite: 10 });
    const p = ouvrirProbleme(balanceDepart(), 'age');
    expect(traduire(p, { a: 3, b: 0, c: 1, d: 12 })!.traduction!.juste).toBe(true);
    expect(traduire(p, { a: 1, b: 3, c: 0, d: 12 })!.traduction!.juste).toBe(false);
  });
});

describe('atelier balance-equations-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('balance-equations-4e');
    j.voirTout();
    j.a.essayer(2, 1);
    j.a.essayer(3, 1);
    expect(j.message()).toContain('solution');
    j.a.enlever('g', 'sac');
    expect(j.message()).toContain('penche à droite');
    j.a.enlever('d', 'sac');
    for (const c of ['g', 'd', 'g', 'd']) j.a.enlever(c, 'kg');
    j.a.partager();
    expect(j.message()).toContain('x = 3');
    expect(j.a.repondre(3, 1)).toBe(true);
    j.mesurer();
    j.a.equation(3);
    for (const c of ['g', 'd']) for (const x of ['sac', 'kg']) j.a.enlever(c, x);
    j.a.partager();
    expect(j.a.repondre(5, 3)).toBe(true);
    j.a.equation(5);
    for (const c of ['g', 'd', 'g', 'd']) j.a.enlever(c, 'sac');
    expect(j.m().journal.at(-1)).toBe('3 = 5');
    j.a.juger('aucune');
    j.a.probleme('quantite');
    j.affichage();
    expect(j.a.ecrireEquation({ a: '3', b: '2', c: '1', d: '10' })).toBe(true);
    j.a.repondre(4, 1);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('balance-equations-4e');
    let juge = j.defi('age');
    j.a.ecrireEquation({ a: '1', b: '12', c: '3', d: '' });
    j.a.repondre(6, 1);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('budget');
    j.a.ecrireEquation({ a: '5', b: '4', c: '', d: '19' });
    expect(juge().ok).toBe(false);
    j.a.repondre(3, 1);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('inverse');
    j.a.enlever('g', 'sac');
    j.a.enlever('d', 'sac');
    for (let i = 0; i < 3; i++) for (const c of ['g', 'd']) j.a.enlever(c, 'kg');
    j.a.partager();
    expect(j.m().journal.at(-1)).toBe('x = 2');
    j.a.repondre(2, 1);
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

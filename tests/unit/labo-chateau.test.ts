import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/chateau/modele';
import { ecrireAffine } from '../../src/lab-engine/models/chateau/moteur';
import { jouer } from './outils-4e';

describe('modèle « château d’eau »', () => {
  it('calcule V(x) = ax + b et sature à 0 et à 60 m³', () => {
    const m = M.chateauDepart();
    expect([0, 5, 8].map((t) => M.volume(m, t))).toEqual([10, 30, 42]);
    const plein = { ...m, pompe: 8, conso: 0, depart: 20 };
    expect(M.morceaux(plein)).toEqual([{ de: 0, jusqua: 5, a: 8, b: 20 }, { de: 5, jusqua: 12, a: 0, b: 60 }]);
    expect(M.volume(plein, 9)).toBe(60);
    const vide = { ...m, pompe: 0, conso: 5, depart: 30 };
    expect([4, 6, 11].map((t) => M.volume(vide, t))).toEqual([10, 0, 0]);
    expect(M.volume({ ...m, depart: 60 }, 7)).toBe(60);
  });
  it('raccorde les trois étapes de la journée', () => {
    const m = M.chateauDepart('journee');
    const l = M.morceaux(m);
    expect(l.map((k) => [k.a, k.b])).toEqual([[6, 12], [-5, 56], [5, -34]]);
    for (let i = 1; i < l.length; i++) expect(l[i - 1].a * l[i].de + l[i - 1].b).toBeCloseTo(l[i].a * l[i].de + l[i].b, 9);
    expect(M.programme(m)).toMatchObject({ min: 11, max: 36, fin: 26, ok: false });
  });
  it('écrit une expression affine et compare les tarifs', () => {
    expect([ecrireAffine(4, 10), ecrireAffine(-1, 3), ecrireAffine(1, -2.5), ecrireAffine(0, 7), ecrireAffine(5, 0)]).toEqual(['4x + 10', '−x + 3', 'x − 2,5', '7', '5x']);
    expect([M.prix(0, 10), M.prix(1, 10)]).toEqual([5000, 5000]);
  });
});

describe('atelier « Le château d’eau du village »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('chateau-eau-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    expect(j.a.repondre('image', [28])).toBe(false);
    expect(j.a.repondre('image', [30])).toBe(true);
    j.a.temps(5);
    j.mesurer();
    expect(j.a.repondre('antecedent', [8])).toBe(true);
    j.a.regler('depart', 50);
    j.a.regler('pompe', 1);
    j.a.regler('conso', 6);
    j.a.temps(3);
    expect(j.r().volume).toBe(35);
    j.a.mode('mystere');
    j.a.relever();
    j.a.temps(4);
    j.a.relever();
    expect(j.m().releves).toEqual([[0, 50], [4, 38]]);
    expect(j.a.repondre('droite', [3, 50])).toBe(false);
    expect(j.a.repondre('droite', [-3, 50])).toBe(true);
    j.a.mode('journee');
    j.a.temps(12);
    expect(j.a.repondre('morceau1', [-5, 56])).toBe(true);
    expect(j.a.repondre('morceau2', [5, -34])).toBe(true);
    expect(j.reste()).toEqual([]);
    expect(() => j.affichage()).not.toThrow();
  });
  it('juge les défis', async () => {
    const j = await jouer('chateau-eau-3e');
    let ok = j.defi('programme');
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.etape(0, { jusqua: 4, pompe: 8, conso: 1 });
    j.a.etape(1, { jusqua: 9, pompe: 2, conso: 5 });
    j.a.etape(2, { pompe: 8, conso: 6.5 });
    expect(M.programme(j.m())).toMatchObject({ min: 12, max: 40 });
    j.a.etape(2, { pompe: 8, conso: 3 });
    expect(M.programme(j.m()).ok).toBe(true);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('tarifs');
    expect(j.a.repondre('egalite', [10])).toBe(true);
    j.a.achat(8);
    j.mesurer();
    expect(ok().ok).toBe(false);
    j.a.achat(15);
    j.mesurer();
    expect(ok().ok).toBe(true);
    ok = j.defi('mysteres');
    j.a.repondre('droite', [4, 5]);
    j.a.mystere(2);
    j.a.repondre('droite', [-2.5, 45]);
    expect(ok().ok).toBe(true);
    expect(() => j.affichage()).not.toThrow();
  });
});

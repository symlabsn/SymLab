import { describe, expect, it } from 'vitest';
import * as D from '../../src/lab-engine/models/diviseurs/modele';
import { moteurDiviseurs, resoudreDiviseurs } from '../../src/lab-engine/models/diviseurs/moteur';

const mesure = (d: D.Diviseurs) => moteurDiviseurs.mesurer(d, resoudreDiviseurs(d));

describe('modèle multiples et diviseurs', () => {
  it('rangement = division euclidienne', () => {
    expect(D.rangement({ n: 59, colonnes: 7 })).toEqual({ lignes: 8, reste: 3, rectangle: false });
    expect(D.rangement({ n: 24, colonnes: 6 })).toEqual({ lignes: 4, reste: 0, rectangle: true });
    const ok = Array.from({ length: 24 }, (_, i) => i + 1).filter((c) => D.rangement({ n: 24, colonnes: c }).rectangle);
    expect(ok).toEqual(D.diviseurs(24));
    expect(ok).toHaveLength(8);
    expect(D.estPremier(23)).toBe(true);
    expect(D.estPremier(1)).toBe(false);
    expect([50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60].filter(D.estPremier)).toEqual([53, 59]);
  });
  it('carrelage et PGCD', () => {
    expect(D.carrelage({ L: 84, l: 36, c: 12 })).toMatchObject({ nL: 7, nl: 3, entiers: 21, exact: true });
    expect(D.carrelage({ L: 84, l: 36, c: 8 })).toMatchObject({ nL: 10, nl: 4, resteL: 4, restel: 4, exact: false });
    const justes = Array.from({ length: 36 }, (_, i) => i + 1).filter((c) => D.carrelage({ L: 84, l: 36, c }).exact);
    expect(justes).toEqual([1, 2, 3, 4, 6, 12]);
    expect(D.pgcd(84, 36)).toBe(12);
    expect(D.pgcd(90, 60)).toBe(30);
    expect(D.ppcm(12, 18)).toBe(36);
  });
  it('grille : multiples communs et crible', () => {
    let d = { ...D.diviseursDepart('grille'), tables: [4] };
    d = D.basculerTable(d, 6);
    expect(resoudreDiviseurs(d).retenus).toEqual([12, 24, 36, 48, 60, 72, 84, 96]);
    d = [7, 8].reduce(D.basculerTable, d);
    expect(d.tables).toEqual([6, 7, 8]);
    d = D.basculerCrible(d, true);
    expect(d.tables).toEqual([]);
    d = [2, 3, 5, 7].reduce(D.basculerTable, d);
    const p = resoudreDiviseurs(d).retenus;
    expect(p).toHaveLength(25);
    expect(p).toEqual(D.grille.filter(D.estPremier));
    expect(mesure(d).texte).toBe('crible : multiples de 2, 3, 5 et 7 barrés, il reste 25 nombres');
  });
  it('critères de divisibilité vrais pour tous les nombres jusqu’à 400', () => {
    for (let n = 1; n <= 400; n++) for (const c of D.criteres(n)) expect(c.ok).toBe(n % c.k === 0);
    expect(D.criteres(84).find((c) => c.k === 3)?.raison).toBe('8 + 4 = 12');
    expect(D.criteres(304).find((c) => c.k === 4)?.raison).toBe('deux derniers chiffres : 04 est un multiple de 4');
  });
  it('arbre de facteurs : le produit des feuilles reste égal au nombre', () => {
    let d = D.diviseursDepart('facteurs');
    expect(D.couper(d, 0, 5)).toBe(d);
    d = D.couper(d, 0, 2);
    d = D.couper(d, d.noeud, 2);
    expect(D.fini(d)).toBe(false);
    d = D.couper(d, d.noeud, 3);
    expect(D.fini(d)).toBe(true);
    expect(mesure(d).texte).toBe('84 = 2² × 3 × 7 (facteurs premiers)');
    // Un autre chemin donne les mêmes facteurs.
    let e = D.couper(D.diviseursDepart('facteurs'), 0, 7);
    while (!D.fini(e)) e = D.couper(e, e.noeud, D.PREMIERS.find((k) => e.noeuds[e.noeud].v % k === 0)!);
    expect(resoudreDiviseurs(e).ecriture).toBe('84 = 2² × 3 × 7');
    expect(D.placer(e)).toMatchObject({ largeur: 4 });
    // Les facteurs proposés suffisent pour tous les nombres permis.
    for (let n = 2; n <= 400; n++) {
      let x = D.regler(d, 'nombre', n);
      let tours = 0;
      while (!D.fini(x) && tours++ < 12) x = D.couper(x, x.noeud, D.PREMIERS.find((k) => x.noeuds[x.noeud].v % k === 0) ?? 0);
      expect(D.fini(x)).toBe(true);
      expect(D.feuilles(x).reduce((p, f) => p * f.v, 1)).toBe(n);
    }
  });
  it('cars : départs communs aux multiples du PPCM', () => {
    let d = D.diviseursDepart('cars');
    const vus: number[] = [];
    while (d.minute < 100) {
      d = D.regler(d, 'minute', Math.min(D.prochain(d.a, d.minute), D.prochain(d.b, d.minute)));
      if (D.departs(d).ensemble) vus.push(d.minute);
    }
    expect(vus).toEqual([36, 72, 108]);
    expect(D.heure(108)).toBe('7 h 48');
    expect(mesure(D.regler(D.diviseursDepart('cars'), 'minute', 24)).texte).toContain('le car A part seul');
  });
  it('réglages bornés et mesure', () => {
    let d = D.diviseursDepart('jetons', 24, 5);
    d = D.regler(d, 'n', 200);
    expect(d.n).toBe(60);
    d = D.regler(d, 'n', 10);
    expect(d.colonnes).toBe(5);
    d = D.regler(d, 'colonnes', 0);
    expect(d.colonnes).toBe(1);
    d = D.regler(d, 'c', 2.6);
    expect(d.c).toBe(3);
    expect(mesure({ ...d, n: 59, colonnes: 7 }).texte).toBe('59 oranges en lignes de 7 : 59 = 7 × 8 + 3');
    expect(resoudreDiviseurs({ ...d, scene: 'carrelage', c: 8 }).diagnostics[0].code).toBe('chute');
  });
});

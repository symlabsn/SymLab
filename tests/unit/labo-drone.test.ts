import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/drone/modele';
import { jouer } from './outils-4e';

describe('modèle « vecteurs et déplacements »', () => {
  it('la somme ne dépend pas de l’ordre et la norme respecte l’inégalité triangulaire', () => {
    for (const u of [[3, 5], [-2, 4], [6, -1]] as M.V2[]) for (const v of [[1, 1], [-2, -2], [0, 3]] as M.V2[]) {
      const m = { ...M.droneDepart('trajet'), etapes: [u, v] };
      const n = { ...m, etapes: [v, u] };
      expect(M.somme(m)).toEqual(M.somme(n));
      expect(M.norme(M.somme(m))).toBeLessThanOrEqual(M.norme(u) + M.norme(v) + 1e-9);
    }
  });
  it('chaque scénario de vent a une commande entière qui reste sur le terrain', () => {
    M.VENTS.forEach((v, scenario) => {
      const m = { ...M.droneDepart('vent'), scenario };
      const u = M.plus(M.plus(v.cible, m.depart, -1), v.vent, -1);
      expect(M.possible({ ...m, u })).toBe(true);
      expect(M.egal(M.position({ ...m, u, vole: true }), v.cible)).toBe(true);
    });
  });
  it('les multiples restent colinéaires et sur le terrain au nombre cherché', () => {
    M.MULTIPLES.forEach((x, scenario) => {
      const m = { ...M.droneDepart('multiple'), scenario, k: x.k };
      expect(M.possible(m)).toBe(true);
      expect(M.colineaires(x.u, M.plus(M.position({ ...m, vole: true }), m.depart, -1))).toBe(true);
    });
  });
});

describe('atelier « Le drone du club de robotique »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('drone-vecteurs-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    j.a.voler();
    j.a.preparer([6, 1]);
    j.a.voler();
    expect(j.a.repondre('direct', [9, 5])).toBe(false);
    expect(j.a.repondre('direct', [9, 6])).toBe(true);
    j.a.echanger();
    expect(j.message()).toContain('parallélogramme');
    j.a.preparer([12, 0]);
    j.a.voler();
    expect(j.message()).toContain('sortirait');
    j.a.preparer([-9, -6]);
    j.a.voler();
    j.a.mode('vent');
    j.a.voler();
    expect(j.r().touche).toBe(false);
    j.a.preparer([5, 3]);
    j.a.voler();
    expect(j.r().touche).toBe(true);
    j.mesurer();
    j.a.mode('multiple');
    j.a.k(2);
    j.a.voler();
    j.a.k(-1);
    j.a.voler();
    expect(j.a.repondre('k', [2])).toBe(false);
    expect(j.a.repondre('k', [1.5])).toBe(true);
    expect(j.reste()).toEqual([]);
  });
  it('les trois défis sont réalisables', async () => {
    const j = await jouer('drone-vecteurs-3e');
    const tournee = j.defi('tournee');
    for (const u of [[3, 5], [6, 1], [-2, -6], [-7, 0]]) {
      j.a.preparer(u);
      j.a.voler();
    }
    expect(tournee().ok).toBe(true);
    const k = await jouer('drone-vecteurs-3e');
    const tempete = k.defi('tempete');
    k.a.preparer([10, 6]);
    k.a.voler();
    expect(tempete().ok).toBe(true);
    const l = await jouer('drone-vecteurs-3e');
    const milieu = l.defi('milieu');
    l.a.k(0.5);
    l.a.voler();
    l.mesurer();
    expect(milieu().ok).toBe(true);
  });
});

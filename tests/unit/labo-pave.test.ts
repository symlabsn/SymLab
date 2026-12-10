import { describe, expect, it } from 'vitest';
import { ajouterCubes, capacite, deplier, paveDepart, positionCube, regler } from '../../src/lab-engine/models/pave/modele';
import { moteurPave, resoudrePave } from '../../src/lab-engine/models/pave/moteur';

describe('modèle pavé droit (6e, G8)', () => {
  it('compte faces, arêtes, sommets et l’aire du patron', () => {
    const r = resoudrePave(paveDepart(4, 3, 2));
    expect([r.faces, r.aretes, r.sommets]).toEqual([6, 12, 8]);
    expect(r.airePatron).toBe(2 * (12 + 8 + 6));
  });
  it('le volume est le nombre de cubes d’une boîte pleine', () => {
    let p = paveDepart(4, 3, 2);
    p = ajouterCubes(p, 12);
    expect(resoudrePave(p).couches).toBe(1);
    p = ajouterCubes(p, 100);
    expect(p.cubes).toBe(24);
    expect(capacite(p)).toBe(24);
    expect(moteurPave.mesurer(p, resoudrePave(p))).toMatchObject({ cubes: 24, pleine: true });
  });
  it('on ne remplit pas une boîte dépliée ; changer une dimension la vide', () => {
    const p = deplier(paveDepart(), 1);
    expect(ajouterCubes(p, 5).cubes).toBe(0);
    // Le patron reste « vu » une fois la boîte refermée.
    expect(deplier(p, 0).patronVu).toBe(true);
    expect(deplier(paveDepart(), 0.5).patronVu).toBe(false);
    const q = regler(ajouterCubes(paveDepart(), 5), 'h', 9);
    expect(q.h).toBe(6);
    expect(q.cubes).toBe(0);
  });
  it('range les cubes en rangées puis en couches', () => {
    const p = paveDepart(4, 3, 2);
    expect(positionCube(p, 0)).toEqual([0, 0, 0]);
    expect(positionCube(p, 5)).toEqual([1, 1, 0]);
    expect(positionCube(p, 12)).toEqual([0, 0, 1]);
  });
});

// Moteur « prisme droit » (Maths 5e, G9).
import { describe, expect, it } from 'vitest';
import * as P from '@/lab-engine/models/prisme/modele';
import { moteurPrisme, resoudrePrisme } from '@/lab-engine/models/prisme/moteur';
import { prisme5e } from '@/lab-engine/experiences/prisme-5e';

const avec = (x: Partial<P.Prisme>): P.Prisme => ({ ...P.prismeDepart(), ...x });

describe('prisme droit', () => {
  it('calcule le prisme 3-4-5 de hauteur 10 (exemple du cours)', () => {
    const d = P.dimensions(P.prismeDepart());
    expect(d).toMatchObject({ perimetre: 12, aireBase: 6, aireLaterale: 120, aireTotale: 132, volume: 60, faces: 5, aretes: 9, sommets: 6 });
    expect(d.patron).toEqual({ longueur: 12, largeur: 16, tient: true });
  });
  it('donne l’aire de chaque base', () => {
    const aire = (base: P.Base, a: number, b: number) => P.dimensions(avec({ base, a, b })).aireBase;
    expect(aire('triangle', 6, 4)).toBeCloseTo(12);
    expect(aire('rectangle', 6, 4)).toBeCloseTo(24);
    expect(aire('trapeze', 8, 4)).toBeCloseTo(24); // (8 + 4) × 4 : 2
    expect(aire('losange', 5, 4)).toBeCloseTo(20);
    expect(aire('hexagone', 4, 3)).toBeCloseTo(24 * Math.sqrt(3));
    expect(P.dimensions(avec({ base: 'losange', a: 5, b: 4 })).cotes.every((c) => Math.abs(c - 5) < 1e-9)).toBe(true);
  });
  it('vérifie Euler et la fermeture du patron pour toutes les bases', () => {
    for (const base of P.BASES) {
      const p = avec({ base, a: 6, b: 5 });
      const d = P.dimensions(p);
      expect(d.sommets - d.aretes + d.faces).toBe(2);
      const S = P.polygone(p);
      const tour = S.map((_, i) => P.angleExterieur(S, i)).reduce((x, y) => x + y, 0);
      expect(tour).toBeCloseTo(360);
      const { droite, gauche } = P.chaines(S.length);
      expect([0, ...droite, ...gauche].sort()).toEqual(S.map((_, i) => i));
    }
  });
  it('règle, déplie, remplit et classe', () => {
    let p = P.regler(P.prismeDepart(), 'h', 99);
    expect(p.h).toBe(14);
    p = P.regler(P.choisirBase(p, 'losange'), 'b', 10);
    expect(p.b).toBe(p.a);
    p = P.remplir(P.regler(p, 'h', 5.5), 9);
    expect(p).toMatchObject({ couches: 5, debout: true, depliage: 0 });
    p = P.deplier(p, 1);
    expect(p).toMatchObject({ couches: 0, patronVu: true });
    expect(P.classer(p, 'base-1', 'laterale').juste).toBe(false);
    for (const f of P.nomsFaces(p)) p = P.classer(p, f, P.roleDe(f)).prisme;
    expect(P.rolesFinis(p)).toBe(true);
    p = P.choisirBase(p, 'hexagone');
    expect([P.rolesFinis(p), p.facesReconnues]).toEqual([false, true]);
  });
  it('les défis ont une solution', () => {
    const s = (...l: Partial<P.Prisme>[]) => ({ montage: avec(l[0]), vus: [], mesures: l.map((x, i) => ({ n: i + 1, donnees: moteurPrisme.mesurer(avec(x), resoudrePrisme(avec(x))) })) }) as never;
    const defi = (id: string) => prisme5e.defis.find((d) => d.id === id)!;
    expect(defi('contenant').reussi(s({ base: 'rectangle', a: 8, b: 6, h: 8 })).ok).toBe(true);
    expect(defi('contenant').reussi(s({ base: 'rectangle', a: 10, b: 10, h: 4 })).ok).toBe(false);
    expect(defi('mystere').reussi(s({})).ok).toBe(true);
    expect(defi('double').reussi(s({ h: 5 }, { h: 10 })).ok).toBe(true);
    expect(defi('double').reussi(s({ h: 5 }, { h: 9 })).ok).toBe(false);
  });
});

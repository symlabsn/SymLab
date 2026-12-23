// Moteur « puissances et grandeurs » (Maths 5e, A1).
import { describe, expect, it } from 'vitest';
import * as P from '@/lab-engine/models/puissances/modele';
import { moteurPuissances, resoudrePuissances } from '@/lab-engine/models/puissances/moteur';
import { puissancesGrandeurs5e } from '@/lab-engine/experiences/puissances-grandeurs-5e';

describe('puissances et grandeurs', () => {
  it('calcule exactement les puissances de décimaux', () => {
    expect([P.puissance(1.2, 3), P.puissance(0.5, 2), P.puissance(0.1, 3), P.puissance(2.5, 2), P.puissance(3, 4), P.puissance(5, 0)]).toEqual([1.728, 0.25, 0.001, 6.25, 81, 1]);
    expect(P.developper(3, 4)).toBe('3 × 3 × 3 × 3');
    expect(P.ecrire(2, 12)).toBe('2¹²');
  });
  it('borne l’arbre à 1 024 bouts', () => {
    expect([2, 3, 4, 5].map(P.exposantMax)).toEqual([10, 6, 5, 4]);
    const p = P.regler(P.regler(P.puissancesDepart(), 'n', 10), 'a', 5);
    expect(p).toMatchObject({ a: 5, n: 4 });
    expect(P.regler(p, 'cote', 0.349).cote).toBe(0.3);
    expect(P.regler(p, 'plis', 99).plis).toBe(42);
  });
  it('plie la feuille : élève à 14 plis, minaret à 20, Lune à 42', () => {
    const premier = (h: number) => Array.from({ length: 43 }, (_, n) => n).find((n) => P.epaisseur(n) >= h);
    expect(P.REPERES.map((r) => premier(r.h))).toEqual([5, 9, 12, 14, 18, 20, 26, 27, 32, 42]);
    expect([P.longueur(P.epaisseur(0)), P.longueur(P.epaisseur(10)), P.longueur(P.epaisseur(14)), P.longueur(P.epaisseur(20))]).toEqual(['0,1 mm', '10,2 cm', '1,64 m', '104,9 m']);
    expect(P.longueur(P.epaisseur(42))).toBe('439\u202f805 km');
    expect(P.ordre(P.epaisseur(20))).toBe(2);
    expect(P.situer(1)).toMatchObject({ dessous: { id: 'poule' }, dessus: { id: 'eleve' } });
  });
  it('les défis ont une solution', () => {
    const s = (...l: Partial<P.Puissances>[]) => ({ mesures: l.map((x, i) => { const p = { ...P.puissancesDepart(), ...x }; return { n: i + 1, donnees: moteurPuissances.mesurer(p, resoudrePuissances(p)) }; }) }) as never;
    const defi = (id: string) => puissancesGrandeurs5e.defis.find((d) => d.id === id)!;
    expect(defi('minaret').reussi(s({ station: 'pliage', plis: 21 })).ok).toBe(false);
    expect(defi('minaret').reussi(s({ station: 'pliage', plis: 20 })).ok).toBe(true);
    expect(defi('jumeaux').reussi(s({ a: 2, n: 4 }, { a: 4, n: 2 })).ok).toBe(true);
    expect(defi('retrecir').reussi(s({ station: 'aires', cote: 0.5, dim: 2 }, { station: 'aires', cote: 0.5, dim: 3 })).ok).toBe(true);
    expect(defi('retrecir').reussi(s({ station: 'aires', cote: 1.5, dim: 2 }, { station: 'aires', cote: 1.5, dim: 3 })).ok).toBe(false);
  });
});

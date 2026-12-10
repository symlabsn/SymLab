import { describe, expect, it } from 'vitest';
import { avancer, cultureDepart, hauteurs, moyenne, nouvelleCulture, regler } from '../../src/lab-engine/models/culture/modele';
import { moteurCulture, resoudreCulture } from '../../src/lab-engine/models/culture/moteur';

describe('modèle bacs de culture', () => {
  it('croissance : 0 au semis, augmente chaque semaine, reproductible', () => {
    const c = cultureDepart();
    expect(hauteurs(c, 'A').every((h) => h === 0)).toBe(true);
    const m = [2, 4, 6, 8].map((w) => moyenne(hauteurs(avancer(c, w), 'A')));
    expect(m[0]).toBeLessThan(m[1]);
    expect(m[2]).toBeLessThan(m[3]);
    expect(hauteurs(avancer(c, 4), 'B')).toEqual(hauteurs(avancer(c, 4), 'B'));
    expect(hauteurs(avancer(nouvelleCulture(c), 4), 'B')).not.toEqual(hauteurs(avancer(c, 4), 'B'));
  });
  it('effets : compost > sable ; suffisant > peu > aucun ; trop d’eau < suffisant', () => {
    let c = regler(cultureDepart(), 'B', { sol: 'compost' });
    c = regler(regler(regler(c, 'C', { arrosage: 1 }), 'D', { arrosage: 3 }), 'A', { arrosage: 2 });
    const r = resoudreCulture(avancer(c, 6)).moyennes;
    expect(r.B).toBeGreaterThan(r.A);
    expect(r.A).toBeGreaterThan(r.D);
    expect(r.D).toBeGreaterThan(r.C);
    const sec = moyenne(hauteurs(avancer(regler(cultureDepart(), 'A', { arrosage: 0 }), 6), 'A'));
    expect(sec).toBeLessThan(r.C);
  });
  it('réglages bloqués après le semis ; mesure', () => {
    const c = avancer(cultureDepart(), 3);
    expect(regler(c, 'A', { sol: 'compost' })).toBe(c);
    const m = moteurCulture.mesurer(c, resoudreCulture(c));
    expect(m.semaine).toBe(3);
    expect(m.bacs).toHaveLength(4);
    expect(m.bacs[0].min).toBeLessThanOrEqual(m.bacs[0].moyenne);
  });
});

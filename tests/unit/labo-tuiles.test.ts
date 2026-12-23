import { describe, expect, it } from 'vitest';
import { LOTS, aireProduit, aireSomme, chantierDepart, compter, developpement, pieces, produitEcrit, ranger, range, reglerN, trinome } from '../../src/lab-engine/models/tuiles/modele';
import { jouer } from './outils-4e';

const aire = (l: ReturnType<typeof pieces>) => l.reduce((s, p) => s + p.signe * p.l * p.h, 0);
describe('modèle des carreaux algébriques', () => {
  it('les carreaux posés donnent le développement, pour tous les signes', () => {
    for (const c of [1, 2]) for (const d of [1, 2]) for (let a = -3; a <= 6; a++) for (let b = -3; b <= 6; b++) {
      const m = chantierDepart({ c, d, a, b, x: 4.5 });
      const { A, B, C } = developpement(m);
      expect(compter(pieces(m)), produitEcrit(m)).toEqual({ x2: A, x: B, '1': C });
      expect(aire(pieces(m))).toBeCloseTo(aireProduit(m), 9);
      expect(aireSomme(m)).toBeCloseTo(aireProduit(m), 9);
    }
  });
  it('écritures', () => {
    expect(produitEcrit(chantierDepart({ a: 4, b: -2 }))).toBe('(x + 4)(x − 2)');
    expect(produitEcrit(chantierDepart({ a: 3, b: 3 }))).toBe('(x + 3)²');
    expect(trinome(1, -8, 16)).toBe('x² − 8x + 16');
    expect(trinome(2, 1, 0)).toBe('2x² + x');
  });
  it('chaque lot se range en rectangle', () => {
    LOTS.forEach(([p], lot) => {
      const bons = Array.from({ length: p + 1 }, (_, k) => ranger(chantierDepart({ scene: 'factoriser', lot }), k)).filter(range);
      expect(bons.length).toBeGreaterThan(0);
      for (const m of bons) expect(aireSomme(m)).toBeCloseTo(aireProduit(m), 9);
    });
  });
  it('découper ne change pas l’aire', () => {
    const m = reglerN(chantierDepart({ scene: 'difference', x: 6 }), 2);
    expect(aire(pieces(m))).toBeCloseTo(32, 9);
    expect(aire(pieces({ ...m, coupe: true }))).toBeCloseTo(32, 9);
  });
});

describe('atelier carreleur-algebre-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('carreleur-algebre-4e');
    j.voirTout();
    j.a.scene('developper');
    expect(j.a.repondre({ A: '1', B: '6', C: '5' })).toBe(false);
    expect(j.message()).toContain('les bandes');
    expect(j.a.repondre({ A: '1', B: '5', C: '6' })).toBe(true);
    j.mesurer();
    j.a.x(6.5);
    j.mesurer();
    j.a.terme('a', 4);
    j.a.terme('b', -2);
    expect(j.a.repondre({ A: '1', B: '2', C: '−8' })).toBe(true);
    j.a.terme('a', 3);
    j.a.terme('b', 3);
    expect(j.a.repondre({ A: '1', B: '6', C: '9' })).toBe(true);
    j.a.scene('factoriser');
    j.a.lot(1);
    for (let i = 0; i < 3; i++) j.a.ranger(1);
    expect(j.message()).toBe('Le rectangle est complet : x² + 7x + 12 = (x + 3)(x + 4).');
    j.a.scene('difference');
    j.a.n(3);
    j.a.couper();
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('carreleur-algebre-4e');
    let juge = j.defi('commande');
    j.a.ranger(1);
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.ranger(1);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('double');
    j.a.coef('c', 2);
    j.a.terme('a', 1);
    j.a.terme('b', 3);
    j.a.repondre({ A: '2', B: '7', C: '3' });
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('cour');
    j.a.terme('a', 4);
    j.a.terme('b', -1);
    j.a.repondre({ A: '1', B: '3', C: '-4' });
    j.a.x(5);
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import { type Aires, aireExacte, airesDepart, basculer, carreaux, choisirForme, perimetre, regler } from '../../src/lab-engine/models/aires/modele';
import { resoudreAires } from '../../src/lab-engine/models/aires/moteur';

const compte = (a: Aires) => {
  const c = carreaux(a);
  return [c.filter((x) => x.etat === 'plein').length, c.filter((x) => x.etat === 'partiel').length];
};

describe('modèle aires sur plaque quadrillée', () => {
  it('rectangle 6 × 4 : 24 carreaux entiers, aucun coupé, périmètre 20 cm', () => {
    const a = airesDepart();
    expect(compte(a)).toEqual([24, 0]);
    expect(perimetre(a)).toBe(20);
  });
  it('triangle rectangle 6 × 4 : aire 12, encadrée par le comptage ; doublé, il redevient un rectangle de 24', () => {
    const t = choisirForme(airesDepart(), 'triangle');
    const [p, q] = compte(t);
    expect(aireExacte(t)).toBe(12);
    expect(p).toBeLessThanOrEqual(12);
    expect(p + q).toBeGreaterThanOrEqual(12);
    expect(compte(basculer(t, 'double'))).toEqual([24, 0]);
  });
  it('trapèze doublé : parallélogramme de base B + b', () => {
    const t = basculer(choisirForme(airesDepart(), 'trapeze'), 'double');
    expect(aireExacte(t)).toBe(18);
    const [p, q] = compte(t);
    expect(p + q / 2).toBeCloseTo(36, 0);
  });
  it('disque de rayon 3 : le comptage encadre π × 9', () => {
    const d = choisirForme(airesDepart(), 'disque');
    const [p, q] = compte(d);
    expect(p).toBeLessThan(Math.PI * 9);
    expect(p + q).toBeGreaterThan(Math.PI * 9);
    expect(resoudreAires(d).perimetre).toBeCloseTo(18.85, 2);
  });
  it('dimensions bornées pour que la forme doublée tienne sur la plaque', () => {
    const t = regler(choisirForme(airesDepart(), 'triangle'), 'd', 20);
    expect(t.dims.d).toBe(6);
    expect(regler(airesDepart(), 'L', 40).dims.L).toBe(12);
    expect(basculer(airesDepart(), 'double').double).toBe(false);
  });
});

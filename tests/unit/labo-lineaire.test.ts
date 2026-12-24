import { describe, expect, it } from 'vitest';
import { POSTES, additionner, antecedentDe, f, imageDe, lineaireDepart, noter, regler, repondre, tracer, verifierTrace } from '../../src/lab-engine/models/lineaire/modele';
import { nombre } from '../../src/lab-engine/models/lineaire/moteur';
import { jouer } from './outils-4e';

describe('modèle application linéaire', () => {
  it('images et antécédents exacts, dans les limites du tableau', () => {
    expect(POSTES.map((p) => [nombre(imageDe(p)).replace(/\s/g, ' '), nombre(antecedentDe(p))])).toEqual([['13 500', '6'], ['−10', '8'], ['9 100', '4'], ['−15', '8']]);
    for (const p of POSTES) {
      const y = f(p, { n: p.axeX.max, d: 1 });
      expect(y.n / y.d).toBeGreaterThanOrEqual(p.axeY.min);
      expect(y.n / y.d).toBeLessThanOrEqual(p.axeY.max);
    }
  });
  it('f(x) + f(y) = f(x + y)', () => {
    let m = noter(regler(lineaireDepart(), 3))!;
    expect(noter(m)).toBeNull();
    m = noter(regler(m, 5.5))!;
    const s = additionner(m)!;
    expect(s.points.at(-1)).toMatchObject({ x: { n: 17, d: 2 }, y: { n: 7650, d: 1 }, source: 'somme' });
  });
  it('la droite est juste seulement avec le bon coefficient', () => {
    expect(verifierTrace(tracer(lineaireDepart(), 9000)).traceJuste).toBe(true);
    expect(verifierTrace(tracer(lineaireDepart(), 8500)).traceJuste).toBe(false);
    expect(verifierTrace(tracer(lineaireDepart('treuil'), -12)).traceJuste).toBe(true);
    expect(repondre(lineaireDepart('puits'), 'coef', { n: -1, d: 2 }).coef!.juste).toBe(true);
  });
});

describe('atelier pompe-lineaire-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('pompe-lineaire-4e');
    j.voirTout();
    for (const x of [2, 5, 9]) {
      j.a.regler(x);
      j.a.noter();
    }
    expect(j.message().replace(/\s/g, ' ')).toContain('f(9) = 8 100');
    expect(j.a.repondre('coef', 800, 1)).toBe(false);
    expect(j.a.repondre('coef', 900, 1)).toBe(true);
    j.a.verifier();
    expect(j.message()).toContain('glisser');
    j.a.tracer(9000);
    j.a.verifier();
    j.mesurer();
    expect(j.a.repondre('image', 13500, 1)).toBe(true);
    expect(j.a.repondre('antecedent', 6, 1)).toBe(true);
    j.a.additionner();
    expect(j.message().replace(/\s/g, ' ')).toContain('f(5) + f(9) = 4 500 + 8 100 = 12 600');
    j.mesurer();
    j.affichage();
    j.a.poste('puits');
    j.a.pas(4);
    j.a.noter();
    j.a.repondre('coef', -1, 2);
    for (let i = 0; i < 4; i++) j.a.incliner(-1);
    j.a.verifier();
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('pompe-lineaire-4e');
    let juge = j.defi('gazole');
    j.a.repondre('coef', 700, 1);
    j.a.repondre('image', 9100, 1);
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.repondre('antecedent', 4, 1);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('treuil');
    j.a.repondre('coef', -3, 4);
    j.a.repondre('image', -15, 1);
    j.a.repondre('antecedent', 8, 1);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('somme');
    for (const x of [6, 8]) {
      j.a.regler(x);
      j.a.noter();
    }
    j.a.additionner();
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

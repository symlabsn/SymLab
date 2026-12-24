import { describe, expect, it } from 'vitest';
import { comparer, difference, ecrire, enParts, fraction, produit, quotient, reduire, somme, surGraduation } from '../../src/lab-engine/models/rationnels/fraction';
import { NIVEAUX, dansEchelle, fleuveDepart, graduationUtile, lancer, prevoir } from '../../src/lab-engine/models/rationnels/modele';
import { jouer } from './outils-4e';

const q = (n: number, d = 1) => ({ n, d });
describe('nombres rationnels exacts', () => {
  it('écritures et calculs', () => {
    expect(reduire(q(-10, 8))).toEqual(q(-5, 4));
    expect(fraction(3, -4)).toEqual(q(-3, 4));
    expect(fraction(1, 0)).toBeNull();
    expect(fraction(1.5, 2)).toBeNull();
    expect(somme(q(-5, 4), q(5, 6))).toEqual(q(-5, 12));
    expect(difference(q(3, 8), q(-5, 12))).toEqual(q(19, 24));
    expect(produit(q(3, 4), q(2, 3))).toEqual(q(1, 2));
    expect(quotient(q(9, 4), q(3, 8))).toEqual(q(6));
    expect(quotient(q(1, 2), q(-3, 4))).toEqual(q(-2, 3));
    expect(comparer(q(-5, 4), q(-3, 2))).toBe(1);
    expect([ecrire(q(-5, 12)), ecrire(q(2)), ecrire(q(0))]).toEqual(['−5/12', '2', '0']);
  });
  it('graduations', () => {
    expect(surGraduation(q(-5, 4), 8)).toBe(true);
    expect(surGraduation(q(-5, 4), 6)).toBe(false);
    expect(enParts(q(-5, 4), 12)).toEqual(q(-15, 12));
    expect(graduationUtile(q(3, 8), q(-5, 12))).toBe(24);
    // Tous les niveaux proposés se lisent avec une graduation du choix.
    for (const [a, b] of NIVEAUX) expect(graduationUtile(a, b), ecrire(a)).not.toBeNull();
  });
  it('l’eau reste dans l’échelle', () => {
    expect(dansEchelle(q(3))).toBe(true);
    const f = fleuveDepart({ amont: q(5, 2), variation: q(1) });
    expect(lancer(f)).toBe(f);
    expect(prevoir(f, 7, 2)).toBeNull();
  });
});

describe('atelier rationnels-fleuve-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('rationnels-fleuve-4e');
    j.voirTout();
    j.a.poste('lire');
    expect(j.a.lire(-1, 4)).toBe(false);
    j.a.graduer(8);
    expect(j.a.lire(-10, 8)).toBe(true);
    expect(j.message()).toContain('simplifier');
    j.a.lire(-5, 4);
    j.mesurer();
    j.a.poste('crue');
    j.a.prevoir(-5, 12);
    j.a.lancer();
    expect(j.message()).toBe('Prévision juste : −5/4 + 5/6 = −5/12.');
    j.a.regler('variation')(-3, 8);
    j.a.prevoir(-19, 24);
    j.a.lancer();
    expect(j.message()).toBe('Prévision juste : −5/12 − 3/8 = −19/24.');
    j.a.poste('duree');
    j.a.prevoir(-7, 24);
    j.a.lancer();
    j.a.poste('comparer');
    j.a.signe('>');
    expect(j.a.denivele(29, 24)).toBe(true);
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('rationnels-fleuve-4e');
    let juge = j.defi('zero');
    expect(juge().ok).toBe(false);
    j.a.regler('variation')(7, 6);
    j.a.prevoir(0, 1);
    j.a.lancer();
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('alerte');
    j.a.regler('duree')(6, 1);
    j.a.lancer();
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.s().ecrire('reponseDefi', '6');
    expect(juge().ok).toBe(true);
    juge = j.defi('commune');
    j.a.graduer(24);
    j.a.denivele(19, 24);
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

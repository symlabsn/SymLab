import { describe, expect, it } from 'vitest';
import * as M from '../../src/lab-engine/models/electrisation/modele';
import { jouer } from './outils-4e';

describe('modèle « électrisation et courant »', () => {
  it('charge la baguette par transfert d’électrons, jusqu’à une limite', () => {
    const q = (baguette: M.Baguette, chiffon: M.Chiffon, frottements: number, air: 'sec' | 'humide' = 'sec') => M.charge({ baguette, chiffon, frottements, air });
    expect(q('ebonite', 'laine', 0)).toBe(0);
    let avant = 0;
    for (let n = 2; n <= 20; n += 2) {
      const x = -q('ebonite', 'laine', n);
      expect(x).toBeGreaterThan(avant);
      expect(x).toBeLessThan(M.Q_MAX);
      avant = x;
    }
    expect(q('verre', 'soie', 10)).toBeGreaterThan(q('verre', 'laine', 10));
    expect(q('acier', 'laine', 20)).toBe(0);
    expect(Math.abs(q('pvc', 'laine', 12, 'humide'))).toBeLessThan(Math.abs(q('pvc', 'laine', 12)) / 3);
    // 16 nC ÷ 1,6 × 10⁻¹⁹ C = 10¹¹ électrons.
    expect(M.milliards(-16)).toBe(100);
    expect(M.colles(-40, false)).toBe(0);
    expect(M.colles(-40, true)).toBe(32);
  });
  it('fait suivre à la force la loi de Coulomb', () => {
    const f = (suspendue: M.Suspendue, approchee: M.Approchee, distance: number) => M.interaction({ suspendue, approchee, distance });
    expect(f('ebonite', 'ebonite', 12)).toEqual({ F: 1, effet: 'repulsion' });
    expect(f('ebonite', 'verre', 6)).toEqual({ F: 4, effet: 'attraction' });
    expect(f('mystere', 'verre', 6).effet).toBe('repulsion');
    expect(f('mystere', 'ebonite', 6).effet).toBe('attraction');
  });
  it('partage la charge des électroscopes à travers un conducteur seulement', () => {
    for (const barreau of Object.keys(M.BARREAUX) as M.Barreau[]) for (const apport of [-1, 1] as const) {
      const [g, d] = M.electroscopes({ barreau, apport });
      expect(g + d).toBe(apport);
      expect(d !== 0).toBe(M.BARREAUX[barreau].conducteur);
    }
    expect(M.ecart(1)).toBeGreaterThan(M.ecart(0.5));
    expect(M.ecart(0)).toBe(0);
  });
  it('calcule Q = I × t et le nombre d’électrons', () => {
    const c = M.circuit({ solution: 'salee', ferme: true, duree: 200 });
    expect(c).toMatchObject({ I: 0.02, Q: 4 });
    expect(c.n / 1e19).toBeCloseTo(2.5, 5);
    expect(M.circuit({ solution: 'salee', ferme: false, duree: 50 })).toEqual({ I: 0, Q: 0, n: 0 });
    for (const [k, s] of Object.entries(M.SOLUTIONS)) expect(s.I > 0, k).toBe(s.plus !== '');
  });
});

describe('atelier « Des charges en mouvement »', () => {
  it('joue le protocole en entier', async () => {
    const j = await jouer('electrisation-3e');
    expect(j.reste().length).toBe(7);
    j.voirTout();
    for (let i = 0; i < 4; i++) j.a.frotter();
    j.a.approcher();
    expect(j.message()).toContain('confettis');
    expect(j.mesurer().Q).toBeLessThan(-20);
    j.a.regler({ baguette: 'verre', chiffon: 'soie' });
    expect(j.m()).toMatchObject({ frottements: 0, pres: false });
    for (let i = 0; i < 4; i++) j.a.frotter();
    j.mesurer();
    j.a.poste('interaction');
    j.mesurer();
    j.a.approchee('verre');
    expect(j.mesurer().effet).toBe('attraction');
    j.a.poste('electroscope');
    j.a.charger(-1);
    for (const b of ['cuivre', 'verre']) {
      j.a.barreau(b);
      j.mesurer();
    }
    j.a.poste('solutions');
    j.a.fermer();
    j.mesurer();
    expect(j.reste()).toEqual(['solutions']);
    j.a.solution('salee');
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('valide chaque défi, et seulement s’il est réussi', async () => {
    const j = await jouer('electrisation-3e');
    const confettis = j.defi('confettis');
    for (let i = 0; i < 10; i++) j.a.frotter();
    j.a.approcher();
    expect(j.mesurer().colles).toBeGreaterThanOrEqual(30);
    expect(confettis().ok).toBe(false);
    j.a.regler({ baguette: 'verre', chiffon: 'soie' });
    for (let i = 0; i < 10; i++) j.a.frotter();
    j.a.approcher();
    j.mesurer();
    expect(confettis().ok).toBe(true);
    const mystere = j.defi('mystere');
    expect(j.m().suspendue).toBe('mystere');
    j.mesurer();
    j.a.approchee('verre');
    j.a.regler({ reponse: '-' });
    j.mesurer();
    expect(mystere().ok).toBe(false);
    j.a.regler({ reponse: '+' });
    j.mesurer();
    expect(mystere().ok).toBe(true);
    const coulombs = j.defi('coulombs');
    j.a.solution('salee');
    j.a.fermer();
    j.mesurer();
    expect(coulombs().ok).toBe(false);
    j.a.regler({ duree: 150 });
    expect(j.mesurer().coulombs).toBe(3);
    expect(coulombs().ok).toBe(true);
  });
});

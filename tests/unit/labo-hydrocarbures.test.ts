import { describe, expect, it } from 'vitest';
import { GAZ, aeration, airNecessaire, brute, combustion, cuisine, debitFuite, equationCombustion, evoluer, hydrocarburesDepart, hydrogenes, molecule, nommer, planche, semiDeveloppee, structure, type Gaz, type Liaison } from '@/lab-engine/models/hydrocarbures/modele';
import { jouer } from './outils-4e';

const L = [1, 2, 3] as Liaison[];
describe('hydrocarbures (PC 3e, C4)', () => {
  it('familles : formules, noms, formules semi-développées', () => {
    expect([1, 2, 3, 4].map((n) => brute(n, hydrogenes(n, 1)))).toEqual(['CH₄', 'C₂H₆', 'C₃H₈', 'C₄H₁₀']);
    expect([2, 3, 4].map((n) => brute(n, hydrogenes(n, 2)))).toEqual(['C₂H₄', 'C₃H₆', 'C₄H₈']);
    expect([2, 3, 4].map((n) => brute(n, hydrogenes(n, 3)))).toEqual(['C₂H₂', 'C₃H₄', 'C₄H₆']);
    expect(semiDeveloppee(4, 1, false)).toBe('CH₃–CH₂–CH₂–CH₃');
    expect(semiDeveloppee(4, 1, true)).toBe('CH₃–CH(CH₃)–CH₃');
    expect(semiDeveloppee(4, 2, true)).toBe('CH₂=C(CH₃)–CH₃');
    expect(semiDeveloppee(3, 3, false)).toBe('CH≡C–CH₃');
    expect(semiDeveloppee(1, 1, false)).toBe('CH₄');
    expect(nommer(4, 1, true)).toEqual({ nom: '2-méthylpropane', usuel: 'isobutane' });
    expect(nommer(4, 2, false).nom).toBe('but-1-ène');
    expect(nommer(2, 3, false)).toEqual({ nom: 'éthyne', usuel: 'acétylène' });
  });
  it('structures : quatre liaisons par carbone, longueurs et angles', () => {
    for (const l of L)
      for (let n = l === 1 ? 1 : 2; n <= 6; n++)
        for (const ram of n >= 4 && l < 3 ? [false, true] : [false]) {
          const s = structure(n, l, ram);
          expect(s.carbones).toHaveLength(n);
          expect(s.hydrogenes).toHaveLength(hydrogenes(n, l));
          expect(planche(n, l, ram).hydrogenes.map((h) => h.c)).toEqual(s.hydrogenes.map((h) => h.c));
          s.carbones.forEach((_, i) => {
            const val = s.liaisons.filter((x) => x.a === i || x.b === i).reduce((t, x) => t + x.ordre, 0) + s.hydrogenes.filter((h) => h.c === i).length;
            expect(val).toBe(4);
          });
          // Deux atomes ne se superposent jamais.
          const tous = [...s.carbones, ...s.hydrogenes.map((h) => h.p)];
          tous.forEach((a, i) => tous.slice(i + 1).forEach((b) => expect(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])).toBeGreaterThan(1.05)));
          s.hydrogenes.forEach((h) => expect(Math.hypot(...h.p.map((x, k) => x - s.carbones[h.c][k]))).toBeCloseTo(1.09, 2));
        }
    // Méthane : tétraèdre régulier.
    const { carbones: [c], hydrogenes: h } = structure(1, 1, false);
    const u = h.map(({ p }) => p.map((x, k) => (x - c[k]) / 1.09));
    expect((Math.acos(u[0].reduce((t, x, k) => t + x * u[1][k], 0)) * 180) / Math.PI).toBeCloseTo(109.5, 0);
  });
  it('combustion : équations équilibrées et conservation des atomes', () => {
    expect(equationCombustion(1, 4).texte).toBe('CH₄ + 2 O₂ → CO₂ + 2 H₂O');
    expect(equationCombustion(4, 10).texte).toBe('2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O');
    expect(equationCombustion(2, 2).texte).toBe('2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O');
    expect((Object.keys(GAZ) as Gaz[]).map(airNecessaire)).toEqual([2.4, 6, 7.8, 3]);
    for (const g of Object.keys(GAZ) as Gaz[])
      for (let air = 1; air <= 10; air += 0.7) {
        const c = combustion(g, air, 5);
        const { n, h } = GAZ[g];
        expect(c.parMole.co2 + c.parMole.co + c.parMole.suie).toBeCloseTo(n * c.brule, 2);
        expect(c.parMole.eau * 2).toBeCloseTo(h * c.brule, 2);
        // Le dioxygène fourni suffit toujours à ce qui est formé.
        expect(c.o2).toBeLessThanOrEqual((air * 5) / 5 + 0.02);
        expect(c.complete).toBe(air >= airNecessaire(g));
        if (c.complete) expect([c.co, c.suie, c.ppm]).toEqual([0, 0, 0]);
      }
    const b = combustion('butane', 10, 10);
    expect(b).toMatchObject({ gaz: 2.4, co2: 9.6, eau: 9, o2: 15.6, complete: true });
    expect(combustion('butane', 3, 10)).toMatchObject({ co2: 0, co: 0, complete: false, suie: 4.8 });
    expect(combustion('butane', 6, 10).co).toBeGreaterThan(0);
  });
  it('cuisine : le butane s’amasse au sol, le méthane au plafond', () => {
    const m = hydrocarburesDepart('cuisine');
    expect(debitFuite('butane')).toBeCloseTo(2.07, 2);
    const a = cuisine({ ...m, volume: evoluer(m, 30) });
    expect(a.dangereux).toBe(true);
    expect(a.sol).toBeGreaterThan(5 * a.plafond);
    const g = hydrocarburesDepart('cuisine', { gazK: 'methane' });
    const b = cuisine({ ...g, volume: evoluer(g, 30) });
    expect(b.plafond).toBeGreaterThan(5 * b.sol);
    // Pour vider le butane, il faut une ouverture au ras du sol : la porte.
    expect(aeration('butane', true, false)).toBeGreaterThan(3 * aeration('butane', false, true));
    expect(aeration('methane', false, true)).toBeGreaterThan(aeration('methane', true, false));
    expect(molecule(hydrocarburesDepart('molecule', { nC: 4, poses: [...Array(10).keys()] }))).toMatchObject({ complete: true, nom: 'butane', masse: 58, densite: 2, etat: 'gaz' });
  });
  it('protocole et défis', async () => {
    const j = await jouer('hydrocarbures-3e');
    j.voirTout();
    j.a.squelette({ nC: 4 });
    j.a.poser(1, 3);
    expect(j.r().molecule.libres).toBe(9);
    j.a.bulle();
    expect(j.message()).toContain('Termine');
    j.a.poser(20);
    expect(j.message()).toContain('Butane');
    j.a.poser();
    expect(j.message()).toContain('quatre liaisons');
    j.mesurer();
    j.a.bulle();
    expect(j.message()).toContain('descend');
    j.a.squelette({ nC: 6 });
    j.a.poser(20);
    j.mesurer();
    j.a.bulle();
    expect(j.message()).toContain('liquide');
    for (const [nC, liaison] of [[2, 2], [2, 3]]) {
      j.a.squelette({ nC, liaison });
      j.a.poser(20);
      j.mesurer();
    }
    expect(j.m().poses).toHaveLength(2);
    j.a.squelette({ nC: 1 });
    expect(j.m().liaison).toBe(1);
    j.a.poste('combustion');
    j.a.bruler(5);
    expect(j.message()).toContain('éteint');
    j.a.allumer();
    j.a.bruler(5);
    j.a.bruler(5);
    expect(j.r().message).toContain('complète');
    j.mesurer();
    j.a.regler({ air: 7 });
    j.a.bruler(5);
    expect(j.r().message).toContain('CO');
    j.mesurer();
    j.a.poste('cuisine');
    j.a.attendre();
    j.a.attendre();
    j.mesurer();
    j.a.savon();
    expect(j.r().message).toContain('bulles');
    j.a.tuyau();
    expect(j.message()).toContain('Ferme');
    j.a.robinet();
    j.a.ouvrir('porte');
    j.a.ouvrir('fenetre');
    j.a.attendre();
    j.mesurer();
    expect(j.reste()).toEqual([]);
    // Une étincelle dans un mélange explosif arrête la scène.
    j.a.recommencer();
    for (let i = 0; i < 3; i++) j.a.attendre();
    j.a.interrupteur();
    expect(j.m().explose).toBe(true);
    j.a.attendre();
    expect(j.message()).toContain('Recommencer');
    j.affichage();
    const b = j.defi('butene');
    j.a.squelette({ nC: 4 });
    j.a.poser(20);
    j.mesurer();
    expect(b().ok).toBe(false);
    j.a.squelette({ liaison: 2 });
    j.a.poser(20);
    j.mesurer();
    expect(b().ok).toBe(true);
    const p = j.defi('propane');
    j.a.allumer();
    j.a.regler({ air: 5.9 });
    j.a.bruler(5);
    j.mesurer();
    expect(p().ok).toBe(false);
    j.a.regler({ air: 6 });
    j.a.bruler(5);
    j.mesurer();
    expect(p().ok).toBe(true);
    const s = j.defi('sauver');
    j.a.robinet();
    j.a.ouvrir('porte');
    j.a.ouvrir('fenetre');
    j.a.attendre();
    j.a.attendre();
    j.a.tuyau();
    j.mesurer();
    expect(s().ok).toBe(false);
    j.a.robinet();
    j.a.savon();
    j.mesurer();
    expect(s().ok).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import { CORPS, GAZ, corpsDe, densite, detailMolaire, molaire, scientifique, sensBallon, volumeMolaire } from '../../src/lab-engine/models/mole/modele';
import { formeTas } from '../../src/lab-engine/web/mole/Tas.jsx';
import { jouer } from './outils-4e';

describe('modèle mole', () => {
  it('masses molaires et volume molaire', () => {
    expect(Object.fromEntries(CORPS.map((c) => [c.id, molaire(c.f)]))).toEqual({ eau: 18, sel: 58.5, fer: 56, cuivre: 63.5, aluminium: 27, soufre: 32, carbone: 12, sucre: 342 });
    expect(detailMolaire('H2O')).toBe('2 × 1 + 16');
    expect(volumeMolaire(0)).toBeCloseTo(22.4, 6);
    expect(volumeMolaire(20)).toBeCloseTo(24.04, 1);
    expect(densite('C4H10')).toBeCloseTo(2, 6);
    expect(GAZ.map((g) => sensBallon(g.f))).toEqual(['monte', 'monte', 'descend', 'descend', 'descend']);
    expect(scientifique(3.01e23)).toBe('3,01 × 10²³');
    expect(scientifique(9.999e22)).toBe('1 × 10²³');
  });
  it('le tas dessiné a le bon volume', () => {
    for (const v of [0.001, 0.05, 0.3, 0.667]) {
      const f = formeTas(v);
      expect(Math.PI * f.r ** 2 * f.plat + (Math.PI * f.r ** 2 * f.pic) / 3).toBeCloseTo(v, 5);
    }
  });
});
describe('atelier mole-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('mole-4e');
    j.voirTout();
    j.a.poste('riz');
    j.a.grains(100);
    expect(j.r().masseGrains).toBeCloseTo(2.5, 6);
    expect(j.a.sac('4000')).toBe(false);
    expect(j.a.sac('40 000')).toBe(true);
    j.mesurer();
    j.a.poste('balance');
    for (const [c, M] of [['eau', '18'], ['fer', '56'], ['sel', '58,5']]) {
      j.a.corps(c);
      expect(j.a.molaire('7')).toBe(false);
      expect(j.a.molaire(M)).toBe(true);
    }
    j.mesurer();
    for (const c of ['cuivre', 'soufre']) {
      j.a.corps(c);
      j.a.masse(molaire(corpsDe(c).f));
      expect(j.message()).toContain('Voilà une mole');
      j.mesurer();
    }
    for (const [c, m, n] of [['eau', 36, '2'], ['sel', 11.7, '0,2']] as const) {
      j.a.corps(c);
      j.a.masse(m);
      expect(j.a.quantite('5')).toBe(false);
      expect(j.a.quantite(n)).toBe(true);
    }
    j.mesurer();
    j.a.nGaz(0.5);
    j.a.gaz('dioxygene');
    j.mesurer();
    j.a.gaz('butane');
    j.mesurer();
    j.a.prevoir('descend');
    j.a.gaz('dioxyde-carbone');
    j.a.prevoir('monte');
    expect(j.message()).toContain('Non');
    j.a.prevoir('descend');
    j.a.gaz('dihydrogene');
    j.a.prevoir('monte');
    j.mesurer();
    expect(j.reste()).toEqual([]);
    expect(JSON.stringify(j.affichage())).not.toMatch(/undefined|NaN/);
  });
  it('défis', async () => {
    const j = await jouer('mole-4e');
    const [quart, moitie, meme] = ['quart', 'moitie', 'meme-masse'].map((id) => j.defi(id));
    j.a.corps('fer');
    j.a.masse(13);
    j.mesurer();
    expect(quart().ok).toBe(false);
    j.a.masse(14);
    j.mesurer();
    expect(quart().ok).toBe(true);
    j.a.corps('eau');
    j.a.masse(9);
    j.mesurer();
    expect(moitie().ok).toBe(true);
    j.a.gaz('dioxyde-carbone');
    j.a.nGaz(0.5);
    j.mesurer();
    expect(meme().ok).toBe(true);
  });
});

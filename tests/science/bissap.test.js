// Validation scientifique : le bissap, indicateur coloré naturel (anthocyanes).
import { describe, expect, it } from 'vitest';
import { getInvestigation } from '@/components/labo/investigations';
import {
  BISSAP_COLORS,
  BISSAP_SOLUTIONS,
  MYSTERY_PH,
  acceptableColors,
  bissapColor,
  phClass,
  typicalPH,
} from '@/components/labo/models';
import { analyse, verdicts } from './helpers';

const def = getInvestigation('bissap');

/** Teinte (°) d'une couleur hexadécimale, sur le cercle chromatique. */
function hue(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (d === 0) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

/** Couleur nommée la plus proche de la teinte affichée (ce qu'un élève répondrait). */
function nearestName(hex) {
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [a, b, c] = rgb(hex);
  return BISSAP_COLORS.map((col) => {
    const [x, y, z] = rgb(col.hex);
    return { id: col.id, d: (a - x) ** 2 + (b - y) ** 2 + (c - z) ** 2 };
  }).sort((p, q) => p.d - q.d)[0].id;
}

// pH typiques relevés pour ces liquides (valeurs usuelles des manuels de chimie).
const PH_RANGES = {
  citron: [2.0, 2.6],
  vinaigre: [2.4, 3.4],
  bouye: [3.0, 3.8],
  soow: [4.0, 4.8],
  eau: [6.5, 8.0],
  bicarbonate: [8.0, 8.6],
  savon: [9.0, 10.5],
  cendre: [10.5, 12.5],
};

describe('Bissap : valeurs de pH des liquides', () => {
  it('chaque liquide a un pH dans la plage usuelle', () => {
    for (const s of BISSAP_SOLUTIONS.filter((x) => x.id !== 'mystere')) {
      const [lo, hi] = PH_RANGES[s.id];
      expect(s.pH, s.label).toBeGreaterThanOrEqual(lo);
      expect(s.pH, s.label).toBeLessThanOrEqual(hi);
    }
  });

  it('classe correctement acides, neutres et bases', () => {
    const byId = Object.fromEntries(BISSAP_SOLUTIONS.map((s) => [s.id, phClass(s.pH)]));
    expect(byId).toMatchObject({
      citron: 'acide', vinaigre: 'acide', bouye: 'acide', soow: 'acide',
      eau: 'neutre',
      bicarbonate: 'basique', savon: 'basique', cendre: 'basique',
    });
  });

  it('la solution mystère peut être acide, neutre ou basique', () => {
    expect(MYSTERY_PH.map(phClass).sort()).toEqual(['acide', 'basique', 'neutre']);
  });

  it('reconnaît un liquide réel d’après son nom, du plus précis au plus général', () => {
    expect(typicalPH('Eau savonneuse')).toBe(9.8);
    expect(typicalPH('Jus de citron vert')).toBe(2.3);
    expect(typicalPH('Eau de cendre')).toBe(11.8);
    expect(typicalPH('Eau du puits')).toBe(7);
    expect(typicalPH('Huile')).toBeNull();
  });
});

describe('Bissap : couleur des anthocyanes selon le pH', () => {
  it('rouge en milieu très acide, violet vers la neutralité, bleu puis vert en milieu basique, jaune en milieu très basique', () => {
    const red = (h) => h < 20 || h > 330;
    expect(red(hue(bissapColor(2)))).toBe(true);
    expect(hue(bissapColor(7))).toBeGreaterThan(255);
    expect(hue(bissapColor(7))).toBeLessThan(290);
    expect(hue(bissapColor(8.3))).toBeGreaterThan(210);
    expect(hue(bissapColor(8.3))).toBeLessThan(250);
    expect(hue(bissapColor(11))).toBeGreaterThan(90);
    expect(hue(bissapColor(11))).toBeLessThan(170);
    expect(hue(bissapColor(13.5))).toBeGreaterThan(40);
    expect(hue(bissapColor(13.5))).toBeLessThan(70);
  });

  it('la couleur affichée correspond toujours à un nom de couleur accepté pour ce pH', () => {
    for (let pH = 1; pH <= 14; pH += 0.1) {
      expect(acceptableColors(pH), `pH ${pH.toFixed(1)}`).toContain(nearestName(bissapColor(pH)));
    }
  });
});

describe('Bissap : ce que l’élève conclut de ses propres observations', () => {
  it('des observations fidèles conduisent aux bonnes conclusions', () => {
    const mysteryPH = MYSTERY_PH[2];
    const rows = BISSAP_SOLUTIONS.map((s) => ({
      solution: s.id,
      couleur: nearestName(bissapColor(s.id === 'mystere' ? mysteryPH : s.pH)),
    }));
    const ctx = analyse(def, rows, { bench: { mysteryPH } });
    expect(verdicts(def, ctx)).toMatchObject({
      acide: 'red', // en milieu acide, le bissap devient rouge ou rose
      base: 'green', // en milieu basique, il devient vert, bleu ou jaune
      indic: 'yes', // c'est donc un indicateur coloré
    });
    const mystery = def.results.find((r) => r.id === 'mystere');
    expect(mystery.expected(ctx)).toBe('basique');
  });
});

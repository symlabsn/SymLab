import { describe, expect, it } from 'vitest';
import { alignesOrigine, choisirGrandeur, choisirPas, graphiqueDepart, placer, reglerCote, valeur } from '../../src/lab-engine/models/graphique/modele';
import { moteurGraphique, resoudreGraphique } from '../../src/lab-engine/models/graphique/moteur';

describe('modèle du tableau au graphique', () => {
  it('valeurs du tableau', () => {
    expect([1, 2, 3, 4, 5].map((c) => valeur('aire', c))).toEqual([1, 4, 9, 16, 25]);
    expect([1, 2, 3, 4, 5].map((c) => valeur('perimetre', c))).toEqual([4, 8, 12, 16, 20]);
    expect(valeur('aire', 3.5)).toBe(12.25);
    expect(reglerCote(graphiqueDepart(), 2.7).cote).toBe(2.5);
    expect(reglerCote(graphiqueDepart(), 9).cote).toBe(6);
  });
  it('unité des ordonnées et placement', () => {
    let g = graphiqueDepart();
    const v = placer(g, 5, 25);
    expect(v.ok).toBe(false);
    if (!v.ok) expect(v.raison).toMatch(/sort du repère/);
    g = choisirPas(g, 5);
    for (const c of [1, 2, 3, 4, 5]) {
      const r = placer(g, c, c * c);
      if (r.ok) g = r.g;
    }
    g = (placer(g, 3, 6) as { g: typeof g }).g;
    const res = resoudreGraphique(g);
    expect(res.justes.aire).toBe(4);
    expect(res.faux.aire).toBe(1);
    expect(alignesOrigine([1, 2, 3, 4, 5].map((x) => ({ x, y: x * x })))).toBe(false);
    expect(alignesOrigine([1, 2, 3].map((x) => ({ x, y: 4 * x })))).toBe(true);
  });
  it('mesure', () => {
    let g = choisirPas(choisirGrandeur(graphiqueDepart(), 'perimetre'), 2);
    for (const c of [1, 2, 3]) g = (placer(g, c, 4 * c) as { g: typeof g }).g;
    const m = moteurGraphique.mesurer(g, resoudreGraphique(g));
    expect(m.alignes.perimetre).toBe(true);
    expect(m.alignes.aire).toBeNull();
    expect(m.texte).toBe('côté 1 cm : périmètre 4 cm, aire 1 cm² ; points justes : 0 (aire), 3 (périmètre)');
  });
});

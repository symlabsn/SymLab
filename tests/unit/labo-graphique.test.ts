import { describe, expect, it } from 'vitest';
import { alignesOrigine, allerScene, annoter, choisirGrandeur, choisirPas, choisirPasX, choisirRecipient, couler, deplacer, forme, generer, graphiqueDepart, hauteur, hauteurExacte, juste, placer, reglerCote, saisir, valeur, viser } from '../../src/lab-engine/models/graphique/modele';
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
  it('remplissage au robinet : fût droit, fût entamé, bassine évasée', () => {
    expect([0, 1, 2, 3, 4, 5, 6].map((t) => hauteur('fut', t))).toEqual([0, 5, 10, 15, 20, 25, 30]);
    expect([0, 1, 2, 3, 4, 5, 6].map((t) => hauteur('entame', t))).toEqual([10, 15, 20, 25, 30, 35, 40]);
    expect([0, 1, 2, 3, 4, 5, 6].map((t) => hauteur('bassine', t))).toEqual([0, 12.5, 19, 23.5, 27, 30.5, 33]);
    // Volume du tronc de cône retrouvé à partir de la hauteur : 12 L par minute.
    const h = hauteurExacte('bassine', 3);
    const [r0, r1] = [12, 12 + 0.8 * h];
    expect((Math.PI * h * (r0 ** 2 + r0 * r1 + r1 ** 2)) / 3 / 1000).toBeCloseTo(36, 6);
    const nuage = (r: 'fut' | 'entame' | 'bassine') => forme([1, 2, 3, 4].map((t) => ({ x: t, y: hauteur(r, t) })));
    expect([nuage('fut'), nuage('entame'), nuage('bassine')]).toEqual(['origine', 'droite', 'courbe']);
    expect(juste('bassine', { x: 2, y: 19 })).toBe(true);
    expect(juste('bassine', { x: 2, y: 20 })).toBe(false);
    const g = couler(allerScene(graphiqueDepart(), 'bassin'), 3);
    expect(choisirRecipient(g, 'bassine').minutes).toBe(0);
    expect(moteurGraphique.mesurer(g, resoudreGraphique(g)).texte).toBe('fût vide au départ, 3 min de robinet : 15 cm d’eau ; points justes : 0');
  });
  it('tableau libre : générer, déplacer, annoter', () => {
    let g = allerScene(graphiqueDepart(), 'libre');
    expect(generer(g).ok).toBe(false);
    [[0, 22], [5, 24], [10, 31], [15, 36]].forEach(([x, y], i) => {
      g = saisir(saisir(g, i, 'x', x), i, 'y', y);
    });
    const v = generer(g);
    expect(!v.ok && v.raison).toMatch(/abscisse 15 sort du repère, qui va jusqu’à 6/);
    g = choisirPas(choisirPasX(g, 5), 5);
    g = generer(g).g;
    expect(g.points.libre).toHaveLength(4);
    g = annoter(g, 15, '  le plus chaud  ');
    expect(viser(g, 14.8, 38.13)).toEqual({ x: 15, y: 38 });
    g = deplacer(g, 15, 14.8, 38.13);
    expect(g.points.libre.at(-1)).toEqual({ x: 15, y: 38, note: 'le plus chaud' });
    expect(g.libre.colonnes[3]).toEqual({ x: 15, y: 38 });
    // Un point ne prend pas la place d'un autre.
    expect(deplacer(g, 15, 10, 10)).toBe(g);
  });
});

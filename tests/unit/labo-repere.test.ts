import { describe, expect, it } from 'vitest';
import { choisir, effacer, placer, position, repereDepart, texteCoord } from '../../src/lab-engine/models/repere/modele';
import { moteurRepere, resoudreRepere } from '../../src/lab-engine/models/repere/moteur';

describe('modèle repère du plan', () => {
  it('place, arrondit au demi-carreau, refuse hors du repère', () => {
    let r = placer(repereDepart(), 3.2, -1.8);
    expect(r.points.A).toEqual({ x: 3, y: -2 });
    r = placer(choisir(r, 'B'), 2.3, 0.74);
    expect(r.points.B).toEqual({ x: 2.5, y: 0.5 });
    r = placer(r, 7, 0);
    expect(r.hors).toBe(1);
    expect(r.points.B).toEqual({ x: 2.5, y: 0.5 });
    expect(effacer(r).points.B).toBeUndefined();
  });
  it('textes et position', () => {
    expect(texteCoord('A', { x: -4, y: 1.5 })).toBe('A(−4 ; 1,5)');
    expect(position({ x: 0, y: 4 })).toBe('sur l’axe des ordonnées');
    expect(position({ x: -2, y: -3 })).toBe('en bas à gauche');
  });
  it('mesure du point choisi', () => {
    const r = placer(choisir(repereDepart(), 'C'), -2, -3);
    expect(moteurRepere.mesurer(r, resoudreRepere(r))).toMatchObject({ nom: 'C', x: -2, y: -3, texte: 'C(−2 ; −3), en bas à gauche' });
    const v = choisir(r, 'D');
    expect(moteurRepere.mesurer(v, resoudreRepere(v)).x).toBeNull();
  });
});

import { describe, expect, it } from 'vitest';
import { basculerLoupe, choisir, deplacer, droiteDepart, poser, texteNombre, viser } from '../../src/lab-engine/models/droite/modele';
import { moteurDroite, resoudreDroite } from '../../src/lab-engine/models/droite/moteur';

const D = () => droiteDepart(0, 300, [['A', 150], ['B', 105]]);

describe('modèle droite graduée', () => {
  it('écrit les nombres signés', () => {
    expect(texteNombre(-250)).toBe('−2,5');
    expect(texteNombre(105)).toBe('1,05');
    expect(texteNombre(0)).toBe('0');
  });
  it('le curseur se cale au dixième, ou au centième avec la loupe, et reste sur la règle', () => {
    expect(viser(D(), 107).curseur).toBe(110);
    expect(viser(basculerLoupe(D()), 107).curseur).toBe(107);
    expect(deplacer(D(), -50).curseur).toBe(0);
    expect(deplacer(D(), 999).curseur).toBe(300);
  });
  it('poser des cartes, vérifier et ranger', () => {
    let d = poser(choisir(viser(D(), 150), 'A'));
    d = poser(choisir(viser(basculerLoupe(d), 105), 'B'));
    const r = resoudreDroite(d);
    expect(r.bien).toBe(2);
    expect(r.ordre).toEqual(['B', 'A']);
    expect(moteurDroite.mesurer(d, r).texte).toBe('curseur en 1,05 ; de gauche à droite : 1,05 < 1,5');
    const faux = resoudreDroite(poser(choisir(viser(D(), 50), 'A')));
    expect(faux.diagnostics[0].code).toBe('mal-A');
  });
});

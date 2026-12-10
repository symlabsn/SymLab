import { describe, expect, it } from 'vitest';
import { ouvrir, remplissageDepart, reglerInitial, texteLitres, vider, volume } from '../../src/lab-engine/models/remplissage/modele';
import { moteurRemplissage, resoudreRemplissage } from '../../src/lab-engine/models/remplissage/moteur';

describe('modèle remplissage', () => {
  it('volume proportionnel au temps quand le bidon est vide au départ', () => {
    const r = remplissageDepart(12, 0);
    expect(volume(ouvrir(r, 60))).toBe(12);
    expect(volume(ouvrir(r, 120))).toBe(24);
    expect(volume(ouvrir(r, 150))).toBe(30);
    expect(texteLitres(30)).toBe('3 L');
  });
  it('avec 2 L au départ, le volume n’est plus proportionnel', () => {
    const r = reglerInitial(remplissageDepart(12), 20);
    expect(volume(ouvrir(r, 60))).toBe(32);
    expect(volume(ouvrir(r, 120))).toBe(44);
  });
  it('débordement au-delà de 20 L ; vider remet le chronomètre à zéro', () => {
    const r = ouvrir(remplissageDepart(30), 60 * 8);
    const res = resoudreRemplissage(r);
    expect(res.niveau).toBe(200);
    expect(res.deborde).toBe(true);
    expect(vider(r).t).toBe(0);
    expect(moteurRemplissage.mesurer(ouvrir(remplissageDepart(12), 90), resoudreRemplissage(ouvrir(remplissageDepart(12), 90))).texte).toBe('après 1 min 30 s : 1,8 L');
  });
});

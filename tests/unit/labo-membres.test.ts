import { describe, expect, it } from 'vitest';
import { ANIMAUX, animal, atelierDepart, choisir, leverPatte, longueur, mesurer, noterAppui, rapport } from '../../src/lab-engine/models/membres/modele';
import { moteurMembres, resoudreMembres } from '../../src/lab-engine/models/membres/moteur';

describe('modèle membres et déplacement', () => {
  it('longueurs et rapports de contrôle', () => {
    expect(longueur(animal('cheval'), 'anterieur')).toBe(110);
    expect(longueur(animal('grenouille'), 'posterieur')).toBe(11.6);
    expect(rapport(animal('grenouille'))).toBe(3.22);
    const autres = ANIMAUX.filter((a) => a.id !== 'grenouille').map(rapport);
    expect(Math.max(...autres)).toBeLessThan(1.5);
  });
  it('rien n’est mesuré avant de poser le mètre', () => {
    const s = atelierDepart();
    expect(resoudreMembres(s).anterieur).toBeNull();
    const t = mesurer(mesurer(choisir(s, 'chien'), 'anterieur'), 'posterieur');
    const r = resoudreMembres(t);
    expect(r.anterieur).toBe(46);
    expect(r.posterieur).toBe(56);
    expect(r.rapport).toBe(1.22);
    expect(resoudreMembres(choisir(t, 'homme')).anterieur).toBeNull();
  });
  it('appui, patte levée et mesure enregistrée', () => {
    let s = noterAppui(mesurer(atelierDepart(), 'anterieur'), 'onguligrade');
    s = leverPatte(s);
    expect(s.articulationVue).toBe(true);
    expect(choisir(s, 'chien').patteLevee).toBe(false);
    const m = moteurMembres.mesurer(s, resoudreMembres(s));
    expect(m.appui).toBe('onguligrade');
    expect(m.texte).toContain('antérieur 110 cm');
    expect(m.posterieur).toBeNull();
  });
});

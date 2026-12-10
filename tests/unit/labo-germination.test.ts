import { describe, expect, it } from 'vitest';
import { avancer, germees, germoirDepart, graines, longueurMoyenne, ouvrir, recommencer, regler, voirPartie } from '../../src/lab-engine/models/germination/modele';
import { moteurGermination, resoudreGermination } from '../../src/lab-engine/models/germination/moteur';

describe('modèle germination', () => {
  it('le témoin germe, chaque condition manquante l’empêche', () => {
    let g = regler(germoirDepart(), 'B', { eau: 'sec' });
    g = regler(regler(g, 'C', { eau: 'noye' }), 'D', { temperature: 'frigo' });
    g = avancer(g, 6);
    expect(germees(g, 'A')).toBeGreaterThanOrEqual(7);
    expect(germees(g, 'B') + germees(g, 'C') + germees(g, 'D')).toBe(0);
    expect(graines(g, 'C').every((x) => x.gonflee)).toBe(true);
    expect(graines(g, 'B').some((x) => x.gonflee)).toBe(false);
    const morte = avancer(regler(germoirDepart(), 'A', { etat: 'bouillies' }), 6);
    expect(germees(morte, 'A')).toBe(0);
  });
  it('la lumière n’est pas nécessaire ; plantules étiolées plus longues', () => {
    const g = avancer(regler(germoirDepart(), 'B', { lumiere: 'obscurite' }), 7);
    expect(germees(g, 'B')).toBeGreaterThanOrEqual(7);
    expect(longueurMoyenne(g, 'B')).toBeGreaterThan(longueurMoyenne(g, 'A'));
    expect(graines(g, 'B').some((x) => x.verte)).toBe(false);
    expect(graines(g, 'A').some((x) => x.verte)).toBe(true);
  });
  it('réglages verrouillés, graine ouverte, mesure', () => {
    const g = avancer(germoirDepart(), 3);
    expect(regler(g, 'A', { eau: 'sec' })).toBe(g);
    expect(voirPartie(g, 'radicule').partiesVues).toEqual([]);
    expect(voirPartie(ouvrir(g), 'radicule').partiesVues).toEqual(['radicule']);
    expect(recommencer(g).jour).toBe(0);
    const m = moteurGermination.mesurer(g, resoudreGermination(g));
    expect(m.boites).toHaveLength(4);
    expect(m.jour).toBe(3);
  });
});

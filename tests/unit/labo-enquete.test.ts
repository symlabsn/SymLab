import { describe, expect, it } from 'vitest';
import { SERIES, angle, comptes, cumul, enqueteDepart, frequence, interroger, interrogerTous, melanger, modes, moyenne, seriePerso, total } from '../../src/lab-engine/models/enquete/modele';
import { jouer } from './outils-4e';

describe('modèle enquête', () => {
  it('24 réponses, fréquences sur 100 %, angles sur 360°', () => {
    for (const s of SERIES) {
      expect(total(s.effectifs)).toBe(24);
      expect(s.effectifs.reduce((a, _, k) => a + frequence(s.effectifs, k), 0)).toBeCloseTo(100, 9);
      expect(s.effectifs.reduce((a, _, k) => a + angle(s.effectifs, k), 0)).toBeCloseTo(360, 9);
      expect(comptes(interrogerTous(enqueteDepart(s.id)))).toEqual(s.effectifs);
    }
  });
  it('mode, moyenne, effectif cumulé', () => {
    expect(SERIES.map((s) => moyenne(s, s.effectifs))).toEqual([null, 2.25, 3, 12]);
    expect(SERIES.map((s) => modes(s.effectifs))).toEqual([[0], [2], [2], [2]]);
    expect(cumul(SERIES[1].effectifs, 2)).toBe(14);
  });
  it('dépouillement progressif, série de l’élève contrôlée', () => {
    const m = interroger(interroger(enqueteDepart(), 3), 3);
    expect(total(comptes(m))).toBe(1);
    expect(melanger([2, 2]).sort()).toEqual([0, 0, 1, 1]);
    expect(seriePerso(m, [1, 1, 1, 0, 0])).toBeNull();
    expect(seriePerso(m, [20, 5, 0, 0, 0])).toBeNull();
    expect(seriePerso(m, [1, 5, 0, 3, 3])!.donnees).toHaveLength(12);
  });
});

describe('atelier enquete-statistique-4e', () => {
  it('protocole guidé complet', async () => {
    const j = await jouer('enquete-statistique-4e');
    j.voirTout();
    expect(j.a.repondre('mode', 0)).toBe(false);
    j.a.interroger();
    j.a.interroger(5);
    j.a.tous();
    j.a.forme('colonnes');
    expect(j.a.repondre('mode', 1)).toBe(false);
    j.a.repondre('mode', 0);
    j.a.repondre('frequence', '16,7', 2);
    j.a.forme('cercle');
    j.a.repondre('angle', '60', 2);
    j.mesurer();
    j.affichage();
    j.a.serie('fratrie');
    j.a.tous();
    expect(j.a.repondre('cumul', '8', 2)).toBe(false);
    j.a.repondre('cumul', '14', 2);
    j.a.repondre('moyenne', '2,25');
    j.mesurer();
    expect(j.reste()).toEqual([]);
    j.affichage();
  });
  it('défis', async () => {
    const j = await jouer('enquete-statistique-4e');
    let juge = j.defi('sachets');
    j.a.tous();
    j.a.repondre('mode', 2);
    j.mesurer();
    expect(juge().ok).toBe(false);
    j.a.repondre('moyenne', '3');
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('notes');
    j.a.tous();
    j.a.repondre('moyenne', '12');
    j.a.repondre('cumul', '8', 1);
    j.a.repondre('frequence', '33,3', 2);
    j.mesurer();
    expect(juge().ok).toBe(true);
    juge = j.defi('perso');
    j.mesurer();
    expect(juge().ok).toBe(false);
    expect(j.a.perso({ e0: '0', e1: '5', e2: '1', e3: '3', e4: '1' })).toBe(true);
    j.mesurer();
    expect(juge().ok).toBe(true);
  });
});

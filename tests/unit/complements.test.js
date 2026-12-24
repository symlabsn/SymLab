import { describe, expect, it } from 'vitest';
import { CONTENUS } from '../../src/contenus/index.js';
import { COMPLEMENTS, completer } from '../../src/contenus/complements/index.js';

describe('compléments de cours détaillés', () => {
  it('chaque complément vise un chapitre qui existe', () => {
    for (const ref of Object.keys(COMPLEMENTS)) expect(CONTENUS[ref], ref).toBeTruthy();
  });

  it('tous les chapitres de 6e, de 5e, et de 4e sont détaillés', () => {
    const refs = Object.keys(CONTENUS).filter((r) => r.startsWith('maths-6e:') || r.startsWith('svt-6e:') || r.startsWith('maths-5e:') || r.startsWith('svt-5e:') || r.startsWith('maths-4e:') || r.startsWith('pc-4e:') || r.startsWith('svt-4e:'));
    expect(refs.length).toBe(97);
    for (const ref of refs) expect(COMPLEMENTS[ref], ref).toBeTruthy();
  });

  it('les chapitres de 3e, écrits d’un seul tenant, ont le même niveau de détail', () => {
    const refs = Object.keys(CONTENUS).filter((r) => /^(maths|pc|svt)-3e:/.test(r));
    expect(refs.length).toBeGreaterThan(0);
    for (const ref of refs) {
      const c = CONTENUS[ref];
      expect(c.exercices.length, ref).toBeGreaterThanOrEqual(8);
      expect(c.exemples.length, ref).toBeGreaterThanOrEqual(2);
      expect(c.questions.length, ref).toBeGreaterThanOrEqual(3);
      expect(c.quiz.length, ref).toBeGreaterThanOrEqual(5);
      expect(c.cours.some((s) => /Méthode et erreurs fréquentes/.test(s.titre)), ref).toBe(true);
    }
  });

  it('les exercices ajoutés restent rangés par niveau', () => {
    const c = completer(
      { exercices: [{ niveau: 1, n: 'a' }, { niveau: 3, n: 'b' }] },
      { exercices: [{ niveau: 2, n: 'c' }, { niveau: 1, n: 'd' }] },
    );
    expect(c.exercices.map((e) => e.n)).toEqual(['a', 'd', 'c', 'b']);
  });

  it('un chapitre détaillé a au moins 8 exercices et une section méthode', () => {
    for (const ref of Object.keys(COMPLEMENTS)) {
      const c = CONTENUS[ref];
      expect(c.exercices.length, ref).toBeGreaterThanOrEqual(8);
      expect(c.cours.some((s) => /Méthode et erreurs fréquentes/.test(s.titre)), ref).toBe(true);
    }
  });
});

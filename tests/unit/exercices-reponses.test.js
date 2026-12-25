// Vérification indépendante des corrigés : chaque réponse numérique de la banque est
// recalculée à partir des données de l'énoncé (tests/unit/calculs/, un fichier par lot).
// Une réponse sans calcul, ou un calcul sans réponse, fait échouer le test : un corrigé ne
// peut pas être publié sans avoir été vérifié. Les identités des corrigés sans réponse
// numérique (factorisations, solutions d'équations) sont vérifiées en quelques points, et
// les questions à choix qui se calculent sont résolues option par option.
import { describe, expect, it } from 'vitest';
import { EXERCISES } from '@/modules/assessments';

const LOTS = Object.values(import.meta.glob('./calculs/*.js', { eager: true }));
const reunir = (cle) => {
  const out = {};
  for (const lot of LOTS) for (const [id, v] of Object.entries(lot[cle] || {})) {
    if (out[id]) throw new Error(`${id} : vérifié dans deux fichiers`);
    out[id] = v;
  }
  return out;
};
const CALCULS = reunir('calculs');
const IDENTITES = reunir('identites');
const CHOIX = reunir('choix');

describe('chaque réponse numérique est recalculée indépendamment', () => {
  const cases = EXERCISES.flatMap((ex) => ex.questions.filter((q) => q.answer).map((q) => [ex.id, q.id, q.answer]));

  it.each(cases)('%s, question %s', (exId, qId, answer) => {
    const compute = CALCULS[exId]?.[qId];
    expect(compute, 'aucun calcul de vérification').toBeTypeOf('function');
    const value = compute();
    const tolerance = Math.max(answer.tolerance ?? 0, Math.abs(value) * 1e-9, 1e-12);
    expect(Math.abs(answer.value - value), `déclaré ${answer.value}, recalculé ${value}`).toBeLessThanOrEqual(tolerance);
  });

  it('aucun calcul ne vise une question disparue ou sans réponse numérique', () => {
    for (const [exId, qs] of Object.entries(CALCULS)) {
      const ex = EXERCISES.find((e) => e.id === exId);
      expect(ex, exId).toBeDefined();
      for (const qId of Object.keys(qs)) expect(ex.questions.find((q) => q.id === qId)?.answer, `${exId} ${qId}`).toBeDefined();
    }
  });
});

describe('identités des corrigés', () => {
  const cases = Object.entries(IDENTITES).flatMap(([exId, qs]) => Object.entries(qs).map(([qId, check]) => [exId, qId, check]));
  it.each(cases)('%s, question %s', (exId, qId, check) => {
    expect(EXERCISES.find((e) => e.id === exId)?.questions.some((q) => q.id === qId)).toBe(true);
    expect(check()).toBe(true);
  });
});

describe('questions à choix : la bonne option est retrouvée par le calcul', () => {
  const cases = Object.entries(CHOIX).flatMap(([exId, qs]) => Object.entries(qs).map(([qId, check]) => [exId, qId, check]));
  it.each(cases)('%s, question %s', (exId, qId, check) => {
    const choix = EXERCISES.find((e) => e.id === exId)?.questions.find((q) => q.id === qId)?.choix;
    expect(choix, 'question à choix absente').toBeDefined();
    const vraies = check();
    expect(vraies).toHaveLength(choix.options.length);
    expect(vraies.map((v, i) => (v ? i : -1)).filter((i) => i >= 0)).toEqual([choix.correct]);
  });
});

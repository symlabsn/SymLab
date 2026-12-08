// Outils des tests de validation scientifique : un « élève virtuel » qui mesure
// avec les imprécisions d'un vrai instrument, et l'analyse faite par le labo.
import { buildContext, enrichRows } from '@/components/labo/investigations';

/** Générateur pseudo-aléatoire reproductible (mulberry32) : mêmes tirages à chaque exécution. */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Erreur de mesure gaussienne d'écart type sigma (Box-Muller). */
export function gaussian(rand, sigma = 1) {
  const u = 1 - rand();
  const v = rand();
  return sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** Lecture d'un afficheur ou d'une graduation : arrondi au pas de l'instrument. */
export const reading = (x, step) => Math.round(x / step) * step;

/** Analyse faite par le labo sur les mesures de l'élève (grandeurs calculées + effets). */
export function analyse(def, rows, state = {}, mode = 'virtual') {
  return buildContext(def, enrichRows(def, rows), state, mode);
}

/** Réponse du labo pour chaque prédiction : { [id]: 'up' | 'none' | … | 'untested' }. */
export function verdicts(def, ctx) {
  return Object.fromEntries(
    def.predictions.map((p) => {
      const ev = p.evaluate(ctx);
      return [p.id, ev.status === 'ok' ? ev.answer : ev.status];
    })
  );
}

/** Proportion des essais pour lesquels `ok(essai)` est vrai. */
export function shareOf(trials, ok) {
  return trials.filter(ok).length / trials.length;
}

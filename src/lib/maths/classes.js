// Statistique (3e) : série regroupée en classes [a ; b[. Centres, effectifs cumulés, classe
// modale, moyenne, médiane et quartiles lus par interpolation (théorème de Thalès).
export const centre = ([a, b]) => (a + b) / 2;
export const amplitude = ([a, b]) => b - a;
export const total = (effectifs) => effectifs.reduce((s, n) => s + n, 0);

export function cumulesCroissants(effectifs) {
  let s = 0;
  return effectifs.map((n) => (s += n));
}

export function cumulesDecroissants(effectifs) {
  let reste = total(effectifs);
  return effectifs.map((n) => {
    const r = reste;
    reste -= n;
    return r;
  });
}

/** Hauteur des rectangles de l'histogramme : effectif pour la plus petite amplitude (l'aire est proportionnelle à l'effectif). */
export function hauteurs(classes, effectifs) {
  const petite = Math.min(...classes.map(amplitude));
  return effectifs.map((n, i) => (n * petite) / amplitude(classes[i]));
}

/** Classes modales : celles dont le rectangle est le plus haut. */
export function classesModales(classes, effectifs) {
  const h = hauteurs(classes, effectifs);
  const max = Math.max(...h);
  return max > 0 ? classes.filter((_, i) => Math.abs(h[i] - max) < 1e-9) : [];
}

/** Moyenne : chaque classe est remplacée par son centre. */
export function moyenneClasses(classes, effectifs) {
  const N = total(effectifs);
  return N ? classes.reduce((s, c, i) => s + centre(c) * effectifs[i], 0) / N : null;
}

/** Valeur du caractère au-dessous de laquelle se trouvent `rang` individus, par interpolation dans la classe. */
export function valeurAuRang(classes, effectifs, rang) {
  const N = total(effectifs);
  if (!N) return null;
  let avant = 0;
  for (let i = 0; i < classes.length; i += 1) {
    const n = effectifs[i];
    if (n > 0 && avant + n >= rang - 1e-9) {
      const [a, b] = classes[i];
      return { valeur: a + ((rang - avant) / n) * (b - a), classe: classes[i], avant, n };
    }
    avant += n;
  }
  return null;
}

export const mediane = (classes, effectifs) => valeurAuRang(classes, effectifs, total(effectifs) / 2);
export const quartile = (classes, effectifs, k) => valeurAuRang(classes, effectifs, (k * total(effectifs)) / 4);

/** Médiane d'une série rangée de valeurs isolées. */
export function medianeListe(valeurs) {
  const l = [...valeurs].sort((x, y) => x - y);
  if (!l.length) return null;
  const m = l.length >> 1;
  return l.length % 2 ? l[m] : (l[m - 1] + l[m]) / 2;
}

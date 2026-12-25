// Dessins de molécules organiques pour les figures du lycée (objets de src/components/chapitre/Figure.jsx).

/**
 * Formule semi-développée en ligne. `groupes` : ['CH_3', 'CH_2', …] ; `ordres` : { 1: 2 } pour une double
 * liaison entre les groupes 1 et 2 ; `branches` : [[indice, 1 | -1, 'CH_3', ordre], …] au-dessus ou au-dessous.
 */
export function chaine(x, y, groupes, { pas = 1.55, ordres = {}, branches = [], dy = 1.15, s = 15, c, cb = 'r' } = {}) {
  const atomes = groupes.map((g, i) => [g, x + i * pas, y]);
  const liens = groupes.slice(1).map((_, i) => [i, i + 1, ordres[i] || 1]);
  for (const [i, sens, g, ordre = 1] of branches) {
    liens.push([i, atomes.length, ordre]);
    atomes.push([g, x + i * pas, y + sens * dy, cb]);
  }
  return ['mol', atomes, liens, { s, c }];
}

const RAD = Math.PI / 180;

/** Noyau benzénique : hexagone et cercle ; `subst` : [[sommet 0-5, 'OH'], …], sommet 0 en haut, sens horaire. */
export function benzene(x, y, R = 0.9, { subst = [], cercle = true, s = 15, cb = 'r', L = 0.75 } = {}) {
  const P = (k, r) => [x + r * Math.sin(k * 60 * RAD), y + r * Math.cos(k * 60 * RAD)];
  return [
    ['poly', [0, 1, 2, 3, 4, 5].map((k) => P(k, R)), { c: 'n' }],
    ...(cercle ? [['cer', x, y, R * 0.6, { c: 'n', e: 1.4 }]] : []),
    ...subst.flatMap(([k, t]) => {
      const [a, b] = [P(k, R), P(k, R + L * 0.55)];
      const m = P(k, R + L);
      const place = k === 0 || k === 3 ? 'middle' : k < 3 ? 'start' : 'end';
      const ex = place === 'middle' ? 0 : place === 'start' ? -0.12 : 0.12;
      return [['seg', a[0], a[1], b[0], b[1], { c: 'n' }], ['txt', m[0] + ex, m[1], t, { c: cb, s, a: place }]];
    }),
  ];
}

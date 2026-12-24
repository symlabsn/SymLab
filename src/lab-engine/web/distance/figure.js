/** Figure de chaque situation (points, cordes, cercles), pour la scène 3D et le plan 2D. */
import { abscisse, dist, milieu, normale, pied, plus, fois, pt, tourner, unite } from '@/lab-engine/models/commun/plan';
import { A, C, FA, FB, H, M, N, O, ROUTE, RUES, S, SENTIER, egaux, sommet } from '@/lab-engine/models/distance/modele';
import { fr } from '@/lab-engine/core/atelier';

const m_ = (v) => `${fr(v)} m`;
const [ROUGE, BLEU, VERT, OR] = ['#d2422f', '#1f63c4', '#1f9d4d', '#e0a526'];
const mobile = (id, p, nom, extra = {}) => ({ id, ...p, nom, mobile: true, couleur: '#f07b22', ...extra });

export function figure(m, r) {
  const { p } = m;
  if (m.poste === 'chemin')
    return {
      segments: [
        { a: A, b: C, genre: 'corde', couleur: BLEU, label: r.ok ? null : m_(r.valeurs[2]), decale: [0.4, -0.5] },
        { a: A, b: p, genre: 'corde', couleur: ROUGE, label: m_(r.valeurs[0]), variante: 'fg-diagonale', h: 0.2 },
        { a: p, b: C, genre: 'corde', couleur: ROUGE, label: m_(r.valeurs[1]), variante: 'fg-diagonale', h: 0.2 },
      ],
      points: [{ id: 'A', ...A, nom: 'A' }, { id: 'C', ...C, nom: 'C' }, mobile('B', p, 'B')],
    };
  if (m.poste === 'cordes') {
    const [a, b, c] = m.cordes;
    const [P1, P2] = [pt(-c / 2, -2), pt(c / 2, -2)];
    const s = sommet(m.cordes);
    return {
      cercles: [{ c: P1, r: a, couleur: ROUGE }, { c: P2, r: b, couleur: BLEU }],
      polygones: s ? [{ pts: [P1, P2, s], couleur: VERT, opacite: 0.4 }] : [],
      segments: [
        { a: P1, b: P2, genre: 'corde', couleur: OR, label: `c = ${c} m`, variante: 'fg-aire', decale: [0, -0.4] },
        { a: P1, b: s ?? pt(-c / 2 + a * 0.94, -2 + a * 0.34), genre: 'corde', couleur: ROUGE, label: `a = ${a} m`, variante: 'fg-diagonale' },
        { a: P2, b: s ?? pt(c / 2 - b * 0.94, -2 + b * 0.34), genre: 'corde', couleur: BLEU, label: `b = ${b} m` },
      ],
      points: [{ id: 'A', ...P1, nom: 'A' }, { id: 'B', ...P2, nom: 'B' }, ...(s ? [{ id: 'S', ...s, nom: 'C', couleur: VERT }] : [])],
    };
  }
  if (m.poste === 'route' || m.poste === 'detour') {
    const n = m.poste === 'detour';
    const u = unite(...ROUTE);
    const traces = m.releves.filter((o) => o.poste === m.poste).slice(-5);
    return {
      segments: [
        { a: ROUTE[0], b: ROUTE[1], genre: 'craie', couleur: '#ffffff' },
        ...traces.map((o) => ({ a: M, b: o, genre: 'pointille', couleur: '#64748b' })),
        { a: M, b: p, genre: 'corde', couleur: r.ok ? VERT : ROUGE, label: m_(r.valeurs[0]), variante: r.ok ? 'fg-aire' : 'fg-diagonale' },
        ...(n ? [{ a: p, b: N, genre: 'corde', couleur: r.ok ? VERT : ROUGE, label: m_(r.valeurs[1]), variante: r.ok ? 'fg-aire' : 'fg-diagonale' }] : []),
      ],
      droits: !n && r.ok ? [{ en: H, u, v: normale(u) }] : [],
      points: [{ id: 'M', ...M, nom: 'M' }, ...(n ? [{ id: 'N', ...N, nom: 'N' }] : []), mobile('P', p, !n && r.ok ? 'P = H' : 'P')],
    };
  }
  if (m.poste === 'arroseur') {
    const T = pt(O.x, SENTIER);
    const d = O.y - SENTIER;
    const dx = Math.sqrt(Math.max(0, m.r ** 2 - d ** 2));
    return {
      cercles: [{ c: O, r: m.r, couleur: r.ok ? VERT : BLEU, plein: '#3c8f5a', opacite: 0.28 }],
      segments: [
        { a: pt(-6.6, SENTIER), b: pt(6.6, SENTIER), genre: 'craie', couleur: '#ffffff' },
        { a: O, b: T, genre: 'pointille', couleur: ROUGE, label: `d = ${m_(d)}`, variante: 'fg-diagonale', decale: [-0.75, 0] },
        { a: O, b: pt(O.x + m.r * 0.94, O.y + m.r * 0.34), genre: 'corde', couleur: OR, label: `r = ${m_(m.r)}`, variante: 'fg-aire' },
      ],
      droits: [{ en: T, u: pt(1, 0), v: pt(0, 1) }],
      points: [{ id: 'O', ...O, nom: 'O', genre: 'nom', cote: -1 }, { id: 'T', ...T, nom: r.ok ? 'T' : 'H', genre: 'plot', couleur: ROUGE }, ...(dx ? [-1, 1].map((s) => ({ id: `I${s}`, x: O.x + s * dx, y: SENTIER, genre: 'plot', couleur: BLEU })) : [])],
    };
  }
  const notes = m.releves.filter((o) => o.poste === m.poste && o.ok).map((o, i) => ({ id: `n${i}`, x: o.x, y: o.y, genre: 'plot', couleur: VERT }));
  const trouve = egaux(m, m.poste).length >= 3;
  if (m.poste === 'fontaine') {
    const mi = milieu(FA, FB);
    const n = normale(unite(FA, FB));
    return {
      segments: [
        ...(trouve ? [{ a: plus(mi, fois(-5.6, n)), b: plus(mi, fois(5.4, n)), genre: 'craie', couleur: VERT }, { a: FA, b: FB, genre: 'pointille', couleur: '#ffffff' }] : []),
        { a: p, b: FA, genre: 'corde', couleur: ROUGE, label: m_(r.valeurs[0]), variante: r.ok ? 'fg-aire' : 'fg-diagonale' },
        { a: p, b: FB, genre: 'corde', couleur: BLEU, label: m_(r.valeurs[1]), variante: r.ok ? 'fg-aire' : 'fg-mesure' },
      ],
      droits: trouve ? [{ en: mi, u: unite(FA, FB), v: n }] : [],
      points: [{ id: 'A', ...FA, nom: 'A' }, { id: 'B', ...FB, nom: 'B' }, ...notes, mobile('F', p, 'F')],
    };
  }
  const [E, K] = RUES.map((q) => pied(p, S, q));
  const axe = tourner(plus(S, pt(1, 0)), S, 25);
  return {
    segments: [
      ...RUES.map((q) => ({ a: S, b: plus(S, fois(12, unite(S, q))), genre: 'craie', couleur: '#ffffff' })),
      ...(trouve ? [{ a: S, b: plus(S, fois(11, unite(S, axe))), genre: 'craie', couleur: VERT }] : []),
      { a: p, b: E, genre: 'corde', couleur: ROUGE, label: m_(r.valeurs[0]), variante: r.ok ? 'fg-aire' : 'fg-diagonale' },
      { a: p, b: K, genre: 'corde', couleur: BLEU, label: m_(r.valeurs[1]), variante: r.ok ? 'fg-aire' : 'fg-mesure' },
    ],
    droits: [[E, RUES[0]], [K, RUES[1]]].filter(([e]) => dist(e, p) > 0.4).map(([e, q]) => ({ en: e, u: abscisse(e, S, q) > 0 ? unite(e, S) : unite(S, q), v: unite(e, p) })),
    points: [{ id: 'S', ...S, nom: 'S', genre: 'nom' }, { id: 'E', ...E, nom: 'E', genre: 'plot', couleur: ROUGE }, { id: 'K', ...K, nom: 'K', genre: 'plot', couleur: BLEU }, ...notes, mobile('L', p, 'L')],
  };
}

/** Figure de chaque situation du triangle rectangle, pour la scène 3D et le plan 2D. */
import { cap, dist, pied, pt, tourner, unite } from '@/lab-engine/models/commun/plan';
import { B_ARENE, C_ARENE, ECHELLES, MURS, RAYON, cuves, eaux, eloignes, hauteurEchelle, pointsToit, poser, remplir, triangleCorde } from '@/lab-engine/models/rectangle/modele';
import { fr } from '@/lab-engine/core/atelier';

const m_ = (v) => `${fr(v)} m`;
export const [ROUGE, BLEU, VERT, OR] = ['#d2422f', '#1f63c4', '#1f9d4d', '#e0a526'];
/** Axe de rotation de la machine à eau. */
export const AXE = pt(0, 0.3);
const equerre = (en, a, b) => ({ en, u: unite(en, a), v: unite(en, b) });
const noeudsDe = (a, b, n) => Array.from({ length: n }, (_, i) => ({ id: `k${a.x}${a.y}${i}`, x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n, genre: 'plot', couleur: OR }));

/** Contours tournés de `deg` et eau de chaque cuve quand la fraction f a coulé. */
export function machine(m, deg, f) {
  const c = cuves(m);
  const q = (l) => l.map((p) => tourner(p, AXE, deg));
  const [bc, ab, ac, tri] = [q(c.bc), q(c.ab), q(c.ac), q(c.tri)];
  const e = eaux(m, f);
  return { bc, ab, ac, tri, eau: [remplir(bc, e[0]), remplir(ab, e[1]), remplir(ac, e[2])] };
}
export function figure(m, r) {
  if (m.poste === 'cuves') {
    const c = machine(m, m.retourne ? 180 : 0, m.retourne ? 1 : 0);
    const [A, B, C] = c.tri;
    const cote = (a, b, t, variante) => ({ a, b, genre: 'craie', couleur: '#0a2257', label: t, variante });
    const bord = (l) => l.map((p, i) => ({ a: p, b: l[(i + 1) % 4], genre: 'craie', couleur: '#5b7ea8' }));
    return {
      polygones: [{ pts: c.tri, couleur: '#f3e2b8', opacite: 1 }, ...c.eau.filter((l) => l.length > 2).map((pts, i) => ({ pts, couleur: ['#2b87c8', '#2b87c8', '#2b87c8'][i], opacite: 0.75 }))],
      segments: [...bord(c.bc), ...bord(c.ab), ...bord(c.ac), cote(A, B, `AB = ${fr(m.ab)} dm`), cote(A, C, `AC = ${fr(m.ac)} dm`), cote(B, C, `BC = ${fr(r.l[2])} dm`)],
      droits: m.angle === 90 ? [equerre(A, B, C)] : [],
      points: [],
    };
  }
  if (ECHELLES[m.poste]) {
    const { l, h } = ECHELLES[m.poste];
    const [P, H, S] = [pt(m.d, 0), pt(0, 0), pt(0, hauteurEchelle(m))];
    const ok = Math.abs(S.y - h) < 0.01;
    return {
      segments: [
        { a: H, b: pt(0, h + 0.9), genre: 'craie', couleur: '#8a7a5f', ep: 2 },
        { a: pt(-0.4, h), b: pt(0.4, h), genre: 'craie', couleur: OR, ep: 2 },
        { a: P, b: S, genre: 'corde', couleur: ok ? VERT : ROUGE, label: `${m_(l)}`, decale: [0.5, 0.2] },
        { a: H, b: P, genre: 'pointille', couleur: BLEU, label: `d = ${m_(m.d)}`, decale: [0, -1] },
        { a: H, b: S, genre: 'nom', label: m.verdict?.juste || m.poste === 'echelle' ? `h = ${m_(S.y)}` : 'h = ?', decale: [-1, 0] },
      ],
      droits: [equerre(H, P, S)],
      points: [{ id: 'F', ...pt(0, h), nom: `fenêtre : ${m_(h)}`, genre: 'nom' }, { id: 'P', ...P, nom: 'P', mobile: true, couleur: '#f07b22' }, { id: 'S', ...S, genre: 'plot', couleur: ok ? VERT : ROUGE }],
    };
  }
  if (m.poste === 'corde') {
    const t = triangleCorde(m);
    const [a, b, c] = m.noeuds;
    if (!t) return { segments: [{ a: pt(-3, -2), b: pt(3, -2), genre: 'corde', couleur: ROUGE, label: `${a} m et ${b} m ne dépassent pas ${c} m` }], points: noeudsDe(pt(-3, -2), pt(3, -2), 6) };
    const { A, B, C } = t;
    const l = [[A, B, a], [B, C, c], [C, A, b]];
    // Angle droit éventuel : au sommet opposé au plus grand côté.
    const droit = r.angle === 90 && m.verdict?.juste ? equerre(...(dist(B, C) === 5 ? [A, B, C] : dist(A, B) > 4.9 ? [C, A, B] : [B, A, C])) : null;
    return {
      polygones: [{ pts: [A, B, C], couleur: droit ? VERT : '#ffffff', opacite: 0.3 }],
      segments: l.map(([p, q, n]) => ({ a: p, b: q, genre: 'corde', couleur: '#b9813c', label: `${n} m` })),
      droits: droit ? [droit] : [],
      points: [...l.flatMap(([p, q, n]) => noeudsDe(p, q, n)), { id: 'A', ...A, nom: 'A' }, { id: 'B', ...B, nom: 'B', cote: -1 }, { id: 'C', ...C, nom: 'C' }],
    };
  }
  if (m.poste === 'murs') {
    const [, [a, b, c]] = MURS[m.mur];
    const t = poser(c, a, b, 0);
    // Coin en C, premier mur vers le haut, second vers la gauche.
    const [A, B, C] = [t.A, t.B, t.C].map((p) => pt(p.x + 0.3, p.y - 1.8));
    const dit = m.verdicts[m.mur];
    return {
      segments: [
        { a: C, b: A, genre: 'nom', label: m_(a), decale: [0.8, 0] },
        { a: C, b: B, genre: 'nom', label: m_(b), decale: [0, -0.7] },
        { a: A, b: B, genre: 'corde', couleur: ROUGE, label: m_(c), variante: 'fg-diagonale', decale: [-0.3, 0.3] },
      ],
      droits: dit === 'oui' ? [equerre(C, A, B)] : [],
      arcs: dit === 'non' ? [{ c: C, r: 0.7, de: cap(C, A), a: cap(C, B), couleur: OR, label: 'pas d’équerre', variante: 'fg-diagonale' }] : [],
      points: [{ id: 'C', ...C, nom: 'C', genre: 'plot', couleur: ROUGE }, { id: 'A', ...A, nom: 'A', genre: 'plot', couleur: BLEU }, { id: 'B', ...B, nom: 'B', genre: 'plot', couleur: BLEU, cote: -1 }],
      murs: [[C, A], [C, B]],
    };
  }
  if (m.poste === 'poteau') {
    const { A, B, C } = pointsToit();
    const H = pied(A, B, C);
    const su = m.verdict?.juste;
    return {
      segments: [
        { a: B, b: C, genre: 'corde', couleur: '#8a5f34', label: '6 m', decale: [0, -0.8] },
        { a: A, b: B, genre: 'corde', couleur: '#8a5f34', label: '3,6 m', decale: [-0.6, 0.3] },
        { a: A, b: C, genre: 'corde', couleur: '#8a5f34', label: '4,8 m', decale: [0.6, 0.3] },
        { a: A, b: H, genre: 'corde', couleur: su ? VERT : ROUGE, label: su ? `AH = ${m_(dist(A, H))}` : 'AH = ?', variante: su ? 'fg-aire' : 'fg-diagonale', decale: [0.7, 0] },
      ],
      droits: [equerre(A, B, C), equerre(H, A, C)],
      points: [{ id: 'A', ...A, nom: 'A' }, { id: 'B', ...B, nom: 'B', cote: -1 }, { id: 'C', ...C, nom: 'C' }, { id: 'H', ...H, nom: 'H', genre: 'plot', couleur: ROUGE }],
    };
  }
  const A = m.a;
  const [cb, cc] = [cap(A, B_ARENE), cap(A, C_ARENE)];
  const ok = r.angle === 90;
  return {
    cercles: [{ c: pt(0, 0), r: RAYON, couleur: ok ? VERT : '#ffffff' }],
    segments: [
      { a: B_ARENE, b: C_ARENE, genre: 'corde', couleur: OR, label: 'BC = 10 m', variante: 'fg-aire', decale: [1.6, -0.35] },
      { a: A, b: B_ARENE, genre: 'corde', couleur: ROUGE },
      { a: A, b: C_ARENE, genre: 'corde', couleur: BLEU },
      { a: pt(0, 0), b: A, genre: 'pointille', couleur: '#ffffff', label: `OA = ${m_(Math.hypot(A.x, A.y))}`, decale: [A.x > 0 ? -0.9 : 0.9, -0.5] },
    ],
    droits: ok ? [equerre(A, B_ARENE, C_ARENE)] : [],
    arcs: [{ c: A, r: 0.95, de: cb, a: cc, couleur: ok ? VERT : OR, label: `${fr(r.angle, 1)}°`, variante: ok ? 'fg-aire' : 'fg-diagonale' }],
    points: [{ id: 'B', ...B_ARENE, nom: 'B', cote: -1 }, { id: 'C', ...C_ARENE, nom: 'C' }, { id: 'O', x: 0, y: 0, nom: 'O', genre: 'plot', couleur: OR }, ...eloignes(m).map((p, i) => ({ id: `n${i}`, ...p, genre: 'plot', couleur: VERT })), { id: 'A', ...A, nom: 'A', mobile: true, couleur: ok ? VERT : '#f07b22' }],
  };
}

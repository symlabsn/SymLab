/** Figure de chaque situation des milieux, pour la scène 3D et le plan 2D. */
import { dist, milieu } from '@/lab-engine/models/commun/plan';
import { ZONES, milieuxChamp, milieuxFanion, pointI, pointJ } from '@/lab-engine/models/milieux/modele';
import { fr } from '@/lab-engine/core/atelier';

const m_ = (v) => `${fr(v)} m`;
const [ROUGE, BLEU, VERT, OR] = ['#d2422f', '#1f63c4', '#1f9d4d', '#e0a526'];
const point = (m, id, extra = {}) => ({ id, ...m.pts[id], nom: id, mobile: !!ZONES[m.poste]?.[id], ...(ZONES[m.poste]?.[id] ? { couleur: '#f07b22' } : {}), ...extra });

export function figure(m, r) {
  const { A, B, C, D } = m.pts;
  if (m.poste === 'fanion') {
    const { I, J, K } = milieuxFanion(m);
    const coin = (s, a, b, motif, h) => ({ pts: [m.pts[s], a, b], motif, couleur: { bleu: '#173a86', rouge: '#b3261e', vert: '#14663a', orange: '#d9641a' }[motif], h, rot: { c: milieu(a, b), deg: m.tours.includes(s) ? 180 : 0 }, sommet: s });
    return {
      polygones: [{ pts: [I, J, K], motif: 'orange', couleur: '#d9641a', h: 0.03 }, coin('A', I, J, 'bleu', 0.05), coin('B', K, I, 'rouge', 0.065), coin('C', J, K, 'vert', 0.08)],
      segments: [
        { a: B, b: C, genre: 'pointille', couleur: '#ffffff', label: m_(dist(B, C)), decale: [0, -0.35] },
        { a: A, b: B, genre: 'pointille', couleur: '#ffffff' },
        { a: A, b: C, genre: 'pointille', couleur: '#ffffff' },
        { a: I, b: J, genre: 'craie', couleur: OR, label: m_(dist(I, J)), variante: 'fg-aire' },
        { a: I, b: K, genre: 'craie', couleur: OR },
        { a: J, b: K, genre: 'craie', couleur: OR },
      ],
      points: [point(m, 'A'), point(m, 'B'), point(m, 'C'), ...Object.entries({ I, J, K }).map(([id, p]) => ({ id, ...p, nom: id, genre: 'plot', couleur: VERT }))],
    };
  }
  if (m.poste === 'champ') {
    const q = milieuxChamp(m);
    return {
      polygones: [{ pts: q, couleur: VERT, opacite: 0.45 }],
      segments: [
        ...[[A, B], [B, C], [C, D], [D, A]].map(([a, b]) => ({ a, b, genre: 'corde', couleur: OR })),
        { a: A, b: C, genre: 'pointille', couleur: '#ffffff' },
        ...q.map((p, i) => ({ a: p, b: q[(i + 1) % 4], genre: 'corde', couleur: i % 2 ? ROUGE : BLEU, label: m_(r.cotes[i]), variante: i % 2 ? 'fg-diagonale' : 'fg-mesure' })),
      ],
      points: [...'ABCD'].map((id) => point(m, id)).concat(q.map((p, i) => ({ id: 'IJKL'[i], ...p, genre: 'plot', couleur: VERT }))),
    };
  }
  const [I, J] = [pointI(m), pointJ(m)];
  const [mi, mj] = [m.ti === 0.5, m.tj === 0.5];
  const mur = m.poste === 'charpente';
  return {
    segments: [
      { a: B, b: C, genre: mur ? 'corde' : 'pointille', couleur: mur ? '#8a5f34' : '#ffffff', label: mur ? m_(r.bc) : 'BC = ?', decale: [0, mur ? -0.5 : 0.1] },
      { a: A, b: B, genre: 'corde', couleur: mur ? '#8a5f34' : ROUGE },
      { a: A, b: C, genre: 'corde', couleur: mur ? '#8a5f34' : BLEU },
      { a: I, b: J, genre: 'corde', couleur: r.milieux ? VERT : OR, label: `IJ = ${m_(r.ij)}`, variante: r.milieux ? 'fg-aire' : 'fg-mesure' },
      ...(mi ? [] : [{ a: A, b: I, genre: 'nom', label: m_(r.ai), variante: 'fg-diagonale', decale: [mur ? 0 : -0.6, 0] }, { a: I, b: B, genre: 'nom', label: m_(r.ib), variante: 'fg-diagonale', decale: [mur ? 0 : -0.6, 0] }]),
      ...(mj ? [] : [{ a: A, b: J, genre: 'nom', label: m_(r.aj), decale: [mur ? 0.25 : 0.6, mur ? 0.3 : 0] }, { a: J, b: C, genre: 'nom', label: m_(r.jc), decale: [mur ? 0.3 : 0.6, mur ? 0.3 : 0] }]),
    ],
    marques: [...(mi ? [{ a: A, b: I, n: 1 }, { a: I, b: B, n: 1 }] : []), ...(mj ? [{ a: A, b: J, n: 2 }, { a: J, b: C, n: 2 }] : [])],
    points: [point(m, 'A'), point(m, 'B', { cote: -1 }), point(m, 'C'), { id: 'I', ...I, nom: 'I', mobile: !mur, couleur: mi ? VERT : '#f07b22', cote: -1 }, { id: 'J', ...J, nom: 'J', mobile: true, couleur: mj ? VERT : '#f07b22' }],
  };
}

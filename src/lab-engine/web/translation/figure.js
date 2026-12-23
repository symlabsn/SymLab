/** Figure de chaque situation des translations, pour la scène 3D et le plan 2D. */
import { plus } from '@/lab-engine/models/commun/plan';
import { ARRIVEE, C4, CIBLES, COURANT, DEPARTS, FLECHES, QUAI, TRIANGLE, arrivee, coins, origine, total, vecteur } from '@/lab-engine/models/translation/modele';
import { fr } from '@/lab-engine/core/atelier';

const m_ = (v) => `${fr(v)} m`;
const [ROUGE, BLEU, VERT, OR] = ['#d2422f', '#1f63c4', '#1f9d4d', '#e0a526'];
const mobile = (id, p, nom, extra = {}) => ({ id, ...p, nom, mobile: true, couleur: '#f07b22', ...extra });
const contour = (l, couleur, genre = 'pointille') => l.map((p, i) => ({ a: p, b: l[(i + 1) % l.length], genre, couleur }));

export function figure(m, r) {
  const A = origine(m);
  const v = vecteur(m);
  const pA = { id: 'A', ...A, nom: 'A', genre: 'plot', couleur: ROUGE, cote: -1 };
  const ab = { a: A, b: m.b, genre: 'fleche', couleur: ROUGE, label: `AB = ${m_(r.ab)}`, variante: 'fg-diagonale', ep: 1.1 };
  if (m.poste === 'grue' || m.poste === 'retour') {
    const [de, vers] = [DEPARTS[m.poste], CIBLES[m.poste]];
    return {
      polygones: [{ pts: coins(vers), couleur: r.reussi ? VERT : '#f4d35e', opacite: 0.45 }],
      segments: [...contour(coins(vers), r.reussi ? VERT : '#f4d35e'), ...contour(coins(de), '#ffffff'), ab, ...(m.fait ? [{ a: de, b: arrivee(m), genre: 'fleche', couleur: r.reussi ? VERT : OR, label: m_(r.ab), variante: 'fg-aire' }] : [])],
      points: [pA, mobile('B', m.b, 'B'), { id: 'cible', ...plus(vers, { x: 0, y: -1.9 }), nom: 'place prévue', genre: 'nom' }],
      conteneur: coins(m.fait ? arrivee(m) : de),
    };
  }
  if (m.poste === 'image') {
    const f = Object.entries(TRIANGLE);
    const im = (k) => plus(TRIANGLE[k], v);
    const bon = (k) => m.images[k].x === im(k).x && m.images[k].y === im(k).y;
    return {
      polygones: [{ pts: f.map(([, p]) => p), couleur: BLEU, opacite: 0.55 }, { pts: f.map(([k]) => m.images[k]), couleur: r.images === 3 ? VERT : OR, opacite: 0.5 }, ...f.filter(([k]) => bon(k)).slice(0, 1).map(([k, p]) => ({ pts: [A, m.b, m.images[k], p], couleur: '#ffffff', opacite: 0.16 }))],
      segments: [ab, ...f.map(([k, p]) => ({ a: p, b: m.images[k], genre: 'fleche', couleur: bon(k) ? VERT : '#ffffff', ep: 0.7 })), ...f.filter(([k]) => bon(k)).slice(0, 1).flatMap(([k, p]) => [{ a: A, b: p, genre: 'pointille', couleur: '#ffffff' }, { a: m.b, b: m.images[k], genre: 'pointille', couleur: '#ffffff' }])],
      points: [pA, { id: 'B', ...m.b, nom: 'B', genre: 'plot', couleur: ROUGE }, ...f.map(([k, p]) => ({ id: k, ...p, nom: k, genre: 'plot', couleur: BLEU, cote: -1 })), ...f.map(([k]) => mobile(`${k}′`, m.images[k], `${k}′`, bon(k) ? { couleur: VERT } : {}))],
    };
  }
  if (m.poste === 'chasles') {
    const relais = r.ab === r.bc && m.resolues.includes('relais');
    return {
      segments: [{ a: A, b: ARRIVEE, genre: 'fleche', couleur: VERT, label: `AC = ${m_(r.ac)}`, variante: 'fg-aire', ep: 1.1, decale: [0, -0.9] }, { ...ab }, { a: m.b, b: ARRIVEE, genre: 'fleche', couleur: BLEU, label: `BC = ${m_(r.bc)}`, ep: 1.1 }],
      marques: relais ? [{ a: A, b: m.b, n: 2, couleur: '#ffffff' }, { a: m.b, b: ARRIVEE, n: 2, couleur: '#ffffff' }] : [],
      points: [pA, ...m.releves.map((p, i) => ({ id: `n${i}`, ...p, genre: 'plot', couleur: OR })), mobile('B', m.b, 'B'), { id: 'C', ...ARRIVEE, nom: 'C', genre: 'plot', couleur: BLEU }],
    };
  }
  if (m.poste === 'egaux')
    return {
      segments: [ab, ...FLECHES.map(([o, w], i) => ({ a: o, b: plus(o, w), genre: 'fleche', couleur: m.choix.includes(i) ? (m.verdict?.juste ? VERT : OR) : BLEU, ep: 1.1 }))],
      points: [pA, { id: 'B', ...m.b, nom: 'B', genre: 'nom' }, ...FLECHES.map(([o], i) => ({ id: String(i), ...o, nom: `n° ${i + 1}`, genre: 'plot', clic: true, couleur: m.choix.includes(i) ? OR : BLEU, variante: m.choix.includes(i) ? 'fg-aire' : 'fg-mesure', cote: -1 }))],
    };
  if (m.poste === 'courant') {
    const C = plus(A, COURANT);
    const D = plus(A, total(m));
    return {
      segments: [
        { ...ab, label: `moteur : ${m_(r.ab)}` },
        { a: A, b: C, genre: 'fleche', couleur: BLEU, label: `courant : ${m_(r.bc)}`, decale: [-0.6, 0] },
        { a: m.b, b: D, genre: 'pointille', couleur: '#ffffff' },
        { a: C, b: D, genre: 'pointille', couleur: '#ffffff' },
        { a: A, b: D, genre: 'fleche', couleur: r.reussi ? VERT : OR, ep: 0.9 },
      ],
      points: [pA, mobile('B', m.b, 'B'), { id: 'C', ...C, nom: 'C', genre: 'plot', couleur: BLEU, cote: -1 }, { id: 'D', ...D, nom: 'D', genre: 'plot', couleur: r.reussi ? VERT : OR }, { id: 'quai', ...plus(QUAI, { x: 0, y: 1.2 }), nom: 'quai', genre: 'nom' }],
      quai: QUAI,
      pirogue: m.fait ? D : A,
    };
  }
  const ok = m.verdict?.juste;
  return {
    polygones: [{ pts: [A, m.b, C4, m.d], couleur: ok ? VERT : '#ffffff', opacite: ok ? 0.4 : 0.14 }],
    segments: [ab, { a: m.d, b: C4, genre: 'fleche', couleur: ok ? VERT : OR, label: 'DC', variante: 'fg-aire' }, { a: A, b: m.d, genre: 'pointille', couleur: '#ffffff' }, { a: m.b, b: C4, genre: 'pointille', couleur: '#ffffff' }],
    points: [pA, { id: 'B', ...m.b, nom: 'B', genre: 'plot', couleur: ROUGE }, { id: 'C', ...C4, nom: 'C', genre: 'plot', couleur: BLEU }, mobile('D', m.d, 'D', ok ? { couleur: VERT } : {})],
  };
}

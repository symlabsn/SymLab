// Habitants sculptés (adultes et enfants d'un quartier sénégalais) : tête modelée (front, pommettes,
// nez, lèvres, oreilles, paupières ; les yeux sont posés sur le site), mains, pieds en sandales, vêtements à plis. Une seule fonction
// `personne()` règle les proportions et la tenue ; femme.js, homme.js et enfant.js en tirent chacun
// un modèle. Debout, bras le long du corps, tête vers +x, sol à y = 0. Mètres. Les tissus et la peau
// sont cuits en blanc : le site les teinte (couleurs, motif du tissu).
import { cone, ellipsoide, plan, tube } from './sdf.js';
import { lisse, perlin3 } from '../bruit.js';

/** Zones de couleur, dans l'ordre du code cuit dans le fichier. */
export const ZONES = ['peau', 'tissu', 'tissu2', 'cheveux', 'cuir', 'levre'];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];

/** Articulations (positions de repos) pour une taille H et une tête plus ou moins grosse. */
export function articulationsPersonne({ H, tete = 1, enfant = false }) {
  const e = enfant ? 0.86 : 1;
  const a = {
    bassin: [0, 0.54 * H, 0],
    torse: [0, 0.635 * H, 0],
    cou: [-0.008, 0.845 * H, 0],
    tete: [0.004, 0.873 * H - (tete - 1) * 0.02 * H, 0],
  };
  for (const [s, c] of COTES) {
    a[`bras${c}`] = [-0.006, 0.8 * H, 0.103 * H * e * s];
    a[`avb${c}`] = [-0.012, 0.632 * H, 0.13 * H * e * s];
    a[`main${c}`] = [0.018, 0.488 * H, 0.143 * H * e * s];
    a[`cuisse${c}`] = [0, 0.515 * H, 0.05 * H * s];
    a[`jambe${c}`] = [0.006, 0.283 * H, 0.054 * H * s];
    a[`pied${c}`] = [-0.008, 0.045 * H, 0.056 * H * s];
  }
  a.jupe = [0, 0.515 * H, 0];
  a.jupe2 = [0.006, 0.283 * H, 0];
  return a;
}
export const PARENTS = { jupe: 'bassin', jupe2: 'jupe', torse: 'bassin', cou: 'torse', tete: 'cou', brasG: 'torse', brasD: 'torse', avbG: 'brasG', avbD: 'brasD', mainG: 'avbG', mainD: 'avbD', cuisseG: 'bassin', cuisseD: 'bassin', jambeG: 'cuisseG', jambeD: 'cuisseD', piedG: 'jambeG', piedD: 'jambeD' };

/**
 * Étoffe qui tombe : manchon elliptique de y0 (haut) à y1 (bas), rayons r0 → r1, plis verticaux de
 * plus en plus marqués vers le bas. `os(y)` n'est pas possible forme par forme : on la découpe.
 */
function etoffe({ y0, y1, r0, r1, plat = 0.72, plis = 9, amp = 0.012, phase = 0, x0 = 0, ...meta }) {
  const m = Math.max(r0, r1) + amp;
  return {
    ...meta,
    type: 'etoffe',
    boite: [x0 - m, y1, -m, x0 + m, y0, m],
    d(x, y, z) {
      const u = (y0 - y) / (y0 - y1);
      const t = Math.min(1, Math.max(0, u));
      const px = (x - x0) / plat;
      const th = Math.atan2(z, px);
      const r = r0 + (r1 - r0) * t + amp * t * (0.65 * Math.sin(plis * th + phase + 1.4 * t) + 0.35 * Math.sin((plis * 2 + 1) * th + 2 * phase));
      const q = (Math.hypot(px, z) - r) * plat;
      return Math.max(q, y - y0, y1 - y);
    },
  };
}

function teteEtCou({ A, h, coiffe }) {
  const [tx, ty] = A.tete;
  // Repère de la tête : centre du crâne, demi-hauteur h.
  const p = (x, y, z) => [tx + x * h, ty + 0.62 * h + y * h, z * h];
  const r = (x, y, z) => [x * h, y * h, z * h];
  const t = (e) => ({ os: 'tete', matiere: 'peau', ...e });
  const formes = [
    ellipsoide(p(-0.1, 0.2, 0), r(0.8, 0.76, 0.62), t({ k: 0.03 })),
    ellipsoide(p(0.16, -0.22, 0), r(0.52, 0.66, 0.5), t({ k: 0.03 })),
    // Menton, mâchoire, pommettes, arcades.
    ellipsoide(p(0.42, -0.79, 0), r(0.21, 0.17, 0.22), t({ k: 0.022 })),
    COTES.map(([s]) => [
      cone(p(-0.12, -0.5, 0.42 * s), p(0.36, -0.76, 0.14 * s), 0.13 * h, 0.12 * h, t({ k: 0.03 })),
      ellipsoide(p(0.45, -0.19, 0.31 * s), r(0.19, 0.16, 0.18), t({ k: 0.02 })),
      ellipsoide(p(0.36, -0.44, 0.27 * s), r(0.24, 0.24, 0.19), t({ k: 0.025 })),
      ellipsoide(p(0.57, 0.14, 0.24 * s), r(0.095, 0.05, 0.19), t({ k: 0.014 })),
      // Orbite, globe de l'œil, paupière.
      ellipsoide(p(0.72, -0.01, 0.25 * s), r(0.1, 0.075, 0.125), t({ op: '-', k: 0.012 })),
      ellipsoide(p(0.565, -0.005, 0.245 * s), r(0.095, 0.095, 0.12), t({ k: 0.002 })),
      ellipsoide(p(0.565, 0.065, 0.245 * s), r(0.124, 0.052, 0.14), t({ k: 0.004 })),
      ellipsoide(p(0.565, -0.085, 0.245 * s), r(0.115, 0.04, 0.135), t({ k: 0.005 })),
      // Narines, oreilles.
      ellipsoide(p(0.7, -0.31, 0.1 * s), r(0.085, 0.07, 0.08), t({ k: 0.008 })),
      ellipsoide(p(-0.1, -0.06, 0.6 * s), r(0.13, 0.21, 0.045), t({ rot: [0, 0.35 * s, 0.12], k: 0.008 })),
      ellipsoide(p(-0.07, -0.05, 0.655 * s), r(0.07, 0.13, 0.03), t({ op: '-', k: 0.006 })),
    ]),
    // Nez, lèvres, bouche.
    cone(p(0.64, 0.06, 0), p(0.76, -0.27, 0), 0.055 * h, 0.095 * h, t({ k: 0.014 })),
    ellipsoide(p(0.665, -0.5, 0), r(0.1, 0.06, 0.2), t({ matiere: 'levre', k: 0.008 })),
    ellipsoide(p(0.65, -0.605, 0), r(0.1, 0.07, 0.175), t({ matiere: 'levre', k: 0.008 })),
    ellipsoide(p(0.77, -0.55, 0), r(0.07, 0.007, 0.19), t({ op: '-', k: 0.003 })),
    // Cou.
    cone([A.cou[0], A.cou[1] - 0.35 * h, 0], [A.cou[0] + 0.05 * h, ty + 0.25 * h, 0], 0.37 * h, 0.34 * h, { os: 'cou', matiere: 'peau', k: 0.02 }),
  ];
  const c = (e) => ({ os: 'tete', matiere: 'cheveux', ...e });
  if (coiffe === 'foulard') {
    // Foulard noué : calotte enveloppante, rouleau au-dessus du front, nœud derrière.
    formes.push(
      ellipsoide(p(-0.17, 0.32, 0), r(0.86, 0.78, 0.71), c({ matiere: 'tissu2', k: 0.006 })),
      [[-1, 0.02], [0, 0.12], [1, 0.02]].map(([s, dy]) => ellipsoide(p(0.38 - 0.14 * Math.abs(s), 0.52 + dy, 0.34 * s), r(0.24, 0.17, 0.34), c({ matiere: 'tissu2', rot: [0.35 * s, -0.35 * s, 0], k: 0.012 }))),
      ellipsoide(p(-0.95, 0.35, 0.05), r(0.24, 0.27, 0.3), c({ matiere: 'tissu2', k: 0.016 })),
      cone(p(-1.0, 0.2, 0.1), p(-1.0, -0.35, 0.18), 0.12 * h, 0.05 * h, c({ matiere: 'tissu2', aplat: [[1, 0, 0], 0.5], k: 0.012 })),
    );
  } else if (coiffe === 'bonnet') {
    formes.push(ellipsoide(p(-0.13, 0.27, 0), r(0.805, 0.745, 0.645), c({ k: 0.004 })));
    formes.push(ellipsoide(p(-0.1, 0.5, 0), r(0.77, 0.52, 0.64), c({ matiere: 'tissu2', k: 0.003 })));
  } else {
    formes.push(ellipsoide(p(-0.14, 0.27, 0), r(0.82, 0.77, 0.655), c({ k: 0.004 })));
    if (coiffe === 'nattes') for (const [s] of COTES) formes.push(ellipsoide(p(-0.3, 0.86, 0.36 * s), r(0.24, 0.24, 0.24), c({ k: 0.012 })));
  }
  // Le visage reste dégagé : la chevelure s'arrête au-dessus du front (retiré par une coupe du poil).
  return formes;
}

function main(A, s, c, H, e) {
  const [x, y, z] = A[`main${c}`];
  const k = H / 1.7;
  const m = (o) => ({ os: `main${c}`, matiere: 'peau', ...o });
  const f = [ellipsoide([x + 0.012 * k, y - 0.045 * k, z + 0.004 * s], [0.03 * k * e, 0.045 * k, 0.0135 * k], m({ rot: [0.08 * s, 0, 0.16], k: 0.012 }))];
  for (let i = 0; i < 4; i++) {
    const dx = (-0.018 + i * 0.0145) * k;
    f.push(tube([[x + 0.014 * k + dx, y - 0.08 * k, z + 0.003 * s], [x + 0.024 * k + dx * 1.05, y - (0.115 - Math.abs(i - 1.6) * 0.004) * k, z - 0.002 * s], [x + 0.026 * k + dx, y - (0.143 - Math.abs(i - 1.7) * 0.007) * k, z - 0.012 * s]], [0.0092 * k, 0.0082 * k, 0.0066 * k], m({ k: 0.003 })));
  }
  f.push(tube([[x + 0.032 * k, y - 0.03 * k, z - 0.004 * s], [x + 0.052 * k, y - 0.062 * k, z - 0.012 * s], [x + 0.052 * k, y - 0.088 * k, z - 0.016 * s]], [0.0115 * k, 0.0095 * k, 0.007 * k], m({ k: 0.006 })));
  return f;
}

function pied(A, s, c, H) {
  const [x, , z] = A[`pied${c}`];
  const k = H / 1.7;
  const o = (e) => ({ os: `pied${c}`, matiere: 'peau', ...e });
  const f = [
    ellipsoide([x - 0.02 * k, 0.034 * k, z], [0.036 * k, 0.028 * k, 0.03 * k], o({ k: 0.016 })),
    cone([x + 0.01 * k, 0.045 * k, z], [x + 0.125 * k, 0.024 * k, z + 0.006 * s], 0.035 * k, 0.021 * k, o({ aplat: [[0, 1, 0], 0.85], k: 0.016 })),
    ellipsoide([x + 0.115 * k, 0.024 * k, z + 0.004 * s], [0.045 * k, 0.016 * k, 0.04 * k], o({ k: 0.012 })),
  ];
  for (let i = 0; i < 5; i++) f.push(ellipsoide([x + (0.158 - i * 0.008) * k, 0.02 * k, z + (-0.026 + i * 0.0145) * k * s], [(i ? 0.014 : 0.018) * k, 0.0105 * k, (i ? 0.0075 : 0.0105) * k], o({ k: 0.004 })));
  // Sandale : semelle et bride.
  f.push(ellipsoide([x + 0.055 * k, 0.007 * k, z + 0.003 * s], [0.128 * k, 0.012 * k, 0.046 * k], o({ matiere: 'cuir', k: 0.002 })));
  f.push(tube([[x + 0.07 * k, 0.012 * k, z + 0.043 * k], [x + 0.085 * k, 0.045 * k, z + 0.018 * k], [x + 0.085 * k, 0.045 * k, z - 0.018 * k], [x + 0.07 * k, 0.012 * k, z - 0.043 * k]], 0.0075 * k, o({ matiere: 'cuir', k: 0.002 })));
  f.push(plan([0, 0, 0], [0, -1, 0], { op: '&', k: 0.001, os: `pied${c}`, matiere: 'cuir' }));
  return f;
}

export function personne({ nom, H, tete = 1, enfant = false, tenue, coiffe, carrure = 1, triangles, pas }) {
  const A = articulationsPersonne({ H, tete, enfant });
  const k = H / 1.7;
  const e = enfant ? 0.82 : 1;
  const g = carrure;
  const hT = 0.122 * tete * (H / 1.7) * (enfant ? 1.12 : 1);
  const b = (o) => ({ matiere: 'peau', ...o });
  const t1 = (o) => ({ matiere: 'tissu', ...o });
  function formes() {
    const f = [
      teteEtCou({ A, h: hT, coiffe }),
      // Tronc : poitrine, épaules, ventre, bassin (sous le vêtement).
      ellipsoide([-0.006 * k, 0.745 * H, 0], [0.1 * k * g, 0.115 * H, 0.142 * k * g * e], t1({ os: 'torse', k: 0.04 })),
      ellipsoide([0.004 * k, 0.62 * H, 0], [0.088 * k * g, 0.085 * H, 0.118 * k * g * e], t1({ os: 'torse', k: 0.05 })),
      ellipsoide([-0.004 * k, 0.535 * H, 0], [0.1 * k * g, 0.065 * H, 0.138 * k * g * e], t1({ os: 'bassin', k: 0.05 })),
      cone([-0.008, 0.815 * H, -0.075 * H * e], [-0.008, 0.815 * H, 0.075 * H * e], 0.045 * k, 0.045 * k, t1({ os: 'torse', k: 0.05 })),
    ];
    if (tenue === 'pagne') for (const [s] of COTES) f.push(ellipsoide([0.075 * k, 0.735 * H, 0.062 * k * s], [0.05 * k, 0.05 * k, 0.052 * k], t1({ os: 'torse', k: 0.03 })));
    for (const [s, c] of COTES) {
      const [E, C, P] = [A[`bras${c}`], A[`avb${c}`], A[`main${c}`]];
      // Bras nu dessous, manche dessus.
      f.push(cone(E, C, 0.04 * k * e, 0.031 * k * e, b({ os: `bras${c}`, k: 0.02 })));
      f.push(cone([C[0] + 0.002, C[1], C[2]], P, 0.032 * k * e, 0.021 * k * e, b({ os: `avb${c}`, k: 0.012 })));
      f.push(main(A, s, c, H, e));
      const manche = tenue === 'caftan' ? 1 : tenue === 'pagne' ? 0.72 : 0.62;
      const M = (t) => E.map((v, i) => v + (C[i] - v) * t);
      if (tenue === 'caftan') {
        f.push(cone(E, C, 0.062 * k, 0.058 * k, t1({ os: `bras${c}`, k: 0.03 })));
        f.push(cone(C, P.map((v, i) => v + (C[i] - v) * 0.12), 0.058 * k, 0.062 * k, t1({ os: `avb${c}`, k: 0.012 })));
        f.push(ellipsoide([P[0], P[1] + 0.006, P[2]], [0.05 * k, 0.02 * k, 0.05 * k], t1({ os: `avb${c}`, op: '-', k: 0.006 })));
        f.push(cone([C[0], C[1] - 0.06 * k, C[2]], P, 0.03 * k, 0.021 * k, b({ os: `avb${c}`, k: 0.004 })));
      } else {
        f.push(cone(E, M(manche), 0.057 * k * e, (tenue === 'pagne' ? 0.068 : 0.06) * k * e, t1({ os: `bras${c}`, k: 0.025 })));
      }
      const [h, G, K] = [A[`cuisse${c}`], A[`jambe${c}`], A[`pied${c}`]];
      // Sous un boubou, la cuisse est cachée : plus fine, elle ne perce pas l'étoffe.
      f.push(cone(h, G, (tenue === 'caftan' ? 0.042 : 0.072) * k * e, 0.049 * k * e, b({ os: `cuisse${c}`, k: 0.02 })));
      f.push(cone(G, K, 0.047 * k * e, 0.027 * k * e, b({ os: `jambe${c}`, k: 0.012 })));
      f.push(ellipsoide([G[0] - 0.018 * k, 0.215 * H, G[2]], [0.036 * k * e, 0.075 * k, 0.036 * k * e], b({ os: `jambe${c}`, k: 0.02 })));
      f.push(ellipsoide([G[0] + 0.028 * k, G[1], G[2]], [0.022 * k, 0.03 * k, 0.026 * k], b({ os: `jambe${c}`, k: 0.012 })));
      f.push(pied(A, s, c, H));
      if (tenue === 'short') {
        f.push(cone([h[0], h[1], h[2]], [G[0], G[1] + 0.035 * H, G[2] + 0.006 * s], 0.088 * k * e, 0.08 * k * e, t1({ os: `cuisse${c}`, matiere: 'tissu2', k: 0.02 })));
      }
      if (tenue === 'caftan') f.push(cone([h[0], 0.345 * H, h[2]], [K[0] + 0.004, 0.075 * H, K[2]], 0.075 * k, 0.062 * k, t1({ os: `jambe${c}`, matiere: 'tissu2', k: 0.012 })));
    }
    if (tenue === 'pagne') {
      // Haut à basque, pagne long à plis (trois tronçons : bassin, cuisses, jambes).
      f.push(etoffe({ y0: 0.66 * H, y1: 0.505 * H, r0: 0.105 * k * g, r1: 0.182 * k * g, plis: 11, amp: 0.012, matiere: 'tissu', os: 'bassin', k: 0.02 }));
      f.push(etoffe({ y0: 0.54 * H, y1: 0.4 * H, r0: 0.15 * k * g, r1: 0.165 * k * g, plis: 7, amp: 0.004, matiere: 'tissu2', os: 'bassin', k: 0.008 }));
      f.push(etoffe({ y0: 0.42 * H, y1: 0.27 * H, r0: 0.163 * k * g, r1: 0.167 * k * g, plis: 7, amp: 0.007, matiere: 'tissu2', os: 'jupe', k: 0.006 }));
      f.push(etoffe({ y0: 0.29 * H, y1: 0.05 * H, r0: 0.166 * k * g, r1: 0.172 * k * g, plis: 7, amp: 0.017, matiere: 'tissu2', os: 'jupe2', k: 0.006 }));
    }
    if (tenue === 'caftan') {
      f.push(etoffe({ y0: 0.74 * H, y1: 0.43 * H, r0: 0.1 * k * g, r1: 0.148 * k * g, plis: 9, amp: 0.007, matiere: 'tissu', os: 'bassin', k: 0.02 }));
      f.push(etoffe({ y0: 0.45 * H, y1: 0.235 * H, r0: 0.148 * k * g, r1: 0.196 * k * g, plis: 9, amp: 0.016, matiere: 'tissu', os: 'jupe', k: 0.006 }));
    }
    if (tenue === 'short') f.push(etoffe({ y0: 0.74 * H, y1: 0.48 * H, r0: 0.092 * k, r1: 0.172 * k, plat: 0.66, plis: 7, amp: 0.005, matiere: 'tissu', os: 'bassin', k: 0.015 }));
    return f;
  }
  /**
   * La couleur cuite est un code, pas une teinte : R = zone dominante, G = seconde zone (rang dans
   * ZONES × 32), B = part de la seconde. Le site en tire les couleurs de chaque habitant.
   */
  function couleur([x, y, z], mat) {
    const yc = A.tete[1] + 0.62 * hT;
    const w = new Array(ZONES.length).fill(0);
    for (const m of ['peau', 'tissu', 'tissu2', 'cuir', 'levre']) w[ZONES.indexOf(m)] = mat[m] ?? 0;
    // Racine des cheveux : front, tempes et joues restent dégagés.
    const u = (x - A.tete[0]) / hT;
    const h = (y - yc) / hT;
    const poil = Math.max(lisse(0.48, 0.56, h - 0.1 * Math.abs(z / hT)), lisse(0.2, 0.06, u) * lisse(-0.5, -0.36, h + 0.25 * lisse(0.0, -0.4, u))) * (Math.abs(z) > 0.6 * hT && h < 0.2 && u > -0.25 ? 0 : 1);
    w[3] = (mat.cheveux ?? 0) * poil;
    w[0] += (mat.cheveux ?? 0) * (1 - poil);
    const o = [...w.keys()].sort((a, b) => w[b] - w[a]);
    const t = w[o[0]] + w[o[1]] || 1;
    return [(o[0] * 32) / 255, (o[1] * 32) / 255, w[o[1]] / t];
  }
  const os = Object.keys(A);
  return {
    nom,
    articulations: A,
    H,
    pas: pas ?? 5,
    triangles: triangles ?? 14000,
    erreur: 0.004,
    bordsMatieres: 0.02,
    os,
    matieres: ['peau', 'tissu', 'tissu2', 'cheveux', 'cuir', 'levre'],
    occlusion: { pas: 0.02, n: 5, force: 1, etalon: true },
    // Bras et mains ne tirent jamais sur le vêtement des hanches et des jambes, tout proche au repos.
    influences: { douceur: 0.03, douceurMatiere: 0.0016, separer: [os.filter((o) => /^(bras|avb|main)/.test(o)), os.filter((o) => /^(bassin|cuisse|jambe|pied|jupe)/.test(o))] },
    formes,
    couleur,
    /** Yeux : centre (côté gauche) et rayon, dans le repère du corps. */
    yeux: { centre: [A.tete[0] + 0.553 * hT, A.tete[1] + 0.612 * hT, 0.245 * hT], rayon: 0.112 * hT },
  };
}

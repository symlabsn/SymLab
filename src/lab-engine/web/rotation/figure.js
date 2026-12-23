/** Figure de chaque situation sur la place ronde : points, cordes, arcs et motifs peints. */
import { fr } from '@/lab-engine/core/atelier';
import { cap, milieu, normale, pt, unite } from '@/lab-engine/models/commun/plan';
import { CONSIGNES, DEPART_M, O, OM, PERDU, PERDU_IMAGES, RAYON, estPolygone, estRosace, pointsReport, polaire, sommets, surCercle } from '@/lab-engine/models/rotation/modele';

const [ROUGE, BLEU, VERT, OR, BLANC] = ['#d2422f', '#1f63c4', '#1f9d4d', '#e0a526', '#ffffff'];
const m_ = (v) => `${fr(v)} m`;
const plot = (id, p, nom, couleur = BLEU, extra = {}) => ({ id, ...p, nom, genre: 'plot', couleur, ...extra });
const mobile = (id, p, nom, extra = {}) => ({ id, ...p, nom, mobile: true, couleur: '#f07b22', ...extra });
const trait = (a, b, couleur, extra = {}) => ({ a, b, genre: 'craie', couleur, ...extra });
const centre = plot('O', O, 'O', ROUGE, { cote: -1 });
const arcEntre = (de, a, r, couleur, label, extra = {}) => ({ c: O, r, de, a, couleur, label, ...extra });
const TEINTES = ['#1f63c4', '#d2622f', '#1f9d4d'];

/** motifs : poissons peints { deg, r, teinte } ; bras : direction du bras tournant, ou null. */
export function figure(m, r) {
  const ok = m.verdict?.juste;
  if (m.poste === 'image') {
    const c = CONSIGNES[m.consigne];
    const s = Math.sign(c);
    const [M, P] = [polaire(OM, DEPART_M), polaire(m.mp.r, m.mp.deg)];
    const de = s > 0 ? DEPART_M : m.mp.deg;
    return {
      motifs: [{ deg: DEPART_M, r: OM, teinte: TEINTES[0] }, ...(ok ? [{ deg: DEPART_M + c, r: OM, teinte: TEINTES[1] }] : [])],
      bras: ok ? DEPART_M + c : DEPART_M,
      segments: [trait(O, M, BLEU, { label: `OM = ${m_(OM)}`, decale: [0.35, -0.45] }), trait(O, P, ok ? VERT : OR, { label: `OM′ = ${m_(m.mp.r)}`, variante: 'fg-aire', decale: [-0.75, 0.35] })],
      arcs: r.angle > 0 ? [arcEntre(de, de + r.angle, 0.95, ROUGE, `${fr(r.angle)}°`)] : [],
      points: [centre, plot('M', M, 'M', BLEU), mobile('M′', P, 'M′', ok ? { couleur: VERT } : {})],
    };
  }
  if (estRosace(m.poste)) {
    const der = (m.k - 1) * m.alpha;
    return {
      motifs: Array.from({ length: m.k }, (_, i) => ({ deg: i * m.alpha, r: OM, teinte: m.verdict && !ok && i === m.k - 1 ? '#8b1d1d' : TEINTES[i % (m.k % 2 && m.k % 3 === 0 ? 3 : 2)] })),
      bras: der,
      segments: [trait(O, surCercle(0), BLANC), ...(m.k > 1 ? [trait(O, surCercle(m.alpha), BLANC)] : [])],
      arcs: m.k > 1 ? [arcEntre(0, m.alpha, 1.05, ROUGE, `${m.alpha}°`)] : [],
      points: [centre],
    };
  }
  if (estPolygone(m.poste)) {
    const s = sommets(m.n);
    const [d0, d1] = [90, 90 + 360 / m.n];
    const vus = m.poste === 'polygone' && ok;
    const [p, q] = [s[m.n - 1], s[1]];
    return {
      motifs: [],
      bras: null,
      polygones: [{ pts: s, couleur: ok ? VERT : BLEU, opacite: 0.28 }],
      segments: [...s.map((x, i) => ({ a: x, b: s[(i + 1) % m.n], genre: 'corde', couleur: OR, ep: 1.1 })), trait(O, s[0], BLANC), trait(O, s[1], BLANC)],
      arcs: [arcEntre(d0, d1, 1, ROUGE, vus ? `${fr(r.centre)}°` : '?'), { c: s[0], r: 0.8, de: cap(s[0], q), a: cap(s[0], p), couleur: VERT, label: m.poste === 'angle140' ? (ok ? '140°' : '?') : vus ? `${fr(r.interieur)}°` : '?', variante: 'fg-aire' }],
      points: [centre, ...s.map((x, i) => plot(`s${i}`, x, '', BLEU))],
    };
  }
  if (m.poste === 'compas') {
    const l = pointsReport(m);
    const der = l[l.length - 1];
    return {
      motifs: [],
      bras: null,
      polygones: ok ? [{ pts: l.slice(0, -1), couleur: VERT, opacite: 0.3 }] : [],
      segments: [trait(O, l[0], BLEU, { label: `OA = ${m_(RAYON)}` }), ...l.slice(1).map((p, i) => ({ a: l[i], b: p, genre: 'corde', couleur: ok ? VERT : OR, ep: 1.1, label: i === 0 ? m_(m.corde) : undefined, variante: 'fg-aire' })), ...(l.length > 1 ? [{ a: O, b: der, genre: 'pointille', couleur: BLANC }] : [])],
      cercles: [{ c: der, r: 0.16, couleur: ROUGE }],
      points: [centre, plot('A', l[0], 'A', BLEU), ...l.slice(1).map((p, i) => plot(`r${i}`, p, ok && i === l.length - 2 ? '' : `${i + 1}`, OR))],
    };
  }
  if (m.poste === 'arc') {
    const B = surCercle(m.arc);
    return {
      motifs: [],
      bras: m.arc,
      guirlande: m.arc,
      segments: [trait(O, surCercle(0), BLEU, { label: `R = ${m_(RAYON)}` }), trait(O, B, BLEU)],
      arcs: [arcEntre(0, m.arc, 1, ROUGE, `${m.arc}°`), arcEntre(0, m.arc, RAYON, ok ? VERT : OR, ok ? `ℓ ≈ ${m_(r.arc)}` : 'ℓ = ?', { variante: 'fg-aire', decale: [-0.75, 0.35] })],
      points: [centre, plot('A', surCercle(0), 'A', BLEU), mobile('B', B, 'B')],
    };
  }
  const [A, B, C, D] = [PERDU.a, PERDU.b, ...PERDU_IMAGES];
  const med = (p, q) => {
    const [i, n] = [milieu(p, q), normale(unite(p, q))];
    return trait(pt(i.x - 7 * n.x, i.y - 7 * n.y), pt(i.x + 7 * n.x, i.y + 7 * n.y), VERT);
  };
  return {
    motifs: [],
    bras: null,
    segments: [
      { a: A, b: B, genre: 'corde', couleur: BLEU },
      { a: C, b: D, genre: 'corde', couleur: OR },
      ...[[A, 0], [C, 1], [B, 2], [D, 3]].map(([p, i]) => ({ a: m.o, b: p, genre: 'pointille', couleur: i < 2 ? ROUGE : BLANC, label: m_(r.rayons[i]), variante: i < 2 ? 'fg-diagonale' : 'fg-mesure' })),
      ...(ok ? [med(A, C), med(B, D)] : []),
    ],
    arcs: [],
    points: [plot('A', A, 'A', BLEU), plot('B', B, 'B', BLEU, { cote: -1 }), plot('A′', C, 'A′', OR), plot('B′', D, 'B′', OR), mobile('O', m.o, 'O', ok ? { couleur: VERT } : {})],
  };
}
/** Contour du poisson, tourné vers l'extérieur (axe x), en mètres. */
export const POISSON = [[0.78, 0], [0.62, 0.17], [0.36, 0.31], [0.05, 0.35], [-0.22, 0.27], [-0.44, 0.1], [-0.74, 0.34], [-0.66, 0], [-0.74, -0.34], [-0.44, -0.1], [-0.2, -0.24], [0.08, -0.3], [0.36, -0.26], [0.62, -0.14]];

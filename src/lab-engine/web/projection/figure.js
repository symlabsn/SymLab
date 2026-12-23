/** Figure de chaque situation de projection, dans le plan vertical du chantier. */
import { fr } from '@/lab-engine/core/atelier';
import { pt } from '@/lab-engine/models/commun/plan';
import { MUR, PENTE_MATIN, RAMPE, bouts, centre, lanterne, ombreDe, pointH, sousLampe, surMur, surRampe } from '@/lab-engine/models/projection/modele';

const [ROUGE, BLEU, VERT, OR, BLANC] = ['#d2422f', '#1f63c4', '#1f9d4d', '#e0a526', '#ffffff'];
const m_ = (v) => `${fr(v)} m`;
const mobile = (id, p, nom, extra = {}) => ({ id, ...p, nom, mobile: true, genre: 'plot', couleur: '#f07b22', ...extra });
const plot = (id, p, nom, couleur, extra = {}) => ({ id, ...p, nom, genre: 'plot', couleur, ...extra });
const pointille = (a, b, couleur = BLEU) => ({ a, b, genre: 'pointille', couleur });
const [EST, HAUT] = [pt(1, 0), pt(0, 1)];
const pied = (en, u = EST) => ({ en, u, v: HAUT, couleur: ROUGE });

export function figure(m, r) {
  if (m.poste === 'point') {
    const H = pointH(m);
    const n = pt(-RAMPE.u.y, RAMPE.u.x);
    return {
      segments: [
        { a: surRampe(0), b: surRampe(RAMPE.l), genre: 'corde', couleur: OR, h: 0.02 },
        { a: m.m, b: H, genre: 'corde', couleur: r.droit ? VERT : ROUGE, label: `MH = ${m_(r.mh)}`, variante: 'fg-diagonale' },
        pointille(m.m, sousLampe(m), '#64748b'),
      ],
      droits: r.droit ? [{ en: H, u: RAMPE.u, v: n, couleur: VERT }] : [],
      points: [mobile('M', m.m, 'M'), mobile('H', H, r.droit ? 'H, angle droit' : `H, ${fr(r.angle)}°`, r.droit ? { couleur: VERT } : {}), { id: 'P', ...sousLampe(m), nom: 'fil à plomb', genre: 'nom', y: sousLampe(m).y - 0.75 }, { id: 'd', ...surRampe(RAMPE.l - 0.7), nom: '(d)', genre: 'nom' }],
    };
  }
  const [A, B] = bouts(m);
  if (surMur(m)) {
    const c = m.poste === 'repere' ? centre(m) : MUR.symetrique.m;
    const vu = m.poste === 'symetrique' || m.verdict?.juste;
    const proj = (p, couleur) => [pointille(p, pt(p.x, 0), couleur), pointille(p, pt(0, p.y), couleur)];
    return {
      segments: [{ a: A, b: B, genre: 'corde', couleur: ROUGE, h: 0.05 }, ...proj(A, ROUGE), ...proj(B, BLEU), ...(vu ? proj(c, VERT) : [])],
      points: [
        plot('A', A, `A(${fr(A.x)} ; ${fr(A.y)})`, ROUGE),
        m.poste === 'symetrique' ? mobile('B', B, `B(${fr(B.x)} ; ${fr(B.y)})`, m.verdict?.juste ? { couleur: VERT } : {}) : plot('B', B, `B(${fr(B.x)} ; ${fr(B.y)})`, BLEU),
        plot('M', c, vu ? `M(${fr(c.x)} ; ${fr(c.y)})` : 'M(? ; ?)', VERT, { variante: 'fg-aire' }),
      ],
      marques: vu && m.verdict?.juste ? [{ a: A, b: c, n: 2 }, { a: c, b: B, n: 2 }] : [],
    };
  }
  const midi = m.heure === 'midi';
  const [oa, ob] = [ombreDe(A, m.heure), ombreDe(B, m.heure)];
  const cherche = m.poste === 'milieu' || m.poste === 'quart';
  const L = lanterne(m);
  const juste = cherche && midi && Math.abs(m.i - L.x) < 1e-6;
  const q = m.poste === 'quart' ? 'L' : 'I';
  const P = pt(m.i, 0);
  return {
    segments: [
      pointille(A, oa),
      pointille(B, ob),
      ...(Math.abs(oa.x - ob.x) > 1e-6 ? [{ a: oa, b: ob, genre: 'corde', couleur: BLEU, h: 0, ep: 0.6, label: cherche ? undefined : `A′B′ = ${m_(r.ombre)}`, variante: 'fg-mesure', decale: [0, -0.75] }] : []),
      ...(cherche ? [pointille(P, pt(P.x - (midi ? 0 : PENTE_MATIN * L.y), L.y), juste ? VERT : OR), { a: oa, b: P, genre: 'nom', label: m_(r.ai), decale: [0, -0.75] }, { a: P, b: ob, genre: 'nom', label: m_(r.ib), decale: [0, -0.75] }] : []),
    ],
    droits: midi ? [pied(oa), ...(Math.abs(oa.x - ob.x) > 0.5 ? [pied(ob, pt(-1, 0))] : [])] : [],
    marques: juste && m.poste === 'milieu' ? [{ a: oa, b: P, n: 2 }, { a: P, b: ob, n: 2 }, { a: A, b: L, n: 1, couleur: BLANC }, { a: L, b: B, n: 1, couleur: BLANC }] : [],
    points: [
      mobile('A', A, 'A'),
      mobile('B', B, 'B'),
      plot('A′', oa, Math.abs(oa.x - ob.x) < 0.3 ? 'A′ et B′' : 'A′', BLEU),
      ...(Math.abs(oa.x - ob.x) < 0.3 ? [] : [plot('B′', ob, 'B′', BLEU)]),
      ...(cherche ? [mobile(`${q}′`, P, `${q}′`, juste ? { couleur: VERT } : {})] : []),
      ...(m.poste === 'milieu' || juste ? [plot(q, L, q, juste ? VERT : BLANC, { variante: 'fg-aire' })] : []),
    ],
    perche: [A, B, `AB = ${m_(r.ab)}`],
  };
}

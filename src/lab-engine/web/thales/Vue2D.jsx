'use client';
// Figure plane de la situation : triangles emboîtés (ombre) ou croisés (fleuve, étal).
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { ETAL, JALON, LARGEUR, OBJETS, etal, fleuve, ombre } from '@/lab-engine/models/thales/modele';

const VERT = '#1f8a4d';
const ROUGE = '#d2622f';
/** Points en unités du modèle (y vers le haut), traits et textes à dessiner. */
function figure(m, r) {
  if (m.mode === 'ombre') {
    const o = ombre(m);
    const su = m.resolues.includes(`hauteur:${m.objet}`);
    const xM = o.OM;
    return {
      cadre: [-1.5, -2.2, o.OA + 2.4, o.AB + 1.2],
      traits: [[[0, 0], [o.OA, 0], '#33404d'], [[0, 0], [o.OA, o.AB], '#e0a800'], [[o.OA, 0], [o.OA, o.AB], '#1553c1', 3], [[xM, 0], [xM, JALON], '#c8261e', 3], [[xM - o.ombreJalon, 0], [xM, JALON], r.ok ? VERT : ROUGE]],
      textes: [['O', -0.6, -0.2], ['M', xM, -0.7], ['N', xM - 0.4, JALON + 0.25], ['A', o.OA + 0.4, -0.7], ['B', o.OA + 0.5, o.AB], ...(m.metre ? [[`OM = ${fr(o.OM)} m`, Math.max(1.4, xM / 2), -1.3, ROUGE], [`OA = ${fr(o.OA)} m`, o.OA / 2 + 1, -2, '#1553c1']] : []), [`MN = 1,5 m`, xM - 1.2, 0.75, '#c8261e'], [su ? `AB = ${fr(OBJETS[m.objet].h)} m` : 'AB = ?', o.OA + 1.2, o.AB / 2, '#1553c1']],
    };
  }
  if (m.mode === 'fleuve') {
    const f = fleuve(m);
    const v = (LARGEUR * m.od) / m.de;
    const su = m.resolues.some((k) => k.startsWith('largeur:'));
    return {
      cadre: [-m.od - 5, -m.de - 3, Math.max(m.ob + 5, Math.min(v, 26) + 2), LARGEUR + 2.5],
      eau: [0.4, LARGEUR - 0.4],
      traits: [[[-m.od, 0], [m.ob, 0], '#33404d'], [[m.ob, 0], [m.ob, LARGEUR], '#1553c1', 3], [[-m.od, 0], [-m.od, -m.de], '#c8261e', 3], [[-m.od, -m.de], [v, LARGEUR], f.aligne ? VERT : ROUGE]],
      textes: [['O', 0.6, 1], ['B', m.ob + 1, -0.4], ['A', m.ob + 1.1, LARGEUR], ['D', -m.od - 1.1, 0], ['E', -m.od - 1.1, -m.de], [`OB = ${m.ob} m`, m.ob / 2, -1.7, '#33404d'], [`DE = ${fr(m.de)} m`, -m.od + 2.8, -m.de / 2 - 1.4, '#c8261e'], [`OD = ${m.od} m`, -m.od / 2, 1.4, '#33404d'], [su ? 'AB = 24 m' : 'AB = ?', m.ob - 3, LARGEUR / 2, '#1553c1']],
    };
  }
  const e = etal(m);
  const c = [-60, e.B[1] - 14, 60, Math.max(e.A[1], e.C[1]) + 16];
  return {
    cadre: c,
    traits: [[e.A, e.B, '#8a5a2b', 4], [e.C, e.E, '#8a5a2b', 4], [[-54, e.B[1]], [54, e.B[1]], '#1553c1'], [e.A, e.C, r.ok ? VERT : ROUGE, 4]],
    textes: [['A', e.A[0] + 6, e.A[1] + 4], ['C', e.C[0] - 6, e.C[1] + 4], ['B', e.B[0] - 6, e.B[1] - 8], ['E', e.E[0] + 6, e.E[1] - 8], ['O', 0, 8], [`${ETAL.OB}`, e.B[0] / 2 - 9, e.B[1] / 2, '#33404d'], [`${ETAL.OE}`, e.E[0] / 2 + 9, e.E[1] / 2, '#33404d'], [`${ETAL.OA}`, e.A[0] / 2 + 9, e.A[1] / 2, '#33404d'], [`${m.oc}`, e.C[0] / 2 - 9, e.C[1] / 2, ROUGE]],
  };
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const f = figure(m, r);
  const [x0, y0, x1, y1] = f.cadre;
  const [w, h] = [x1 - x0, y1 - y0];
  const u = Math.max(w, h) / 100;
  return (
    <div className="fg2">
      <svg viewBox={`${x0} ${-y1} ${w} ${h + 9 * u}`} className="gf-feuille" role="img" aria-label={r.message}>
        <rect x={x0} y={-y1} width={w} height={h + 9 * u} fill="#fdfcf6" />
        {f.eau && <rect x={x0} y={-f.eau[1]} width={w} height={f.eau[1] - f.eau[0]} fill="#cfe6f1" />}
        {f.traits.map(([a, b, c, e = 2], i) => (
          <line key={i} x1={a[0]} y1={-a[1]} x2={b[0]} y2={-b[1]} stroke={c} strokeWidth={e * 0.32 * u} strokeLinecap="round" />
        ))}
        {f.textes.map(([t, x, y, c = '#12233f'], i) => (
          <text key={i} x={x} y={-y} fontSize={4 * u} fontWeight="800" fill={c} textAnchor="middle" dominantBaseline="middle">{t}</text>
        ))}
        <text x={x0 + w / 2} y={h - y1 + 5 * u} fontSize={3.4 * u} fontWeight="700" fill={r.ok ? VERT : '#0a2257'} textAnchor="middle">{r.message}</text>
      </svg>
    </div>
  );
}

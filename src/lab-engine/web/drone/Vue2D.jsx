'use client';
// Le terrain vu de dessus sur un quadrillage : on touche une case pour préparer le déplacement.
import { useStore } from 'zustand';
import { BALISES, TERRAIN, VENTS, base, cible, passages, plus, position, somme } from '@/lab-engine/models/drone/modele';
import { COULEURS, court } from './figure';

const [L, H] = TERRAIN;
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const X = (x) => 20 + x * 26;
  const Y = (y) => 14 + (H - y) * 26;
  const pos = position(m);
  const p = passages(m);
  const c = cible(m);
  const depuis = m.mode === 'trajet' ? pos : m.depart;
  const prepare = m.mode !== 'multiple' && (m.mode === 'trajet' ? m.etapes.length < 4 : !m.vole);
  const fleche = (a, u, couleur, cle, o = {}) => {
    const n = Math.hypot(...u);
    if (!n) return null;
    const [x1, y1] = [X(a[0]) + (o.dx ?? 0), Y(a[1]) + (o.dy ?? 0)];
    const [x2, y2] = [x1 + u[0] * 26, y1 - u[1] * 26];
    const [ux, uy] = [(u[0] / n) * 9, (-u[1] / n) * 9];
    return (
      <g key={cle} stroke={couleur} fill={couleur}>
        <path d={`M${x1} ${y1}L${x2 - ux * 0.8} ${y2 - uy * 0.8}`} strokeWidth={o.w ?? 3} strokeDasharray={o.tirets} fill="none" />
        <path d={`M${x2} ${y2}L${x2 - ux - uy * 0.55} ${y2 - uy + ux * 0.55}L${x2 - ux + uy * 0.55} ${y2 - uy - ux * 0.55}Z`} stroke="none" />
      </g>
    );
  };
  const vent = m.mode === 'vent' ? VENTS[m.scenario].vent : null;
  const u0 = m.mode === 'multiple' ? base(m) : null;
  const point = (nom, q, f, k = nom) => (
    <g key={k}>
      <circle cx={X(q[0])} cy={Y(q[1])} r="5" fill={f} />
      <text x={X(q[0]) - 11} y={Y(q[1]) + 16} fontSize="13" fontWeight="800" fill={f}>{nom}</text>
    </g>
  );
  return (
    <div className="fg2">
      <svg
        viewBox="0 0 404 318"
        className="gf-feuille"
        role="img"
        aria-label={r.message}
        onClick={(e) => {
          if (!prepare) return;
          const b = e.currentTarget.getBoundingClientRect();
          const k = Math.min(b.width / 404, b.height / 318);
          const x = (e.clientX - b.left - (b.width - 404 * k) / 2) / k;
          const y = (e.clientY - b.top - (b.height - 318 * k) / 2) / k;
          actions.preparer([Math.round((x - 20) / 26) - depuis[0], H - Math.round((y - 14) / 26) - depuis[1]]);
        }}
      >
        <rect width="404" height="318" fill="#fdfcf6" />
        <path d={`${Array.from({ length: L + 1 }, (_, i) => `M${X(i)} ${Y(0)}V${Y(H)}`).join('')}${Array.from({ length: H + 1 }, (_, j) => `M${X(0)} ${Y(j)}H${X(L)}`).join('')}`} stroke="#c9d6e6" />
        {m.mode === 'trajet' && m.etapes.map((e, i) => fleche(p[i], e, COULEURS[i], i))}
        {m.echange && [fleche(m.depart, m.etapes[1], COULEURS[1], 'x0', { tirets: '6 5', w: 2 }), fleche(plus(m.depart, m.etapes[1]), m.etapes[0], COULEURS[0], 'x1', { tirets: '6 5', w: 2 })]}
        {(m.direct || m.echange) && fleche(m.depart, somme(m), '#1f9a55', 's', { w: 4 })}
        {vent && m.vole && [fleche(m.depart, m.u, COULEURS[0], 'u'), fleche(plus(m.depart, m.u), vent, '#22b8d6', 'v'), fleche(m.depart, r.total, '#1f9a55', 't', { w: 4 })]}
        {vent && fleche([0.4, 9], vent, '#22b8d6', 'vent')}
        {u0 && fleche(m.depart, u0, COULEURS[0], 'u0')}
        {u0 && m.vole && fleche(m.depart, [u0[0] * m.k, u0[1] * m.k], COULEURS[1], 'k', { dx: 5, dy: 5 })}
        {prepare && fleche(depuis, m.u, '#12233f', 'prep', { tirets: '4 4', w: 2 })}
        {point('A', m.depart, '#1553c1')}
        {m.mode === 'trajet' && BALISES.map((b) => point(b.nom, b.p, '#d9483b'))}
        {c && point('C', c, '#d9483b')}
        {u0 && point('B', plus(m.depart, u0), '#1553c1')}
        <circle cx={X(pos[0])} cy={Y(pos[1])} r="9" fill="none" stroke="#12233f" strokeWidth="2.5" />
        <text x="202" y="308" fontSize="13" fontWeight="700" textAnchor="middle" fill="#0a2257">{prepare ? `déplacement préparé : ${court(m.u)}` : `résultat : ${court(r.total)}`}</text>
      </svg>
    </div>
  );
}

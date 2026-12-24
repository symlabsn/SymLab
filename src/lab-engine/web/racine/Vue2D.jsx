'use client';
// Le potager vu de dessus. Le coin du carré se tire, au doigt ou au clavier.
import { useStore } from 'zustand';
import Plan2D from '../commun/Plan2D';
import { etendue, figure } from './figure';

const TEINTES = ['#7fae46', '#a7c65b'];
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (m.poste === 'gazon') {
    const k = m.coupe;
    const T = ['M0 0L1 0L0 -1Z', 'M1 -1L0 -1L1 0Z'];
    const carre = [[0, 0], [1.7, 0]];
    return (
      <div className="fg2">
        <svg viewBox="-0.4 -1.9 3.5 2.6" className="gf-feuille" role="img" aria-label="Deux carrés de gazon de 1 mètre carré et leur assemblage">
          <rect x="-0.4" y="-1.9" width="3.5" height="2.6" fill="#f7ecd2" />
          {k < 2
            ? carre.map(([x], i) => T.map((d, j) => <path key={`${i}${j}`} d={d} transform={`translate(${x + (k ? (j ? 0.08 : -0.08) : 0)} ${k ? (j ? -0.08 : 0.08) : 0})`} fill={TEINTES[i]} stroke="#3f6b22" strokeWidth="0.02" />))
            : [0, 90, 180, 270].map((d, i) => <path key={d} d="M0 0L1 0L0 -1Z" transform={`translate(1.35 -0.6) rotate(${d + 45})`} fill={TEINTES[i % 2]} stroke="#3f6b22" strokeWidth="0.02" />)}
          <text x="1.35" y="0.45" textAnchor="middle" fontSize="0.2" fontWeight="800" fill="#0a2257">
            {k < 2 ? '1 m² + 1 m²' : 'aire 2 m², côté √2 m'}
          </text>
        </svg>
      </div>
    );
  }
  const e = etendue(m, r);
  const fig = figure(m, r);
  const h = m.poste === 'somme' ? Math.max(r.cotes[1], m.grand ? r.coteGrand : 0) : e;
  fig.polygones = [];
  const poly = (x, y, c, couleur) => fig.polygones.push({ pts: [{ x, y }, { x: x + c, y }, { x: x + c, y: y + c }, { x, y: y + c }], couleur, opacite: 0.8 });
  if (m.poste === 'carre') poly(0, 0, r.cote, TEINTES[0]);
  if (m.poste === 'partage') for (let i = 0; i < m.n; i++) for (let j = 0; j < m.n; j++) poly((i * e) / m.n, (j * e) / m.n, e / m.n, TEINTES[(i + j) % 2]);
  if (m.poste === 'somme') poly(0, 0, r.cotes[0], TEINTES[0]), poly(r.cotes[0], 0, r.cotes[1], TEINTES[1]);
  return <Plan2D fig={fig} cadre={[-0.12 * e, -0.16 * e, 1.18 * e, h + 0.16 * e]} label={`Carré de ${m.aire} mètres carrés vu de dessus`} pas={m.pas / 100} onDeplacer={(_id, x, y) => actions.regler(Math.max(x, y) * 100)} />;
}

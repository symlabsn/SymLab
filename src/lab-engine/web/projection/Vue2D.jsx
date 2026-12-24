'use client';
import { useStore } from 'zustand';
import { CADRE_P, RAMPE, PERCHE, surMur, surRampe } from '@/lab-engine/models/projection/modele';
import Plan2D from '../commun/Plan2D';
import { figure } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const f = figure(m, r);
  const [p, q] = [surRampe(0), surRampe(RAMPE.l)];
  const mur = surMur(m);
  return (
    <Plan2D fig={f} cadre={CADRE_P} onDeplacer={actions.deplacer} label={`Dessin de face, ${r.nom}`} pas={mur ? 0.5 : 0.1} fond={mur ? '#fbf6ea' : '#eaf4fb'}>
      {!mur && <rect x={CADRE_P[0]} y="0" width="13.6" height="1.1" fill="#d9c9a5" />}
      <line x1={CADRE_P[0]} x2={CADRE_P[2]} y1="0" y2="0" stroke="#0a2257" strokeWidth="0.06" />
      {mur && <line x1="0" x2="0" y1="-7.6" y2="1.1" stroke="#0a2257" strokeWidth="0.06" />}
      {mur && [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((i) => (
        <text key={i} x={i} y="0.45" textAnchor="middle" fontSize="0.34" fill="#0a2257">
          {String(i).replace('-', '−')}
        </text>
      ))}
      {mur && [1, 2, 3, 4, 5, 6].map((j) => (
        <text key={j} x="-0.2" y={-j + 0.12} textAnchor="end" fontSize="0.34" fill="#0a2257">
          {j}
        </text>
      ))}
      {m.poste === 'point' && <polygon points={`${p.x},0 ${p.x},${-p.y} ${q.x},${-q.y} ${q.x},0`} fill="#c4bdb0" />}
      {PERCHE[m.poste] && <line x1={f.perche[0].x} y1={-f.perche[0].y} x2={f.perche[1].x} y2={-f.perche[1].y} stroke="#64748b" strokeWidth="0.2" strokeLinecap="round" />}
    </Plan2D>
  );
}

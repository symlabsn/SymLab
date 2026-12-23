'use client';
import { useStore } from 'zustand';
import { CADRES } from '@/lab-engine/models/milieux/modele';
import Plan2D from '../commun/Plan2D';
import { figure } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const mur = m.poste === 'charpente';
  const { B, C } = m.pts;
  return (
    <Plan2D fig={figure(m, r)} cadre={mur ? CADRES.mur : CADRES.sol} onDeplacer={actions.deplacer} label={`Plan, ${r.nom}`} pas={0.2} fond={mur ? '#eaf2fb' : '#f7ecd2'}>
      {mur && (
        <g fill="#d8d0bf" stroke="#a89f8c" strokeWidth="0.03">
          {[-3.12, 2.88].map((x) => (
            <rect key={x} x={x} y={-2.4} width="0.24" height="2.4" />
          ))}
          <line x1="-4.6" x2="4.6" y1="0" y2="0" stroke="#b98f5a" strokeWidth="0.08" />
        </g>
      )}
      {(m.poste === 'marigot' || m.poste === 'etang') && <ellipse cx={(B.x + C.x) / 2} cy={-(B.y + C.y) / 2} rx={r.bc * 0.44} ry="1.4" fill="#8fc1cf" stroke="#8d7452" strokeWidth="0.14" transform={`rotate(${(-Math.atan2(C.y - B.y, C.x - B.x) * 180) / Math.PI} ${(B.x + C.x) / 2} ${-(B.y + C.y) / 2})`} />}
    </Plan2D>
  );
}

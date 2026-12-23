'use client';
import { useStore } from 'zustand';
import { CADRE_G, ECHELLES } from '@/lab-engine/models/rectangle/modele';
import Plan2D from '../commun/Plan2D';
import { figure } from './figure';

const cadre = (m) => (m.poste === 'cuves' ? [-9.4, -7.2, 9.4, 7.8] : ECHELLES[m.poste] ? [-2.4, -0.9, 6.2, ECHELLES[m.poste].h + 1.1] : m.poste === 'poteau' ? [-4.4, 1.2, 4.4, 6.4] : m.poste === 'murs' ? [-3.6, -3, 4, 2.6] : CADRE_G);
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const f = figure(m, r);
  const cuves = m.poste === 'cuves';
  return (
    <Plan2D fig={f} cadre={cadre(m)} onDeplacer={actions.deplacer} label={`Plan, ${r.nom}`} pas={0.1} fond={cuves || ECHELLES[m.poste] || m.poste === 'poteau' ? '#eaf2fb' : '#f7ecd2'}>
      {ECHELLES[m.poste] && (
        <g>
          <rect x="-2.4" y={-(ECHELLES[m.poste].h + 1.1)} width="2.4" height={ECHELLES[m.poste].h + 1.1} fill="#e9cf9d" />
          <rect x="-0.09" y={-(ECHELLES[m.poste].h + 1)} width="0.09" height="1" fill="#24425c" />
          <rect x="-2.4" y="0" width="8.6" height="0.9" fill="#cda873" />
        </g>
      )}
      {f.murs?.map(([a, b], i) => (
        <line key={i} x1={a.x} y1={-a.y} x2={b.x} y2={-b.y} stroke="#a8a294" strokeWidth="0.26" />
      ))}
    </Plan2D>
  );
}

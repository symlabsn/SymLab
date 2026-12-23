'use client';
import { useStore } from 'zustand';
import { CADRE_R, RAYON, polaire } from '@/lab-engine/models/rotation/modele';
import Plan2D from '../commun/Plan2D';
import { POISSON, figure } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const f = figure(m, r);
  return (
    <Plan2D fig={f} cadre={CADRE_R} onDeplacer={actions.deplacer} label={`Vue de dessus, ${r.nom}`} pas={0.1}>
      <circle cx="0" cy="0" r={RAYON} fill="#e3d0ae" stroke="#a65331" strokeWidth="0.12" />
      {f.motifs.map((o, i) => {
        const p = polaire(o.r, o.deg);
        return (
          <g key={i} transform={`translate(${p.x} ${-p.y}) rotate(${-o.deg})`}>
            <polygon points={POISSON.map(([x, y]) => `${x},${-y}`).join(' ')} fill={o.teinte} stroke="#fff6e0" strokeWidth="0.05" />
            <circle cx="0.62" cy="-0.04" r="0.05" fill="#ffffff" />
          </g>
        );
      })}
    </Plan2D>
  );
}

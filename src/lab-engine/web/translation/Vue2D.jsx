'use client';
import { useStore } from 'zustand';
import { CADRE_T } from '@/lab-engine/models/translation/modele';
import Plan2D from '../commun/Plan2D';
import { figure } from './figure';

const pts = (l) => l.map((p) => `${p.x},${-p.y}`).join(' ');
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const f = figure(m, r);
  return (
    <Plan2D fig={f} cadre={CADRE_T} onDeplacer={actions.deplacer} onTouche={(id) => m.poste === 'egaux' && actions.choisir(Number(id))} label={`Plan, ${r.nom}`} pas={0.5} fond={m.poste === 'courant' ? '#cfe6ee' : '#e9e8e2'}>
      {f.conteneur && <polygon points={pts(f.conteneur)} fill={r.reussi ? '#2f7d5b' : '#b5482a'} stroke="#3a1c10" strokeWidth="0.12" />}
      {f.quai && <rect x={f.quai.x - 1.4} y={-f.quai.y - 3.4} width="2.8" height="2.2" fill="#a08767" stroke="#5f4c33" strokeWidth="0.1" />}
      {f.pirogue && <ellipse cx={f.pirogue.x} cy={-f.pirogue.y} rx="1.5" ry="0.45" fill="#d9822b" stroke="#5f3410" strokeWidth="0.1" transform={`rotate(${(-Math.atan2(m.b.y + 5, m.b.x + 3) * 180) / Math.PI} ${f.pirogue.x} ${-f.pirogue.y})`} />}
    </Plan2D>
  );
}

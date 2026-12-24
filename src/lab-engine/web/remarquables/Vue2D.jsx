'use client';
import { useStore } from 'zustand';
import { CADRE_R } from '@/lab-engine/models/remarquables/modele';
import Plan2D from '../commun/Plan2D';
import { figure } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const { A, B, C } = m.pts;
  return (
    <Plan2D fig={figure(m, r)} cadre={CADRE_R} onDeplacer={actions.deplacer} label={`Plan, ${r.nom}`} pas={0.2} fond={m.poste === 'plaque' ? '#efe6d8' : '#f7ecd2'}>
      <polygon points={[A, B, C].map((p) => `${p.x},${-p.y}`).join(' ')} fill={m.poste === 'plaque' ? '#e7b877' : m.poste === 'bassin' ? '#bfe0b0' : '#fffaf0'} fillOpacity="0.8" />
    </Plan2D>
  );
}

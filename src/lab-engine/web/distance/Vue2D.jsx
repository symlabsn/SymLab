'use client';
import { useStore } from 'zustand';
import { CADRE } from '@/lab-engine/models/distance/modele';
import Plan2D from '../commun/Plan2D';
import { figure } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return <Plan2D fig={figure(m, r)} cadre={CADRE} onDeplacer={(_id, x, y) => actions.deplacer(x, y)} label={`Plan du terrain, ${r.nom}`} pas={0.25} />;
}

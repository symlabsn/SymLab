'use client';
// Le volume de la cuve en fonction du temps (ou les prix des deux formules), en 2D.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import Graphique2D from '../commun/Graphique2D';
import { graphe } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const tarif = m.mode === 'tarifs';
  return <Graphique2D {...graphe(m, r)} onPoint={(x) => (tarif ? actions.achat(x) : actions.temps(x))} label={tarif ? 'Prix des deux formules selon le volume acheté' : 'Volume de la cuve en fonction du temps'} pied={tarif ? `${m.achat} m³ : A ${fr(r.prix[0])} F, B ${fr(r.prix[1])} F` : `V(${fr(m.t)}) = ${fr(r.volume)} m³`} />;
}

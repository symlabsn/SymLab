'use client';
// Acides et bases : trois paillasses (classer, doser, calcaire).
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteCalcaire, PosteClasser, PosteDoser } from './Postes';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  classer: (a) => ({ position: [0, e(a, 2.6, 2.8), e(a, 4.7, 4.2)], cible: [-0.02, a < 1 ? 0.4 : 0.4, 0] }),
  doser: (a) => ({ position: [0, e(a, 2.6, 2.6), e(a, 6.3, 5)], cible: [-0.04, a < 1 ? 1.4 : 1.42, 0] }),
  calcaire: (a) => ({ position: [-0.05, e(a, 1.9, 2), e(a, 4.3, 3.7)], cible: [-0.05, a < 1 ? 0.62 : 0.68, 0] }),
};
const LABEL = { classer: 'Neuf solutions, plaque à godets, papier pH et pH-mètre', doser: 'Burette au-dessus d’un bécher, pH-mètre et loupe d’ions', calcaire: 'Calcaire dans un acide et tube d’eau de chaux' };
const POSTES = { classer: PosteClasser, doser: PosteDoser, calcaire: PosteCalcaire };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1.2, max: 13, polaire: 1.5 }} distanceVise={2.6}>
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

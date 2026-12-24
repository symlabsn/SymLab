'use client';
// Solutions aqueuses : trois paillasses (dissoudre, diluer, saturer).
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteDiluer, PosteDissoudre, PosteSaturer } from './Postes';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  dissoudre: (a) => ({ position: [0.05, e(a, 3.3, 3.6), e(a, 7.2, 6.2)], cible: [-0.08, a < 1 ? 0.6 : 0.72, 0] }),
  diluer: (a) => ({ position: [0.2, e(a, 3.3, 3.6), e(a, 7.9, 6.6)], cible: [0.05, a < 1 ? 1 : 1.12, 0] }),
  saturer: (a) => ({ position: [0.05, e(a, 1.9, 2.2), e(a, 4.1, 3.9)], cible: [0.02, a < 1 ? 0.45 : 0.44, 0] }),
};
const LABEL = { dissoudre: 'Balance, flacons, fiole jaugée et pissette', diluer: 'Solution mère, pipette, fiole jaugée et échelle de teintes', saturer: 'Bécher d’eau sur un agitateur magnétique' };
const POSTES = { dissoudre: PosteDissoudre, diluer: PosteDiluer, saturer: PosteSaturer };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1.2, max: 14, polaire: 1.5 }} distanceVise={3}>
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

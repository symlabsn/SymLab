'use client';
// Métamorphisme : coffret d'échantillons, presse chauffante, tranche de croûte.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteEchantillons } from './Echantillons';
import { PostePresse } from './Presse';
import { PosteTerrain } from './Terrain';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  echantillons: (a) => ({ position: [0, e(a, 4.1, 4), e(a, 6.6, 5.2)], cible: [0, 0.85, 0] }),
  presse: (a) => ({ position: [0.15, e(a, 2.7, 2.9), e(a, 7.9, 6)], cible: [0.12, 1.55, 0] }),
  terrain: (a) => ({ position: [0.35, e(a, 3.4, 3.6), e(a, 9.5, 9)], cible: [0.24, 1.4, 0] }),
};
const LABEL = { echantillons: 'Table de géologue : coffret de roches, marteau, acide, plaque de verre, microscope', presse: 'Presse chauffante : un bloc de roche est écrasé et chauffé', terrain: 'Tranche de croûte terrestre avec un forage, et la carotte remontée' };
const POSTES = { echantillons: PosteEchantillons, presse: PostePresse, terrain: PosteTerrain };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1, max: 15, polaire: 1.5 }} distanceVise={2.2}>
      <Laboratoire table={[9, 6]} moderne tour={m.poste === 'terrain' ? 3.2 : 2.4} etendueOmbres={5} />
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

'use client';
// Métaux usuels : lames dehors, chalumeau, tubes d'acide, gaz recueilli sur la cuve à eau.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteChauffer, PosteTubes, PosteVolume } from './Postes';
import { H_TABLE, K, PosteLames } from './Dehors';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  lames: (a) => ({ position: [0, H_TABLE + e(a, 3.7, 4.2) * K, e(a, 8.9, 8.6) * K], cible: [0.05 * K, H_TABLE + (a < 1 ? 0.9 : 0.95) * K, 0] }),
  chauffer: (a) => ({ position: [0.1, e(a, 2.7, 2.9), e(a, 5, 4.4)], cible: [0.05, a < 1 ? 0.75 : 0.82, -0.05] }),
  tubes: (a) => ({ position: [0, e(a, 1.9, 2.2), e(a, 4.4, 4)], cible: [0, a < 1 ? 0.8 : 0.8, 0] }),
  volume: (a) => ({ position: [0, e(a, 2.3, 2.4), e(a, 5.4, 4.5)], cible: [0, a < 1 ? 1.12 : 1.18, 0] }),
};
const LABEL = { lames: 'Cinq lames de métal exposées à l’air sur un présentoir', chauffer: 'Métal chauffé au chalumeau sur une balance', tubes: 'Cinq tubes à essai : un métal et de l’acide dans chacun', volume: 'Flacon à réaction relié à une éprouvette retournée sur une cuve à eau' };
const POSTES = { lames: PosteLames, chauffer: PosteChauffer, tubes: PosteTubes, volume: PosteVolume };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  const dehors = m.poste === 'lames';
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={dehors ? { min: 0.6, max: 9, polaire: 1.52 } : { min: 1.2, max: 13, polaire: 1.5 }} distanceVise={dehors ? 1.2 : 2.6}>
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

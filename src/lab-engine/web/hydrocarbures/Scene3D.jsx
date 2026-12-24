'use client';
// Hydrocarbures : table des molécules, flamme du bec, cuisine où le gaz fuit.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteMolecule } from './Molecule';
import { PosteCombustion } from './Combustion';
import { PosteCuisine } from './Cuisine';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  molecule: (a) => ({ position: [0.08, e(a, 2.0, 2.2), e(a, 5.1, 4.3)], cible: [0.02, a < 1 ? 1.0 : 1.04, 0] }),
  combustion: (a) => ({ position: [0, e(a, 2.0, 2.2), e(a, 5.2, 4.6)], cible: [0, a < 1 ? 1.05 : 1.1, 0] }),
  cuisine: (a) => ({ position: [0.1, e(a, 3.2, 3.4), e(a, 9.4, 8.4)], cible: [0.1, a < 1 ? 2.2 : 2.35, -0.6] }),
};
const LABEL = { molecule: 'Modèle moléculaire d’un hydrocarbure en construction', combustion: 'Bec à gaz sous un entonnoir relié à des tests de l’eau et du dioxyde de carbone', cuisine: 'Cuisine avec une bouteille de gaz, une cuisinière, une porte et une fenêtre' };
const POSTES = { molecule: PosteMolecule, combustion: PosteCombustion, cuisine: PosteCuisine };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1.2, max: 15, polaire: 1.52 }} distanceVise={2.6}>
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

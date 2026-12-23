'use client';
// Besoins de l'organisme en 3D (SVT 5e, L4) : paillasse des tests, natte du repas, corps à la loupe.
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import Corps, { cadrageCorps } from './Corps3D';
import Repas, { cadrageRepas } from './Repas3D';
import Tests, { cadrageTests } from './Tests3D';

export default function Scene3D({ store, actions, api }) {
  const n = useStore(store, (s) => s.montage);
  if (n.poste === 'tests')
    return (
      <SceneSVT key="tests" api={api} cadrage={cadrageTests} label="Tests des aliments en 3D" controles={{ min: 0.3, max: 3, polaire: 1.5 }} distanceVise={0.7}>
        <Tests n={n} actions={actions} />
      </SceneSVT>
    );
  if (n.poste === 'corps')
    return (
      <SceneSVT key="corps" api={api} cadrage={cadrageCorps} label="Corps transparent et loupe en 3D" controles={{ min: 0.8, max: 7, polaire: 1.6 }} distanceVise={1.6}>
        <Corps n={n} />
      </SceneSVT>
    );
  return (
    <SceneSVT key="table" api={api} cadrage={cadrageRepas} label="Repas de la journée en 3D" controles={{ min: 0.5, max: 9, polaire: 1.5 }} distanceVise={0.9} exposition={0.95}>
      <Repas n={n} actions={actions} />
    </SceneSVT>
  );
}

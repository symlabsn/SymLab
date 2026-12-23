'use client';
// Paysages et érosion en 3D (SVT 6e, L12) : trois stations dans la même toile. « paysages » (une
// maquette en relief à explorer), « comparer » (deux maquettes côte à côte) et « bac » (l'érosion
// des roches par la pluie et le vent).
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Exterieur, SceneSVT } from '../svt3d/Ambiance';
import Bac3D, { cadrageBac } from './Bac3D';
import Paysages3D, { Comparer3D, cadrageComparer, cadragePaysage } from './Paysages3D';

const SOLEIL = [-0.5, 0.7, 0.5];
export default function Scene3D({ store, actions, api }) {
  const station = useStore(store, (s) => s.montage.station);
  const lieu = useStore(store, (s) => s.montage.lieu);
  const point = useStore(store, (s) => s.montage.point);
  const cadrage = useMemo(() => (station === 'bac' ? cadrageBac : station === 'comparer' ? cadrageComparer : cadragePaysage(lieu, point)), [station, lieu, point]);
  const limites = station === 'bac' ? { min: 1, max: 20, polaire: 1.5 } : { min: 0.4, max: station === 'comparer' ? 60 : 34, polaire: 1.56 };
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Paysages du Sénégal en 3D : littoral, vallée, savane, ville, et bac à érosion" controles={limites} distanceVise={5} exposition={0.95}>
      {station === 'bac' ? (
        <Bac3D store={store} actions={actions} api={api} />
      ) : (
        <>
          <Exterieur soleil={SOLEIL} etendueOmbres={station === 'comparer' ? 14 : 8} intensite={3.5} brume={[45, 140]} />
          {station === 'comparer' ? <Comparer3D store={store} actions={actions} /> : <Paysages3D store={store} actions={actions} />}
        </>
      )}
    </SceneSVT>
  );
}

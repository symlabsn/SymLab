'use client';
// Quartier et santé en 3D (SVT 6e, L9 à L11) : trois stations dans la même toile. « quartier »
// (douze familles, prévention maison par maison), « chaine » (transmission étape par étape, que
// l'on coupe avec des barrières) et « atelier » (observation rapprochée propre à la maladie).
import { useEffect } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import Atelier3D, { cadrageAtelier } from './Atelier3D';
import Chaine3D, { cadrageChaine } from './Chaine3D';
import Quartier3D from './Quartier3D';
import { GITES, MAISONS, POSTE, PUITS } from './disposition';

const cadrageQuartier = (aspect) => {
  const d = Math.max(20, 29.5 / Math.max(0.5, aspect));
  return { position: [0.5, 0.4 + d * 0.6, d * 0.8 - 0.4], cible: [0.5, 0.4, -0.4] };
};
const CADRAGES = { quartier: cadrageQuartier, chaine: cadrageChaine };

function Regard({ store, api }) {
  const { station = 'quartier', maison = null, gite = null, poste = false, puits = false, vue = 0 } = useStore(store, (s) => s.extra) ?? {};
  useEffect(() => {
    if (station !== 'quartier' || !api?.current) return;
    if (maison !== null) api.current.viser([MAISONS[maison].x, 0.5, MAISONS[maison].z + 0.75], 8.2, [0.05, 1.25, 1]);
    else if (gite !== null) api.current.viser([GITES[gite].x, 0.15, GITES[gite].z], GITES[gite].type === 'mare' ? 4.5 : 2.6, [0.1, 0.9, 1]);
    else if (poste) api.current.viser([POSTE.x, 1.2, POSTE.z + 1.4], 7.5, [0.1, 0.35, 1]);
    else if (puits) api.current.viser([PUITS.x, 0.8, PUITS.z], 5.5, [0.1, 0.6, 1]);
    else if (vue) api.current.recentrer();
  }, [station, maison, gite, poste, puits, vue, api]);
  return null;
}

export default function Scene3D({ store, actions, api }) {
  const station = useStore(store, (s) => s.extra?.station ?? 'quartier');
  const maladie = useStore(store, (s) => s.montage.maladie);
  const cadrage = station === 'atelier' ? cadrageAtelier[maladie] : CADRAGES[station];
  const limites = station === 'quartier' ? { min: 1.2, max: 48, polaire: 1.45 } : { min: 0.25, max: 16, polaire: 1.5 };
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Quartier en 3D : maisons, familles, mesures de prévention et transmission de la maladie" controles={limites} distanceVise={6} exposition={0.95}>
      {station === 'quartier' && <Quartier3D store={store} actions={actions} />}
      {station === 'chaine' && <Chaine3D store={store} actions={actions} api={api} />}
      {station === 'atelier' && <Atelier3D store={store} actions={actions} api={api} />}
      <Regard store={store} api={api} />
    </SceneSVT>
  );
}

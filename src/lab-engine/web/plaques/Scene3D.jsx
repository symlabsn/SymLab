'use client';
// Plaques : globe actif, tranche de Terre, cuve de convection, boîte à couches.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteConvection } from './Cuve';
import { PosteGlobe } from './Globe';
import { PosteLimite } from './Limites';
import { PosteMaquette } from './Maquette';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  globe: (a) => ({ position: [0.15, 2.35, e(a, 6.3, 5.4)], cible: [0.12, 1.6, 0] }),
  limite: (a) => ({ position: [0.1, e(a, 4.6, 4.6), e(a, 11.5, 9.4)], cible: [0.05, 1.5, 0] }),
  convection: (a) => ({ position: [-0.1, e(a, 2.8, 2.9), e(a, 6.8, 5.4)], cible: [-0.1, 1.5, 0] }),
  maquette: (a) => ({ position: [0.4, e(a, 2.9, 2.9), e(a, 8.2, 6.8)], cible: [0.4, 0.7, 0] }),
};
const LABEL = { globe: 'Globe terrestre dans l’espace, avec ses calques et les continents du passé', limite: 'Tranche de Terre : plaques, manteau, relief', convection: 'Cuve transparente chauffée par-dessous, deux plaquettes de liège flottent', maquette: 'Boîte transparente remplie de couches de couleur, avec un bord mobile' };
const POSTES = { globe: PosteGlobe, limite: PosteLimite, convection: PosteConvection, maquette: PosteMaquette };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: m.poste === 'globe' ? 2.4 : 1.2, max: 16, polaire: m.poste === 'globe' ? 3 : 1.5 }} distanceVise={2.6}>
      {m.poste !== 'globe' && <Laboratoire table={[9, 6]} moderne tour={3.2} etendueOmbres={6} />}
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

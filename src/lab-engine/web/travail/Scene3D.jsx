'use client';
// Travail et puissance : wagonnet de sel, charrette à cheval, puits en coupe.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteCharrette } from './Attelage';
import { PostePuits } from './Puits';
import { PosteWagonnet } from './Wagonnet';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  wagonnet: (a) => ({ position: [e(a, 1.9, 1.6), 2.3, e(a, 6.2, 5.6)], cible: [a < 1 ? 0 : -0.1, a < 1 ? 0.8 : 0.95, 0] }),
  charrette: (a) => ({ position: [e(a, 2.6, 2.2), 2.7, e(a, 9.3, 8.6)], cible: [a < 1 ? 0.35 : 0.15, a < 1 ? 0.8 : 1, 0] }),
  puits: (a) => ({ position: [e(a, 0.9, 0.8), 1.5, e(a, 11, 10)], cible: [a < 1 ? 0 : -0.45, a < 1 ? -0.9 : -0.65, 0] }),
};
const LABEL = { wagonnet: 'Ouvrier qui pousse un wagonnet de sel sur des rails', charrette: 'Cheval qui tire une charrette chargée de sacs de mil', puits: 'Puits vu en coupe : on remonte de l’eau' };
const POSTES = { wagonnet: PosteWagonnet, charrette: PosteCharrette, puits: PostePuits };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const vecteurs = useStore(store, (s) => s.extra.vecteurs !== false);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1.5, max: 20, polaire: 1.52 }} distanceVise={4}>
      <Poste m={m} r={r} actions={actions} sel={sel} vecteurs={vecteurs} />
    </SceneSVT>
  );
}

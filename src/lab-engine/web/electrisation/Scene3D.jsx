'use client';
// Électrisation et courant : quatre postes sur la table du laboratoire.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteFrotter, PosteInteraction } from './Baguettes';
import { PosteSolutions } from './Cuve';
import { PosteElectroscope } from './Electroscopes';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  frotter: (a) => ({ position: [e(a, 0.9, 0.8), 2.8, e(a, 7.6, 7)], cible: [a < 1 ? 0.2 : 0.18, a < 1 ? 1 : 1.1, 0] }),
  interaction: (a) => ({ position: [e(a, 0.4, 0.4), 6.9, e(a, 5, 4.8)], cible: [a < 1 ? 0.3 : 0.3, a < 1 ? 1 : 1.2, 0.1] }),
  electroscope: (a) => ({ position: [e(a, 0.7, 0.6), 2.7, e(a, 7.8, 7.4)], cible: [a < 1 ? 0 : -0.1, a < 1 ? 1.4 : 1.55, 0] }),
  solutions: (a) => ({ position: [e(a, 0.5, 0.5), 3.8, e(a, 8.1, 7.6)], cible: [a < 1 ? 0 : -0.05, a < 1 ? 0.9 : 1, 0] }),
};
const LABEL = { frotter: 'Baguette frottée avec un chiffon au-dessus de confettis', interaction: 'Baguette suspendue à un fil et baguette approchée', electroscope: 'Deux électroscopes à feuilles d’or', solutions: 'Circuit électrique traversant une solution' };
const POSTES = { frotter: PosteFrotter, interaction: PosteInteraction, electroscope: PosteElectroscope, solutions: PosteSolutions };
const TABLE = [14, 6.4];
const SOLEIL = [-0.45, 0.8, 0.55];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const loupe = useStore(store, (s) => s.extra.loupe !== false);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1, max: 14, polaire: 1.5 }} distanceVise={4}>
      <Laboratoire table={TABLE} soleil={SOLEIL} etendueOmbres={5.5} />
      <Poste key={m.poste} m={m} r={r} actions={actions} sel={sel} loupe={loupe} />
    </SceneSVT>
  );
}

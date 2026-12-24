'use client';
// Chronologie : bloc de terrain, falaises à fossiles, cuve d'atomes radioactifs, corde du temps.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { CIEL_CLAIR, Exterieur, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteAtomes } from './Atomes';
import { PosteCorde } from './Corde';
import { PosteCoupe } from './Coupe';
import { PosteFossiles } from './Fossiles';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  coupe: (a) => ({ position: [0.35, e(a, 3.5, 3.5), e(a, 8.1, 7.6)], cible: [0.16, 0.92, 0.25] }),
  fossiles: (a) => ({ position: [0.2, e(a, 2.6, 2.6), e(a, 8.6, 8)], cible: [0.16, 1.15, 0] }),
  atomes: (a) => ({ position: [0.1, e(a, 3.3, 3.3), e(a, 7.6, 7)], cible: [0.12, 1.05, 0] }),
  corde: (a) => ({ position: [0.1, e(a, 2.8, 2.9), e(a, 7, 6.9)], cible: [0.05, 0.72, 0] }),
};
const LABEL = { coupe: 'Bloc de terrain découpé, avec ses événements à ranger sur un rail', fossiles: 'Deux falaises à fouiller, et le fossile trouvé agrandi sur une caisse', atomes: 'Cuve d’atomes radioactifs, écran avec la courbe et échantillons à dater', corde: 'Cour d’école avec une corde du temps de 46 mètres' };
const POSTES = { coupe: PosteCoupe, fossiles: PosteFossiles, atomes: PosteAtomes, corde: PosteCorde };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  const dehors = m.poste === 'fossiles' || m.poste === 'corde';
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1, max: dehors ? 14 : 15, polaire: 1.5 }} distanceVise={2.2}>
      {dehors ? <Exterieur ciel={CIEL_CLAIR} etendueOmbres={5} brume={[26, 95]} /> : <Laboratoire table={[9, 6]} moderne tour={2.6} etendueOmbres={5} />}
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

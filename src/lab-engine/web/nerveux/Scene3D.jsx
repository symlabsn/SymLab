'use client';
// Système nerveux : élève transparent, grenouille des expériences historiques, aires du cerveau.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteCerveau } from './Aires';
import { PosteTrajet } from './Corps';
import { PosteGrenouille } from './Grenouille';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  trajet: (a) => ({ position: [0.05, e(a, 1.75, 1.9), e(a, 4.7, 4.0)], cible: [0.05, 1.22, 0] }),
  grenouille: (a) => ({ position: [-0.1, e(a, 2.7, 2.8), e(a, 3.3, 3.0)], cible: [0.12, 0.12, 0] }),
  cerveau: (a) => ({ position: [0.12, e(a, 1.7, 1.8), e(a, 4.4, 3.6)], cible: [0.12, 1.1, 0] }),
};
const LABEL = { trajet: 'Élève transparent dont on voit le cerveau, la moelle épinière et les nerfs', grenouille: 'Grenouille sur une plaque de liège, avec pince, éther et stimulateur', cerveau: 'Cerveau agrandi, électrode et élève qui réagit' };
const POSTES = { trajet: PosteTrajet, grenouille: PosteGrenouille, cerveau: PosteCerveau };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 0.9, max: 12, polaire: 1.52 }} distanceVise={2.4}>
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

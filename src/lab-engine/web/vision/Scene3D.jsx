'use client';
// Vision : dissection d'un œil de bœuf, mise au point, consultation.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteAccommodation } from './Accommodation';
import { PosteConsultation } from './Consultation';
import { PosteDissection } from './Dissection';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  dissection: (a) => ({ position: [0.1, e(a, 3.4, 3.4), e(a, 4.4, 3.6)], cible: [0.1, 0.4, 0.05] }),
  accommodation: (a) => ({ position: [0, e(a, 2.4, 2.4), e(a, 6.8, 5.2)], cible: [0, 1.82, 0] }),
  consultation: (a) => ({ position: [0.05, e(a, 2.6, 2.6), e(a, 7.0, 5.2)], cible: [0.05, 1.72, 0] }),
};
const LABEL = { dissection: 'Œil de bœuf dans un bac à dissection, pièces posées une à une', accommodation: 'Œil ouvert, téléphone sur un rail, œil vu de face et image reçue', consultation: 'Patient, son œil ouvert, verres d’essai et image qu’il voit' };
const POSTES = { dissection: PosteDissection, accommodation: PosteAccommodation, consultation: PosteConsultation };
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

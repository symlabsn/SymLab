'use client';
// Les gardiens du corps : organes de défense, comptage des globules blancs, greffe de moelle, ganglion pendant une angine.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteComptage } from './Comptage';
import { PosteCorps } from './Corps';
import { PosteGanglion } from './Ganglion';
import { PosteGreffe } from './Greffe';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  corps: (a) => ({ position: [0.45, e(a, 2.6, 2.6), e(a, 7.6, 7.4)], cible: [0.42, 1.68, 0] }),
  comptage: (a) => ({ position: [0.45, e(a, 3.0, 3.0), e(a, 7.5, 7.4)], cible: [0.42, 1.62, 0] }),
  greffe: (a) => ({ position: [0.45, e(a, 2.9, 2.9), e(a, 7.5, 7.4)], cible: [0.45, 1.55, 0] }),
  ganglion: (a) => ({ position: [0.45, e(a, 2.6, 2.6), e(a, 7.6, 7.6)], cible: [0.5, 1.66, 0] }),
};
const LABEL = { corps: 'Un corps transparent avec ses organes de défense, une loupe sur un globule blanc et un tableau à remplir', comptage: 'Un microscope, une lame gravée, quatre tubes de sang et un écran qui montre des globules blancs colorés', greffe: 'Une souris dans sa cage, une loupe sur ses os, une loupe sur son sang et un écran de suivi', ganglion: 'Un ganglion géant coupé en deux, rempli de lymphocytes, et un pied à coulisse' };
const POSTES = { corps: PosteCorps, comptage: PosteComptage, greffe: PosteGreffe, ganglion: PosteGanglion };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 0.8, max: 14, polaire: 1.5 }} distanceVise={2.2}>
      <Laboratoire table={[9, 6]} moderne tour={2.6} etendueOmbres={5} />
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

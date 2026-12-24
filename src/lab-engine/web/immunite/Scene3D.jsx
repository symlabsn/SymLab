'use client';
// De l'écharde aux anticorps : plaie, phagocytose, sérums et antigènes, courbe d'anticorps.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteCourbe } from './Courbe';
import { PostePhago } from './Phagocytose';
import { PostePlaie } from './Plaie';
import { PosteSerums } from './Serums';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  plaie: (a) => ({ position: [0.5, e(a, 2.6, 2.5), e(a, 7.4, 7.2)], cible: [0.42, 1.55, 0] }),
  phago: (a) => ({ position: [0.4, e(a, 2.2, 2.2), e(a, 7, 6.4)], cible: [0.4, 1.7, 0] }),
  serums: (a) => ({ position: [0.4, e(a, 3.2, 3.1), e(a, 7.5, 7.2)], cible: [0.38, 1.5, 0] }),
  courbe: (a) => ({ position: [0.4, e(a, 2.9, 2.8), e(a, 7.5, 7.2)], cible: [0.36, 1.45, 0] }),
};
const LABEL = { plaie: 'Un bloc de peau coupé avec une écharde, un petit vaisseau, des microbes et des globules blancs', phago: 'Dans la peau : un globule blanc géant entoure et digère un groupe de microbes', serums: 'Des flacons de sérum, une plaque à huit puits, une goutte agrandie et un modèle d’anticorps', courbe: 'Une souris blanche dans sa cage, deux seringues et un écran avec la courbe d’anticorps' };
const POSTES = { plaie: PostePlaie, phago: PostePhago, serums: PosteSerums, courbe: PosteCourbe };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 0.8, max: 14, polaire: 1.5 }} distanceVise={2.2}>
      {m.poste !== 'phago' && <Laboratoire table={[9, 6]} moderne tour={2.6} etendueOmbres={5} />}
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

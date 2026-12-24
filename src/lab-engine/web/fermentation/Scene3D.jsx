'use client';
// Fermentation : flacon de levures, pâtes à pain, lait et ferments, comptage au microscope.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteComptage } from './Comptage';
import { PosteFlacon } from './Flacon';
import { PosteLait } from './Lait';
import { PostePate } from './Pate';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  flacon: (a) => ({ position: [0.2, e(a, 2.5, 2.6), e(a, 7.5, 7.2)], cible: [0.12, 1.02, 0] }),
  pate: (a) => ({ position: [0.2, e(a, 3, 3), e(a, 7.6, 7.2)], cible: [0.12, 0.92, 0] }),
  lait: (a) => ({ position: [0.2, e(a, 2.6, 2.6), e(a, 7.3, 7)], cible: [0.12, 0.98, 0] }),
  comptage: (a) => ({ position: [0.12, e(a, 5.6, 5), e(a, 6.4, 6)], cible: [0.12, 0.42, 0.1] }),
};
const LABEL = { flacon: 'Flacon de levures relié à un tube d’eau de chaux et à un ballon, et une levure vue de près', pate: 'Cinq éprouvettes de pâte à pain dans des bains de 5 à 60 degrés, et cinq pains', lait: 'Deux pots de lait dans une étuve, avec un pH-mètre', comptage: 'Deux cultures de levures et deux rectangles de comptage' };
const POSTES = { flacon: PosteFlacon, pate: PostePate, lait: PosteLait, comptage: PosteComptage };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1, max: 14, polaire: 1.5 }} distanceVise={2.2}>
      <Laboratoire table={[9, 6]} moderne tour={2.6} etendueOmbres={5} />
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

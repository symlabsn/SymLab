'use client';
// Le bon sang pour le bon malade : mélanges de Landsteiner, globule géant, test de groupe, transfusion sur un mannequin.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteGlobule } from './Globule';
import { PosteLandsteiner, Salle } from './Landsteiner';
import { PosteTest } from './Test';
import { PosteTransfusion } from './Transfusion';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  landsteiner: (a) => ({ position: [0.45, e(a, 2.8, 2.8), e(a, 7.5, 7.4)], cible: [0.45, 1.6, 0] }),
  globule: (a) => ({ position: [0.45, e(a, 2.7, 2.7), e(a, 7.5, 7.4)], cible: [0.45, 1.62, 0] }),
  test: (a) => ({ position: [0.45, e(a, 3.0, 3.0), e(a, 7.5, 7.4)], cible: [0.42, 1.55, 0] }),
  transfusion: (a) => ({ position: [0.45, e(a, 2.8, 2.8), e(a, 7.5, 7.4)], cible: [0.45, 1.6, 0] }),
};
const LABEL = { landsteiner: 'Un laboratoire de 1901 : microscope en laiton, cinq tubes de sang, plaque de porcelaine à vingt-cinq godets et goutte agrandie', globule: 'Un globule rouge géant dans une goutte de plasma, avec ses antigènes et ses anticorps', test: 'Une carte de test à quatre cases, quatre flacons de sérums, quatre tubes de sang et une loupe', transfusion: 'Une chambre d’hôpital : un mannequin perfusé, une veine agrandie et huit poches de globules rouges' };
const POSTES = { landsteiner: PosteLandsteiner, globule: PosteGlobule, test: PosteTest, transfusion: PosteTransfusion };
const SALLES = { landsteiner: { fond: false, teinteBois: 'fonce' }, globule: { moderne: true, tour: 2.6 }, test: { moderne: true, tour: 2.6, plateau: 'verre' }, transfusion: { moderne: true, fond: false, plateau: 'verre' } };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 0.8, max: 14, polaire: 1.5 }} distanceVise={2.2}>
      <Laboratoire table={[9, 6]} etendueOmbres={5} {...SALLES[m.poste]} />
      {m.poste === 'landsteiner' && <Salle />}
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

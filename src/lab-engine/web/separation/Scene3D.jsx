'use client';
// Paillasse de séparation : filtration, ampoule à décanter, distillation, tests, électrolyse de l'eau.
import { useStore } from 'zustand';
import { RYTHMES } from '@/lab-engine/models/separation/modele';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { useTic } from '../paillasse/horloge';
import { Ampoule3D, Filtration3D } from './Filtre3D';
import { Distillation3D } from './Distillation3D';
import { Electrolyse3D } from './Electrolyse3D';
import { Tests3D } from './Tests3D';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  filtre: (a) => ({ position: [0.1, 2.9, e(a, 6.2, 6)], cible: [-0.1, a < 1 ? 0.55 : 1.05, 0] }),
  ampoule: (a) => ({ position: [0.4, 2.5, e(a, 5.8, 6)], cible: [0, a < 1 ? 1 : 1.3, 0] }),
  distillation: (a) => ({ position: [0.2, 3.1, e(a, 7.6, 7.6)], cible: [-0.1, a < 1 ? 0.7 : 1.1, -0.2] }),
  tests: (a) => ({ position: [0.2, 4.1, e(a, 6.6, 7)], cible: [0.2, a < 1 ? -0.7 : -0.2, -0.2] }),
  electrolyse: (a) => ({ position: [0.15, 2.2, e(a, 4.7, 4.9)], cible: [a < 1 ? -0.1 : 0.08, a < 1 ? 0.3 : 0.62, 0] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra);
  const sel = useStore(store, (s) => s.selection);
  useTic(r.marche, (dt) => actions.passer(dt * RYTHMES[m.poste]));
  const p = { m, r, actions, sel };
  return (
    <SceneSVT api={api} cadrage={CADRES[m.poste]} label={{ filtre: 'Bécher d’eau boueuse, entonnoir et papier filtre', ampoule: 'Ampoule à décanter contenant de l’eau et de l’huile', distillation: 'Montage de distillation', tests: 'Tests de quatre échantillons', electrolyse: 'Électrolyse de l’eau' }[m.poste]} controles={{ min: 1.6, max: 15, polaire: 1.5 }} distanceVise={3.4}>
      <Laboratoire table={[12, 8]} plateau="resine" etendueOmbres={5} soleil={[-0.45, 0.8, 0.5]} />
      {m.poste === 'filtre' && <Filtration3D {...p} />}
      {m.poste === 'ampoule' && <Ampoule3D {...p} />}
      {m.poste === 'distillation' && <Distillation3D {...p} />}
      {m.poste === 'tests' && <Tests3D {...p} />}
      {m.poste === 'electrolyse' && <Electrolyse3D {...p} test={extra.testGaz} />}
    </SceneSVT>
  );
}

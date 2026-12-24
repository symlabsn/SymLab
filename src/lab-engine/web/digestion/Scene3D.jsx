'use client';
// Digestion : voyage du repas, tubes d'enzymes, paroi de l'intestin grêle.
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { useTic } from '../paillasse/horloge';
import { Paroi3D } from './Paroi3D';
import { Tubes3D } from './Tubes3D';
import { Voyage3D } from './Voyage3D';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  voyage: (a) => ({ position: [a < 1 ? 0.22 : 0.16, 1.15, e(a, 3.5, 2.6)], cible: [a < 1 ? 0.22 : 0.16, a < 1 ? 0.62 : 0.8, 0] }),
  tubes: (a) => ({ position: [-0.15, 4.1, e(a, 8, 6.4)], cible: [-0.15, a < 1 ? 0.2 : 0.8, -0.3] }),
  paroi: (a) => ({ position: [-0.35, 3.5, e(a, 8.4, 6.6)], cible: [-0.35, a < 1 ? 0.9 : 1.7, -0.5] }),
};
const NOMS = { voyage: 'Corps transparent et loupe sur les molécules', tubes: 'Tubes à essai dans leurs bains', paroi: 'Paroi de l’intestin grêle' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt * 7.5));
  const p = { m, r, actions, sel };
  const v = m.poste === 'voyage';
  return (
    <SceneSVT key={v ? 'corps' : 'labo'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={v ? { min: 0.7, max: 9, polaire: 1.6 } : { min: 1.6, max: 18, polaire: 1.5 }} distanceVise={v ? 1.6 : 4}>
      {v ? <Laboratoire table={[7, 4]} moderne plateau="verre" etendueOmbres={2} /> : <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.5} soleil={[-0.45, 0.8, 0.5]} />}
      {v && <Voyage3D {...p} />}
      {m.poste === 'tubes' && <Tubes3D {...p} />}
      {m.poste === 'paroi' && <Paroi3D {...p} />}
    </SceneSVT>
  );
}

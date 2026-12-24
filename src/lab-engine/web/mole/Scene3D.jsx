'use client';
// Mole : compter en pesant, peser une quantité de matière, volume molaire et densité des gaz.
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { Riz3D } from './Riz3D';
import { Balance3D } from './Balance3D';
import { Gaz3D } from './Gaz3D';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  riz: (a) => ({ position: [0.35, 3.1, e(a, 5.2, 5)], cible: [0.2, a < 1 ? -0.2 : 0.35, -0.1] }),
  balance: (a) => ({ position: [0.1, 3.5, e(a, 7.2, 6.9)], cible: [0.1, a < 1 ? 0.2 : 0.75, -0.3] }),
  gaz: (a) => ({ position: [0.15, 2.7, e(a, 7.7, 7.2)], cible: [0.1, a < 1 ? 0.75 : 1.3, -0.1] }),
};
const NOMS = { riz: 'Compter des grains de riz en les pesant', balance: 'Balance, corps purs et paquets de matière', gaz: 'Cylindre à piston et ballon de gaz' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const p = { m, r, actions, sel };
  return (
    <SceneSVT api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={{ min: 1.5, max: 16, polaire: 1.5 }} distanceVise={3.4}>
      <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.5} soleil={[-0.45, 0.8, 0.5]} />
      {m.poste === 'riz' && <Riz3D {...p} />}
      {m.poste === 'balance' && <Balance3D {...p} />}
      {m.poste === 'gaz' && <Gaz3D {...p} />}
    </SceneSVT>
  );
}

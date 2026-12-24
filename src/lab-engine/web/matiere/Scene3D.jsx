'use client';
// Structure de la matière : zoom jusqu'à l'atome, boîte de particules, molécules, solides ioniques.
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { Zoom3D } from './Zoom3D';
import { Boite3D } from './Boite3D';
import { Molecules3D } from './Molecules3D';
import { Ions3D } from './Ions3D';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  zoom: (a) => ({ position: [0, 0.5, e(a, 8.6, 7.2)], cible: [0, a < 1 ? -0.7 : -0.25, 0] }),
  etats: (a) => ({ position: [1.4, 3.2, e(a, 8, 7.6)], cible: [0, a < 1 ? 0.7 : 1.35, 0] }),
  molecules: (a) => ({ position: [0.1, 3.5, e(a, 7, 6.7)], cible: [-0.05, a < 1 ? 0.1 : 0.5, 0.1] }),
  ions: (a) => ({ position: [0.3, 6.4, e(a, 6.8, 6.6)], cible: [0.2, a < 1 ? -0.5 : -0.1, 0] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const p = { m, r, actions, sel };
  return (
    <SceneSVT key={m.poste === 'zoom' ? 'zoom' : 'table'} api={api} cadrage={CADRES[m.poste]} label={{ zoom: `Zoom : ${r.etape.nom}`, etats: `Boîte de particules : ${r.etat}`, molecules: 'Assemblage de molécules', ions: 'Ions et solides ioniques' }[m.poste]} controles={{ min: 2, max: m.poste === 'zoom' ? 14 : 16, polaire: m.poste === 'zoom' ? 3 : 1.5 }} distanceVise={4}>
      {m.poste === 'zoom' ? <Zoom3D {...p} /> : <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={5} soleil={[-0.45, 0.8, 0.5]} />}
      {m.poste === 'etats' && <Boite3D {...p} />}
      {m.poste === 'molecules' && <Molecules3D {...p} />}
      {m.poste === 'ions' && <Ions3D {...p} />}
    </SceneSVT>
  );
}

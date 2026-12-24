'use client';
// Ressources naturelles : carte en relief, stock exploité année après année, énergie d'un village.
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { Carte3D } from './Carte3D';
import { Energie3D } from './Energie3D';
import { Gestion3D } from './Gestion3D';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  carte: (a) => ({ position: [a < 1 ? 0.2 : -0.1, a < 1 ? 14 : 12.6, e(a, 8.6, 9)], cible: [a < 1 ? 0.1 : -0.1, -0.2, a < 1 ? 1.6 : 0.45] }),
  gestion: (a) => ({ position: [-0.4, 6.4, e(a, 12.6, 11)], cible: [-0.4, a < 1 ? 1.4 : 1.9, -0.4] }),
  energie: (a) => ({ position: [a < 1 ? 0.2 : -0.5, 7.6, e(a, 19, 15)], cible: [a < 1 ? 0.2 : -0.5, a < 1 ? 0.6 : 1.8, -0.6] }),
};
const NOMS = { carte: 'Carte en relief des ressources du Sénégal', gestion: 'Stock exploité année après année', energie: 'Énergie d’un village' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const p = { m, r, actions, sel };
  const dehors = m.poste === 'energie';
  return (
    <SceneSVT key={dehors ? 'village' : 'salle'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={{ min: 2.5, max: dehors ? 34 : 24, polaire: 1.5 }} distanceVise={6}>
      {!dehors && <Laboratoire table={[17, 11]} hauteurTable={-0.44} etendueOmbres={7} soleil={[-0.5, 0.8, 0.45]} />}
      {m.poste === 'carte' && <Carte3D {...p} />}
      {m.poste === 'gestion' && <Gestion3D {...p} />}
      {dehors && <Energie3D {...p} />}
    </SceneSVT>
  );
}

'use client';
// Réactions chimiques : bouteille pesée, fer et soufre, atomes d'une équation, fourneau dans une chambre.
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { useTic } from '../paillasse/horloge';
import { Bouteille3D } from './Bouteille3D';
import { Fer3D } from './Fer3D';
import { Atomes3D } from './Atomes3D';
import { Fourneau3D } from './Fourneau3D';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  bouteille: (a) => ({ position: [0.25, 2.9, e(a, 6.2, 6)], cible: [0.2, a < 1 ? 0.6 : 1.05, 0] }),
  fer: (a) => ({ position: [0.1, 3.3, e(a, 5.4, 5.2)], cible: [0.15, a < 1 ? 0 : 0.5, -0.05] }),
  atomes: (a) => ({ position: [0, 3.7, e(a, 8.4, 7.6)], cible: [-0.05, a < 1 ? 0 : 0.5, -0.2] }),
  fourneau: (a) => ({ position: [-0.1, 3.2, e(a, 8.2, 7.4)], cible: [0.05, a < 1 ? 0.9 : 1.6, -0.6] }),
};
const NOMS = { bouteille: 'Bouteille, vinaigre et bicarbonate sur la balance', fer: 'Fer et soufre dans une coupelle', atomes: 'Atomes des réactifs et des produits', fourneau: 'Fourneau à charbon dans une chambre' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(r.marche, (dt) => actions.passer(dt));
  const p = { m, r, actions, sel };
  return (
    <SceneSVT key={m.poste === 'fourneau' ? 'chambre' : 'labo'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={{ min: 1.5, max: 16, polaire: 1.5 }} distanceVise={3.6}>
      {m.poste !== 'fourneau' && <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.5} soleil={[-0.45, 0.8, 0.5]} />}
      {m.poste === 'bouteille' && <Bouteille3D {...p} />}
      {m.poste === 'fer' && <Fer3D {...p} />}
      {m.poste === 'atomes' && <Atomes3D {...p} />}
      {m.poste === 'fourneau' && <Fourneau3D {...p} />}
    </SceneSVT>
  );
}

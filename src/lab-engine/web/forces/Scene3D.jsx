'use client';
// Forces : trois postes sur la table du laboratoire, une armoire à pousser dans la cour.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PostePousser } from './Armoire';
import { PosteAimants, PostePlaque, PosteSuspendre } from './Table';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  suspendre: (a) => ({ position: [e(a, 2, 1.8), 3.7, e(a, 10.1, 9)], cible: [a < 1 ? 0 : -0.35, a < 1 ? 2.3 : 2.6, 0] }),
  plaque: (a) => ({ position: [e(a, 1, 0.9), 3.3, e(a, 10, 9.4)], cible: [a < 1 ? 0 : -0.1, a < 1 ? 2.1 : 2.4, 0] }),
  aimants: (a) => ({ position: [e(a, 0.7, 0.6), 3.1, e(a, 8.2, 7.6)], cible: [a < 1 ? 0 : -0.1, a < 1 ? 0.3 : 0.5, 0] }),
  pousser: (a) => ({ position: [e(a, 0.9, 0.7), 1.75, e(a, 5.9, 5.4)], cible: [a < 1 ? 0 : -0.15, a < 1 ? 0.85 : 0.95, 0] }),
};
const LABEL = { suspendre: 'Objet accroché à un dynamomètre au-dessus d’une balance', plaque: 'Plaque légère tirée par deux fils qui passent sur des poulies', aimants: 'Deux chariots munis de capteurs de force', pousser: 'Élève qui pousse une armoire dans la cour' };
const TABLE = [14, 6.4];
const SOLEIL = [-0.45, 0.8, 0.55];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const vecteurs = useStore(store, (s) => s.extra.vecteurs !== false);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const dehors = m.poste === 'pousser';
  const p = { m, r, actions, sel, vecteurs };
  return (
    <SceneSVT key={dehors ? 'cour' : 'table'} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1, max: 16, polaire: 1.5 }} distanceVise={4}>
      {dehors ? (
        <PostePousser {...p} />
      ) : (
        <>
          <Laboratoire table={TABLE} soleil={SOLEIL} etendueOmbres={6} />
          {m.poste === 'suspendre' ? <PosteSuspendre {...p} /> : m.poste === 'plaque' ? <PostePlaque {...p} /> : <PosteAimants {...p} />}
        </>
      )}
    </SceneSVT>
  );
}

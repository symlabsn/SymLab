'use client';
// Dispersion de la lumière : salle obscure (prisme, disque, objets colorés) et arc-en-ciel en plein air.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { ChambreNoire } from '../optique/Penombre';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteArc, PosteNewton, PosteObjets } from './Autres';
import { PostePrisme } from './Prisme';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  prisme: (a) => ({ position: [e(a, 1.7, 1.5), e(a, 6.7, 6.1), e(a, 9.9, 8.8)], cible: [a < 1 ? 0 : -0.4, a < 1 ? 0.6 : 0.75, -0.35] }),
  dessus: (a) => ({ position: [0.4, e(a, 10.6, 9.6), 1.2], cible: [a < 1 ? 0.1 : 0, 0, -0.1] }),
  ecran: (a) => ({ position: [0.9, 2.05, e(a, 2, 1.7)], cible: [1.85, 1.2, -2.9] }),
  newton: (a) => ({ position: [e(a, 1.2, 1), 2.7, e(a, 8.2, 7.4)], cible: [a < 1 ? 0.2 : 0.15, a < 1 ? 1.2 : 1.5, 0] }),
  objets: (a) => ({ position: [e(a, 0.5, 0.4), 3.6, e(a, 9.2, 8.4)], cible: [a < 1 ? -0.1 : -0.3, a < 1 ? 0.9 : 1.15, 0] }),
  oppose: () => ({ position: [0, 1.75, 0.6], cible: [0, 2, -0.6] }),
  soleil: () => ({ position: [0, 1.75, -0.6], cible: [0, 2.1, 0.6] }),
};
const LABEL = { prisme: 'Lampe, prisme sur plateau tournant et écran blanc', newton: 'Disque de Newton sur son moteur', objets: 'Objets colorés éclairés par une lampe de couleur', arc: 'Paysage après la pluie, vu par un observateur' };
const TABLE = [13, 7.4];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra);
  const sel = useStore(store, (s) => s.selection);
  const arc = m.poste === 'arc';
  const cle = arc ? m.regard : m.poste === 'prisme' ? extra.vue ?? 'prisme' : m.poste;
  const cadre = useMemo(() => CADRES[cle] ?? CADRES.prisme, [cle]);
  const p = { m, r, actions, sel, extra };
  return (
    <SceneSVT key={arc ? 'dehors' : 'salle'} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={arc ? { min: 0.5, max: 3, polaire: 1.75, pan: false } : { min: 0.8, max: 18, polaire: 1.5 }} distanceVise={4} colonne={cle !== 'ecran' && !arc}>
      {arc ? (
        <PosteArc {...p} />
      ) : (
        <>
          <ChambreNoire plafond={m.poste === 'newton'} lueur={m.poste === 'prisme' ? 0.34 : 0.018} table={TABLE} />
          <pointLight position={[2.4, 5, 5]} color="#fff1d6" intensity={m.poste === 'prisme' ? 11 : 0} distance={16} decay={1.6} />
          {m.poste === 'prisme' ? <PostePrisme {...p} /> : m.poste === 'newton' ? <PosteNewton {...p} /> : <PosteObjets {...p} />}
        </>
      )}
    </SceneSVT>
  );
}

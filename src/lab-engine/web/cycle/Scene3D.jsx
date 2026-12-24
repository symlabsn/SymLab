'use client';
// Cycle des roches : tranche de croûte, atelier de cire, schéma sur la table.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteCire } from './Cire';
import { PosteSchema } from './Schema';
import { PosteVoyage } from './Voyage';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  voyage: (a) => ({ position: [0.35, e(a, 3.5, 3.6), e(a, 9.4, 9)], cible: [0.2, 1.55, 0] }),
  cire: (a) => ({ position: [0.1, e(a, 3.3, 3.5), e(a, 6.7, 6.4)], cible: [0.1, 0.72, 0.1] }),
  schema: (a) => ({ position: [a < 1 ? 0.34 : 0.1, e(a, 5.7, 6.5), e(a, 5.3, 5.2)], cible: [a < 1 ? 0.34 : 0.1, 0, 0.22] }),
};
const LABEL = { voyage: 'Tranche de croûte terrestre : volcan, montagne, rivière et mer ; la matière suivie est entourée d’un anneau jaune', cire: 'Table avec des crayons de cire, une râpe, une presse à vis et un bain-marie', schema: 'Table avec cinq boîtes de roches reliées par huit flèches' };
const POSTES = { voyage: PosteVoyage, cire: PosteCire, schema: PosteSchema };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1, max: 15, polaire: 1.5 }} distanceVise={2.2}>
      <Laboratoire table={[9, 6]} moderne tour={m.poste === 'voyage' ? 3.2 : 2.4} etendueOmbres={m.poste === 'voyage' ? 5 : 3.4} />
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

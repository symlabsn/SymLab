'use client';
// Énergie et rendement : chute d'un objet, chaîne d'énergie sur la table, journée d'une maison.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { PosteChaine } from './Chaine';
import { PosteChute } from './Chute';
import { PosteMaison } from './Maison';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  chute: (a) => ({ position: [e(a, 0.9, 0.7), 2.3, e(a, 11.4, 10.2)], cible: [a < 1 ? 0.15 : 0.3, a < 1 ? 1.95 : 1.85, 0] }),
  chaine: (a) => ({ position: [0.1, e(a, 5.7, 6), e(a, 7.6, 6.9)], cible: [a < 1 ? 0 : 0.12, 0, 0.62] }),
  maison: (a) => ({ position: [0.2, 2.7, e(a, 9.9, 8.8)], cible: [0.2, a < 1 ? 1.1 : 1.05, 0] }),
};
const LABEL = { chute: 'Objet lâché le long d’un mât gradué, avec trois colonnes d’énergie', chaine: 'Source, interrupteur, joulemètre et récepteur, avec des rubans d’énergie', maison: 'Pièce d’une maison avec ses appareils électriques et son compteur' };
const POSTES = { chute: PosteChute, chaine: PosteChaine, maison: PosteMaison };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 1.5, max: 20, polaire: 1.52 }} distanceVise={4}>
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

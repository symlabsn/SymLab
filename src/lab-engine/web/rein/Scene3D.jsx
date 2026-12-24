'use client';
// Le rein : appareil urinaire et traceur, néphron, analyses, équilibre de l'eau.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteAnalyse } from './Analyse';
import { PosteAppareil } from './Appareil';
import { PosteEquilibre } from './Equilibre';
import { PosteNephron } from './Nephron';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  appareil: (a) => ({ position: [0.25, e(a, 2.7, 2.6), e(a, 7.7, 7.3)], cible: [0.22, 1.5, 0] }),
  nephron: (a) => ({ position: [0.3, e(a, 2.6, 2.4), e(a, 8.3, 7.4)], cible: [0.24, 1.82, 0] }),
  analyse: (a) => ({ position: [0.15, e(a, 3.1, 3), e(a, 7.5, 6.6)], cible: [0.12, 1.02, 0] }),
  equilibre: (a) => ({ position: [0.2, e(a, 2.7, 2.6), e(a, 7.3, 7)], cible: [0.16, 1.3, 0] }),
};
const LABEL = { appareil: 'Torse transparent avec les reins, les uretères et la vessie, et un rein gauche ouvert', nephron: 'Un néphron géant : capsule, tubes et vaisseaux, avec des billes de couleur', analyse: 'Un tube de sang, un pot d’urine, des bandelettes et un écran de dosages', equilibre: 'Une personne assise, un rein artificiel et deux colonnes d’eau : reçue et perdue' };
const POSTES = { appareil: PosteAppareil, nephron: PosteNephron, analyse: PosteAnalyse, equilibre: PosteEquilibre };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const cadre = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={cadre} label={LABEL[m.poste]} controles={{ min: 0.8, max: 14, polaire: 1.5 }} distanceVise={2.2}>
      <Laboratoire table={[9, 6]} moderne tour={2.6} etendueOmbres={5} />
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

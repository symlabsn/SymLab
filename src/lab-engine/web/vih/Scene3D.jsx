'use client';
// Le VIH et nos défenses : dans le sang à l'échelle du virus, salle de consultation, table de dépistage, présentoir de situations.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteCellule } from './Cellule';
import { PosteDepistage } from './Depistage';
import { PosteEvolution } from './Evolution';
import { PosteSituations } from './Situations';

const e = (a, d, f) => (a < 1 ? f / a : d);
const cadre = (y, cy) => (a) => ({ position: [0.45, e(a, y, y), e(a, 7.5, 7.4)], cible: [0.45, cy, 0] });
const CADRES = { cellule: cadre(2.3, 1.72), evolution: cadre(2.7, 1.62), depistage: cadre(3.0, 1.62), situations: cadre(2.7, 1.66) };
const LABEL = { cellule: 'Dans le sang : un virus ouvert s’approche d’une cellule géante, quatre cellules au choix et le tableau des six étapes', evolution: 'Une salle de consultation : une personne assise, une soignante, une loupe sur le sang, un écran à trois courbes et une boîte de traitement', depistage: 'Quatre personnes derrière une table, une grande cassette de test, une goutte de sang, un minuteur et une fiche de résultats', situations: 'Un plateau tournant avec une situation agrandie, un présentoir de neuf cases, quatre voies et quatre affiches de prévention' };
const POSTES = { cellule: PosteCellule, evolution: PosteEvolution, depistage: PosteDepistage, situations: PosteSituations };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const vue = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={vue} label={LABEL[m.poste]} controles={{ min: 0.8, max: 14, polaire: 1.5 }} distanceVise={2.2}>
      {m.poste !== 'cellule' && <Laboratoire table={[9, 6]} etendueOmbres={5} moderne fond={m.poste === 'situations'} tour={2.6} plateau="verre" />}
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

'use client';
// L'énergie pendant l'effort : salle de sport équipée, bras anatomique, intérieur d'une fibre musculaire, table des graines.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteEffort } from './Effort';
import { PosteFibre } from './Fibre';
import { PosteGraines } from './Graines';
import { PosteMuscle } from './Muscle';

const e = (a, d, f) => (a < 1 ? f / a : d);
const cadre = (y, cy) => (a) => ({ position: [0.45, e(a, y, y), e(a, 7.5, 7.4)], cible: [0.45, cy, 0] });
const CADRES = { effort: cadre(2.4, 1.68), muscle: cadre(2.4, 1.68), fibre: cadre(2.1, 1.7), graines: cadre(2.7, 1.62) };
const LABEL = { effort: 'Un coureur masqué sur un tapis roulant, une loupe sur ses poumons, une loupe sur son cœur et un écran à deux graphiques', muscle: 'Un bras anatomique qui soulève un haltère, une artère et une veine avec leurs seringues, deux loupes sur le sang et un analyseur', fibre: 'Une fibre musculaire géante ouverte, une mitochondrie, un petit vaisseau, des molécules et le bilan des échanges', graines: 'Deux flacons isolants remplis de graines, deux thermomètres, deux tubes d’eau de chaux et un écran de température' };
const POSTES = { effort: PosteEffort, muscle: PosteMuscle, fibre: PosteFibre, graines: PosteGraines };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const vue = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={vue} label={LABEL[m.poste]} controles={{ min: 0.8, max: 14, polaire: 1.5 }} distanceVise={2.2}>
      {m.poste !== 'fibre' && <Laboratoire table={[9, 6]} etendueOmbres={5} moderne fond tour={2.6} plateau={m.poste === 'graines' ? 'bois' : 'verre'} />}
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

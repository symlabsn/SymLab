'use client';
// Vaccin, sérum ou antibiotique : poste de santé, enclos du cheval donneur, laboratoire d'antibiogramme, chambre du malade.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Exterieur, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { PosteAntibio } from './Antibio';
import { PosteSerum } from './Serum';
import { PosteTraitement } from './Traitement';
import { PosteVaccin } from './Vaccin';

const e = (a, d, f) => (a < 1 ? f / a : d);
const cadre = (y, cy) => (a) => ({ position: [0.45, e(a, y, y), e(a, 7.5, 7.4)], cible: [0.45, cy, 0] });
const CADRES = { vaccin: cadre(2.4, 1.6), serum: cadre(2.4, 1.6), antibiogramme: cadre(2.8, 1.6), traitement: cadre(2.8, 1.6) };
const LABEL = { vaccin: 'Une journée de vaccination : infirmier, enfant assis, glacière de vaccins, écran des anticorps, carnet et loupe sur le sang', serum: 'Un cheval donneur, une table de préparation, un enfant blessé au pied, un écran, un tableau de quatre soins et une loupe sur le sang', antibiogramme: 'Une grande boîte de culture avec six disques de papier, une règle à deux curseurs, une étuve et le tableau de trois patients', traitement: 'Une chambre d’hôpital : un malade, une loupe sur les microbes, un écran, un thermomètre et un pilulier à sept cases' };
const POSTES = { vaccin: PosteVaccin, serum: PosteSerum, antibiogramme: PosteAntibio, traitement: PosteTraitement };
const SOLEIL = [-0.45, 0.66, 0.6];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const vue = useMemo(() => CADRES[m.poste], [m.poste]);
  const Poste = POSTES[m.poste];
  return (
    <SceneSVT key={m.poste} api={api} cadrage={vue} label={LABEL[m.poste]} controles={{ min: 0.8, max: 14, polaire: 1.5 }} distanceVise={2.2}>
      {m.poste === 'vaccin' || m.poste === 'serum' ? <Exterieur soleil={SOLEIL} etendueOmbres={5} /> : <Laboratoire table={[9, 6]} etendueOmbres={5} moderne fond={m.poste !== 'traitement'} tour={2.6} plateau="verre" />}
      <Poste m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

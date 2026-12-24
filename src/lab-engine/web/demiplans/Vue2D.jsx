'use client';
// Tableau des contraintes en 2D : on touche un point du quadrillage pour choisir une plantation.
import { useStore } from 'zustand';
import { ecrireRegle } from '@/lab-engine/models/demiplans/moteur';
import Graphique2D from '../commun/Graphique2D';
import { AXE, figureDe } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <Graphique2D
      axeX={AXE}
      axeY={AXE}
      titreX="x : planches de tomates"
      titreY="y : planches d’oignons"
      {...figureDe(m)}
      poignee={{ x: m.x, y: m.y, couleur: r.permis ? '#1f9d4d' : '#d2422f' }}
      onPoint={actions.placer}
      label={`Contraintes ${ecrireRegle(m)}`}
      pied={`${ecrireRegle(m)}   (${m.x} ; ${m.y}) ${r.permis ? 'convient' : 'ne convient pas'}`}
    />
  );
}

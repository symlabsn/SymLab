'use client';
// Histogramme ou polygone des effectifs cumulés en 2D.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { lotDe } from '@/lab-engine/models/calibre/modele';
import Graphique2D from '../commun/Graphique2D';
import { AXE_X, graphe } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const g = graphe(m, r);
  return (
    <Graphique2D
      axeX={AXE_X}
      titreX="masse (g)"
      {...g}
      onPoint={m.vue === 'cumules' ? (x) => actions.curseur(x) : undefined}
      label={`${m.vue === 'cumules' ? 'Polygone des effectifs cumulés' : 'Histogramme'} de ${lotDe(m).nom}`}
      pied={m.vue === 'cumules' ? `${fr(Math.round(r.auCurseur * 10) / 10)} mangues pèsent moins de ${fr(m.curseur)} g` : `${lotDe(m).nom} : ${m.peses} mangues`}
    />
  );
}

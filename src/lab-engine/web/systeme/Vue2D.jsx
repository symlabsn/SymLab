'use client';
// Tableau des droites en 2D, avec les deux commandes écrites au-dessous.
import { useStore } from 'zustand';
import { ecrireLigne, prix } from '@/lab-engine/models/systeme/moteur';
import Graphique2D from '../commun/Graphique2D';
import { AXE, droitesDe } from './figure';

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const ok = r.point.every(Boolean);
  return (
    <Graphique2D
      axeX={AXE}
      axeY={AXE}
      titreX="x : prix d’une bouteille (F)"
      titreY="y : prix d’une mangue (F)"
      droites={droitesDe(m)}
      points={[{ x: m.essai.x, y: m.essai.y, couleur: ok ? '#1f9d4d' : '#f0a51e', label: `(${prix(m.essai.x)} ; ${prix(m.essai.y)})` }]}
      onPoint={(x, y) => actions.placer(x, y)}
      label={`Droites ${r.depart.join(' et ')}`}
      pied={r.solution ? `Solution : ${r.solution}` : m.lignes.map((l, i) => `(${i + 1}) ${ecrireLigne(l)}`).join('   ')}
    />
  );
}

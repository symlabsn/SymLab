'use client';
// Genèse d'un sol en 3D (SVT 5e, L10) : roche qui s'altère, sacs de litière, bloc qui s'épaissit, blocs
// comparés, champ en pente.
import { useRef } from 'react';
import { useStore } from 'zustand';
import { Calque } from '../fougere/Scene3D';
import { SceneSVT } from '../svt3d/Ambiance';
import { Facteurs3D, LIMITES_BLOC, Temps3D, cadrageFacteurs, cadrageTemps } from './Bloc3D';
import Litiere3D, { LIMITES_LITIERE, cadrageLitiere } from './Litiere3D';
import Proteger3D, { LIMITES_PROTEGER, cadrageProteger } from './Proteger3D';
import Roche3D, { LIMITES_ROCHE, cadrageRoche } from './Roche3D';
import { legendesVisibles } from './affichage';

const POSTES = {
  roche: [Roche3D, cadrageRoche, LIMITES_ROCHE, 'Bloc de granite qui se fissure, avec un bac de sable et un bac d’argile'],
  litiere: [Litiere3D, cadrageLitiere, LIMITES_LITIERE, 'Trois sacs de feuilles mortes posés sur la terre'],
  temps: [Temps3D, cadrageTemps, LIMITES_BLOC, 'Bloc de roche dont le sol s’épaissit au fil des siècles'],
  facteurs: [Facteurs3D, cadrageFacteurs, LIMITES_BLOC, 'Deux blocs de sol, témoin et essai'],
  proteger: [Proteger3D, cadrageProteger, LIMITES_PROTEGER, 'Champ de mil en pente, coupé pour montrer la terre'],
};
export default function Scene3D({ store, actions, api }) {
  const g = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const calque = useRef(null);
  const [Scene, cadrage, limites, label] = POSTES[g.poste];
  const liste = legendesVisibles(g);
  return (
    <>
      <SceneSVT key={g.poste} api={api} cadrage={cadrage} fov={36} label={label} controles={limites}>
        <Scene g={g} res={res} actions={actions} choisi={extra.choisi ?? null} calque={calque} />
      </SceneSVT>
      {liste.length > 0 && <Calque key={`l-${liste.map((x) => x.id).join('')}`} calque={calque} liste={liste} choisi={extra.choisi} vus={g.vus} onChoisir={actions.legende} />}
    </>
  );
}

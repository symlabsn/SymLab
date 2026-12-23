'use client';
// Origine des roches sédimentaires en 3D (SVT 5e, L11) : rivière coupée de la montagne à la mer, grain usé par
// l'eau ou le vent, bassin où les couches s'empilent, cinq roches à examiner.
import { useRef } from 'react';
import { useStore } from 'zustand';
import { Calque } from '../fougere/Scene3D';
import { SceneSVT } from '../svt3d/Ambiance';
import Bassin3D, { LIMITES_BASSIN, cadrageBassin } from './Bassin3D';
import Grains3D, { LIMITES_GRAINS, cadrageGrains } from './Grains3D';
import Roches3D, { LIMITES_ROCHES, cadrageRoches } from './Roches3D';
import Voyage3D, { LIMITES_VOYAGE, cadrageVoyage } from './Voyage3D';
import { legendesVisibles } from './affichage';

const POSTES = {
  voyage: [Voyage3D, cadrageVoyage, LIMITES_VOYAGE, 'Paysage coupé, de la montagne à la mer, avec une rivière qui transporte des grains'],
  grains: [Grains3D, cadrageGrains, LIMITES_GRAINS, 'Grain de quartz très agrandi et trois sables sous des loupes'],
  bassin: [Bassin3D, cadrageBassin, LIMITES_BASSIN, 'Bassin coupé où les sédiments s’empilent en couches'],
  roches: [Roches3D, cadrageRoches, LIMITES_ROCHES, 'Cinq roches sédimentaires, une loupe, une pointe et deux flacons'],
};
export default function Scene3D({ store, actions, api }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const calque = useRef(null);
  const [Scene, cadrage, limites, label] = POSTES[s.poste];
  const liste = legendesVisibles(s, res);
  return (
    <>
      <SceneSVT key={s.poste} api={api} cadrage={cadrage} fov={36} label={label} controles={limites}>
        <Scene s={s} res={res} actions={actions} extra={extra} choisi={extra.choisi ?? null} calque={calque} />
      </SceneSVT>
      {liste.length > 0 && <Calque key={`l-${liste.length}`} calque={calque} liste={liste} choisi={extra.choisi} vus={[]} onChoisir={actions.legende} />}
    </>
  );
}

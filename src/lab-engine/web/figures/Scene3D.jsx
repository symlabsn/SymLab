'use client';
// Atelier de géométrie : la planche aimantée sur la table, ou l'objet réel qui a la même forme.
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import Planche3D, { cadragePlanche } from './Planche3D';
import Objet3D, { cadrageObjet } from './Objets3D';

export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra ?? {});
  const objet = m.lieu === 'objet';
  return (
    <SceneSVT
      key={objet ? `objet-${m.famille}` : 'planche'}
      api={api}
      cadrage={objet ? cadrageObjet(m, r) : cadragePlanche}
      label={objet ? 'Objet réel qui a la forme de la figure' : 'Planche aimantée quadrillée : fais glisser les aimants pour déformer la figure'}
      controles={objet ? { min: 1.2, max: 16, polaire: 1.5 } : { min: 1.6, max: 12, polaire: 1.3 }}
      exposition={objet ? 1 : 0.95}
    >
      {objet ? <Objet3D m={m} r={r} /> : <Planche3D m={m} r={r} extra={extra} actions={actions} />}
    </SceneSVT>
  );
}

'use client';
// Réflexion et réfraction : disque gradué, bougies et vitre, pièce au fond de l'eau.
import { useStore } from 'zustand';
import { SceneSVT } from '../svt3d/Ambiance';
import { ChambreNoire } from '../optique/Penombre';
import { Bassine3D, OEIL, place } from './Bassine3D';
import { Bougies3D, K } from './Bougies3D';
import { Disque3D } from './Disque3D';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  miroir: (a) => ({ position: [0.5, 2.6, e(a, 8.4, 7.6)], cible: [a < 1 ? 0.45 : 0.15, 1.4, 0] }),
  image: (a) => ({ position: [e(a, -6.3, -6), 2.7, e(a, 4.3, 3.7)], cible: [0.35, a < 1 ? 0.2 : 0.75, 0] }),
  piece: (a) => ({ position: [0.4, 3.2, e(a, 9.4, 10.6)], cible: [a < 1 ? 0.9 : 0.45, 1.3, 0] }),
  entiere: (a) => ({ position: [-0.4, 3.9, e(a, 5.4, 5)], cible: [-0.9, a < 1 ? 0 : 0.35, 0] }),
  oeil: () => ({ position: OEIL, cible: place(3, 3) }),
};
CADRES.bloc = CADRES.miroir;
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra);
  const sel = useStore(store, (s) => s.selection);
  const oeil = m.poste === 'piece' && !!extra.oeil;
  const coupe = !oeil && !extra.entiere;
  const image = m.poste === 'image';
  return (
    <SceneSVT
      api={api}
      cadrage={CADRES[oeil ? 'oeil' : m.poste === 'piece' && extra.entiere ? 'entiere' : m.poste]}
      label={{ miroir: 'Disque gradué avec un miroir', bloc: 'Disque gradué avec un demi-cylindre', image: 'Bougies de part et d’autre d’une vitre', piece: 'Pièce au fond d’une bassine' }[m.poste]}
      controles={{ min: oeil ? 1 : 2, max: 16, polaire: 1.5 }}
      distanceVise={4}
      colonne={!oeil}
    >
      <ChambreNoire plafond={m.poste === 'piece'} lueur={image ? 0.35 : 0.8} />
      <pointLight position={image ? [-m.d * K, 1.2, 0.05] : [2.4, 4.2, 3.6]} color={image ? '#ffb15a' : '#fff1d6'} intensity={image ? 7 : m.poste === 'piece' ? 0 : 14} distance={14} decay={1.6} />
      {(m.poste === 'miroir' || m.poste === 'bloc') && <Disque3D {...{ m, r, actions, sel }} />}
      {image && <Bougies3D {...{ m, r, actions, sel }} />}
      {m.poste === 'piece' && <Bassine3D {...{ m, r, actions, sel, coupe }} />}
    </SceneSVT>
  );
}

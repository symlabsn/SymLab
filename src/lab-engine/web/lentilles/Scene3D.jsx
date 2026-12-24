'use client';
// Lentilles minces : banc d'optique dans une salle obscurcie et maquette d'œil avec verres d'essai.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { ChambreNoire } from '../optique/Penombre';
import { SceneSVT } from '../svt3d/Ambiance';
import { Banc, X, Y } from './Banc';
import { PosteOeil } from './Oeil';

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  foyer: (a) => ({ position: [e(a, 4.9, 4.4), 3.9, e(a, 8.4, 7.6)], cible: [a < 1 ? 0 : -0.45, a < 1 ? 0.7 : 1.05, -0.4] }),
  image: (a) => ({ position: [e(a, 6.9, 6.4), 4.4, e(a, 9, 8)], cible: [a < 1 ? 0.2 : 0.75, a < 1 ? 0.6 : 0.95, -0.2] }),
  oeil: (a) => ({ position: [0.7, 3.5, e(a, 10.4, 9.6)], cible: [a < 1 ? 0.1 : 0.5, a < 1 ? 1 : 1.6, -0.2] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra);
  const sel = useStore(store, (s) => s.selection);
  const vue = m.poste === 'image' ? extra.vue ?? 'banc' : 'banc';
  const cadre = useMemo(() => {
    if (vue === 'loupe') return () => ({ position: [X(m.xl) + 1.9, Y + 0.1, 0.16], cible: [X(m.xl) - 0.4, Y, 0] });
    if (vue === 'ecran') return () => ({ position: [X(m.xe) + 3.7, Y + 0.45, 0.9], cible: [X(m.xe), Y, 0] });
    return CADRES[m.poste];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vue, m.poste, vue === 'loupe' ? m.xl : vue === 'ecran' ? m.xe : 0]);
  const oeil = m.poste === 'oeil';
  return (
    <SceneSVT api={api} cadrage={cadre} label={{ foyer: 'Banc d’optique : faisceau parallèle, lentille et écran', image: 'Banc d’optique : objet lumineux, lentille et écran', oeil: 'Maquette d’œil ouverte, verre d’essai et tablette' }[m.poste]} controles={{ min: 0.8, max: 18, polaire: 1.5 }} distanceVise={vue === 'banc' ? 4 : 1.2} colonne={vue === 'banc'}>
      <ChambreNoire plafond={oeil} lueur={0.42} table={TABLE} />
      <pointLight position={[2.4, 5, 4.6]} color="#fff1d6" intensity={oeil ? 0 : 16} distance={16} decay={1.6} />
      <pointLight position={oeil ? [0.4, 3.6, 4.6] : [X(m.xo) + 0.5, Y, 0.1]} color={oeil ? '#fff3df' : '#ffd99a'} intensity={oeil ? 18 : m.poste === 'image' ? 2.4 : 0} distance={12} decay={1.6} />
      {oeil ? <PosteOeil {...{ m, r, actions, sel }} /> : <Banc {...{ m, r, actions, sel, extra }} />}
    </SceneSVT>
  );
}
const TABLE = [13, 7.4];

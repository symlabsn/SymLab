'use client';
// Diversité des sols en 3D (SVT 5e, L9) : blocs coupés, bocaux de sédimentation, cube de terre grossi,
// colonnes d'infiltration.
import { useRef } from 'react';
import { useStore } from 'zustand';
import { Calque } from '../fougere/Scene3D';
import { SceneSVT } from '../svt3d/Ambiance';
import Bocal3D, { LIMITES_BOCAL, cadrageBocal } from './Bocal3D';
import Eau3D, { LIMITES_EAU, cadrageEau } from './Eau3D';
import Profil3D, { LIMITES_PROFIL, cadrageProfil } from './Profil3D';
import Texture3D, { LIMITES_TEXTURE, cadrageTexture } from './Texture3D';
import { legendesVisibles } from './affichage';

const POSTES = {
  profil: [Profil3D, cadrageProfil, LIMITES_PROFIL, 'Bloc de sol coupé, avec ses couches et ses plantes'],
  bocal: [Bocal3D, cadrageBocal, LIMITES_BOCAL, 'Quatre bocaux de terre et d’eau au repos'],
  texture: [Texture3D, cadrageTexture, LIMITES_TEXTURE, 'Cube de terre très grossi et terre roulée sur une planche'],
  eau: [Eau3D, cadrageEau, LIMITES_EAU, 'Quatre colonnes de terre au-dessus de béchers gradués'],
};
export default function Scene3D({ store, actions, api }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const calque = useRef(null);
  const [Scene, cadrage, limites, label] = POSTES[s.poste];
  const liste = legendesVisibles(s);
  return (
    <>
      <SceneSVT key={s.poste} api={api} cadrage={cadrage} fov={36} label={label} controles={limites}>
        <Scene s={s} res={res} actions={actions} choisi={extra.choisi ?? null} calque={calque} />
      </SceneSVT>
      {liste.length > 0 && <Calque key={`l-${s.poste}-${s.sol}`} calque={calque} liste={liste} choisi={extra.choisi} vus={s.poste === 'profil' ? s.vus : []} onChoisir={actions.legende} />}
    </>
  );
}

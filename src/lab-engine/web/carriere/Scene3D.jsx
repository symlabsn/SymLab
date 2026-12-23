'use client';
// Carrière de calcaire en 3D (SVT 5e, L12) : usages des roches, carte des sites, exploitation, remise en état.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import { Calque } from '../fougere/Scene3D';
import { SceneSVT } from '../svt3d/Ambiance';
import Paysage3D, { LIMITES_PAYSAGE, cadrageCarriere, cadrageCarte } from './Paysage3D';
import Usages3D, { LIMITES_USAGES, cadrageUsages } from './Usages3D';
import { legendesVisibles } from './affichage';

const POSTES = {
  usages: [Usages3D, cadrageUsages, LIMITES_USAGES, 'Cinq roches et cinq objets de la vie courante sur une table'],
  carte: [Paysage3D, cadrageCarte, LIMITES_PAYSAGE, 'Maquette du pays vue de haut : village, champs, plateau et trois sites possibles'],
  carriere: [Paysage3D, null, LIMITES_PAYSAGE, 'Maquette coupée : carrière en gradins, engins, couches de roche et nappe d’eau'],
  apres: [Paysage3D, null, LIMITES_PAYSAGE, 'Ancienne carrière après la fin de l’exploitation'],
};
export default function Scene3D({ store, actions, api }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  const calque = useRef(null);
  const [Scene, cadrage, limites, label] = POSTES[s.poste];
  const vue = useMemo(() => cadrage ?? cadrageCarriere(s.site), [cadrage, s.site]);
  const liste = legendesVisibles(s);
  return (
    <>
      <SceneSVT key={cadrage ? s.poste : `${s.poste}-${s.site}`} api={api} cadrage={vue} fov={36} label={label} controles={limites}>
        <Scene s={s} res={res} actions={actions} choisi={extra.choisi ?? null} calque={calque} />
      </SceneSVT>
      {liste.length > 0 && <Calque key={`l-${s.poste}`} calque={calque} liste={liste} choisi={extra.choisi} vus={[]} onChoisir={actions.legende} />}
    </>
  );
}

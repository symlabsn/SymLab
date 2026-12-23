'use client';
// « Eau à traiter » (SVT 6e, L11) : trois eaux, un filtre à sable, une plaque pour faire bouillir,
// de l'eau de Javel et un microscope. L'échantillon glisse d'un poste à l'autre ; la loupe ne
// montre les vibrions qu'une fois l'échantillon regardé au microscope.
import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { useStore } from 'zustand';
import { SOURCES_EAU, nomEau, qualiteEau } from '@/lab-engine/models/quartier/atelier';
import { Etiquette, Exterieur, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { Echantillon, Filtre, FlaconJavel, Minuteur, Reserve, VibrionGeant, Vibrions } from '../svt3d/eau';
import { Neem } from '../svt3d/flore';
import { Bulle } from '../svt3d/loupe';
import { Microscope } from '../svt3d/microscope';
import { MurEnceinte } from '../svt3d/objets';
import { PlaqueChauffante } from '../svt3d/verrerie';
import { T, Table } from './commun3d';

const SOURCES = { marigot: -1.42, puits: -1.03, robinet: -0.64 };
// Où se tient l'échantillon : [x, y, z] au-dessus de la table.
const POSTES = { depart: [-1.03, 0, 0.4], filtre: [-0.12, 0, -0.18], ebullition: [0.42, 0.2, 0.24], javel: [0.8, 0, 0.42], microscope: [0.98, 0, 0.46] };
const LOUPE = [0.98, 1.36, -0.2];
export const cadrageEau = (aspect) => {
  const d = Math.max(4.1, 5.4 / Math.max(0.55, aspect));
  return { position: [0.1, T + 0.55 + d * 0.28, d * 0.96], cible: [0.1, T + 0.55, 0] };
};

function Mobile({ poste, children }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const but = POSTES[poste];
  useFrame((_, dt) => {
    const g = ref.current;
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 4) : 1;
    const loin = Math.hypot(but[0] - g.position.x, but[2] - g.position.z);
    g.position.x += (but[0] - g.position.x) * k;
    g.position.z += (but[2] - g.position.z) * k;
    // Il passe au-dessus des autres objets avant de se poser.
    g.position.y += (but[1] + Math.min(0.32, loin * 1.2) - g.position.y) * k;
  });
  return <group ref={ref}>{children}</group>;
}

export default function EauMacro({ store, actions, api }) {
  const s = useStore(store, (x) => x.montage.atelier);
  const { regard, vueAtelier = 0 } = useStore(store, (x) => x.extra) ?? {};
  const q = qualiteEau(s);
  const dernier = s.traitements.at(-1);
  const poste = s.vu ? 'microscope' : (dernier ?? 'depart');
  const avant = qualiteEau({ source: s.source, traitements: [] });
  useEffect(() => {
    if (!api?.current || !vueAtelier) return;
    if (regard === 'filtre') api.current.viser([-0.12, T + 0.62, 0], 2.5, [0.05, 0.22, 1]);
    else if (regard === 'loupe') api.current.viser([0.86, T + 0.78, 0], 3.9, [0.02, 0.16, 1]);
    else if (regard === 'vibrion') api.current.viser([1.55, T + 0.2, 0.5], 1.5, [0.05, 0.4, 1]);
    else if (regard === 'javel') api.current.viser([0.85, T + 0.3, 0.2], 2.1, [0.05, 0.3, 1]);
    else api.current.recentrer();
  }, [regard, vueAtelier, api]);
  return (
    <>
      <Exterieur soleil={[-0.4, 0.8, 0.55]} etendueOmbres={4.5} sol="sable" cible={[0, 0.6, 0]} intensite={3.4} />
      <MurEnceinte position={[0, 0, -4.4]} longueur={16} hauteur={1.8} />
      <Neem position={[-5.4, 0, -5.6]} graine={12} scale={0.8} />
      <Table />
      <group position={[0, T, 0]}>
        {Object.entries(SOURCES).map(([k, x]) => (
          <Interactif key={k} position={[x, 0, -0.32]} onSelect={() => actions.choisirSource(k)} nom={`Eau du ${SOURCES_EAU[k].nom}`} rayon={0.24} hauteurNom={0.66} actif={s.source === k}>
            <Reserve scale={1.32} nom={SOURCES_EAU[k].court} trouble={SOURCES_EAU[k].trouble} />
          </Interactif>
        ))}
        <Interactif position={[-0.12, 0, -0.18]} onSelect={() => actions.traiterEau('filtre')} nom="Filtre : tissu, sable, gravier" rayon={0.26} hauteurNom={1.36} halo={false}>
          <Filtre scale={1.28} coule={dernier === 'filtre' && !s.vu} trouble={avant.trouble} />
        </Interactif>
        <Interactif position={[0.42, 0, 0.2]} onSelect={() => actions.traiterEau('ebullition')} nom="Faire bouillir" rayon={0.28} hauteurNom={0.36}>
          <group scale={[2.2, 3.6, 2.2]}>
            <PlaqueChauffante allumee={dernier === 'ebullition' && !s.vu} />
          </group>
        </Interactif>
        <Interactif position={[0.74, 0, -0.2]} onSelect={() => actions.traiterEau('javel')} nom="Eau de Javel, à la dose indiquée" rayon={0.18} hauteurNom={0.55}>
          <FlaconJavel scale={1.35} />
        </Interactif>
        <Minuteur position={[0.98, 0.115, -0.08]} rotation={[0, -0.1, 0]} scale={1.3} marche={s.traitements.includes('javel')} />
        <Mobile poste={poste}>
          <Echantillon trouble={q.trouble} bout={dernier === 'ebullition' && !s.vu} />
        </Mobile>
        <Interactif position={[1.42, 0, -0.2]} onSelect={() => actions.examinerEau(null)} nom="Regarder au microscope" rayon={0.24} hauteurNom={0.8} halo={false}>
          <group rotation={[0, -0.5, 0]} scale={1.95}>
            <Microscope lampe={70} objectif={40} vis={57} prep="eau" />
          </group>
        </Interactif>
        <Bulle position={LOUPE} rayon={0.42} rotation={[-0.1, -0.12, 0]} fond={s.vu ? (q.trouble > 0.3 ? '#8d8152' : '#5fa6c9') : '#39455a'}>
          {s.vu && <Vibrions vivants={q.vibrions} morts={Math.max(0, SOURCES_EAU[s.source].vibrions - q.vibrions) * (s.traitements.some((t) => t !== 'filtre') ? 0.5 : 0)} graine={4} />}
        </Bulle>
        <Etiquette position={[LOUPE[0], LOUPE[1] - 0.52, 0]} variante="cu-tag">
          {s.vu ? (q.vibrions ? `${q.vibrions} vibrions vivants` : 'aucun vibrion vivant') : 'pas encore regardée'}
        </Etiquette>
        <Interactif position={[1.5, 0.18, 0.52]} onSelect={() => actions.regarder('vibrion')} nom="Vibrion cholérique géant : corps en virgule, flagelle" rayon={0.3} hauteurNom={0.35} halo={false}>
          <VibrionGeant scale={0.72} />
        </Interactif>
        {regard !== 'loupe' && (
          <Etiquette position={[-0.5, 1.5, -0.1]} variante="cu-tag cu-tag--choisi">
            <strong>{nomEau(s)}</strong> : {q.claire ? 'claire' : 'trouble'}
          </Etiquette>
        )}
      </group>
    </>
  );
}

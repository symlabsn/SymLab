'use client';
// Jardin maraîcher des Niayes : dix planches, un bassin dont le niveau baisse, une ardoise de règles
// et un tableau où chaque point est une plantation.
import { useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { EAU, PLACES, contraintes } from '@/lab-engine/models/demiplans/modele';
import { ecrireCalcul, ecrireContrainte } from '@/lab-engine/models/demiplans/moteur';
import { Apparait, useSuivi } from '../cadre/pieces';
import { TableauGraphique } from '../commun/TableauGraphique';
import { PlancheCultivee } from '../commun/maraichage';
import { Ardoise } from '../commun/marche';
import { Etiquette, Exterieur, Interactif, SceneSVT, avecVent } from '../svt3d/Ambiance';
import { Arrosoir } from '../svt3d/ferme';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { enduit, repeter } from '../svt3d/textures';
import { Maison } from '../svt3d/village';
import { AXE, figureDe } from './figure';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const ciment = () => mat('ciment', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#b9b4a8'), 2, 1), roughness: 0.95 }));
/** Dix planches sur deux rangs, puis quatre places de trop sur l'allée. */
const PLACE = (i) => (i < PLACES ? [((i % 5) - 2) * 1.02, 0, i < 5 ? 0.15 : 1.0] : [(i - PLACES - 1.5) * 1.02, 0, 1.92]);
const TOUTES = PLACES + 4;

function Planches({ m }) {
  return Array.from({ length: TOUTES }, (_, i) => {
    const culture = i < m.x ? 'tomate' : i < m.x + m.y ? 'oignon' : null;
    const trop = i >= PLACES;
    return (
      <group key={i} position={PLACE(i)}>
        {!trop && <PlancheCultivee scale={0.62} />}
        {['tomate', 'oignon'].map((c) => (
          <Apparait key={c} on={culture === c}>
            <PlancheCultivee culture={c} scale={0.625} />
          </Apparait>
        ))}
        {trop && culture && (
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.04, 0.7]} />
            <meshBasicMaterial color="#d2422f" transparent opacity={0.45} depthWrite={false} />
          </mesh>
        )}
      </group>
    );
  });
}
/** Bassin circulaire en ciment ; le niveau suit l'eau qui reste. */
function Bassin({ reste }) {
  const eau = useRef();
  useSuivi(Math.max(0, reste) / EAU, (v) => {
    if (!eau.current) return;
    eau.current.position.y = 0.08 + v * 0.62;
    eau.current.visible = v > 0.005;
  }, 3);
  return (
    <group>
      <mesh material={ciment()} castShadow receiveShadow position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.72, 0.75, 0.8, 48, 1, true]} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.63, 0.63, 0.8, 48, 1, true]} />
        <meshStandardMaterial color="#9fa9a4" side={THREE.BackSide} roughness={0.9} />
      </mesh>
      <mesh material={ciment()} position={[0, 0.8, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[0.63, 0.72, 48]} />
      </mesh>
      <mesh material={ciment()} position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.64, 40]} />
      </mesh>
      <mesh ref={eau} rotation={[-Math.PI / 2, 0, 0]} material={mat('eau', () => avecVent(new THREE.MeshPhysicalMaterial({ color: '#3b8fb5', roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.88 }), 0, 'bassin'))}>
        <circleGeometry args={[0.63, 48]} />
      </mesh>
      {[0.25, 0.5, 0.75].map((k) => (
        <mesh key={k} position={[0, 0.08 + k * 0.62, -0.625]}>
          <boxGeometry args={[0.16, 0.012, 0.01]} />
          <meshBasicMaterial color="#c8261e" />
        </mesh>
      ))}
      <Etiquette position={[0, 1.02, 0]} variante={reste >= 0 ? 'fg-mesure' : 'fg-diagonale'}>{reste >= 0 ? `reste ${reste} m³` : `manque ${-reste} m³`}</Etiquette>
    </group>
  );
}
const zoneHerbe = (q) => {
  const [x, z] = [-9 + q() * 18, -9 + q() * 15];
  return Math.abs(x) < 3.4 && z > -2.6 && z < 2.6 ? [x < 0 ? x - 4 : x + 4, z] : [x, z];
};
const cadrage = (aspect) => {
  const d = Math.max(0.95, 0.96 / aspect);
  const x = aspect < 0.9 ? 0.1 : 0.05;
  return { position: [x, 4.2 * d, 7.3 * d], cible: [x, 0.95, -0.55] };
};
const POSE = { position: [1.45, 2.2, -2.4], rotation: [-0.08, -0.08, 0] };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const vise = useStore(store, (s) => s.extra?.contrainte ?? 0);
  const c = contraintes(m);
  const lignes = c.flatMap((k, i) => [[`${c.length > 1 && i === vise ? '▸ ' : ''}${ecrireContrainte(k)}`, 74, ['#9cc4ff', '#ffb48a'][i]], [`${ecrireCalcul(k, m.x, m.y)} : ${r.verifies[i] ? 'vrai' : 'faux'}`, 46, r.verifies[i] ? '#8ff0a8' : '#ff9d8a']]);
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Jardin maraîcher, bassin et tableau des contraintes" controles={{ min: 2, max: 16, polaire: 1.5 }} fov={40}>
      <Exterieur soleil={[-0.5, 0.75, 0.5]} etendueOmbres={6} brume={[24, 95]} />
      <Interactif nom="Planches cultivées" position={[0, 0, 0]} hauteurNom={0.8} halo={false} actif={sel === 'planches'} onSelect={() => actions.voir('planches')}>
        <Planches m={m} />
      </Interactif>
      <Etiquette position={[-2.05, 0.05, 1.62]} variante="fg-aire">{`x = ${m.x} tomates`}</Etiquette>
      <Etiquette position={[-0.95, 0.05, 1.62]} variante="fg-mesure">{`y = ${m.y} oignons`}</Etiquette>
      <Interactif nom="Bassin d’irrigation" position={[-1.75, 0, -1.45]} hauteurNom={1.4} halo={false} actif={sel === 'bassin-eau'} onSelect={() => actions.voir('bassin-eau')}>
        <Bassin reste={r.reste} />
      </Interactif>
      <Interactif nom="Ardoise des contraintes" position={[-1.5, 1.95, -3.2]} rotation={[0, 0.12, 0]} hauteurNom={0.8} halo={false} actif={sel === 'ardoise-regles'} onSelect={() => actions.voir('ardoise-regles')}>
        <Ardoise l={1.75} h={c.length > 1 ? 1.05 : 0.62} lignes={lignes} />
        {[-0.75, 0.75].map((x) => (
          <mesh key={x} position={[x, -1.2, -0.07]} castShadow>
            <boxGeometry args={[0.07, 1.8, 0.06]} />
            <meshStandardMaterial color="#6b4526" roughness={0.9} />
          </mesh>
        ))}
      </Interactif>
      <TableauGraphique
        monde={POSE}
        axeX={AXE}
        axeY={AXE}
        l={2.05}
        h={1.85}
        marge={0.42}
        pieds={0.8}
        titreX="x : planches de tomates"
        titreY="y : planches d’oignons"
        onTouche={() => actions.voir('tableau-zones')}
        {...figureDe(m)}
        poignee={{ x: m.x, y: m.y, couleur: r.permis ? '#1f9d4d' : '#d2422f', onGlisse: actions.placer, onTouche: () => actions.voir('tableau-zones') }}
      >
        <Etiquette position={[(m.x / 12 - 0.5) * 2.05 + (m.x > 9 ? -0.3 : 0.3), (m.y / 12 - 0.5) * 1.85 + 0.18, 0.15]} variante={r.permis ? 'fg-aire' : 'fg-diagonale'}>{`(${m.x} ; ${m.y})`}</Etiquette>
      </TableauGraphique>
      <Habitant qui="femme" allure={1} pose="puiser" position={[-2.95, 0, 0.35]} rotation={[0, 0.25, 0]} />
      <Arrosoir position={[-2.72, 0.02, -0.55]} rotation={[0, 0.6, 0]} />
      <Neem position={[-6, 0, -6.5]} graine={4} />
      <Baobab position={[8, 0, -13]} />
      <Maison n={1} position={[4.6, 0, -8.5]} rotation={[0, -0.4, 0]} />
      <Herbes zone={zoneHerbe} nombre={420} />
    </SceneSVT>
  );
}

'use client';
// Poste « Wagonnet » : une benne de sel sur rails, au bord du lac Rose, poussée dans quatre directions.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ANGLES } from '@/lab-engine/models/travail/modele';
import { fr } from '@/lab-engine/core/atelier';
import { une } from '../commun/mesures';
import { matBois } from '../commun/marche';
import { TEINTES, VecteurForce } from '../forces/Vecteurs';
import { plastiqueNoir, useToile } from '../paillasse/verres';
import { Etiquette, Exterieur, Interactif } from '../svt3d/Ambiance';
import { fbm3 } from '../svt3d/bruit';
import { Habitant } from '../svt3d/habitants';
import { metalBrosse, repeter } from '../svt3d/textures';
import { Pirogue } from '../svt3d/vehicules';
import { Afficheur, Defilant, Recule, SolDefilant, useFilm } from './Defile';

/** Tas de sel : dôme bosselé, sommet arrondi. */
export const geoTas = (graine) =>
  une(`tas${graine}`, () => {
    const g = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const r = Math.hypot(x, z);
      // Pente presque droite d'un tas versé, pied étalé.
      const h = Math.max(0, 1 - r) ** 0.9;
      const b = fbm3(x * 2.4 + graine * 5, y * 2.4, z * 2.4, 4);
      p.setXYZ(i, x * (1 + b * 0.16), h * (1 + b * 0.14), z * (1 + b * 0.16));
    }
    g.computeVertexNormals();
    return g;
  });
export const matSel = () => une('sel', () => new THREE.MeshPhysicalMaterial({ color: '#f4f1ee', roughness: 0.75, sheen: 0.4, sheenColor: new THREE.Color('#ffd9e2'), sheenRoughness: 0.6 }));
const matBenne = () => une('benne', () => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 0.8, 0.8), color: '#b8562c', roughness: 0.62, metalness: 0.35, side: THREE.DoubleSide }));
const matAcier = () => une('acier-rail', () => new THREE.MeshStandardMaterial({ color: '#6d6a68', roughness: 0.45, metalness: 0.85 }));
const L = 1.35;
/** Tôle pliée en V arrondi, fermée par deux flasques. */
const geoBenne = () =>
  une('geo-benne', () => {
    const bord = [[-0.62, 1.18], [-0.58, 0.86], [-0.34, 0.56], [-0.14, 0.5], [0.14, 0.5], [0.34, 0.56], [0.58, 0.86], [0.62, 1.18]];
    const dedans = bord.map(([z, y]) => [z * 0.95, y + (y < 1.1 ? 0.03 : 0)]).reverse();
    const s = new THREE.Shape([...bord, ...dedans].map(([a, b]) => new THREE.Vector2(a, b)));
    const g = new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: false });
    g.translate(0, 0, -L / 2);
    g.rotateY(Math.PI / 2);
    const f = new THREE.ExtrudeGeometry(new THREE.Shape(bord.map(([a, b]) => new THREE.Vector2(a, b))), { depth: 0.03, bevelEnabled: false });
    f.rotateY(Math.PI / 2);
    return [g, f];
  });
function RoueRail({ film, ...props }) {
  const ref = useRef();
  useFrame(() => ref.current && (ref.current.rotation.z = -film.current.d / 0.17));
  return (
    <group {...props}>
      <group ref={ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={matAcier()} castShadow>
          <cylinderGeometry args={[0.17, 0.17, 0.07, 30]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.045]} material={matAcier()}>
          <cylinderGeometry args={[0.2, 0.2, 0.02, 30]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, 0, 0.037]} rotation={[0, 0, (i * Math.PI) / 3]} material={plastiqueNoir()}>
            <boxGeometry args={[0.27, 0.035, 0.012]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
function Wagon({ film }) {
  const [benne, flasque] = geoBenne();
  return (
    <group>
      <mesh geometry={benne} material={matBenne()} castShadow receiveShadow />
      {[-L / 2, L / 2 - 0.03].map((x) => <mesh key={x} geometry={flasque} position={[x, 0, 0]} material={matBenne()} castShadow receiveShadow />)}
      {[-0.45, 0, 0.45].map((x) => (
        <mesh key={x} position={[x, 1.02, 0.605]} rotation={[0.12, 0, 0]} material={matBenne()} castShadow>
          <boxGeometry args={[0.05, 0.34, 0.04]} />
        </mesh>
      ))}
      <mesh geometry={geoTas(1)} material={matSel()} position={[0, 1.12, 0]} scale={[0.7, 0.36, 0.58]} castShadow receiveShadow />
      {[-0.24, 0.24].map((z) => (
        <mesh key={z} position={[0, 0.4, z]} material={plastiqueNoir()} castShadow>
          <boxGeometry args={[1.62, 0.1, 0.07]} />
        </mesh>
      ))}
      {[-0.5, 0.5].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.47, 0]} material={plastiqueNoir()} castShadow>
            <boxGeometry args={[0.08, 0.1, 0.66]} />
          </mesh>
          <mesh position={[x, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={matAcier()}>
            <cylinderGeometry args={[0.03, 0.03, 0.7, 12]} />
          </mesh>
          <RoueRail film={film} position={[x, 0.25, 0.3]} />
          <RoueRail film={film} position={[x, 0.25, -0.3]} rotation={[0, Math.PI, 0]} />
        </group>
      ))}
      {[-0.86, 0.86].map((x) => (
        <mesh key={x} position={[x, 0.4, 0]} rotation={[0, 0, Math.PI / 2]} material={matAcier()} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 0.09, 20]} />
        </mesh>
      ))}
    </group>
  );
}
function Borne({ k, actif }) {
  const map = useToile((g, l, h) => {
    g.fillStyle = k % 5 === 0 ? '#c9253a' : '#ffffff';
    g.fillRect(0, 0, l, h);
    g.fillStyle = k % 5 === 0 ? '#ffffff' : '#16203a';
    g.font = `800 ${h * 0.62}px system-ui`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`${k} m`, l / 2, h * 0.54);
  }, k, 192, 96);
  return (
    <group position={[k, 0, 0.98]}>
      <mesh position={[0, 0.14, 0]} material={matBois('fonce')} castShadow>
        <boxGeometry args={[0.045, 0.28, 0.045]} />
      </mesh>
      <mesh position={[0, 0.3, 0.026]} castShadow>
        <boxGeometry args={[0.32, 0.16, 0.012]} />
        <meshStandardMaterial map={map} roughness={0.6} emissive={actif ? '#3b3000' : '#000000'} />
      </mesh>
    </group>
  );
}
const RAD = Math.PI / 180;
/** Échelle : 1 m de flèche pour 60 N. */
const N = 1 / 60;
/** Point d'application et place de l'ouvrier pour chaque direction. */
const PLACES = { avant: [-0.74, 0.98, 0], arriere: [0.74, 0.98, 0], cote: [0, 1.0, -0.62], oblique: [-0.4, 1.0, -0.62] };
export function PosteWagonnet({ m, r, actions, sel, vecteurs }) {
  const { film, actif } = useFilm(m, r, Math.max(1, r.t));
  const a = ANGLES[m.sens] * RAD;
  // L'ouvrier est derrière la benne : la force est dirigée vers l'avant de la scène.
  const d = useMemo(() => [Math.cos(a), 0, Math.sin(a)], [a]);
  const A = PLACES[m.sens];
  const lac = une('lac', () => new THREE.MeshPhysicalMaterial({ color: '#d98d97', roughness: 0.12, clearcoat: 0.6, metalness: 0.05 }));
  const allure = () => (film.current.marche ? film.current.v : 0);
  return (
    <>
      <Exterieur soleil={une('soleil-sel', () => [-0.5, 0.62, 0.6])} etendueOmbres={6} solVisible={false} brume={une('brume-sel', () => [30, 110])} />
      <SolDefilant film={film} champ="d" type="sable" teinte="#fff3ea" />
      <SolDefilant film={film} champ="d" type="laterite" l={60} p={1.7} tuile={2} y={0.012} teinte="#e9d9cf" />
      <mesh position={[0, 0.02, -39]} rotation={[-Math.PI / 2, 0, 0]} material={lac}>
        <planeGeometry args={[140, 56]} />
      </mesh>
      {/* rails et traverses */}
      {[-0.3, 0.3].map((z) => (
        <mesh key={z} position={[0, 0.055, z]} material={matAcier()} castShadow receiveShadow>
          <boxGeometry args={[60, 0.07, 0.05]} />
        </mesh>
      ))}
      <Defilant film={film} champ="d" pas={0.7} n={30}>
        {() => (
          <mesh position={[0, 0.02, 0]} material={matBois('fonce')} receiveShadow castShadow>
            <boxGeometry args={[0.16, 0.05, 1.05]} />
          </mesh>
        )}
      </Defilant>
      <Defilant film={film} champ="d" pas={4.6} n={6} decal={1.5}>
        {(i) => (
          <>
            <mesh geometry={geoTas(i + 2)} material={matSel()} position={[0, 0, -4.4 - (i % 3) * 1.5]} scale={[1.5 + (i % 2) * 0.5, 1.15 + (i % 3) * 0.3, 1.4]} castShadow receiveShadow />
            {i % 3 === 1 && <Habitant qui="femme" allure={i} pose="puiser" position={[1.8, 0, -4.2]} rotation={[0, Math.PI - 0.4, 0]} detail="loin" phase={i} />}
          </>
        )}
      </Defilant>
      <Recule film={film}>
        <Pirogue position={[3, -0.05, -14]} rotation={[0, 0.3, 0]} />
        <Pirogue position={[-5.5, -0.05, -18]} rotation={[0, -0.25, 0]} />
        <Interactif nom="Bornes de distance" rayon={0.2} halo={false} hauteurNom={0.6} actif={sel === 'bornes-distance'} onSelect={() => actions.voir('bornes-distance')}>
          {Array.from({ length: 13 }, (_, k) => <Borne key={k} k={k} actif={k === m.longueur} />)}
        </Interactif>
        <mesh position={[m.longueur, 0.016, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.05, 1.7]} />
          <meshBasicMaterial color="#c9253a" />
        </mesh>
      </Recule>
      <Interactif nom="Wagonnet" rayon={0.3} halo={false} hauteurNom={1.75} actif={sel === 'wagonnet-sel'} onSelect={() => actions.lancer('wagonnet-sel')}>
        <Wagon film={film} />
      </Interactif>
      {/* repère du milieu du wagonnet, au-dessus des bornes */}
      <mesh position={[0, 0.5, 0.66]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.05, 0.12, 3]} />
        <meshBasicMaterial color="#c9253a" />
      </mesh>
      <Interactif nom="Tableau de mesures" rayon={0.2} halo={false} hauteurNom={0.4} position={[0, 0.8, 0.68]} rotation={[-0.12, 0, 0]} actif={sel === 'tableau-mesures'} onSelect={() => actions.voir('tableau-mesures')}>
        <Afficheur film={film} titre="WAGONNET 200 kg" texte={(f) => [['distance', `${fr(f.d, 1)} m`], ['durée', `${fr(f.t, 1)} s`], ['vitesse', `${fr(f.v > 0 ? f.v : f.t > 0 ? r.v2 : 2, 1)} m/s`]]} l={0.86} h={0.36} />
      </Interactif>
      <group position={[A[0] - d[0] * 0.6, 0, A[2] - d[2] * 0.6]} rotation={[0, -a, 0]}>
        <Interactif nom="Ouvrier" rayon={0.3} halo={false} hauteurNom={1.95} actif={sel === 'ouvrier-pousseur'} onSelect={() => actions.voir('ouvrier-pousseur')}>
          <Habitant qui="homme" allure={1} pose="pousser" suivre={allure} />
        </Interactif>
      </group>
      {vecteurs && (
        <>
          <VecteurForce de={A} d={d} l={m.force * N} couleur={TEINTES.F} nom="F" valeur={`${fr(m.force)} N`} cote={0} dy={0.2} bout={false} />
          <VecteurForce de={[-1, 0.04, 1.45]} d={[1, 0, 0]} l={2} couleur="#0e7490" r={0.025} />
          <Etiquette position={[0, 0.2, 1.5]} variante="fg-mesure">{actif ? 'déplacement en cours' : `déplacement : ${m.lance ? fr(r.l, 1) : m.longueur} m`}</Etiquette>
        </>
      )}
    </>
  );
}

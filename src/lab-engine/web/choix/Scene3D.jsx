'use client';
// Boîte à choix en 3D réaliste : boîte en plexiglas de 40 × 20 cm à deux compartiments (A à
// gauche, B à droite) reliés par une ouverture ; au fond, papier filtre sec ou humide ; cache en
// carton noir ; lampe de bureau au-dessus ; vingt vrais cloportes qui marchent jusqu'à leur
// nouvelle place à chaque minute simulée ; minuteur de paillasse.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { compter, texteCompartiment } from '@/lab-engine/models/choix/modele';
import { Etiquette, Interactif, Laboratoire, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { Cloporte } from '../svt3d/especes';
import { metalBrosse, papierFiltre, repeter } from '../svt3d/textures';

const LX = 0.4;
const LZ = 0.2;
const H = 0.08;
const EP = 0.004;
const vers3D = (c) => [(c.x - 0.5) * (LX - 0.03), 0.0035, (c.z - 0.5) * (LZ - 0.03)];

function Papier({ humide, gauche }) {
  const tex = useMemo(() => repeter(papierFiltre(), 1, 0.5), []);
  const x = gauche ? -LX / 4 : LX / 4;
  return (
    <mesh position={[x, 0.0026, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[LX / 2 - EP * 2, LZ - EP * 2]} />
      <meshPhysicalMaterial {...tex} color={humide ? '#b9c3c9' : '#ffffff'} roughness={humide ? 0.28 : 0.95} clearcoat={humide ? 0.7 : 0} clearcoatRoughness={0.3} />
    </mesh>
  );
}

/** Cache en carton noir. Il est dessiné en partie transparent pour qu'on voie les cloportes dessous. */
function Cache({ gauche }) {
  const x = gauche ? -LX / 4 : LX / 4;
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1d1d1f', roughness: 0.92, transparent: true, opacity: 0.72, depthWrite: false }), []);
  return (
    <group position={[x, H + 0.003, 0]}>
      <mesh castShadow material={mat}>
        <boxGeometry args={[LX / 2 + 0.012, 0.003, LZ + 0.016]} />
      </mesh>
      {[1, -1].map((s) => (
        <mesh key={s} position={[0, -0.02, s * (LZ / 2 + 0.008)]} castShadow material={mat}>
          <boxGeometry args={[LX / 2 + 0.012, 0.04, 0.003]} />
        </mesh>
      ))}
      <mesh position={[0, -H - 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[LX / 2 - EP * 2, LZ - EP * 2]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.35} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** Pinceau pour déplacer les cloportes sans les blesser. */
function Pinceau(props) {
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.006, 0]} castShadow>
        <cylinderGeometry args={[0.004, 0.0055, 0.16, 14]} />
        <meshStandardMaterial color="#b5562e" roughness={0.45} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0.088, 0.006, 0]} castShadow>
        <cylinderGeometry args={[0.0045, 0.0045, 0.018, 14]} />
        <meshStandardMaterial color="#c9ced4" roughness={0.25} metalness={0.9} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0.106, 0.006, 0]} castShadow>
        <coneGeometry args={[0.0045, 0.02, 14]} />
        <meshStandardMaterial color="#2a2420" roughness={0.8} />
      </mesh>
    </group>
  );
}

/** Pissette d'eau (pour humidifier le papier filtre). */
function Pissette(props) {
  const geo = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.028, 0], [0.032, 0.006], [0.032, 0.1], [0.026, 0.12], [0.012, 0.13], [0.012, 0.142], [0, 0.142]].map(([r, y]) => new THREE.Vector2(r, y)), 32), []);
  const bec = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.14, 0), new THREE.Vector3(0, 0.175, 0), new THREE.Vector3(0.02, 0.19, 0), new THREE.Vector3(0.05, 0.178, 0)]);
    return new THREE.TubeGeometry(c, 20, 0.0025, 8, false);
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color="#f4f6f7" roughness={0.35} transparent opacity={0.85} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.0305, 0.0305, 0.07, 28]} />
        <meshPhysicalMaterial color="#9fc6e0" roughness={0.1} transparent opacity={0.5} />
      </mesh>
      <mesh geometry={bec} castShadow>
        <meshStandardMaterial color="#f2f2f2" roughness={0.4} />
      </mesh>
    </group>
  );
}

/** Boîte en plexiglas : fond, parois, cloison percée d'une ouverture. */
function Boite() {
  const verre = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#eef6fa', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }), []);
  const arete = useMemo(() => new THREE.MeshStandardMaterial({ color: '#cfe3ec', roughness: 0.2, transparent: true, opacity: 0.6 }), []);
  const paroi = (pos, dim, k) => (
    <mesh key={k} position={pos} material={verre}>
      <boxGeometry args={dim} />
    </mesh>
  );
  const ouverture = 0.05;
  return (
    <group>
      <mesh position={[0, 0.0012, 0]} receiveShadow>
        <boxGeometry args={[LX, 0.0024, LZ]} />
        <meshPhysicalMaterial color="#e6eef2" roughness={0.1} transparent opacity={0.5} />
      </mesh>
      {paroi([0, H / 2, LZ / 2], [LX, H, EP], 'av')}
      {paroi([0, H / 2, -LZ / 2], [LX, H, EP], 'ar')}
      {paroi([LX / 2, H / 2, 0], [EP, H, LZ], 'd')}
      {paroi([-LX / 2, H / 2, 0], [EP, H, LZ], 'g')}
      {/* Cloison avec une ouverture au ras du fond, au milieu */}
      {paroi([0, H / 2, (LZ / 2 + ouverture / 2) / 2], [EP, H, LZ / 2 - ouverture / 2], 'c1')}
      {paroi([0, H / 2, -(LZ / 2 + ouverture / 2) / 2], [EP, H, LZ / 2 - ouverture / 2], 'c2')}
      {paroi([0, H / 2 + 0.0125, 0], [EP, H - 0.025, ouverture], 'c3')}
      {/* arêtes visibles du plexiglas */}
      {[
        [0, H, LZ / 2, LX, 0.0025, 0.0025],
        [0, H, -LZ / 2, LX, 0.0025, 0.0025],
        [LX / 2, H, 0, 0.0025, 0.0025, LZ],
        [-LX / 2, H, 0, 0.0025, 0.0025, LZ],
        [0, H, 0, 0.0025, 0.0025, LZ],
        ...[-1, 1].flatMap((a) => [-1, 1].map((b) => [(a * LX) / 2, H / 2, (b * LZ) / 2, 0.0025, H, 0.0025])),
      ].map(([x, y, z, a, b, c], k) => (
        <mesh key={`a${k}`} position={[x, y, z]} material={arete}>
          <boxGeometry args={[a, b, c]} />
        </mesh>
      ))}
    </group>
  );
}

/** Lampe de bureau articulée, ampoule allumée, éclairant la boîte. */
function Lampe() {
  const metal = useMemo(() => repeter(metalBrosse(), 1, 1), []);
  return (
    <group position={[-0.3, 0, -0.2]} rotation={[0, -0.75, 0]} scale={0.8}>
      <mesh position={[0, 0.008, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.07, 0.08, 0.016, 40]} />
        <meshStandardMaterial color="#2e3238" roughness={0.35} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.17, 0.03]} rotation={[0.18, 0, 0]} castShadow>
        <cylinderGeometry args={[0.006, 0.006, 0.32, 12]} />
        <meshStandardMaterial {...metal} color="#c9ced4" roughness={0.25} metalness={0.9} />
      </mesh>
      <mesh position={[0, 0.33, 0.15]} rotation={[1.1, 0, 0]} castShadow>
        <cylinderGeometry args={[0.005, 0.005, 0.26, 12]} />
        <meshStandardMaterial {...metal} color="#c9ced4" roughness={0.25} metalness={0.9} />
      </mesh>
      <group position={[0, 0.3, 0.27]} rotation={[0.35, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.035, 0.075, 0.08, 40, 1, true]} />
          <meshStandardMaterial color="#1f5fa8" roughness={0.4} metalness={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <sphereGeometry args={[0.022, 20, 14]} />
          <meshStandardMaterial color="#fff8e0" emissive="#fff1c2" emissiveIntensity={3} toneMapped={false} />
        </mesh>
        <pointLight position={[0, -0.04, 0]} intensity={0.9} distance={1.4} decay={2} color="#fff2d0" />
      </group>
    </group>
  );
}

/** Minuteur de paillasse (écran LCD) qui affiche les minutes écoulées. */
function Minuteur({ minutes }) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => {
    const g = tex.image.getContext('2d');
    g.fillStyle = '#b9c7a4';
    g.fillRect(0, 0, 256, 128);
    g.fillStyle = '#1d2418';
    g.font = 'bold 70px monospace';
    g.textAlign = 'center';
    g.fillText(`${String(minutes).padStart(2, '0')}:00`, 128, 88);
    g.font = '20px sans-serif';
    g.fillText('min', 220, 118);
    tex.needsUpdate = true;
  }, [minutes, tex]);
  return (
    <group position={[0.3, 0, 0.1]} rotation={[0, -0.5, 0]}>
      <mesh position={[0, 0.03, 0]} rotation={[-0.35, 0, 0]} castShadow>
        <boxGeometry args={[0.09, 0.06, 0.025]} />
        <meshStandardMaterial color="#f2f2ee" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.034, 0.0135]} rotation={[-0.35, 0, 0]}>
        <planeGeometry args={[0.07, 0.035]} />
        <meshStandardMaterial map={tex} roughness={0.4} />
      </mesh>
    </group>
  );
}

/**
 * Les cloportes marchent jusqu'à leur nouvelle place (positions données par le modèle) ;
 * sans animation, ils y sont posés directement.
 */
function Cloportes({ cloportes }) {
  const { anime } = useAmbiance();
  const refs = useRef([]);
  const etat = useRef(cloportes.map((c) => ({ p: new THREE.Vector3(...vers3D(c)), cap: Math.random() * 6.28 })));
  const cibles = useMemo(() => cloportes.map((c) => new THREE.Vector3(...vers3D(c))), [cloportes]);
  useEffect(() => {
    if (anime) return;
    etat.current.forEach((e, i) => cibles[i] && e.p.copy(cibles[i]));
  }, [anime, cibles]);
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05) * rythme();
    etat.current.forEach((e, i) => {
      const g = refs.current[i];
      const c = cibles[i];
      if (!g || !c) return;
      // Trajet : passe par l'ouverture de la cloison s'il change de côté.
      const traverse = Math.sign(e.p.x) !== Math.sign(c.x) && Math.abs(e.p.x) > 0.012;
      const but = traverse ? new THREE.Vector3(Math.sign(c.x) * 0.02, e.p.y, THREE.MathUtils.clamp(e.p.z, -0.018, 0.018)) : c;
      const v = but.clone().sub(e.p);
      const l = v.length();
      if (anime && l > 0.002) {
        const capVoulu = Math.atan2(-v.z, v.x);
        let dc = capVoulu - e.cap;
        dc = Math.atan2(Math.sin(dc), Math.cos(dc));
        e.cap += dc * Math.min(1, d * 6);
        e.p.addScaledVector(v.normalize(), Math.min(l, 0.05 * d));
      }
      g.position.copy(e.p);
      g.rotation.y = e.cap;
    });
  });
  return cloportes.map((_, i) => (
    <group key={i} ref={(g) => (refs.current[i] = g)}>
      <Cloporte scale={1.25} marche={anime} phase={i * 1.7} />
    </group>
  ));
}

function Contenu({ store, actions }) {
  const b = useStore(store, (s) => s.montage);
  const n = compter(b);
  return (
    <>
      <Laboratoire table={[1.6, 1.0]} etendueOmbres={0.6} soleil={[-0.35, 0.9, 0.45]} />
      <Interactif onSelect={() => actions.voir('boite-choix')} nom="Boîte à choix" rayon={0.24} halo={false}>
        <Boite />
      </Interactif>
      <Interactif onSelect={() => actions.voir('papier-humide')} nom={b.A.humide ? 'Papier filtre humide' : 'Papier filtre sec'} halo={false}>
        <Papier humide={b.A.humide} gauche />
      </Interactif>
      <Interactif onSelect={() => actions.voir('papier-humide')} nom={b.B.humide ? 'Papier filtre humide' : 'Papier filtre sec'} halo={false}>
        <Papier humide={b.B.humide} />
      </Interactif>
      {b.A.sombre && <Cache gauche />}
      {b.B.sombre && <Cache />}
      <Interactif onSelect={() => actions.voir('cloportes')} nom="Cloportes" halo={false}>
        <Cloportes cloportes={b.cloportes} />
      </Interactif>
      <Lampe />
      <Minuteur minutes={b.t} />
      <Pinceau position={[-0.12, 0, 0.19]} rotation={[0, 0.35, 0]} />
      <Pissette position={[-0.3, 0, 0.08]} />
      <Etiquette position={[-LX / 4, H + 0.04, LZ / 2 + 0.02]} variante="sv-etiquette--station">
        A · {texteCompartiment(b.A)}
        {b.t ? ` · ${n.A} cloportes` : ''}
      </Etiquette>
      <Etiquette position={[LX / 4, H + 0.04, LZ / 2 + 0.02]} variante="sv-etiquette--station">
        B · {texteCompartiment(b.B)}
        {b.t ? ` · ${n.B} cloportes` : ''}
      </Etiquette>
    </>
  );
}

const cadrage = (aspect) => {
  const d = Math.max(0.55, 0.3 / (0.344 * Math.max(0.45, aspect)));
  return { position: [0.02, d * 0.78, d * 0.72], cible: [0.02, 0.02, 0.0] };
};

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Boîte à choix en 3D avec vingt cloportes, papier filtre, cache et lampe" controles={{ min: 0.12, max: 3, polaire: 1.4 }} distanceVise={0.35}>
      <Contenu store={store} actions={actions} />
    </SceneSVT>
  );
}

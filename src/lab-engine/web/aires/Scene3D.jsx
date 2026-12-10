'use client';
// Plaque quadrillée en 3D : la forme en carton posée sur la plaque, la copie retournée, et les
// carreaux comptés (vert : entier, jaune : coupé) qui apparaissent sous la forme.
import { Canvas, useThree } from '@react-three/fiber';
import { Edges, Line, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { PLAQUE, carreaux, centreDisque, copie, sommets } from '@/lab-engine/models/aires/modele';

const K = 0.5; // unités de scène par cm
const POSITION_CAMERA = [0, 7.2, 6.4];
const ox = -PLAQUE.largeur / 2;
const oz = PLAQUE.hauteur / 2;
// x de la plaque → x de la scène ; y de la plaque → -z de la scène.
const pos = (x, y, h = 0) => [(ox + x) * K, h, (oz - y) * K];

function Plaque({ pts, cercle, couleur, hauteur, epaisseur = 0.06 }) {
  const geo = useMemo(() => {
    const sh = new THREE.Shape();
    if (cercle) sh.absarc(cercle.x * K, cercle.y * K, cercle.r * K, 0, Math.PI * 2, false);
    else pts.forEach((p, i) => (i ? sh.lineTo((ox + p.x) * K, (p.y - oz) * K) : sh.moveTo((ox + p.x) * K, (p.y - oz) * K)));
    const g = new THREE.ExtrudeGeometry(sh, { depth: epaisseur, bevelEnabled: false, curveSegments: 48 });
    g.rotateX(-Math.PI / 2);
    return g;
  }, [pts, cercle, epaisseur]);
  return (
    <mesh geometry={geo} position={[0, hauteur, 0]}>
      <meshStandardMaterial color={couleur} transparent opacity={0.32} depthWrite={false} side={THREE.DoubleSide} />
      <Edges color="#0a2257" />
    </mesh>
  );
}

function Contenu({ store, api }) {
  const a = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  const c = useMemo(() => (a.quadrillage ? carreaux(a) : []), [a]);
  const s = useMemo(() => sommets(a), [a]);
  const cp = useMemo(() => copie(a), [a]);
  const disque = a.forme === 'disque' ? { x: ox + centreDisque(a).x, y: centreDisque(a).y - oz, r: a.dims.r } : null;

  useEffect(() => {
    const recentrer = () => {
      const recul = Math.min(2.8, Math.max(1, 1.6 / (size.width / Math.max(1, size.height))));
      // Sur téléphone, la plaque remonte au-dessus de la pile de messages.
      const haut = size.width < 600 ? -1.2 : 0;
      camera.position.set(POSITION_CAMERA[0], POSITION_CAMERA[1] * recul, POSITION_CAMERA[2] * recul);
      controls?.target.set(0, 0, -haut);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const v = camera.position.clone().multiplyScalar(k);
          camera.position.copy(v.setLength(Math.min(20, Math.max(3, v.length()))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [a, invalidate]);

  const contour = a.forme === 'disque' ? Array.from({ length: 97 }, (_, i) => pos(centreDisque(a).x + a.dims.r * Math.cos((i / 96) * 2 * Math.PI), centreDisque(a).y + a.dims.r * Math.sin((i / 96) * 2 * Math.PI), 0.1)) : [...s, s[0]].map((p) => pos(p.x, p.y, 0.1));
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[PLAQUE.largeur * K + 0.3, 0.14, PLAQUE.hauteur * K + 0.3]} />
        <meshStandardMaterial color="#c9a46a" />
      </mesh>
      <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[PLAQUE.largeur * K, PLAQUE.hauteur * K]} />
        <meshStandardMaterial color="#fbfdff" />
      </mesh>
      <gridHelper args={[PLAQUE.largeur * K, PLAQUE.largeur, '#9fb2cc', '#9fb2cc']} position={[0, 0.003, 0]} scale={[1, 1, PLAQUE.hauteur / PLAQUE.largeur]} />
      {c.map((k) => (
        <mesh key={`${k.x}-${k.y}`} position={pos(k.x + 0.5, k.y + 0.5, 0.012)} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.94 * K, 0.94 * K]} />
          <meshStandardMaterial color={k.etat === 'plein' ? '#2fa24f' : '#f2b51d'} />
        </mesh>
      ))}
      {disque ? <Plaque cercle={disque} couleur="#3d7be0" hauteur={0.05} /> : <Plaque pts={s} couleur="#3d7be0" hauteur={0.05} />}
      {cp.length > 0 && <Plaque pts={cp} couleur="#a98be6" hauteur={0.05} />}
      {a.perimetreVu && <Line points={contour} color="#e07b00" lineWidth={4} />}
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={20} maxPolarAngle={1.35} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Plaque quadrillée en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}

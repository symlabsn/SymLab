'use client';
// Pavé droit en 3D : une boîte qui se déplie en patron (charnières sur les arêtes) et se remplit
// de cubes unité. Toucher une face la compte.
import { Canvas, useThree } from '@react-three/fiber';
import { Edges, Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { positionCube } from '@/lab-engine/models/pave/modele';

const K = 0.8; // unités de scène par centimètre
const POSITION_CAMERA = [2.4, 5.6, 6.6];
const COULEURS = { dessous: '#7fb3e6', avant: '#f2b51d', arriere: '#e98a4a', gauche: '#6cc28a', droite: '#5aa7a0', dessus: '#b49ae0' };

function FacePlane({ id, w, h, position, vue, transparente, actions }) {
  return (
    <mesh
      position={position}
      rotation={[-Math.PI / 2, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        actions.toucherFace(id);
      }}
    >
      <planeGeometry args={[w * K, h * K]} />
      <meshStandardMaterial color={COULEURS[id]} side={THREE.DoubleSide} transparent opacity={transparente ? 0.35 : 0.92} emissive={vue ? '#ffffff' : '#000000'} emissiveIntensity={vue ? 0.12 : 0} depthWrite={!transparente} />
      <Edges color="#0a2257" />
    </mesh>
  );
}

function Contenu({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  const a = ((1 - p.depliage) * Math.PI) / 2;
  const L = p.L * K;
  const l = p.l * K;
  const h = p.h * K;
  const tr = p.cubes > 0;
  const vue = (f) => p.facesVues.includes(f);

  useEffect(() => {
    const recentrer = () => {
      const recul = Math.min(2, Math.max(1, 1.3 / (size.width / Math.max(1, size.height))));
      camera.position.set(POSITION_CAMERA[0] * recul, POSITION_CAMERA[1] * recul, POSITION_CAMERA[2] * recul);
      controls?.target.set(0, 0.6, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const t = controls?.target ?? new THREE.Vector3();
          const v = camera.position.clone().sub(t).multiplyScalar(k);
          camera.position.copy(t.clone().add(v.setLength(Math.min(18, Math.max(3, v.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [p, invalidate]);

  const props = (id) => ({ id, vue: vue(id), transparente: tr, actions });
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.05]} />
      <directionalLight position={[4, 8, 5]} intensity={1.0} />
      <mesh position={[0, -0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[22, 16]} />
        <meshStandardMaterial color="#e9eef5" />
      </mesh>
      <gridHelper args={[22, 44, '#c3d1e3', '#d6e0ec']} position={[0, -0.02, 0]} />
      <FacePlane {...props('dessous')} w={p.L} h={p.l} position={[0, 0.001, 0]} />
      <group position={[0, 0, l / 2]} rotation={[-a, 0, 0]}>
        <FacePlane {...props('avant')} w={p.L} h={p.h} position={[0, 0, h / 2]} />
      </group>
      <group position={[0, 0, -l / 2]} rotation={[a, 0, 0]}>
        <FacePlane {...props('arriere')} w={p.L} h={p.h} position={[0, 0, -h / 2]} />
        <group position={[0, 0, -h]} rotation={[a, 0, 0]}>
          <FacePlane {...props('dessus')} w={p.L} h={p.l} position={[0, 0, -l / 2]} />
        </group>
      </group>
      <group position={[-L / 2, 0, 0]} rotation={[0, 0, -a]}>
        <FacePlane {...props('gauche')} w={p.h} h={p.l} position={[-h / 2, 0, 0]} />
      </group>
      <group position={[L / 2, 0, 0]} rotation={[0, 0, a]}>
        <FacePlane {...props('droite')} w={p.h} h={p.l} position={[h / 2, 0, 0]} />
      </group>
      {Array.from({ length: p.depliage > 0 ? 0 : p.cubes }, (_, i) => {
        const [x, y, z] = positionCube(p, i);
        return (
          <mesh key={i} position={[(-p.L / 2 + x + 0.5) * K, (z + 0.5) * K, (-p.l / 2 + y + 0.5) * K]}>
            <boxGeometry args={[0.92 * K, 0.92 * K, 0.92 * K]} />
            <meshStandardMaterial color="#1553c1" />
          </mesh>
        );
      })}
      <Html position={[0, -0.05, l / 2 + (p.depliage > 0.5 ? h : 0) + 0.45]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        {p.L} cm
      </Html>
      <Html position={[L / 2 + (p.depliage > 0.5 ? h : 0) + 0.45, -0.05, 0]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        {p.l} cm
      </Html>
      {p.depliage < 0.5 && (
        <Html position={[-L / 2 - 0.4, h / 2, l / 2]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
          {p.h} cm
        </Html>
      )}
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={18} maxPolarAngle={1.45} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Pavé droit en 3D">
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}

'use client';
// Droite graduée en 3D : une longue règle graduée (unités, dixièmes, centièmes), un curseur, et les
// cartes posées debout sur la règle. La loupe rapproche la caméra du curseur.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { texteNombre } from '@/lab-engine/models/droite/modele';

const LONG = 10;
const pasScene = (d) => (LONG / (d.max - d.min)) * 10; // largeur d'un dixième dans la scène
const POSITION_CAMERA = [0, 3.2, 6.2];

function Graduations({ min, max }) {
  const geo = useMemo(() => {
    const pts = [];
    const x = (v) => ((v - min) / (max - min)) * LONG - LONG / 2;
    for (let v = min; v <= max; v++) {
      const h = v % 100 === 0 ? 0.32 : v % 10 === 0 ? 0.18 : 0.08;
      pts.push(x(v), 0.051, 0.25, x(v), 0.051, 0.25 - h);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [min, max]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color="#0a2257" />
    </lineSegments>
  );
}

function Contenu({ store, actions, api }) {
  const d = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  const x = (v) => ((v - d.min) / (d.max - d.min)) * LONG - LONG / 2;
  const unites = [];
  for (let v = Math.ceil(d.min / 100) * 100; v <= d.max; v += 100) unites.push(v);

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const base = Math.hypot(...POSITION_CAMERA);
    const recentrer = () => {
      if (d.loupe) {
        // Loupe : environ vingt centièmes visibles autour du curseur.
        const tx = ((d.curseur - d.min) / (d.max - d.min)) * LONG - LONG / 2;
        const k = Math.max(0.12, (20 / (d.max - d.min)) * LONG) / Math.min(1, aspect);
        camera.position.set(tx, 1.4 * k, 1.1 * k + 0.1);
        controls?.target.set(tx, 0, 0.1);
      } else {
        const dist = Math.max(base, 5.3 / (Math.tan((20 * Math.PI) / 180) * aspect));
        camera.position.set(0, (POSITION_CAMERA[1] * dist) / base, (POSITION_CAMERA[2] * dist) / base);
        controls?.target.set(0, 0, 0);
      }
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const t = controls?.target ?? new THREE.Vector3();
          const v = camera.position.clone().sub(t).multiplyScalar(k);
          camera.position.copy(t.clone().add(v.setLength(Math.min(24, Math.max(0.8, v.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
    // La caméra suit le curseur seulement avec la loupe.
  }, [api, camera, controls, invalidate, size.width, size.height, d.loupe, d.loupe ? d.curseur : 0, d.min, d.max]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => invalidate(), [d, invalidate]);

  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.9} />
      <mesh
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          actions.viser(d.min + ((e.point.x + LONG / 2) / LONG) * (d.max - d.min));
        }}
      >
        <boxGeometry args={[LONG + 0.3, 0.1, 0.7]} />
        <meshStandardMaterial color="#f6e7c1" />
      </mesh>
      <Graduations min={d.min} max={d.max} />
      {unites.map((v) => (
        <Html key={v} position={[x(v), 0.06, d.loupe ? 0.32 : 0.5]} center className="am-etiquette3d dr-graduation" zIndexRange={[10, 0]}>
          {texteNombre(v)}
        </Html>
      ))}
      {d.loupe
        ? Array.from({ length: 11 }, (_, i) => Math.round(d.curseur / 10) * 10 + (i - 5) * 10)
            .filter((v) => v >= d.min && v <= d.max && v % 100 !== 0)
            .map((v) => (
              <Html key={`dx${v}`} position={[x(v), 0.06, 0.32]} center className="am-etiquette3d dr-graduation" zIndexRange={[10, 0]}>
                {texteNombre(v)}
              </Html>
            ))
        : null}
      <group position={[x(d.curseur), 0, 0]} scale={d.loupe ? pasScene(d) * 0.5 : 1}>
        <mesh position={[0, 0.32, 0.15]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.07, 0.26, 16]} />
          <meshStandardMaterial color="#d1342f" />
        </mesh>
        <Html position={[0, 0.62, 0.15]} center className="am-etiquette3d dr-curseur" zIndexRange={[20, 0]}>
          {texteNombre(d.curseur)}
        </Html>
      </group>
      {d.cartes
        .filter((c) => c.pose !== null)
        .map((c, i) => (
          <group key={c.id} position={[x(c.pose), 0, -0.18 * (d.loupe ? pasScene(d) * 0.5 : 1)]} scale={d.loupe ? pasScene(d) * 0.5 : 1}>
            <mesh position={[0, 0.3, 0]}>
              <boxGeometry args={[0.05, 0.5, 0.02]} />
              <meshStandardMaterial color="#1553c1" />
            </mesh>
            <Html position={[0, 0.72 + (i % 2) * 0.28, 0]} center className="am-etiquette3d dr-carte" zIndexRange={[20, 0]}>
              <button type="button" data-carte3d={c.id} onClick={() => actions.choisir(c.id)}>
                {c.id}
              </button>
            </Html>
          </group>
        ))}
      <OrbitControls makeDefault enableDamping={false} minDistance={0.8} maxDistance={24} maxPolarAngle={1.4} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.05, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Droite graduée en 3D">
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}

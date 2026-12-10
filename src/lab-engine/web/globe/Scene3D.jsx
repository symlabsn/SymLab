'use client';
// Globe terrestre en 3D : sphère quadrillée (méridiens et parallèles tous les 15°), équateur,
// méridien d'origine, axe des pôles. Le curseur de lecture trace l'arc de latitude (le long du
// méridien du point) et l'arc de longitude (le long de l'équateur depuis Greenwich).
import { Canvas, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { depuisVecteur, versVecteur } from '@/lab-engine/models/globe/modele';

const R = 2;
const POSITION_CAMERA = [3.0, 2.4, 7.4];
const C = { trait: '#5b7397', equateur: '#d1342f', greenwich: '#1a8f4a', axe: '#0a2257', lat: '#e07b00', lon: '#1a8f4a', point: '#1553c1', fixe: '#0a2257' };
const EMPTY = [];

const arc = (f, n = 72) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const parallele = (lat, r = R * 1.002) => arc((t) => versVecteur(lat, -180 + 360 * t, r));
const meridien = (lon, r = R * 1.002, de = -90, a = 90) => arc((t) => versVecteur(de + (a - de) * t, lon, r), 48);

function Contenu({ store, actions, api }) {
  const g = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra);
  const lecture = useStore(store, (s) => s.resultat.lecture);
  const { camera, controls, invalidate, size } = useThree();
  const surligne = extra.surligne ?? null;
  const boule = useRef(null);
  const lignes = useMemo(() => ({ paralleles: [-75, -60, -45, -30, -15, 15, 30, 45, 60, 75].map((l) => parallele(l)), meridiens: Array.from({ length: 24 }, (_, i) => -180 + 15 * i).filter((l) => l !== 0).map((l) => meridien(l)) }), []);

  useEffect(() => {
    const recentrer = () => {
      const recul = Math.min(1.9, Math.max(1, 1.2 / (size.width / Math.max(1, size.height))));
      camera.position.set(POSITION_CAMERA[0] * recul, POSITION_CAMERA[1] * recul, POSITION_CAMERA[2] * recul);
      controls?.target.set(0, 0, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (k) => {
          const v = camera.position.clone().multiplyScalar(k);
          camera.position.copy(v.setLength(Math.min(16, Math.max(3.2, v.length()))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [g, extra, invalidate]);

  const fort = (r) => (surligne === r ? 3.2 : 1.6);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.1]} />
      <directionalLight position={[5, 6, 7]} intensity={0.9} />
      <mesh
        ref={boule}
        onClick={(e) => {
          e.stopPropagation();
          const { lat, lon } = depuisVecteur(e.point.x, e.point.y, e.point.z);
          actions.toucherGlobe(lat, lon);
        }}
      >
        <sphereGeometry args={[R, 64, 48]} />
        <meshStandardMaterial color="#cfe3f7" roughness={0.85} />
      </mesh>
      {lignes.paralleles.map((pts, i) => (
        <Line key={`p${i}`} points={pts} color={surligne === 'paralleles' ? C.lat : C.trait} lineWidth={surligne === 'paralleles' ? 1.8 : 0.8} transparent opacity={0.8} />
      ))}
      {lignes.meridiens.map((pts, i) => (
        <Line key={`m${i}`} points={pts} color={surligne === 'meridiens' ? C.lon : C.trait} lineWidth={surligne === 'meridiens' ? 1.8 : 0.8} transparent opacity={0.8} />
      ))}
      <Line points={parallele(0, R * 1.004)} color={C.equateur} lineWidth={fort('equateur')} />
      <Line points={meridien(0, R * 1.004)} color={C.greenwich} lineWidth={fort('greenwich')} />
      <Line points={[[0, -R * 1.35, 0], [0, R * 1.35, 0]]} color={C.axe} lineWidth={surligne === 'poles' ? 3 : 1.6} />
      {[90, -90].map((lat) => (
        <mesh key={lat} position={versVecteur(lat, 0, R)}>
          <sphereGeometry args={[0.07, 16, 12]} />
          <meshStandardMaterial color={C.axe} />
        </mesh>
      ))}
      <Html position={[0, R * 1.45, 0]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        pôle Nord
      </Html>
      <Html position={[0, -R * 1.45, 0]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        pôle Sud
      </Html>
      <Html position={versVecteur(0, 0, R * 1.12)} center className="am-etiquette3d gl-etiquette--greenwich" zIndexRange={[20, 0]}>
        0°
      </Html>
      {lecture && (
        <>
          <Line points={arc((t) => versVecteur(0, lecture.lon * t, R * 1.01), 48)} color={C.lon} lineWidth={4} />
          <Line points={arc((t) => versVecteur(lecture.lat * t, lecture.lon, R * 1.01), 48)} color={C.lat} lineWidth={4} />
          {lecture.lat !== 0 && <Line points={[[0, 0, 0], versVecteur(0, lecture.lon, R), [0, 0, 0], versVecteur(lecture.lat, lecture.lon, R)]} segments color={C.lat} lineWidth={1.2} dashed dashSize={0.08} gapSize={0.06} />}
        </>
      )}
      {(g.points ?? EMPTY).map((p) => {
        const vise = g.lu === p.id;
        return (
          <group key={p.id} position={versVecteur(p.lat, p.lon, R * 1.01)}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                actions.toucherPoint(p.id);
              }}
            >
              <sphereGeometry args={[vise ? 0.11 : 0.08, 16, 12]} />
              <meshStandardMaterial color={p.fixe ? C.fixe : C.point} emissive={vise ? '#f2b51d' : '#000000'} emissiveIntensity={vise ? 0.6 : 0} />
            </mesh>
            <Html position={[0, 0.2, 0]} center className={`am-etiquette3d gl-point${vise ? ' is-vise' : ''}`} zIndexRange={[20, 0]} occlude={[boule]}>
              <button type="button" data-point={p.id} onClick={() => actions.toucherPoint(p.id)}>
                {p.id}
              </button>
            </Html>
          </group>
        );
      })}
      <OrbitControls makeDefault enableDamping={false} enablePan={false} minDistance={3.2} maxDistance={16} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: true }} aria-label="Globe terrestre en 3D" onCreated={({ scene }) => (scene.background = null)}>
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}

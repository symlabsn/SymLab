'use client';
// Arbre de calcul en 3D : les nombres de départ en haut, chaque opération effectuée descend d'un
// étage et relie les deux nombres qu'elle utilise ; le résultat final est tout en bas.
import { Canvas, useThree } from '@react-three/fiber';
import { Edges, Html, Line, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { calculFini, disposition, texteNb } from '@/lab-engine/models/calcul/modele';

const DX = 1.5;
const DY = 1.25;
const DIRECTION = new THREE.Vector3(0.08, 0.1, 1).normalize();

function Contenu({ store, api }) {
  const c = useStore(store, (s) => s.montage);
  const { camera, controls, invalidate, size } = useThree();
  const { pos, feuilles, parId } = disposition(c);
  const prof = useMemo(() => disposition(calculFini(c)).profondeur, [c.depart]); // eslint-disable-line react-hooks/exhaustive-deps
  const larg = Math.max(1, feuilles - 1) * DX;
  const haut = prof * DY;
  const p3 = (id) => {
    const p = pos.get(id);
    return [p.x * DX - larg / 2, haut / 2 - p.y * DY, 0];
  };
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(5, (larg / 2 + 1.2) / (t * aspect), (haut / 2 + 1.3) / t);
      camera.position.copy(DIRECTION.clone().multiplyScalar(d));
      controls?.target.set(0, 0, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (q) => {
          const d = camera.position.clone().multiplyScalar(q);
          camera.position.copy(d.setLength(Math.min(40, Math.max(2, d.length()))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height, larg, haut]);
  useEffect(() => invalidate(), [c, invalidate]);

  const dernier = c.noeuds[c.noeuds.length - 1];
  return (
    <>
      <hemisphereLight args={["#ffffff", "#b8c6d8", 1.1]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 8]} intensity={0.8} />
      <mesh position={[0, 0, -0.45]}>
        <boxGeometry args={[larg + 2.4, haut + 2.2, 0.12]} />
        <meshBasicMaterial color="#f4f7fc" />
      </mesh>
      {c.noeuds.map((n) => {
        const p = p3(n.id);
        const feuille = !n.op;
        const final = c.ligne.length === 1 && n === dernier && !feuille;
        return (
          <group key={n.id}>
            {n.enfants.map((e) => (
              <Line key={e} points={[p3(e), [p[0], p[1] + 0.32, 0]]} color="#0a2257" lineWidth={2} />
            ))}
            <mesh position={p}>
              <boxGeometry args={[1.15, 0.6, 0.3]} />
              <meshStandardMaterial color={feuille ? '#dbe8fb' : final ? '#2fa84f' : '#f6c75a'} />
              <Edges color="#0a2257" threshold={20} />
            </mesh>
            <Html position={[p[0], p[1], 0.2]} center className="ac-valeur" zIndexRange={[20, 0]}>
              {texteNb(n.v)}
            </Html>
            {n.op && (
              <Html position={[p[0] + 0.72, p[1] + 0.42, 0.2]} center className="ac-op" zIndexRange={[20, 0]}>
                {n.op === '^' ? 'xⁿ' : n.op}
              </Html>
            )}
          </group>
        );
      })}
      {parId.size === feuilles && (
        <Html position={[0, -haut / 2 - 0.9, 0]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
          Choisis l’opération à effectuer en premier.
        </Html>
      )}
      <OrbitControls makeDefault enableDamping={false} minDistance={2} maxDistance={40} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [0, 0, 8], fov: 40, near: 0.05, far: 120 }} gl={{ antialias: true, alpha: true }} aria-label="Arbre de calcul en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}

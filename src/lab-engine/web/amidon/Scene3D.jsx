'use client';
// Paillasse « amidon » en 3D : plante panachée en pot, lampe articulée, horloge, boîte de Petri
// et récipients du test. Les feuilles portent une texture dessinée à partir des couleurs calculées
// par le moteur (aucune couleur n'est écrite à l'avance).
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { TEINTES } from './couleurs';

const POSITION_CAMERA = [1.2, 3.9, 8.0];
const CIBLE = [1.2, 1.0, 0];

function textureFeuille(c, cache, montrerCache) {
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 128;
  const g = cv.getContext('2d');
  g.translate(128, 64);
  g.beginPath();
  g.moveTo(-124, 0);
  g.quadraticCurveTo(0, -84, 124, 0);
  g.quadraticCurveTo(0, 84, -124, 0);
  g.fillStyle = TEINTES[c.blanche];
  g.fill();
  g.save();
  g.beginPath();
  g.ellipse(0, 0, 80, 34, 0, 0, Math.PI * 2);
  g.clip();
  g.fillStyle = TEINTES[c['verte-eclairee']];
  g.fillRect(-90, -40, 180, 80);
  if (cache) {
    g.fillStyle = TEINTES[c['verte-cachee']];
    g.fillRect(-22, -40, 44, 80);
  }
  g.restore();
  if (cache && montrerCache) {
    g.fillStyle = '#c9ced6';
    g.fillRect(-26, -54, 52, 108);
    g.strokeStyle = '#8a929e';
    g.strokeRect(-26, -54, 52, 108);
  }
  g.strokeStyle = 'rgba(0,0,0,0.25)';
  g.beginPath();
  g.moveTo(-124, 0);
  g.lineTo(124, 0);
  g.stroke();
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Feuille3D({ f, couleurs, position, rotation, echelle = 1, montrerCache, selection, onClick }) {
  const cle = `${Object.values(couleurs).join()}-${f.cache}-${montrerCache}`;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const tex = useMemo(() => textureFeuille(couleurs, f.cache, montrerCache), [cle]);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <group position={position} rotation={rotation} scale={echelle}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
        }}
      >
        <planeGeometry args={[1.1, 0.55]} />
        <meshStandardMaterial map={tex} transparent alphaTest={0.3} side={THREE.DoubleSide} emissive={selection ? '#1553c1' : '#000000'} emissiveIntensity={selection ? 0.25 : 0} />
      </mesh>
      <Html position={[0, 0.38, 0]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
        {f.id}
      </Html>
    </group>
  );
}

const PLACES = {
  F1: { position: [-0.62, 1.15, 0], rotation: [-0.5, 0, 0.45] },
  F2: { position: [0.62, 1.55, 0], rotation: [-0.5, Math.PI, 0.45] },
  F3: { position: [-0.55, 1.95, 0], rotation: [-0.5, 0, 0.3] },
};

const RECIPIENTS = [
  { etape: 'eau-bouillante', x: 1.85, couleur: '#cfe6f7', court: 'Eau bouillante' },
  { etape: 'alcool', x: 2.6, couleur: '#e9f0d0', court: 'Alcool' },
  { etape: 'rincage', x: 3.35, couleur: '#dbeefc', court: 'Rinçage' },
  { etape: 'eau-iodee', x: 4.1, couleur: '#b9792a', court: 'Eau iodée' },
];

function Contenu({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const couleurs = useStore(store, (s) => s.resultat.couleurs);
  const selection = useStore(store, (s) => s.selection);
  const { camera, controls, invalidate, size } = useThree();
  const enTest = p.feuilles.find((f) => f.id === p.enTest);
  // Téléphone : les récipients se reconnaissent à leur couleur, les noms sont dans les boutons.
  const etroit = size.width < 600;

  useEffect(() => {
    const recentrer = () => {
      // Écran étroit (téléphone) : on recule pour garder la plante et la zone de test.
      const recul = Math.min(2.2, Math.max(1, 1.2 / (size.width / Math.max(1, size.height))));
      const c = new THREE.Vector3(...CIBLE);
      camera.position.copy(c.clone().add(new THREE.Vector3(...POSITION_CAMERA).sub(c).multiplyScalar(recul)));
      controls?.target.set(...CIBLE);
      controls?.update();
      invalidate();
    };
    if (api) api.current = {
      zoom: (k) => {
        const t = controls?.target ?? new THREE.Vector3(...CIBLE);
        const v = camera.position.clone().sub(t).multiplyScalar(k);
        camera.position.copy(t.clone().add(v.setLength(Math.min(14, Math.max(2.5, v.length())))));
        controls?.update();
        invalidate();
      },
      recentrer,
    };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);

  useEffect(() => {
    invalidate();
  }, [p, couleurs, selection, invalidate]);

  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.0]} />
      <directionalLight position={[3, 8, 5]} intensity={1.1} />
      {p.plante.lampe && <pointLight position={[0, 3.0, 0.4]} intensity={6} distance={6} color="#fff1b0" />}
      {/* Paillasse */}
      <mesh position={[1.4, -0.05, 0]} receiveShadow>
        <boxGeometry args={[7.2, 0.1, 2.8]} />
        <meshStandardMaterial color="#d9c7a8" />
      </mesh>
      {/* Pot et tige */}
      <mesh position={[0, 0.3, 0]} onClick={(e) => (e.stopPropagation(), actions.voir('plante-panachee'))}>
        <cylinderGeometry args={[0.42, 0.32, 0.6, 24]} />
        <meshStandardMaterial color="#b5653a" />
      </mesh>
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 1.6, 8]} />
        <meshStandardMaterial color="#4b7d2c" />
      </mesh>
      {p.feuilles.map((f) =>
        f.prelevee ? null : (
          <Feuille3D key={f.id} f={f} couleurs={couleurs[f.id]} {...PLACES[f.id]} montrerCache selection={selection === f.id} onClick={() => actions.choisirFeuille(f.id)} />
        ),
      )}
      {/* Lampe */}
      <group onClick={(e) => (e.stopPropagation(), actions.lampe())}>
        <mesh position={[-1.3, 1.5, -0.3]}>
          <cylinderGeometry args={[0.04, 0.04, 3, 8]} />
          <meshStandardMaterial color="#59616e" />
        </mesh>
        <mesh position={[-0.65, 3.0, -0.1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.035, 0.035, 1.3, 8]} />
          <meshStandardMaterial color="#59616e" />
        </mesh>
        <mesh position={[0, 2.85, 0]}>
          <coneGeometry args={[0.38, 0.35, 24, 1, true]} />
          <meshStandardMaterial color={p.plante.lampe ? '#ffd23f' : '#7d8794'} emissive={p.plante.lampe ? '#ffcc33' : '#000'} emissiveIntensity={p.plante.lampe ? 0.8 : 0} side={THREE.DoubleSide} />
        </mesh>
        {p.plante.lampe && (
          <mesh position={[0, 1.6, 0]}>
            <coneGeometry args={[1.3, 2.3, 32, 1, true]} />
            <meshBasicMaterial color="#ffe680" transparent opacity={0.12} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        )}
      </group>
      {/* Boîte de Petri et zone de test */}
      <group position={[2.6, 0.03, -0.55]}>
        <mesh onClick={(e) => e.stopPropagation()}>
          <cylinderGeometry args={[0.85, 0.85, 0.06, 40]} />
          <meshStandardMaterial color="#e8f2fb" transparent opacity={0.75} />
        </mesh>
        {enTest && <Feuille3D f={enTest} couleurs={couleurs[enTest.id]} position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} echelle={1.35} montrerCache={false} selection={false} />}
      </group>
      {RECIPIENTS.map((r) => (
        <group key={r.etape} position={[r.x - 0.6, 0, 0.75]} onClick={(e) => (e.stopPropagation(), actions.traiter(r.etape))}>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.5, 20, 1, true]} />
            <meshStandardMaterial color="#dfe8f2" transparent opacity={0.45} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.17, 0]}>
            <cylinderGeometry args={[0.19, 0.19, 0.34, 20]} />
            <meshStandardMaterial color={r.couleur} transparent opacity={0.85} />
          </mesh>
          {(!etroit || enTest?.test.includes(r.etape)) && (
          <Html position={[0, -0.18, 0.32]} center className="am-etiquette3d" zIndexRange={[20, 0]}>
            {enTest?.test.includes(r.etape) ? '✓' : ''}
            {etroit ? '' : `${enTest?.test.includes(r.etape) ? ' ' : ''}${r.court}`}
          </Html>
          )}
        </group>
      ))}
      <Html position={[3.9, 1.2, -0.6]} center className="am-etiquette3d am-horloge3d" zIndexRange={[20, 0]}>
        ⏱ {p.plante.heures} h
      </Html>
      <OrbitControls makeDefault enableDamping={false} target={CIBLE} minDistance={2.5} maxDistance={14} maxPolarAngle={1.45} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: POSITION_CAMERA, fov: 40, near: 0.1, far: 60 }} gl={{ antialias: true, alpha: true }} aria-label="Paillasse en 3D">
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}

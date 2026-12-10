'use client';
// Modèle articulé en 3D : corps, tête, quatre membres en trois segments (deux pour l'Homme qui se
// tient debout), articulations, partie du membre au contact du sol en orange ; une patte peut
// être levée. Les longueurs ne s'affichent qu'après la mesure au mètre ruban.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { longueur, texteCm } from '@/lab-engine/models/membres/modele';
import { profil } from './geometrie';

const DIRECTION = new THREE.Vector3(0.25, 0.35, 1).normalize();
const ORANGE = '#e8892b';

function Segment({ a, b, r, couleur }) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const d = vb.clone().sub(va);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return (
    <mesh position={va.clone().add(vb).multiplyScalar(0.5)} quaternion={q}>
      <cylinderGeometry args={[r, r * 0.85, d.length(), 10]} />
      <meshStandardMaterial color={couleur} />
    </mesh>
  );
}

function Membre({ pts, z, k, r, appui, couleur }) {
  const P = pts.map(([x, y]) => [x * k, y * k, z]);
  return (
    <group>
      {P.slice(1).map((p, i) => (
        <Segment key={i} a={P[i]} b={p} r={r} couleur={i === 2 && appui === 'plantigrade' ? ORANGE : couleur} />
      ))}
      {P.slice(0, 3).map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[r * 1.35, 12, 10]} />
          <meshStandardMaterial color="#f4f1e8" />
        </mesh>
      ))}
      {appui && appui !== 'plantigrade' && (
        <mesh position={P[3]}>
          <boxGeometry args={[r * (appui === 'onguligrade' ? 3 : 4), r * 1.6, r * 3]} />
          <meshStandardMaterial color={ORANGE} />
        </mesh>
      )}
    </group>
  );
}

function Contenu({ store, api }) {
  const s = useStore(store, (x) => x.montage);
  const rel = s.releves[s.animal];
  const g = profil(s.animal, s.patteLevee);
  const k = 2.6 / Math.max(g.xmax - g.xmin, g.ymax);
  const cx = ((g.xmin + g.xmax) / 2) * k;
  const r = Math.max(0.035, g.r * k * 0.18);
  const largeur = g.r * k * 1.1;
  const zAnt = g.a.bipede ? g.r * k * 1.3 : largeur;
  const zPost = g.a.bipede ? g.r * k * 0.5 : largeur;
  const { camera, controls, invalidate, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const t = Math.tan((20 * Math.PI) / 180);
      const d = Math.max(5, 1.9 / (t * aspect), 1.8 / t);
      camera.position.copy(DIRECTION.clone().multiplyScalar(d).add(new THREE.Vector3(0, 1.1, 0)));
      controls?.target.set(0, 1.1, 0);
      controls?.update();
      invalidate();
    };
    if (api)
      api.current = {
        zoom: (q) => {
          const t = controls?.target ?? new THREE.Vector3();
          const d = camera.position.clone().sub(t).multiplyScalar(q);
          camera.position.copy(t.clone().add(d.setLength(Math.min(30, Math.max(1.5, d.length())))));
          controls?.update();
          invalidate();
        },
        recentrer,
      };
    recentrer();
  }, [api, camera, controls, invalidate, size.width, size.height]);
  useEffect(() => invalidate(), [s, invalidate]);
  const corps = [g.hanche[0] * k, g.hanche[1] * k, 0];
  const epaule = [g.epaule[0] * k, g.epaule[1] * k, 0];
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9b48a', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={0.8} />
      <mesh position={[0, -0.03, 0]}>
        <boxGeometry args={[5, 0.06, 2.2]} />
        <meshStandardMaterial color="#d9c9a3" />
      </mesh>
      <group position={[-cx, 0, 0]}>
        <Segment a={corps} b={epaule} r={g.r * k} couleur="#8fa3c8" />
        {!g.a.bipede && <Segment a={epaule} b={[g.tete[0] * k, g.tete[1] * k, 0]} r={g.r * k * 0.35} couleur="#8fa3c8" />}
        <mesh position={[g.tete[0] * k, g.tete[1] * k, 0]}>
          <sphereGeometry args={[g.r * k * 0.6, 20, 16]} />
          <meshStandardMaterial color="#8fa3c8" />
        </mesh>
        <Membre pts={g.ant} z={zAnt} k={k} r={r} appui={g.a.bipede ? null : g.a.appui} couleur="#1d4fa8" />
        <Membre pts={g.ant} z={-zAnt} k={k} r={r} appui={g.a.bipede ? null : g.a.appui} couleur="#1d4fa8" />
        <Membre pts={g.postLevee} z={zPost} k={k} r={r} appui={s.patteLevee ? null : g.a.appui} couleur="#0a2257" />
        <Membre pts={g.post} z={-zPost} k={k} r={r} appui={g.a.appui} couleur="#0a2257" />
        {rel.anterieur && (
          <Html position={[g.ant[1][0] * k, g.ant[1][1] * k, largeur + 0.3]} zIndexRange={[20, 0]} className="am-etiquette3d">
            Antérieur : {texteCm(longueur(g.a, 'anterieur'))}
          </Html>
        )}
        {rel.posterieur && (
          <Html position={[g.post[1][0] * k, g.post[1][1] * k, largeur + 0.3]} zIndexRange={[20, 0]} className="am-etiquette3d">
            Postérieur : {texteCm(longueur(g.a, 'posterieur'))}
          </Html>
        )}
      </group>
      <Html position={[0, 3, 0]} center zIndexRange={[20, 0]} className="am-etiquette3d rp-chrono">
        {g.a.nom}
        {g.a.id === 'grenouille' ? ' (agrandie)' : ''}
      </Html>
      <OrbitControls makeDefault enableDamping={false} minDistance={1.5} maxDistance={30} maxPolarAngle={1.5} />
    </>
  );
}

export default function Scene3D({ store, api }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.75]} camera={{ position: [1, 3, 6], fov: 40, near: 0.05, far: 100 }} gl={{ antialias: true, alpha: true }} aria-label="Modèle articulé d’un animal en 3D">
      <Contenu store={store} api={api} />
    </Canvas>
  );
}

'use client';
// Fils posés sur la table, cordons des appareils et flèches du sens conventionnel du courant.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { borne3D, trajet } from './geometrie';

const V = (p) => new THREE.Vector3(...p);
/** Courbe d'un fil : il monte de la borne, retombe sur la table et suit son trajet. */
export function courbePlan(fil, banc, haut = 0.055) {
  const [A, B] = [borne3D(fil.a), borne3D(fil.b)];
  const plan = trajet(fil, banc);
  const suite = plan.map(([x, z]) => new THREE.Vector2(x, z));
  const milieu = [];
  for (let i = 0; i + 1 < suite.length; i++) {
    const [p, q] = [suite[i], suite[i + 1]];
    const L = p.distanceTo(q);
    const n = Math.max(1, Math.round(L / 0.8));
    for (let k = i ? 0 : 1; k < n; k++) milieu.push(p.clone().lerp(q, k / n));
  }
  const pts = [V(A)];
  const depart = suite[0].clone().lerp(milieu[0] ?? suite.at(-1), 0.28);
  const arrivee = suite.at(-1).clone().lerp(milieu.at(-1) ?? suite[0], 0.28);
  pts.push(new THREE.Vector3(depart.x, Math.max(haut, A[1] * 0.82 + 0.06), depart.y));
  milieu.forEach((p, i) => pts.push(new THREE.Vector3(p.x + (i % 2 ? 0.035 : -0.035), haut, p.y + (i % 2 ? -0.03 : 0.03))));
  pts.push(new THREE.Vector3(arrivee.x, Math.max(haut, B[1] * 0.82 + 0.06), arrivee.y), V(B));
  return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
}
/** Cordon d'un multimètre : arc souple entre une borne et une douille. */
export function courbeCordon(A, D, haut = 0.9) {
  const m = V(A).lerp(V(D), 0.5);
  m.y = Math.max(A[1], D[1]) + haut;
  return new THREE.CatmullRomCurve3([V(A), new THREE.Vector3(A[0], A[1] + haut * 0.55, A[2]), m, new THREE.Vector3(D[0], D[1] + haut * 0.4, D[2] + 0.55), V(D)], false, 'centripetal');
}

const cone = new THREE.ConeGeometry(0.072, 0.19, 14).rotateX(Math.PI / 2);
/** Flèches qui avancent dans le sens conventionnel du courant ; vitesse proportionnelle à I. */
function Fleches({ courbe, I }) {
  const ref = useRef();
  const L = useMemo(() => courbe.getLength(), [courbe]);
  const n = Math.max(2, Math.round(L / 0.62));
  const phase = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const o = useMemo(() => new THREE.Object3D(), []);
  const placer = () => {
    if (!ref.current) return;
    for (let i = 0; i < n; i++) {
      const u = (((i + phase.current) / n) % 1 + 1) % 1;
      const p = courbe.getPointAt(u);
      const t = courbe.getTangentAt(u).multiplyScalar(Math.sign(I) || 1);
      o.position.copy(p);
      o.position.y += 0.03;
      o.lookAt(p.x + t.x, p.y + 0.03 + t.y, p.z + t.z);
      const bord = Math.min(1, Math.min(u, 1 - u) * n * 2);
      o.scale.setScalar(Math.max(0.01, bord));
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  };
  useEffect(() => {
    placer();
    invalidate();
  });
  useFrame((_, dt) => {
    if (!anime) return;
    const v = 0.28 + Math.min(3.2, Math.abs(I) * 3.4);
    phase.current += ((Math.sign(I) * v * Math.min(dt, 0.05) * rythme()) / L) * n;
    placer();
    invalidate();
  });
  return (
    <instancedMesh ref={ref} args={[cone, null, n]} frustumCulled={false} renderOrder={4}>
      <meshBasicMaterial color="#ffd23a" toneMapped={false} />
    </instancedMesh>
  );
}
export function Gaine({ courbe, couleur, rayon = 0.042, I = 0, fleches, onClick, surligne }) {
  const geo = useMemo(() => new THREE.TubeGeometry(courbe, Math.round(courbe.getLength() * 16), rayon, 10), [courbe, rayon]);
  useEffect(() => () => geo.dispose(), [geo]);
  const large = useMemo(() => (onClick ? new THREE.TubeGeometry(courbe, 24, 0.17, 6) : null), [courbe, onClick]);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color={couleur} roughness={0.42} clearcoat={0.35} emissive={surligne ? '#ffcf3a' : '#000000'} emissiveIntensity={surligne ? 0.55 : 0} />
      </mesh>
      {large && (
        <mesh
          geometry={large}
          visible={false}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
        />
      )}
      {fleches && Math.abs(I) > 1e-3 && <Fleches courbe={courbe} I={I} />}
    </group>
  );
}

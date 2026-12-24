'use client';
// Salle obscure des ateliers d'optique (PC 4e). Le nombre de lampes de la scène ne change jamais :
// seule leur intensité varie, pour que l'allumage soit immédiat sur un petit téléphone.
import { useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { EnvironnementCalcule, Soleil } from '../svt3d/Ambiance';
import { bois, enduit, repeter } from '../svt3d/textures';

function Reflets({ k }) {
  const { scene, invalidate } = useThree();
  useEffect(() => {
    scene.environmentIntensity = k;
    invalidate();
  });
  return null;
}
/** Pièce peinte en sombre, table et plafonnier commandé. `lueur` : lumière résiduelle dans le noir. */
export function ChambreNoire({ plafond = false, lueur = 0.012, table = [13, 7.4], mur = '#565e6d', ombres = 6.2 }) {
  const tex = useMemo(() => repeter(bois('fonce'), table[0] / 0.9, table[1] / 0.9), [table]);
  const murs = useMemo(() => repeter(enduit(mur), 3, 1.6), [mur]);
  return (
    <>
      <EnvironnementCalcule type="salle" intensite={0.5} />
      <Reflets k={plafond ? 0.45 : lueur} />
      <color attach="background" args={['#05070b']} />
      <Soleil direction={[-0.25, 0.9, 0.4]} intensite={plafond ? 2 : 0} etendue={ombres} couleur="#fff3e0" />
      <hemisphereLight args={['#e8eefb', '#6b5a48', plafond ? 0.6 : lueur]} />
      <mesh position={[0, -0.12, 0]} receiveShadow castShadow>
        <boxGeometry args={[table[0], 0.24, table[1]]} />
        <meshStandardMaterial {...tex} />
      </mesh>
      <mesh position={[0, 2.6, -5.6]} receiveShadow>
        <planeGeometry args={[24, 13]} />
        <meshStandardMaterial {...murs} normalScale={[0.35, 0.35]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 9.5, 2.6, 0]} rotation={[0, (-s * Math.PI) / 2, 0]}>
          <planeGeometry args={[12, 13]} />
          <meshStandardMaterial {...murs} normalScale={[0.35, 0.35]} />
        </mesh>
      ))}
    </>
  );
}
/** Projecteur conique dirigé de `de` vers `vers`. */
export function Projecteur({ de, vers, intensite, angle = 0.24, penombre = 0.35, couleur = '#fff4dc', ombre = true, distance = 14 }) {
  const ref = useRef();
  const cible = useMemo(() => new THREE.Object3D(), []);
  const { invalidate } = useThree();
  useEffect(() => {
    cible.position.set(...vers);
    cible.updateMatrixWorld();
    if (ref.current) ref.current.target = cible;
    invalidate();
  });
  return (
    <>
      <spotLight ref={ref} position={de} angle={angle} penumbra={penombre} intensity={intensite} color={couleur} distance={distance} decay={1.4} castShadow={ombre} shadow-mapSize={[1024, 1024]} shadow-bias={-0.0006} shadow-normalBias={0.02} />
      <primitive object={cible} />
    </>
  );
}
const VS = 'varying vec3 vN; varying vec3 vV; varying float vT; void main(){ vec4 p = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-p.xyz); vT = uv.y; gl_Position = projectionMatrix*p; }';
const FS = 'uniform vec3 c; uniform float k; varying vec3 vN; varying vec3 vV; varying float vT; void main(){ float f = pow(abs(dot(vN,vV)),1.6); gl_FragColor = vec4(c, k*f*mix(0.18,1.0,vT)); }';
/** Faisceau visible dans la poussière de la salle : tronc de cône de rayon r0 à r1. */
export function Faisceau({ de, vers, r0 = 0.12, r1 = 0.6, couleur = '#fff0c4', force = 0.34 }) {
  const { geo, q, m } = useMemo(() => {
    const a = new THREE.Vector3(...de);
    const b = new THREE.Vector3(...vers);
    const L = a.distanceTo(b);
    const geo = new THREE.CylinderGeometry(r0, r1, L, 48, 1, true);
    const dir = a.clone().sub(b).normalize();
    return { geo, q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir), m: a.lerp(b, 0.5) };
  }, [de, vers, r0, r1]);
  const uniforms = useMemo(() => ({ c: { value: new THREE.Color(couleur) }, k: { value: force } }), [couleur, force]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} position={m} quaternion={q} renderOrder={7}>
      <shaderMaterial vertexShader={VS} fragmentShader={FS} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}

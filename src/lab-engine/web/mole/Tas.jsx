'use client';
// Tas de matière à l'échelle : le volume dessiné est la masse divisée par la masse volumique du tas.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';
import { Liquide } from '../paillasse/verres';

/** Cristallisoir gradué du poste « balance » : rayon intérieur, hauteur. */
export const COUPE = { r: 0.7, h: 0.62 };
const PENTE = 0.55;
/** Forme d'un tas de volume v (unités³, 1 L) dans la coupe : hauteur du fond plat et du cône. */
export function formeTas(v, R = COUPE.r) {
  const rc = Math.cbrt((3 * v) / (Math.PI * PENTE));
  if (rc <= R) return { r: rc, plat: 0, pic: rc * PENTE };
  const pic = R * PENTE * 0.75;
  return { r: R, plat: (v - (Math.PI * R * R * pic) / 3) / (Math.PI * R * R), pic };
}
export const hauteurEn = (f, d) => f.plat + f.pic * Math.max(0, 1 - d / f.r) ** 1.05;
const ECLATS = {
  grains: { n: 900, t: 0.013, rough: 0.35 },
  metal: { n: 800, t: 0.024, rough: 0.32 },
  poudre: { n: 260, t: 0.012, rough: 0.9 },
  morceaux: { n: 210, t: 0.075, rough: 0.8 },
};
const geoEclat = {};
const eclat = (aspect) => {
  if (geoEclat[aspect]) return geoEclat[aspect];
  if (aspect === 'grains') return (geoEclat.grains = new THREE.BoxGeometry(1.5, 1.5, 1.5));
  const g = new THREE.IcosahedronGeometry(1, aspect === 'morceaux' ? 1 : 0).toNonIndexed();
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.set(p.getX(i), p.getY(i), p.getZ(i));
    v.multiplyScalar(0.8 + 0.5 * fbm2(v.x * 2 + 4, v.y * 2 + v.z * 3, 2, 5));
    p.setXYZ(i, v.x * (aspect === 'metal' ? 1.3 : 1), v.y * (aspect === 'metal' ? 0.6 : 1), v.z);
  }
  g.computeVertexNormals();
  return (geoEclat[aspect] = g);
};
function Solide({ volume, aspect, couleur }) {
  const { anime } = useAmbiance();
  const surf = useRef();
  const pieces = useRef();
  const v = useRef(0);
  const c = ECLATS[aspect];
  const geo = useMemo(() => new THREE.CircleGeometry(1, 48), []);
  // anneaux concentriques : une surface de révolution bosselée
  const nappe = useMemo(() => {
    const g = new THREE.PlaneGeometry(1, 1, 64, 18);
    return g;
  }, []);
  const outil = useMemo(() => ({ o: new THREE.Object3D(), c: new THREE.Color() }), []);
  const semis = useMemo(() => {
    const x = alea(aspect.length * 13 + 5);
    return Array.from({ length: c.n }, () => ({ a: x() * 6.283, d: Math.sqrt(x()), rx: x() * 6, ry: x() * 6, rz: x() * 6, s: 0.65 + x() * 0.7, k: 0.82 + x() * 0.3 }));
  }, [aspect, c.n]);
  const poser = () => {
    const vol = Math.max(v.current, 1e-7);
    const f = formeTas(vol);
    const vide = v.current < 2e-6;
    surf.current.visible = !vide;
    pieces.current.visible = !vide;
    const p = nappe.attributes.position;
    for (let j = 0; j <= 18; j++)
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const d = f.r * (j / 18);
        const b = 1 + (fbm2(Math.cos(a) * j * 0.3 + 7, Math.sin(a) * j * 0.3 + 3, 3, 2) - 0.5) * 0.22;
        p.setXYZ(j * 65 + i, Math.cos(a) * d, j === 18 && !f.plat ? 0 : hauteurEn(f, d) * b, Math.sin(a) * d);
      }
    p.needsUpdate = true;
    nappe.computeVertexNormals();
    // le nombre de morceaux visibles suit la taille du tas
    const n = Math.min(c.n, Math.ceil((aspect === 'morceaux' ? 0.9 : 0.85) * (Math.PI * f.r * f.r) / (c.t * c.t * (aspect === 'morceaux' ? 1.6 : 3.2))));
    semis.forEach((s, i) => {
      const t = i < n ? c.t * s.s : 0;
      const d = s.d * f.r * 0.97;
      outil.o.position.set(Math.cos(s.a) * d, hauteurEn(f, d) + t * 0.15, Math.sin(s.a) * d);
      outil.o.rotation.set(s.rx, s.ry, s.rz);
      outil.o.scale.setScalar(t || 1e-6);
      outil.o.updateMatrix();
      pieces.current.setMatrixAt(i, outil.o.matrix);
      pieces.current.setColorAt(i, outil.c.set(couleur).multiplyScalar(s.k));
    });
    pieces.current.instanceMatrix.needsUpdate = true;
    if (pieces.current.instanceColor) pieces.current.instanceColor.needsUpdate = true;
  };
  useEffect(() => {
    if (!anime) v.current = volume;
    poser();
  });
  useFrame(({ invalidate }, dt) => {
    if (Math.abs(volume - v.current) < 1e-6) return;
    v.current += (volume - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 7));
    if (Math.abs(volume - v.current) < 1e-5) v.current = volume;
    poser();
    invalidate();
  });
  const metal = aspect === 'metal';
  return (
    <group>
      <mesh ref={surf} geometry={nappe} receiveShadow castShadow>
        <meshStandardMaterial color={new THREE.Color(couleur).multiplyScalar(metal || aspect === 'morceaux' ? 0.55 : 0.93)} roughness={metal ? 0.6 : 0.95} metalness={metal ? 0.6 : 0} side={THREE.DoubleSide} />
      </mesh>
      {/* flanc du tas quand il touche le verre */}
      <Flanc volume={volume} couleur={couleur} metal={metal} geo={geo} />
      <instancedMesh ref={pieces} args={[eclat(aspect), undefined, c.n]} castShadow={aspect === 'morceaux'} receiveShadow frustumCulled={false}>
        <meshStandardMaterial roughness={c.rough} metalness={metal ? 0.85 : 0} flatShading={aspect !== 'poudre'} envMapIntensity={1.3} />
      </instancedMesh>
    </group>
  );
}
function Flanc({ volume, couleur, metal }) {
  const f = formeTas(Math.max(volume, 1e-7));
  if (f.plat <= 0) return null;
  return (
    <mesh position={[0, f.plat / 2, 0]}>
      <cylinderGeometry args={[COUPE.r * 0.985, COUPE.r * 0.985, f.plat, 56, 1, true]} />
      <meshStandardMaterial color={new THREE.Color(couleur).multiplyScalar(metal ? 0.7 : 0.9)} roughness={0.8} metalness={metal ? 0.6 : 0} />
    </mesh>
  );
}
export function Coupe({ volume, corps }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.7 });
  const geo = useMemo(() => revolution([[0, 0], [COUPE.r - 0.04, 0], [COUPE.r + 0.02, 0.04], [COUPE.r + 0.02, COUPE.h], [COUPE.r + 0.045, COUPE.h + 0.015], [COUPE.r + 0.02, COUPE.h + 0.02], [COUPE.r, COUPE.h], [COUPE.r, 0.05], [COUPE.r - 0.05, 0.02], [0, 0.02]], 64), []);
  return (
    <group>
      <group position={[0, 0.022, 0]}>
        {corps.aspect === 'liquide' ? volume > 0 && <Liquide rayon={COUPE.r * 0.99} h={Math.max(0.004, volume / (Math.PI * COUPE.r ** 2))} couleur={corps.couleur} opacite={0.55} menisque={0.02} /> : <Solide key={corps.id} volume={volume} aspect={corps.aspect} couleur={corps.couleur} />}
      </group>
      <mesh geometry={geo} material={verre} renderOrder={7} />
    </group>
  );
}

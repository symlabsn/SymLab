'use client';
// Gamètes en très grand : spermatozoïdes qui nagent (flagelle animé), trois ovules différents,
// fécondation par un seul spermatozoïde, puis premières divisions de la cellule-œuf.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { retoucher } from '../svt3d/anatomie';
import { alea, fbm3 } from '../svt3d/bruit';
import { mergeSimple } from '../svt3d/faune';
import { bosseler } from '../svt3d/geometrie';
import { peindre } from '../respiration/flux3d';

// ——— Spermatozoïde ————————————————————————————————————————————————————————————————————————————————

const FORMES = { poule: { tete: [0.13, 0.017, 0.017], queue: 0.62 }, vache: { tete: [0.07, 0.042, 0.02], queue: 0.6 }, criquet: { tete: [0.16, 0.012, 0.012], queue: 1.0 } };
const geos = new Map();
/** Tête vers +x, flagelle vers -x (longueur ≈ 0,7). */
export function geoSperme(e) {
  if (geos.has(e)) return geos.get(e);
  const { tete, queue } = FORMES[e];
  const t = new THREE.SphereGeometry(1, 16, 12);
  t.scale(...tete);
  const c = new THREE.CylinderGeometry(0.0125, 0.0125, 0.12, 8, 4);
  c.rotateZ(Math.PI / 2);
  c.translate(-tete[0] - 0.05, 0, 0);
  const q = new THREE.CylinderGeometry(0.0078, 0.0026, queue, 7, 40);
  q.rotateZ(-Math.PI / 2);
  q.translate(-tete[0] - 0.1 - queue / 2, 0, 0);
  const g = mergeSimple([t, c, q].map((x) => (x.index ? x.toNonIndexed() : x)));
  peindre(g, (x) => new THREE.Color(x > -tete[0] ? '#eef3ff' : '#cfe0ff'));
  geos.set(e, g);
  return g;
}
/** Matériau clair au flagelle qui ondule ; chaque instance a sa phase. */
function matSperme() {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.25, clearcoat: 0.8, emissive: '#6f8fd8', emissiveIntensity: 0.28 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uTemps = TEMPS;
    s.vertexShader = `uniform float uTemps;\n${s.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float ph = 0.0;
      #ifdef USE_INSTANCING
      ph = float(gl_InstanceID) * 1.7;
      #endif
      float qu = max(0.0, -position.x - 0.06);
      transformed.z += sin(uTemps * 15.0 + ph + position.x * 13.0) * 0.085 * smoothstep(0.0, 0.5, qu);
      transformed.y += cos(uTemps * 15.0 + ph + position.x * 13.0) * 0.03 * smoothstep(0.0, 0.5, qu);`,
    )}`;
  };
  m.customProgramCacheKey = () => 'sperme-onde';
  return m;
}

const O = new THREE.Object3D();
const V = new THREE.Vector3();
const W = new THREE.Vector3();
const hasard = (i, k) => {
  const x = Math.sin(i * 91.7 + k * 271.3) * 43758.5453;
  return x - Math.floor(x);
};
/**
 * `surface(i, sortie)` : point de l'ovule visé par le spermatozoïde i ; le n° 0 est celui qui entre
 * (`entree`, puis `noyau`). `phase` : 0 ils nagent sur place à gauche, 1 ils vont vers l'ovule ;
 * `avance.current` va de 0 à 1 (approche) puis de 1 à 2 (entrée), partagé avec l'ovule.
 */
export function Spermatozoides({ espece, nombre = 36, surface, noyau, avance, taille = 1, depart = [-2.35, 0, 0.5], onSelect }) {
  const ref = useRef();
  const mat = useMemo(matSperme, []);
  useEffect(() => () => mat.dispose(), [mat]);
  const cible = useMemo(() => Array.from({ length: nombre }, (_, i) => surface(i, new THREE.Vector3())), [surface, nombre]);
  useFrame(() => {
    if (!ref.current) return;
    const a = avance.current;
    const t = TEMPS.value;
    for (let i = 0; i < nombre; i++) {
      const [h, g, d, p] = [hasard(i, 1), hasard(i, 2), hasard(i, 3), hasard(i, 4)];
      const w = 0.35 + g * 0.5;
      const an = t * w + h * 6.28;
      // Nage libre : petites boucles dans la nuée de départ.
      V.set(depart[0] + (g - 0.5) * 0.95 + Math.cos(an) * 0.24, depart[1] + (d - 0.5) * 1.9 + Math.sin(an * 1.3) * 0.16, depart[2] + (p - 0.5) * 1.2 + Math.sin(an) * 0.24);
      const retard = i ? h * 0.3 : 0.08;
      const u = Math.min(1, Math.max(0, (Math.min(1, a) - retard) / (1 - retard)));
      const e = u * u * (3 - 2 * u);
      const c = cible[i];
      W.lerpVectors(V, c, e);
      W.y += Math.sin(e * Math.PI) * (d - 0.5) * 0.5;
      let echelle = taille * (0.85 + 0.3 * h);
      if (i === 0 && a > 1) {
        W.lerpVectors(c, noyau, Math.min(1, (a - 1) * 1.15));
        echelle = taille * Math.max(0.001, 1 - (a - 1) * 0.9);
        if (a >= 1.98) echelle = 0.0001;
      }
      O.position.copy(W);
      // Orientation : le sens de la nage, puis la tête contre l'ovule.
      const s = i === 0 && a > 1 ? noyau : c;
      V.set(-Math.sin(an), Math.cos(an * 1.3) * 0.8, Math.cos(an)).normalize();
      W.subVectors(s, O.position).normalize();
      if (e > 0.985) W.copy(noyau).sub(c).normalize();
      V.lerp(W, Math.min(1, e * 4)).normalize();
      O.quaternion.setFromUnitVectors(X, V);
      if (e > 0.98 && a > 1.2) W.set(0, Math.sin(t * 3 + i) * 0.02, 0);
      O.scale.setScalar(echelle);
      O.updateMatrix();
      ref.current.setMatrixAt(i, O.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh
      ref={ref}
      args={[geoSperme(espece), mat, nombre]}
      frustumCulled={false}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
    />
  );
}
const X = new THREE.Vector3(1, 0, 0);

// ——— Ovules ———————————————————————————————————————————————————————————————————————————————————————

/** Verre organique : bords brillants, centre transparent, teinté. */
export function membrane(couleur, { force = 0.75, fond = 0.08, emissive = null } = {}) {
  return retoucher(new THREE.MeshPhysicalMaterial({ color: couleur, emissive: emissive ?? couleur, emissiveIntensity: 0.18, transparent: true, depthWrite: false, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.12 }), `membrane-${force}-${fond}`, (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `#include <opaque_fragment>\nfloat frM = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 1.9);\ngl_FragColor.a = ${fond.toFixed(3)} + ${force.toFixed(3)} * frM;`);
  });
}
const cytoplasme = (couleur, graine = 1) => {
  const g = bosseler(new THREE.IcosahedronGeometry(1, 24), 0.012, 3, graine);
  const [a, b] = [new THREE.Color(couleur), new THREE.Color(couleur).multiplyScalar(0.72)];
  return peindre(g, (x, y, z) => a.clone().lerp(b, Math.max(0, fbm3(x * 5 + graine, y * 5, z * 5) - 0.35) * 1.5));
};
/** Places de 1, 2, 4 ou 8 cellules serrées dans une sphère de rayon 1 : [x, y, z, rayon]. */
const PAQUETS = {
  1: [[0, 0, 0, 0.92]],
  2: [[-0.42, 0.04, 0, 0.62], [0.44, -0.03, 0.04, 0.6]],
  4: [[-0.42, 0.36, 0.12, 0.5], [0.42, 0.4, -0.05, 0.5], [-0.34, -0.42, -0.05, 0.5], [0.42, -0.36, 0.18, 0.5]],
  8: [[-0.42, 0.42, 0.38, 0.4], [0.42, 0.42, 0.38, 0.4], [-0.42, -0.42, 0.38, 0.4], [0.42, -0.42, 0.38, 0.4], [-0.4, 0.42, -0.42, 0.4], [0.42, 0.42, -0.42, 0.4], [-0.42, -0.42, -0.42, 0.4], [0.42, -0.42, -0.42, 0.4]],
};
/** Cellules qui se séparent en douceur : chaque nouvelle paire part de la place de sa mère. */
export function Division({ cellules, rayon, couleur, noyau = '#7d3f8c' }) {
  const grp = useRef();
  const g = useMemo(() => cytoplasme(couleur, 3), [couleur]);
  const mats = useMemo(() => ({ c: new THREE.MeshPhysicalMaterial({ vertexColors: true, transparent: true, opacity: 0.66, roughness: 0.32, clearcoat: 0.8, depthWrite: false }), n: new THREE.MeshPhysicalMaterial({ color: noyau, roughness: 0.4, emissive: noyau, emissiveIntensity: 0.25 }), b: membrane('#ffe3d2', { force: 0.7, fond: 0 }) }), [noyau]);
  useEffect(() => () => [g, ...Object.values(mats)].forEach((x) => x.dispose()), [g, mats]);
  const etat = useRef({ n: cellules, u: 1 });
  if (etat.current.n !== cellules) etat.current = { n: cellules, u: 0 };
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    const e = etat.current;
    e.u = anime ? Math.min(1, e.u + Math.min(dt, 0.05) * 0.8) : 1;
    const k = e.u * e.u * (3 - 2 * e.u);
    const l = PAQUETS[e.n];
    const mere = PAQUETS[Math.max(1, e.n / 2)];
    grp.current?.children.forEach((c, i) => {
      const [x, y, z, r] = l[i];
      const m = mere[e.n === 1 ? 0 : i % mere.length];
      c.position.set(m[0] + (x - m[0]) * k, m[1] + (y - m[1]) * k, m[2] + (z - m[2]) * k).multiplyScalar(rayon);
      c.scale.setScalar(rayon * (m[3] * 0.86 + (r - m[3] * 0.86) * k) * (1 + Math.sin(TEMPS.value * 1.6 + i) * 0.008));
    });
  });
  return (
    <group ref={grp}>
      {PAQUETS[cellules].map((_, i) => (
        <group key={`${cellules}-${i}`}>
          <mesh geometry={g} material={mats.c} castShadow renderOrder={3} rotation={[i, i * 2, 0]} />
          <mesh geometry={g} material={mats.b} renderOrder={4} />
          <mesh material={mats.n} scale={0.3} position={[0.05, 0.04, 0.1]} renderOrder={2}>
            <sphereGeometry args={[1, 24, 18]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const S_VACHE = 1.12;
const surfVache = (i, v) => {
  if (!i) return v.set(-0.86, 0.34, 0.62).normalize().multiplyScalar(S_VACHE + 0.09);
  const [a, b] = [hasard(i, 5) * 2 - 1, hasard(i, 6) * 6.28];
  const q = Math.sqrt(1 - a * a);
  v.set(-Math.abs(q * Math.cos(b)) * 1.1 + 0.25, a, q * Math.sin(b));
  return v.normalize().multiplyScalar(S_VACHE + 0.09);
};
/** Ovule de mammifère : cytoplasme granuleux, noyau, enveloppe épaisse et transparente. */
function OvuleVache({ etape, cellules, avance, onSelect }) {
  const zone = useMemo(() => membrane('#ffd9e6', { force: 0.95, fond: 0.05 }), []);
  const noyau = useRef();
  const pro = useRef();
  const flash = useRef();
  const g = useMemo(() => cytoplasme('#f1b591'), []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, transparent: true, opacity: 0.6, roughness: 0.35, clearcoat: 0.7, depthWrite: false }), []);
  useEffect(() => () => [zone, g, mat].forEach((x) => x.dispose()), [zone, g, mat]);
  useFrame(() => {
    const a = avance.current;
    if (noyau.current) noyau.current.position.x = 0.22 - Math.max(0, a - 1.5) * 0.3;
    if (pro.current) {
      pro.current.visible = a > 1.55;
      pro.current.position.x = -0.24 + Math.max(0, a - 1.55) * 0.34;
    }
    // À l'entrée du premier, l'enveloppe se ferme aux autres : une onde claire la parcourt.
    const f = Math.max(0, 1 - Math.abs(a - 1.25) * 3.2);
    zone.emissiveIntensity = 0.18 + f * 1.4;
    if (flash.current) flash.current.intensity = f * 5;
  });
  return (
    <group onClick={(e) => (e.stopPropagation(), onSelect?.())}>
      {cellules <= 1 ? (
        <>
          <mesh geometry={g} material={mat} scale={0.92} castShadow renderOrder={3} />
          <mesh ref={noyau} position={[0.22, 0.05, 0.1]} scale={0.25} renderOrder={2}>
            <sphereGeometry args={[1, 28, 20]} />
            <meshPhysicalMaterial color="#8a4796" emissive="#8a4796" emissiveIntensity={0.3} roughness={0.4} />
          </mesh>
          <mesh ref={pro} visible={false} position={[-0.24, 0.08, 0.12]} scale={0.21} renderOrder={2}>
            <sphereGeometry args={[1, 28, 20]} />
            <meshPhysicalMaterial color="#3f64b8" emissive="#3f64b8" emissiveIntensity={0.35} roughness={0.4} />
          </mesh>
        </>
      ) : (
        <Division cellules={cellules} rayon={0.95} couleur="#f1b591" />
      )}
      <mesh material={zone} renderOrder={5}>
        <sphereGeometry args={[S_VACHE, 64, 44]} />
      </mesh>
      <pointLight ref={flash} position={[-0.6, 0.4, 0.8]} intensity={0} color="#fff0c0" distance={5} />
    </group>
  );
}

const DISQUE = new THREE.Vector3(-0.42, 0.45, 0.79).normalize();
const R_JAUNE = 1.42;
const reperesDisque = (() => {
  const u = new THREE.Vector3(0, 1, 0).cross(DISQUE).normalize();
  const v = DISQUE.clone().cross(u).normalize();
  return { u, v };
})();
const surfPoule = (i, v) => {
  const [r, b] = [i ? 0.1 + Math.sqrt(hasard(i, 5)) * 0.42 : 0.05, hasard(i, 6) * 6.28];
  return v.copy(DISQUE).addScaledVector(reperesDisque.u, r * Math.cos(b)).addScaledVector(reperesDisque.v, r * Math.sin(b)).normalize().multiplyScalar(R_JAUNE + 0.12);
};
/** Ovule de la poule : le jaune ; la partie vivante est la petite tache claire de la surface. */
function OvulePoule({ cellules, onSelect }) {
  const g = useMemo(
    () =>
      peindre(new THREE.SphereGeometry(R_JAUNE, 128, 90), (x, y, z) => {
        const d = V.set(x, y, z).normalize().angleTo(DISQUE);
        const c = new THREE.Color('#f0a321').lerp(new THREE.Color('#e08410'), fbm3(x * 2, y * 2, z * 2) * 0.7);
        c.lerp(new THREE.Color('#fbe7b4'), THREE.MathUtils.smoothstep(0.42 - d, 0, 0.14) * 0.85);
        return c.lerp(new THREE.Color('#fff8e2'), THREE.MathUtils.smoothstep(0.2 - d, 0, 0.05) * 0.8);
      }),
    [],
  );
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, emissive: '#8a3f00', emissiveIntensity: 0.22 }), []);
  const cel = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff4dc', roughness: 0.3, clearcoat: 1, transparent: true, opacity: 0.94 }), []);
  const noy = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8a4796', roughness: 0.4, emissive: '#8a4796', emissiveIntensity: 0.3 }), []);
  useEffect(() => () => [g, mat, cel, noy].forEach((x) => x.dispose()), [g, mat, cel, noy]);
  // Seul le disque se divise ; la masse du jaune ne se coupe pas.
  const places = useMemo(() => {
    const n = Math.max(1, cellules);
    const r = n === 1 ? 0 : n === 2 ? 0.11 : n === 4 ? 0.14 : 0.19;
    return Array.from({ length: n }, (_, i) => {
      const a = (i / (n === 8 ? 7 : n)) * Math.PI * 2;
      const rr = n === 8 && i === 7 ? 0 : r;
      return { p: DISQUE.clone().addScaledVector(reperesDisque.u, rr * Math.cos(a)).addScaledVector(reperesDisque.v, rr * Math.sin(a)).normalize().multiplyScalar(R_JAUNE + 0.005), t: [0.17, 0.13, 0.115, 0.1][Math.log2(n)] };
    });
  }, [cellules]);
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), DISQUE), []);
  return (
    <group onClick={(e) => (e.stopPropagation(), onSelect?.())}>
      <mesh geometry={g} material={mat} castShadow receiveShadow />
      {places.map(({ p, t }, i) => (
        <group key={`${cellules}-${i}`} position={p} quaternion={q}>
          <mesh material={cel} scale={[t, t, t * 0.55]} castShadow>
            <sphereGeometry args={[1, 28, 20]} />
          </mesh>
          <mesh material={noy} scale={[t * 0.34, t * 0.34, t * 0.2]} position={[0, 0, t * 0.46]}>
            <sphereGeometry args={[1, 18, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const DEMI = 1.45;
const courbeOeuf = (u) => 0.22 * (1 - u * u);
const surfCriquet = (i, v) => {
  if (!i) return v.set(-DEMI - 0.12, courbeOeuf(1) - 0.02, 0.1);
  const [a, b] = [hasard(i, 5), hasard(i, 6) * 6.28];
  const x = -DEMI + a * a * 0.9;
  const r = 0.5 * Math.sqrt(Math.max(0.02, 1 - (x / DEMI) ** 2)) + 0.1;
  return v.set(x - 0.05, courbeOeuf(x / DEMI) + Math.cos(b) * r, Math.sin(b) * r);
};
/** Ovule du criquet : allongé, un peu courbe, coque réticulée ; le spermatozoïde entre par un bout. */
function OvuleCriquet({ cellules, onSelect }) {
  const { coque, vitellus } = useMemo(() => {
    const f = (r, relief) => {
      const g = new THREE.SphereGeometry(1, 120, 80);
      g.rotateZ(Math.PI / 2);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
        const s = Math.sign(x) * Math.abs(x) ** 0.86;
        const a = Math.atan2(z, y);
        const h = relief ? 0.012 * Math.max(0, Math.sin(s * 26) * Math.sin(a * 14 + (Math.floor((s * 26) / Math.PI) % 2) * 1.57)) : 0;
        const q = r * (Math.hypot(y, z) ** 0.92) + h;
        p.setXYZ(i, s * DEMI, courbeOeuf(s) + Math.cos(a) * q, Math.sin(a) * q);
      }
      g.computeVertexNormals();
      return g;
    };
    return { coque: f(0.5, true), vitellus: peindre(f(0.44, false), (x, y, z) => new THREE.Color('#efc65c').lerp(new THREE.Color('#c98a2a'), fbm3(x * 4, y * 4, z * 4))) };
  }, []);
  const m = useMemo(() => ({ c: membrane('#f4e2b4', { force: 0.8, fond: 0.16 }), v: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, transparent: true, opacity: 0.62, depthWrite: false }), n: new THREE.MeshPhysicalMaterial({ color: '#8a4796', emissive: '#8a4796', emissiveIntensity: 0.55, roughness: 0.4 }) }), []);
  useEffect(() => () => [coque, vitellus, ...Object.values(m)].forEach((x) => x.dispose()), [coque, vitellus, m]);
  const n = Math.max(1, cellules);
  return (
    <group onClick={(e) => (e.stopPropagation(), onSelect?.())}>
      <mesh geometry={vitellus} material={m.v} renderOrder={3} castShadow />
      {Array.from({ length: n }, (_, i) => {
        const u = n === 1 ? -0.35 : -0.72 + (i / (n - 1)) * 1.4;
        return (
          <mesh key={`${n}-${i}`} material={m.n} position={[u * DEMI, courbeOeuf(u) + (i % 2 ? 0.12 : -0.1) * (n > 2 ? 1 : 0), (i % 3) * 0.08]} scale={n === 1 ? 0.13 : 0.1} renderOrder={2}>
            <sphereGeometry args={[1, 24, 18]} />
          </mesh>
        );
      })}
      <mesh geometry={coque} material={m.c} renderOrder={5} />
    </group>
  );
}

export const OVULES = {
  poule: { Ovule: OvulePoule, surface: surfPoule, noyau: DISQUE.clone().multiplyScalar(R_JAUNE * 0.96), taille: 0.62, depart: [-2.5, 0.35, 0.9], centre: [0.5, 0.1, 0], k: 0.84, nomme: [-0.75, -1.35, 0.9] },
  vache: { Ovule: OvuleVache, surface: surfVache, noyau: new THREE.Vector3(-0.2, 0.08, 0.12), taille: 0.72, depart: [-2.45, 0.05, 0.5], centre: [0.6, 0.1, 0], k: 1, nomme: [-0.3, -1.25, 0.6] },
  criquet: { Ovule: OvuleCriquet, surface: surfCriquet, noyau: new THREE.Vector3(-0.5, 0.12, 0), taille: 0.62, depart: [-2.55, 0.1, 0.4], centre: [0.55, 0.05, 0], k: 0.92, nomme: [0, -0.72, 0.5] },
};

/** Fond rouge sombre du conduit de la femelle : plis flous et particules en suspension. */
export function FondConduit() {
  const m = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        toneMapped: false,
        uniforms: { uT: TEMPS },
        vertexShader: 'varying vec3 vP; void main() { vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vP; uniform float value; uniform float uT;
          void main() {
            float a = atan(vP.y, vP.x * 0.6 + 0.0001);
            float r = length(vP.xy);
            float pli = 0.5 + 0.5 * sin(a * 9.0 + sin(r * 7.0 - uT * 0.12) * 1.3);
            float prof = smoothstep(0.05, 0.95, r);
            vec3 c = mix(vec3(0.07, 0.012, 0.03), vec3(0.42, 0.1, 0.12), prof);
            c += vec3(0.26, 0.085, 0.08) * pow(pli, 2.2) * prof;
            c += vec3(0.16, 0.05, 0.07) * exp(-dot(vP.xy - vec2(-0.15, 0.12), vP.xy - vec2(-0.15, 0.12)) * 7.0);
            gl_FragColor = vec4(c, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  useEffect(() => () => m.dispose(), [m]);
  return (
    <mesh material={m} renderOrder={-9} frustumCulled={false}>
      <sphereGeometry args={[60, 48, 32]} />
    </mesh>
  );
}
/** Avancée de la fécondation : 0 gamètes séparés, 1 contact, 2 noyaux réunis. */
export function useAvance(faite) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const a = useRef(faite ? 2 : 0);
  useFrame((_, dt) => {
    const c = faite ? 2 : 0;
    if (a.current === c) return;
    a.current = !anime || !faite ? c : Math.min(2, a.current + Math.min(dt, 0.06) * (a.current < 1 ? 0.24 : 0.34));
    invalidate();
  });
  return a;
}

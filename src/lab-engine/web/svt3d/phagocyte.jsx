'use client';
// Globule blanc géant qui avale un groupe de microbes (bibliothèque SVT). Le film va de 0 à 1 : approche, adhésion,
// ingestion, digestion, rejet des débris. Cellule de rayon 1, microbe à droite (+x).
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { alea, fbm3, lisse } from './bruit';
import { noyau } from './cellules-sang';
import { COQUES, SORTIE, placeMicrobe, rayonCellule } from './phagocytose';
import { materiauVerre } from './verrerie';

const BILLE = new THREE.SphereGeometry(1, 20, 14);
const [VIF, TERNE] = [new THREE.Color('#f2b01e'), new THREE.Color('#a39a7a')];
function Membrane({ film }) {
  const [geo, dirs] = useMemo(() => { const g = new THREE.SphereGeometry(1, 72, 84); g.rotateZ(-Math.PI / 2); const p = g.attributes.position; return [g, Array.from({ length: p.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, i).normalize())]; }, []);
  const [dehors, dedans] = useMemo(() => [materiauVerre({ teinte: '#b9bdf5', opacite: 0.26, bord: 0.9 }), new THREE.MeshPhysicalMaterial({ color: '#8f93e0', roughness: 0.5, transparent: true, opacity: 0.32, side: THREE.BackSide, depthWrite: false })], []);
  const der = useRef([-1, -1]);
  useAnime((t) => {
    const s = film(); if (Math.abs(s - der.current[0]) < 0.0005 && Math.abs(t - der.current[1]) < 0.045) return;
    der.current = [s, t]; const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const n = dirs[i]; const r = rayonCellule(n, s, t); p.setXYZ(i, n.x * r, n.y * r, n.z * r); } p.needsUpdate = true; geo.computeVertexNormals();
  });
  return <><mesh geometry={geo} material={dedans} renderOrder={2} raycast={() => null} /><mesh geometry={geo} material={dehors} renderOrder={7} castShadow /></>;
}
function Copies({ n, geo = BILLE, poser, children, ...props }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => { for (let i = 0; i < n; i++) { poser(o, t, i); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); } ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[geo, undefined, n]} frustumCulled={false} raycast={() => null} {...props}>{children}</instancedMesh>;
}
/** Grains du cytoplasme : ils s'écartent de la poche. */
function Grains({ film }) {
  const l = useMemo(() => { const r = alea(9); return Array.from({ length: 240 }, () => { const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(0.3 + 0.55 * Math.sqrt(r())); return [v, 0.011 + r() * 0.017, r() * 6]; }); }, []);
  const c = useMemo(() => new THREE.Vector3(), []); const v = useMemo(() => new THREE.Vector3(), []); const etat = useRef(0);
  return (
    <Copies n={240} poser={(o, t, i) => {
      const s = film(); if (i === 0) { placeMicrobe(s, c); etat.current = lisse(0.4, 0.52, s); }
      const [p, e, w] = l[i]; v.copy(p); v.x += 0.02 * Math.sin(t * 0.8 + w); v.y += 0.02 * Math.cos(t * 0.7 + w);
      const d = v.distanceTo(c); const R = 0.47 * etat.current; if (d < R) v.sub(c).multiplyScalar(R / Math.max(0.05, d)).add(c);
      o.position.copy(v.length() > 0.88 ? v.setLength(0.88) : v); o.rotation.set(0, 0, 0); o.scale.setScalar(e);
    }}><meshStandardMaterial color="#b48ad8" roughness={0.5} /></Copies>
  );
}
const N_SACS = 15;
/** Sacs d'enzymes (lysosomes) : ils rejoignent la poche, s'y vident, puis les enzymes découpent le microbe. */
function Sacs({ film }) {
  const l = useMemo(() => { const r = alea(23); return Array.from({ length: N_SACS }, (_, i) => { const a = i * 2.39996; const b = Math.acos(1 - (2 * (i + 0.5)) / N_SACS); const R = 0.62 + 0.14 * r(); return [new THREE.Vector3(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)).multiplyScalar(R), r()]; }); }, []);
  const c = useMemo(() => new THREE.Vector3(), []); const d = useMemo(() => new THREE.Vector3(), []);
  return (
    <>
      <Copies n={N_SACS} poser={(o, t, i) => {
        const s = film(); placeMicrobe(s, c); const [p, w] = l[i]; const u = lisse(0.58 + 0.1 * w, 0.68 + 0.1 * w, s); d.copy(p).sub(c).setLength(0.42).add(c);
        o.position.copy(p).lerp(d, u); o.position.y += 0.015 * Math.sin(t * 1.2 + i); o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(1e-4, 0.068 * (1 - lisse(0.66 + 0.1 * w, 0.72 + 0.1 * w, s))));
      }}><meshPhysicalMaterial color="#ff6f3c" roughness={0.3} clearcoat={0.8} emissive="#a3300a" emissiveIntensity={0.3} /></Copies>
      <Copies n={60} poser={(o, t, i) => {
        const s = film(); placeMicrobe(s, c); const vu = i / 60 < lisse(0.64, 0.76, s) ? 1 - lisse(0.84, 0.9, s) : 0; const a = i * 2.4 + t * 0.9; const b = i * 1.3 + t * 0.6; const R = 0.3 * Math.cbrt(((i * 0.618) % 1) + 0.05);
        o.position.set(c.x + R * Math.cos(a) * Math.sin(b), c.y + R * Math.cos(b), c.z + R * Math.sin(a) * Math.sin(b)); o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(1e-4, 0.016 * vu));
      }}><meshBasicMaterial color="#ff8a4c" toneMapped={false} /></Copies>
    </>
  );
}
/** Groupe de staphylocoques, puis ses débris. */
export function Microbe({ film }) {
  const l = useRef(); const c = useMemo(() => new THREE.Vector3(), []);
  const geo = useMemo(() => { const g = new THREE.SphereGeometry(1, 34, 24); const p = g.attributes.position; const q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); const k = 1 + 0.07 * fbm3(q.x * 5, q.y * 5, q.z * 5, 2); p.setXYZ(i, q.x * k, q.y * k, q.z * k); } g.computeVertexNormals(); return g; }, []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f2b01e', roughness: 0.32, clearcoat: 0.8, emissive: '#7a4a00', emissiveIntensity: 0.25 }), []);
  const eclats = useMemo(() => { const r = alea(5); return Array.from({ length: 54 }, (_, i) => { const q = COQUES[i % 7]; return [new THREE.Vector3(q[0] + (r() - 0.5) * 0.2, q[1] + (r() - 0.5) * 0.2, q[2] + (r() - 0.5) * 0.2), new THREE.Vector3(r() - 0.5, r() * 0.8 + 0.1, r() - 0.4).normalize(), r()]; }); }, []);
  useAnime((t) => {
    const s = film(); placeMicrobe(s, c); l.current.position.copy(c); l.current.rotation.set(0.12 * Math.sin(t * 0.5), 0.15 * Math.sin(t * 0.4), 0.2 * Math.sin(t * 0.3));
    l.current.scale.setScalar(1 - 0.12 * lisse(0.4, 0.55, s)); l.current.children.forEach((g, i) => { g.scale.setScalar(Math.max(1e-4, 0.155 * (1 - lisse(0.68 + i * 0.012, 0.76 + i * 0.012, s)))); }); mat.color.copy(VIF).lerp(TERNE, lisse(0.64, 0.76, s));
  });
  return (
    <>
      <group ref={l}>{COQUES.map((p, i) => <mesh key={i} geometry={geo} material={mat} position={p} rotation={[i, i * 2, 0]} castShadow />)}</group>
      <Copies n={54} poser={(o, t, i) => {
        const s = film(); placeMicrobe(s, c); const [p, d, w] = eclats[i]; const vu = lisse(0.68, 0.76, s) * (0.35 + 0.65 * w); const dehors = lisse(0.9, 1, s);
        o.position.copy(c).addScaledVector(p, 0.75 * (1 - 0.3 * dehors)).addScaledVector(SORTIE, 0.62 * dehors * (0.6 + w)).addScaledVector(d, 0.4 * dehors); o.position.y += 0.02 * Math.sin(t + i); o.rotation.set(i, i * 2 + t * 0.2, 0); o.scale.set(0.05 * vu + 1e-4, 0.028 * vu + 1e-4, 0.036 * vu + 1e-4);
      }}><meshStandardMaterial color="#a8895a" roughness={0.7} /></Copies>
    </>
  );
}
/** Poche qui enferme le microbe. */
function Poche({ film }) {
  const ref = useRef(); const mat = useMemo(() => materiauVerre({ teinte: '#ffd9a8', opacite: 0.2, bord: 0.95 }), []);
  useAnime(() => { const s = film(); placeMicrobe(s, ref.current.position); ref.current.scale.setScalar(Math.max(1e-4, 0.42 * lisse(0.48, 0.58, s) * (1 - 0.75 * lisse(0.89, 0.95, s)))); });
  return <mesh ref={ref} material={mat} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 44, 30]} /></mesh>;
}
/** `film()` renvoie l'avancement, de 0 à 1. */
export function Phagocyte({ film, ...props }) {
  const n = useRef();
  useAnime((t) => { const s = film(); const k = lisse(0.4, 0.56, s) * (1 - 0.4 * lisse(0.8, 0.9, s)); n.current.position.set(-0.26 - 0.2 * k, -0.12 - 0.1 * lisse(0.8, 0.9, s), -0.1); n.current.rotation.set(0.1 * Math.sin(t * 0.3), 0.3 + 0.12 * Math.sin(t * 0.25), 0.15); n.current.scale.setScalar(0.72); });
  return (
    <group {...props}>
      <mesh ref={n} geometry={noyau('polynucleaire')} castShadow raycast={() => null}><meshPhysicalMaterial color="#6a37a8" roughness={0.45} clearcoat={0.4} /></mesh>
      <Grains film={film} /><Sacs film={film} /><Poche film={film} /><Membrane film={film} />
    </group>
  );
}

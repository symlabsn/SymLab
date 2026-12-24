'use client';
// Pièces de l'atelier « tension » : bras, brassard, manomètre, stéthoscope, artère écrasée par le brassard, valvules.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { pressionArtere } from '@/lab-engine/models/tension/modele';
import { useAnime } from '../figures/Objets3D';
import { alea, lisse } from '../svt3d/bruit';
import { matHematie } from '../svt3d/cellules-sang';
import { globule } from '../svt3d/loupe';
import { boyau } from '../svt3d/corps';
import { useSculpture } from '../svt3d/sculpture/charger';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';

/** Bras sculpté, mètres. */
export function Bras(props) {
  const { donnees } = useSculpture('bras-tendu');
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, clearcoat: 0.18, clearcoatRoughness: 0.5 }), []);
  return donnees ? <mesh geometry={donnees.geo} material={mat} castShadow receiveShadow {...props} /> : null;
}
/** Brassard en toile : gonfle avec la pression (cmHg). Axe x, unités du bras (m). */
export function Brassard({ pression }) {
  const ref = useRef();
  const vu = useRef(pression);
  const tex = useToile((g, l, h) => { g.fillStyle = '#1d4f91'; g.fillRect(0, 0, l, h); for (let i = 0; i < h; i += 4) { g.fillStyle = i % 8 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)'; g.fillRect(0, i, l, 2); } for (let i = 0; i < l; i += 4) { g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(i, 0, 2, h); } g.fillStyle = '#e8eef6'; g.fillRect(l * 0.1, h * 0.1, l * 0.22, h * 0.8); }, 'brassard', 512, 256);
  const geo = useMemo(() => { const g = new THREE.CylinderGeometry(1, 1, 0.14, 56, 20, true); g.rotateZ(Math.PI / 2); return g; }, []);
  const base = useMemo(() => geo.attributes.position.array.slice(), [geo]);
  useAnime((_, dt) => {
    vu.current += (pression - vu.current) * (dt >= 1 ? 1 : Math.min(1, dt * 5));
    const p = geo.attributes.position;
    const g = vu.current / 24;
    for (let i = 0; i < p.count; i++) { const [x, y, z] = [base[i * 3], base[i * 3 + 1], base[i * 3 + 2]]; const u = x / 0.07; const a = Math.atan2(z, y); const r = 0.0535 + g * 0.017 * Math.pow(Math.max(0, 1 - u * u * u * u), 0.6) * (1 + 0.05 * Math.sin(a * 7)) + 0.0012 * Math.sin(a * 13 + u * 3); p.setXYZ(i, x, y * r, z * r); }
    p.needsUpdate = true;
    geo.computeVertexNormals();
    ref.current.rotation.x = 0;
  });
  return <mesh ref={ref} geometry={geo} castShadow receiveShadow><meshStandardMaterial map={tex} roughness={0.85} side={THREE.DoubleSide} /></mesh>;
}
/** Cadran à aiguille gradué de 0 à 30 cmHg ; l'aiguille tremble quand le sang passe par à-coups. */
export function Manometre({ pression, bat, bpm, R = 0.8, ...props }) {
  const aig = useRef();
  const vu = useRef(pression);
  const A = (p) => (-225 + (p / 30) * 270) * (Math.PI / 180);
  const tex = useToile((g, l) => {
    const c = l / 2;
    g.fillStyle = '#fbfcfe';
    g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i <= 30; i++) { const a = A(i); const [k, w] = i % 5 ? [0.8, 3] : [0.74, 7]; g.strokeStyle = '#10233f'; g.lineWidth = w; g.beginPath(); g.moveTo(c + Math.cos(a) * c * 0.88, c + Math.sin(a) * c * 0.88); g.lineTo(c + Math.cos(a) * c * k, c + Math.sin(a) * c * k); g.stroke(); if (i % 5 === 0) { g.fillStyle = '#10233f'; g.font = `800 ${l * 0.085}px system-ui, sans-serif`; g.fillText(`${i}`, c + Math.cos(a) * c * 0.6, c + Math.sin(a) * c * 0.6); } }
    g.fillStyle = '#1553c1'; g.font = `800 ${l * 0.062}px system-ui, sans-serif`; g.fillText('cmHg', c, c * 1.52);
  }, 'manometre', 512, 512);
  useAnime((t, dt) => {
    vu.current += (pression - vu.current) * (dt >= 1 ? 1 : Math.min(1, dt * 5));
    const u = ((t * bpm) / 60) % 1;
    aig.current.rotation.z = -A(vu.current + (bat ? 0.35 * Math.exp(-u * 7) : 0));
  });
  return (
    <group {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[R * 1.08, R * 1.08, 0.2, 56]} /></mesh>
      <mesh position={[0, 0, 0.1]} material={inox()}><torusGeometry args={[R * 1.05, 0.045, 14, 64]} /></mesh>
      <mesh position={[0, 0, 0.106]}><circleGeometry args={[R, 64]} /><meshStandardMaterial map={tex} roughness={0.5} /></mesh>
      <group ref={aig} position={[0, 0, 0.13]}><mesh position={[R * 0.36, 0, 0]}><boxGeometry args={[R * 0.92, 0.035, 0.015]} /><meshStandardMaterial color="#d3201c" roughness={0.4} /></mesh></group>
      <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]} material={inox()}><cylinderGeometry args={[0.07, 0.07, 0.04, 24]} /></mesh>
    </group>
  );
}
export const Tuyau = ({ pts, r = 0.05, couleur = '#23272d' }) => { const g = useMemo(() => boyau(pts, r, 90, 12), [JSON.stringify(pts), r]); return <mesh geometry={g} castShadow><meshPhysicalMaterial color={couleur} roughness={0.45} clearcoat={0.3} /></mesh>; };
/** Ondes sonores au pavillon du stéthoscope, à chaque battement entendu. */
export function Ondes({ bat, bpm }) {
  const refs = useRef([]);
  useAnime((t) => refs.current.forEach((m, i) => { const u = (((t * bpm) / 60) % 1) * 1.5 - i * 0.18; m.visible = bat && u > 0 && u < 1; m.scale.setScalar(0.12 + u * 0.55); m.material.opacity = Math.max(0, 1 - u) * 0.9; }));
  return [0, 1, 2].map((i) => <mesh key={i} ref={(m) => (refs.current[i] = m)} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 0]} visible={false} renderOrder={9}><torusGeometry args={[1, 0.045, 8, 48]} /><meshBasicMaterial color="#1f7bff" transparent depthWrite={false} toneMapped={false} /></mesh>);
}
/** Artère du bras sous le brassard, vue de près (rayon de loupe 1) : elle s'ouvre quand sa pression dépasse celle du brassard. */
export function ArtereSousBrassard({ pression, max, min, bpm }) {
  const [NX, NA, L, R] = [56, 26, 2.1, 0.36];
  const coussins = useRef([]);
  const sang = useRef();
  const etat = useRef({ o: 1, x: 0 });
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NX * NA * 3), 3)); const idx = []; for (let i = 0; i < NX - 1; i++) for (let j = 0; j < NA - 1; j++) { const k = i * NA + j; idx.push(k, k + 1, k + NA, k + 1, k + NA + 1, k + NA); } g.setIndex(idx); return g; }, [NX, NA]);
  const l = useMemo(() => { const r = alea(6); return Array.from({ length: 46 }, () => ({ u: r(), a: r() * 6.28, k: Math.sqrt(r()), q: r() * 6 })); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t, dt) => {
    const pa = pressionArtere(max, min, ((t * bpm) / 60) % 1);
    const but = lisse(-0.4, 0.7, pa - pression);
    const e = etat.current;
    e.o += (but - e.o) * (dt >= 1 ? 1 : Math.min(1, dt * 22));
    e.x += (dt >= 1 ? 0 : dt) * e.o * (0.35 + (pa - min) * 0.35);
    const ouv = (x) => 1 - (1 - e.o) * 0.96 * lisse(0.62, 0.3, Math.abs(x));
    const p = geo.attributes.position;
    for (let i = 0; i < NX; i++) { const x = (i / (NX - 1) - 0.5) * L; const q = ouv(x); for (let j = 0; j < NA; j++) { const a = 1.15 + (j / (NA - 1)) * (Math.PI * 2 - 1.8); p.setXYZ(i * NA + j, x, Math.sin(a) * R * q, Math.cos(a) * R * (1.25 - 0.25 * q) * 0.8); } }
    p.needsUpdate = true;
    geo.computeVertexNormals();
    l.forEach((b, i) => { const x = (((b.u + e.x) % 1) - 0.5) * L; const q = ouv(x); o.position.set(x, Math.sin(b.a) * b.k * R * 0.72 * q, Math.cos(b.a) * b.k * R * 0.5); o.rotation.set(b.q + e.x * 3, b.a, b.q); o.scale.set(0.085, 0.085, 0.085).multiplyScalar(q < 0.25 ? 0.001 : 1); o.updateMatrix(); sang.current.setMatrixAt(i, o.matrix); });
    sang.current.instanceMatrix.needsUpdate = true;
    const h = Math.min(1, pression / 14);
    coussins.current.forEach((m, i) => { const s = i ? -1 : 1; m.position.y = s * (0.36 + 0.42 * (1 - h) + 0.2 * e.o * h); });
  });
  return (
    <group>
      {[1, -1].map((s, i) => <mesh key={s} ref={(m) => (coussins.current[i] = m)} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.55]}><capsuleGeometry args={[0.3, 0.62, 10, 26]} /><meshStandardMaterial color="#2a5f9e" roughness={0.8} /></mesh>)}
      <mesh geometry={geo} frustumCulled={false}><meshPhysicalMaterial color="#e2857a" roughness={0.4} clearcoat={0.5} side={THREE.DoubleSide} /></mesh>
      <instancedMesh ref={sang} args={[globule(), matHematie('#cf2f27'), 46]} frustumCulled={false} />
    </group>
  );
}
/** Valvule de veine : deux voiles souples accrochées à la paroi ; `ouvre(t)` de 0 à 1 ; sang vers −x. */
export function ValvuleVeine({ r, ouvre, position, abimee = false }) {
  const [NA, NL] = [10, 8];
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(2 * NA * NL * 3), 3)); const idx = []; for (let s = 0; s < 2; s++) for (let a = 0; a < NA - 1; a++) for (let l = 0; l < NL - 1; l++) { const i = s * NA * NL + a * NL + l; idx.push(i, i + 1, i + NL, i + 1, i + NL + 1, i + NL); } g.setIndex(idx); return g; }, [NA, NL]);
  useAnime((t) => {
    const f = (1 - ouvre(t)) * (abimee ? 0.4 : 1);
    const p = geo.attributes.position;
    for (let s = 0; s < 2; s++) for (let a = 0; a < NA; a++) { const an = (a / (NA - 1)) * (Math.PI / 2); const e = s ? 1 : -1; for (let l = 0; l < NL; l++) { const u = l / (NL - 1); const q = r * (1 - (0.1 + 0.88 * f) * Math.pow(u, 0.9)); p.setXYZ(s * NA * NL + a * NL + l, -u * r * (abimee ? 0.9 : 1.25) + f * 0.22 * Math.sin(u * Math.PI), e * Math.cos(an) * q, -Math.sin(an) * q); } }
    p.needsUpdate = true;
    geo.computeVertexNormals();
  });
  return <mesh geometry={geo} position={position} frustumCulled={false} castShadow><meshPhysicalMaterial color="#f3dcc4" roughness={0.35} clearcoat={0.6} side={THREE.DoubleSide} transparent opacity={0.93} /></mesh>;
}
/** Groupe qui se dilate à chaque battement (paroi élastique d'une artère). */
export function Pouls({ bpm = 70, force = 0.06, children, ...props }) {
  const ref = useRef();
  useAnime((t) => { const k = 1 + force * (pressionArtere(1, 0, ((t * bpm) / 60) % 1) - 0.3); ref.current.scale.set(1, k, k); });
  return <group {...props}><group ref={ref}>{children}</group></group>;
}

'use client';
// Modèles de laboratoire des deux appareils reproducteurs, ouverts de face (sculpture/anatomie/appareil-*.js).
// Unité des groupes : le centimètre. Schémas internes, sans représentation du corps.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { inox, useToile } from '../paillasse/verres';
import { Interactif } from './Ambiance';
import { alea, lisse } from './bruit';
import { courbe } from './sculpture/anatomie/outils';
import { TROMPE } from './sculpture/anatomie/reproduction-trajets';
import { useSculpture } from './sculpture/charger';
import { bois, repeter } from './textures';

/** Zones à toucher (cm) : [centre, rayon]. */
export const ZONES_FEMININ = { ovaire: [[[4.75, 0.95, 0.1], 1.25], [[-4.75, 0.95, 0.1], 1.25]], trompe: [[[3.9, 4.6, 0], 1.0], [[-3.9, 4.6, 0], 1.0], [[6.3, 3.3, 0], 0.9], [[-6.3, 3.3, 0], 0.9], [[2.7, 4.35, 0], 0.7], [[-2.7, 4.35, 0], 0.7]], uterus: [[[0, 3, 0.1], 1.75], [[0, 0.9, 0.1], 1.1], [[0, -1.3, 0.1], 1.1]], vagin: [[[0, -4, 0.1], 1.3], [[0, -6.2, 0.1], 1.3]] };
export const ZONES_MASCULIN = { testicule: [[[3.2, -5.6, 0.2], 1.55], [[-3.2, -5.6, 0.2], 1.55]], deferent: [[[5.2, -2, -0.4], 1.0], [[-5.2, -2, -0.4], 1.0], [[5.0, 1, -0.2], 1.0], [[-5.0, 1, -0.2], 1.0], [[4.4, 4.1, -0.6], 0.9], [[-4.4, 4.1, -0.6], 0.9]], glandes: [[[0, 1.35, 0.1], 1.45], [[2.1, 2.9, -0.5], 0.95], [[-2.1, 2.9, -0.5], 0.95]], uretre: [[[0, -1.9, 0.1], 1.0], [[0, -4, 0.1], 1.0], [[0, -6, 0.1], 1.0]] };
/** Place des noms (cm) : [organe, x, y]. */
export const NOMS_FEMININ = [['ovaire', 4.75, 0.9], ['trompe', 3.9, 4.6], ['uterus', -1.4, 1.5], ['vagin', 0, -5]];
const matOrgane = () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.48, clearcoat: 0.4, clearcoatRoughness: 0.4 });
function Sculpture({ nom }) {
  const { donnees } = useSculpture(nom);
  const mat = useMemo(matOrgane, []);
  const geo = useMemo(() => { if (!donnees) return null; const g = donnees.geo.clone(); g.scale(100, 100, 100); g.computeBoundingSphere(); return g; }, [donnees]);
  return geo ? <mesh geometry={geo} material={mat} castShadow receiveShadow /> : null;
}
/** Petits follicules visibles dans l'ovaire coupé (x, y, rayon). */
const FOLL = [[4.0, 0.75, 0.13], [4.35, 1.32, 0.16], [5.5, 1.42, 0.14], [4.35, 0.4, 0.15], [3.75, 1.05, 0.1], [5.95, 1.1, 0.12]];
const PLACE = [5.25, 0.8];
/** Follicules ; `grand` : diamètre (mm) du follicule qui mûrit, `jaune` : celui du corps jaune. */
export function Follicules({ grand = 9, jaune = 0 }) {
  const m = useMemo(() => ({ f: new THREE.MeshPhysicalMaterial({ color: '#f2b48c', roughness: 0.3, clearcoat: 0.8 }), l: new THREE.MeshPhysicalMaterial({ color: '#ffe9d2', roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.55, depthWrite: false }), j: new THREE.MeshPhysicalMaterial({ color: '#f1b521', roughness: 0.55, clearcoat: 0.3 }), o: new THREE.MeshStandardMaterial({ color: '#fff7d6', emissive: '#ffdf7e', emissiveIntensity: 0.35 }) }), []);
  const R = grand / 26;
  return (
    <group>
      {FOLL.map(([x, y, r]) => <group key={`${x}${y}`} position={[x, y, 0.02]} scale={r}><mesh material={m.f} scale={[1, 1, 0.5]}><sphereGeometry args={[1, 20, 14]} /></mesh><mesh material={m.o} position={[0.2, 0.1, 0.42]} scale={0.28}><sphereGeometry args={[1, 12, 10]} /></mesh></group>)}
      {grand > 0 && <group position={[PLACE[0], PLACE[1], 0.02]}><mesh material={m.f} scale={[R, R, R * 0.35]}><sphereGeometry args={[1, 32, 20]} /></mesh><mesh material={m.l} scale={[R * 0.84, R * 0.84, R * 0.6]}><sphereGeometry args={[1, 28, 18]} /></mesh><mesh material={m.o} position={[R * 0.5, R * 0.35, R * 0.45]} scale={0.1}><sphereGeometry args={[1, 14, 10]} /></mesh></group>}
      {jaune > 0.5 && <mesh material={m.j} position={[PLACE[0], PLACE[1], 0.02]} scale={[jaune / 26, jaune / 28, jaune / 50]}><icosahedronGeometry args={[1, 3]} /></mesh>}
    </group>
  );
}
const voie = courbe([[5.3, 0.95, 0.4], [5.9, 1.5, 0.5], [5.95, 2.2, 0.15], ...[...TROMPE].reverse().slice(1), [0.9, 3.7, 0]]);
/** Place d'un ovule sur sa route, de l'ovaire (0) à l'utérus (1). */
export const routeOvule = (t) => voie.pos(lisse(0, 1, t) * 0.4 + t * 0.6);
export function Ovule({ t, r = 0.2, ...props }) {
  return (
    <group position={routeOvule(t)} scale={r} {...props}>
      <mesh><sphereGeometry args={[1, 24, 18]} /><meshPhysicalMaterial color="#ffe7a8" emissive="#ffcf5a" emissiveIntensity={0.55} roughness={0.35} transparent opacity={0.85} /></mesh>
      <mesh scale={0.4} position={[0.15, 0.1, 0.3]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#c97a2b" /></mesh>
      <mesh scale={1.35}><sphereGeometry args={[1, 24, 18]} /><meshBasicMaterial color="#ffe9b8" transparent opacity={0.22} depthWrite={false} /></mesh>
    </group>
  );
}
/** Contour de la cavité de l'utérus (cm), du col au col en passant par le fond. */
const CONTOUR = (() => { const c = courbe([[0.27, 0.6], [0.4, 1.5], [0.72, 2.6], [1.25, 3.45], [1.95, 3.85], [1.35, 4.12], [0.6, 4.12], [0, 4.1], [-0.6, 4.12], [-1.35, 4.12], [-1.95, 3.85], [-1.25, 3.45], [-0.72, 2.6], [-0.4, 1.5], [-0.27, 0.6]].map(([x, y]) => [x, y, 0])); return Array.from({ length: 97 }, (_, i) => ({ p: c.pos(i / 96), d: c.dir(i / 96) })); })();
/** Muqueuse de l'utérus : bourrelet dont l'épaisseur (mm) suit le cycle. */
export function Muqueuse({ mm }) {
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(97 * 7 * 3), 3)); const idx = []; for (let i = 0; i < 96; i++) for (let j = 0; j < 6; j++) { const k = i * 7 + j; idx.push(k, k + 7, k + 1, k + 1, k + 7, k + 8); } g.setIndex(idx); return g; }, []);
  useMemo(() => {
    const p = geo.attributes.position;
    const e = mm / 15;
    CONTOUR.forEach(({ p: q, d }, i) => {
      const u = i / 96;
      const bout = lisse(0, 0.16, u) * lisse(1, 0.84, u) * (1 - 0.6 * Math.exp(-((Math.abs(u - 0.5) - 0.19) ** 2) / 0.0012));
      const onde = 1 + 0.14 * Math.sin(i * 1.7) + 0.08 * Math.sin(i * 0.6);
      for (let j = 0; j < 7; j++) { const a = (j / 6) * Math.PI * 0.62; const k = Math.sin(Math.min(a, Math.PI / 2)) * e * bout * onde; p.setXYZ(i * 7 + j, q[0] - d[1] * k * 1, q[1] + d[0] * k * 1, 0.05 + 0.26 * Math.sin(a * 1.6) * bout * Math.min(1, e * 2.4) - (j === 6 ? 0.35 : 0)); }
    });
    p.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  }, [geo, mm]);
  return <mesh geometry={geo} receiveShadow><meshPhysicalMaterial color="#c9303c" roughness={0.5} clearcoat={0.5} side={THREE.DoubleSide} /></mesh>;
}
/** Règles : la muqueuse se détache et s'écoule (petits fragments). `force` de 0 à 1. */
export function Regles({ force }) {
  const ref = useRef();
  const l = useMemo(() => { const r = alea(8); return Array.from({ length: 34 }, () => [r(), r(), r(), r()]); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    l.forEach(([a, b, c, d], i) => { const u = (a + t * (0.05 + 0.04 * b)) % 1; const y = 3.6 - u * 10.5; const w = y > 1 ? 0.25 + 0.4 * (y - 1) : y > -2.8 ? 0.14 : 0.62; o.position.set((b - 0.5) * 2 * w * 0.8, y, 0.12 + 0.12 * c); o.scale.setScalar((0.06 + 0.07 * d) * (d < force ? 1 : 0.0001)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, 34]} frustumCulled={false}><icosahedronGeometry args={[1, 1]} /><meshPhysicalMaterial color="#a3121b" roughness={0.35} clearcoat={0.6} /></instancedMesh>;
}
/** Tranche du testicule : lobules et tubes pelotonnés. */
function TrancheTesticule() {
  const tex = useToile((g, l, h) => {
    g.fillStyle = '#f3d6b6'; g.fillRect(0, 0, l, h);
    const r = alea(3);
    g.lineCap = 'round';
    for (let s = 0; s < 9; s++) {
      const a0 = -1.35 + s * 0.3;
      g.save(); g.beginPath(); g.moveTo(l * 0.98, h / 2); g.arc(l * 0.98, h / 2, l * 1.2, Math.PI + a0 + 0.02, Math.PI + a0 + 0.27); g.closePath(); g.clip();
      g.fillStyle = '#eab892'; g.fillRect(0, 0, l, h);
      for (let k = 0; k < 26; k++) { const d = l * (0.12 + 0.036 * k); const am = 0.11; g.strokeStyle = k % 2 ? '#cf8460' : '#d9966f'; g.lineWidth = l * 0.014; g.beginPath(); for (let i = 0; i <= 12; i++) { const a = Math.PI + a0 + 0.145 + ((i / 12) * 2 - 1) * am; const q = d + Math.sin(i * 1.9 + k + r()) * l * 0.008; g.lineTo(l * 0.98 + Math.cos(a) * q, h / 2 + Math.sin(a) * q); } g.stroke(); }
      g.restore();
    }
    g.strokeStyle = '#fff3e4'; g.lineWidth = l * 0.05; g.beginPath(); g.ellipse(l / 2, h / 2, l * 0.48, h * 0.48, 0, 0, 7); g.stroke();
  }, 'tranche-testicule', 384, 512);
  return <mesh position={[3.13, -5.6, 0.025]} rotation={[0, 0, 0.1]} scale={[1.33, 1.86, 1]} receiveShadow><circleGeometry args={[1, 56]} /><meshPhysicalMaterial map={tex} roughness={0.5} clearcoat={0.4} /></mesh>;
}
export const AppareilFeminin = ({ grand = 9, jaune = 0, mm = 0, regles = 0, children }) => <group><Sculpture nom="appareil-feminin" /><Follicules grand={grand} jaune={jaune} />{mm > 0 && <Muqueuse mm={mm} />}{regles > 0 && <Regles force={regles} />}{children}</group>;
export const AppareilMasculin = ({ children }) => <group><Sculpture nom="appareil-masculin" /><TrancheTesticule />{children}</group>;
/** Panneau bleu sur socle de bois qui porte un modèle. */
export function Support({ l = 4.6, h = 5.1 }) {
  return (
    <>
      <mesh position={[0, h / 2 + 0.12, -0.75]} castShadow receiveShadow><boxGeometry args={[l, h, 0.08]} /><meshStandardMaterial color="#1b2f55" roughness={0.75} /></mesh>
      <mesh position={[0, 0.07, -0.35]} castShadow receiveShadow><boxGeometry args={[l + 0.2, 0.14, 1.5]} /><meshStandardMaterial {...repeter(bois('clair'), 3, 0.8)} roughness={0.7} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * l * 0.46, h / 2, -0.7]} material={inox()} castShadow><cylinderGeometry args={[0.05, 0.05, h, 14]} /></mesh>)}
    </>
  );
}
/** Zones invisibles à toucher, regroupées par organe. */
export function Zones({ zones, noms, choisi, trouves = [], onSelect, etiquettes }) {
  return Object.entries(zones).map(([id, l]) => (
    <Interactif key={id} nom={noms[id]} onSelect={() => onSelect(id)} actif={choisi === id} halo={false} hauteurNom={etiquettes?.[id]?.[1] ?? l[0][1]} position={etiquettes?.[id]?.[0] ?? l[0][0]}>
      {l.map(([c, r], i) => { const o = etiquettes?.[id]?.[0] ?? l[0][0]; return <mesh key={i} position={[c[0] - o[0], c[1] - o[1], c[2] - o[2]]}><sphereGeometry args={[r, 14, 10]} /><meshBasicMaterial color={trouves.includes(id) ? '#7ee0a4' : '#ffd166'} transparent opacity={choisi === id ? 0.26 : 0.001} depthWrite={false} /></mesh>; })}
    </Interactif>
  ));
}
const montee = courbe([[0, -7, 0.3], [0, -3.4, 0.3], [0, -1, 0.2], [0, 1.6, 0.2], [0.5, 3.2, 0.2], [1.8, 3.95, 0.15], ...TROMPE.slice(1, 5).map(([x, y, z]) => [x, y, z + 0.12])]);
const partDe = (test) => { for (let i = 0; i <= 200; i++) if (test(montee.pos(i / 200))) return i / 200; return 1; };
/** Endroits de la route où une barrière peut arrêter les spermatozoïdes (part de la route). */
export const BUTEES = { entree: partDe(([, y]) => y > -6.7), vagin: partDe(([, y]) => y > -3.7), uterus: partDe(([, y]) => y > 1.6), trompe: partDe(([x]) => x > 2.5) };
/**
 * Spermatozoïdes qui remontent du vagin vers la trompe (très agrandis). `part` : part visible ;
 * `butee` : part de la route où une barrière les arrête (null : libre).
 */
export function Nageurs({ part = 1, butee = null }) {
  const ref = useRef();
  const l = useMemo(() => { const r = alea(7); return Array.from({ length: 60 }, () => [r(), r(), r(), r()]); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    l.forEach(([a, b, c, d], i) => {
      const q0 = (b + t * (0.045 + 0.02 * c)) % 1;
      // peu de spermatozoïdes arrivent jusqu'à la trompe
      const u = butee === null ? q0 * (a < 0.12 ? 1 : 0.25 + 0.55 * a) : Math.min(q0 * 1.8 * butee, butee - 0.035 * c);
      const p = montee.pos(u);
      const q = montee.dir(u);
      const w = p[1] < -3 ? 0.65 : 0.16;
      o.position.set(p[0] + (c - 0.5) * w * 1.6, p[1] + (d - 0.5) * 0.12 + Math.sin(t * 8 + i) * 0.02, p[2] + 0.1);
      o.rotation.set(0, 0, Math.atan2(q[1], q[0]) + Math.sin(t * 9 + i) * 0.25);
      const s = i / 60 < part ? (butee === null ? 1 : Math.min(1, (1 - q0) * 12)) : 0.0001;
      o.scale.set(0.15 * s, 0.05 * s, 0.05 * s);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, 60]} frustumCulled={false}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#f4f8ff" emissive="#9fc2ff" emissiveIntensity={0.7} /></instancedMesh>;
}

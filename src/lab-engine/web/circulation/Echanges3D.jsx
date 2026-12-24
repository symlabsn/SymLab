'use client';
// Échanges : capillaire ouvert, cellules de l'organe au-dessus, molécules qui passent, teneurs à l'entrée et à la sortie.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fr } from '@/lab-engine/core/atelier';
import { TENEURS, TISSUS } from '@/lab-engine/models/circulation/modele';
import { useAnime } from '../figures/Objets3D';
import { Interactif } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { Ecoulement, ParoiVaisseau } from '../svt3d/cellules-sang';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox } from '../paillasse/verres';

const L = 6;
/** Molécules : dioxygène (deux boules), dioxyde de carbone (trois), glucose (anneau à six côtés). */
const GEOS = {
  o2: () => mergeGeometries([-0.5, 0.5].map((x) => new THREE.SphereGeometry(0.72, 14, 10).translate(x, 0, 0))),
  co2: () => mergeGeometries([new THREE.SphereGeometry(0.62, 14, 10), ...[-0.95, 0.95].map((x) => new THREE.SphereGeometry(0.6, 14, 10).translate(x, 0, 0))]),
  glucose: () => mergeGeometries([new THREE.CylinderGeometry(1, 1, 0.55, 6).rotateX(Math.PI / 2).toNonIndexed(), new THREE.SphereGeometry(0.42, 10, 8).translate(0.95, 0.9, 0).toNonIndexed()]),
};
function Molecules({ id, nombre, sens, graine }) {
  const ref = useRef();
  const N = 44;
  const l = useMemo(() => { const r = alea(graine); return Array.from({ length: N }, () => ({ x: (r() - 0.5) * L * 0.86, z: r() * 0.75 - 0.2, u: r(), w: r() * 6, v: 0.8 + r() * 0.4 })); }, [graine]);
  const geo = useMemo(() => GEOS[id](), [id]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const vu = useRef(0);
  useAnime((t, dt) => {
    vu.current += (nombre - vu.current) * (dt >= 1 ? 1 : Math.min(1, dt * 2));
    l.forEach((b, i) => {
      const u = (b.u + t * 0.13 * b.v) % 1;
      const h = sens > 0 ? u : 1 - u;
      o.position.set(b.x + u * 0.7 + Math.sin(t * 0.9 + b.w) * 0.06, -0.55 + h * 2.15 + Math.sin(t * 1.3 + b.w) * 0.04, b.z + 0.15);
      o.rotation.set(t * 0.5 + b.w, t * 0.4, b.w + t * 0.3);
      o.scale.setScalar(i < vu.current ? 0.062 * Math.min(1, u * 8, (1 - u) * 8) + 1e-4 : 1e-4);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, undefined, N]} frustumCulled={false} renderOrder={7}><meshPhysicalMaterial color={TENEURS[id].couleur} roughness={0.25} clearcoat={0.8} emissive={TENEURS[id].couleur} emissiveIntensity={0.18} /></instancedMesh>;
}
function Fibres({ effort }) {
  const ref = useRef();
  const g = useMemo(() => { const x = new THREE.CapsuleGeometry(0.27, L * 0.94, 10, 28, 90); x.rotateZ(Math.PI / 2); const p = x.attributes.position; const c = new Float32Array(p.count * 3); const [a, b, k] = [new THREE.Color('#c4433a'), new THREE.Color('#8e211e'), new THREE.Color()]; for (let i = 0; i < p.count; i++) { k.copy(a).lerp(b, 0.5 + 0.5 * Math.sin(p.getX(i) * 40)); c.set([k.r, k.g, k.b], i * 3); } x.setAttribute('color', new THREE.BufferAttribute(c, 3)); return x; }, []);
  useAnime((t) => { const s = effort ? 1 - 0.045 * (0.5 + 0.5 * Math.sin(t * 5)) : 1; ref.current.scale.set(s, 1 + (1 - s) * 1.6, 1 + (1 - s) * 1.6); });
  return <group ref={ref} position={[0, 1.3, -0.15]}>{[[0.05, 0.25], [0.02, -0.33], [0.5, 0], [0.5, -0.58], [0.98, 0.22], [0.98, -0.36]].map(([y, z], i) => <mesh key={i} geometry={g} position={[i % 2 ? 0.06 : -0.05, y, z]} castShadow receiveShadow><meshPhysicalMaterial vertexColors roughness={0.42} clearcoat={0.45} /></mesh>)}</group>;
}
function Alveoles() {
  const g = useMemo(() => new THREE.SphereGeometry(1, 40, 24, 0, Math.PI * 2, 0.62, Math.PI - 0.62), []);
  const ref = useRef();
  useAnime((t) => ref.current.children.forEach((m, i) => m.scale.setScalar((i > 3 ? 0.72 : 0.82) * (1 + 0.05 * Math.sin(t * 1.5 + i * 0.2)))));
  return <group ref={ref} position={[0, 1.68, -0.35]}>{[-2.25, -0.75, 0.75, 2.25, -1.5, 0, 1.5].map((x, i) => <mesh key={i} geometry={g} position={[x, i > 3 ? 0.55 : 0, i > 3 ? -0.75 : 0]} castShadow><meshPhysicalMaterial color="#f3b8ad" roughness={0.35} clearcoat={0.7} transparent opacity={0.55} side={THREE.DoubleSide} depthWrite={false} /></mesh>)}</group>;
}
function Villosites() {
  const g = useMemo(() => { const x = new THREE.CapsuleGeometry(0.33, 0.85, 12, 28, 24); const p = x.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.07 * fbm3(p.getX(i) * 9, p.getY(i) * 9, p.getZ(i) * 9, 2); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } x.computeVertexNormals(); return x; }, []);
  return (
    <group position={[0, 1.62, -0.2]}>
      {Array.from({ length: 13 }, (_, i) => <mesh key={i} geometry={g} position={[-2.7 + (i % 7) * 0.9 + (i > 6 ? 0.45 : 0), 0, i > 6 ? -0.62 : 0.05]} rotation={[0, 0, 0.05 * Math.sin(i * 3)]} castShadow receiveShadow><meshPhysicalMaterial color={i > 6 ? '#dc8f7f' : '#eba595'} roughness={0.4} clearcoat={0.5} /></mesh>)}
      <mesh position={[0, -0.62, -0.28]} receiveShadow><boxGeometry args={[L * 0.97, 0.2, 1.2]} /><meshPhysicalMaterial color="#d98575" roughness={0.45} clearcoat={0.4} /></mesh>
    </group>
  );
}
export function Echanges3D({ m, r, actions, sel }) {
  const t = TISSUS[m.tissu];
  const e = r.echange;
  const dessiner = (g, l, h) => {
    g.fillStyle = '#0d1b2e';
    g.fillRect(0, 0, l, h);
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.fillStyle = '#7ee0a4';
    g.font = `800 ${h * 0.085}px system-ui, sans-serif`;
    g.fillText(t.nom, l * 0.04, h * 0.09);
    g.fillStyle = '#9fb4d0';
    g.font = `600 ${h * 0.055}px system-ui, sans-serif`;
    g.textAlign = 'right';
    g.fillText('pour 100 mL de sang', l * 0.96, h * 0.09);
    Object.entries(TENEURS).forEach(([k, n], i) => {
      const y = h * (0.24 + i * 0.26);
      g.textAlign = 'left';
      g.fillStyle = '#ffffff';
      g.font = `700 ${h * 0.065}px system-ui, sans-serif`;
      g.fillText(n.nom, l * 0.04, y);
      ['entre', 'sort'].forEach((c, j) => {
        const Y = y + h * (0.05 + j * 0.075);
        g.fillStyle = '#9fb4d0';
        g.font = `600 ${h * 0.05}px system-ui, sans-serif`;
        g.textAlign = 'left';
        g.fillText(c, l * 0.04, Y + h * 0.028);
        g.fillStyle = n.couleur;
        g.globalAlpha = j ? 1 : 0.6;
        g.fillRect(l * 0.17, Y, (l * 0.6 * t[c][k]) / n.max, h * 0.055);
        g.globalAlpha = 1;
        g.textAlign = 'right';
        g.fillStyle = '#ffffff';
        g.fillText(`${fr(t[c][k], 0)} ${n.unite}`, l * 0.96, Y + h * 0.028);
      });
    });
  };
  const q = (x, f) => Math.min(44, Math.round(Math.abs(x) * f));
  return (
    <group>
      <group position={[-0.35, 1.0, 0.3]}>
        <Interactif nom="Capillaire ouvert" onSelect={() => actions.auMateriel('capillaire-ouvert')} actif={sel === 'capillaire-ouvert'} halo={false} hauteurNom={0.85}>
          <ParoiVaisseau l={L} r={0.6} ep={0.07} couleurs={['#f0a79a', '#e08a7c', '#eec3b2']} ouverture={2.1} />
          <Ecoulement key={m.tissu === 'poumon' ? 'p' : 'o'} l={L * 0.98} r={0.57} nombre={40} blancs={[]} plaquettes={6} vitesse={m.tissu === 'muscle-effort' ? 0.75 : 0.36} couleur={m.tissu === 'poumon' ? '#b23a55' : '#cf2f27'} taille={0.16} />
        </Interactif>
        {[-2.5, 2.5].map((x) => <mesh key={x} position={[x, -0.8, 0]} material={inox()} castShadow><boxGeometry args={[0.16, 0.4, 0.8]} /></mesh>)}
        <Interactif nom={t.nom} onSelect={() => actions.auMateriel('tissu-echange')} actif={sel === 'tissu-echange'} halo={false} hauteurNom={2.7}>
          {m.tissu === 'poumon' ? <Alveoles /> : m.tissu === 'intestin' ? <Villosites /> : <Fibres effort={m.tissu === 'muscle-effort'} />}
        </Interactif>
        <Molecules key={`o${m.tissu}`} id="o2" nombre={q(e.o2, 2.4)} sens={e.o2 < 0 ? 1 : -1} graine={3} />
        <Molecules key={`c${m.tissu}`} id="co2" nombre={q(e.co2, 2.4)} sens={e.co2 < 0 ? 1 : -1} graine={7} />
        <Molecules key={`g${m.tissu}`} id="glucose" nombre={q(e.glucose, 0.55)} sens={e.glucose < 0 ? 1 : -1} graine={11} />
        <Ecriteau texte="entrée du sang" l={1.05} h={0.24} position={[-2.35, -1, 1.0]} />
        <Ecriteau texte="sortie" l={0.7} h={0.24} position={[2.45, -1, 1.0]} />
      </group>
      <Interactif nom="Écran des teneurs" onSelect={() => actions.auMateriel('ecran-teneurs')} actif={sel === 'ecran-teneurs'} halo={false} hauteurNom={2.4} position={[0.3, 0, -2.1]}><Moniteur dessiner={dessiner} cle={m.tissu} l={3.5} h={2} pied={3.7} /></Interactif>
    </group>
  );
}

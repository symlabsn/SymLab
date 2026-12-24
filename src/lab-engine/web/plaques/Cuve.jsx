'use client';
// Cuve chauffée : le liquide coloré monte là où il est chaud, s'étale, redescend ; deux plaquettes de liège flottent.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { materiauVerre } from '../svt3d/verrerie';
import { prises } from './noms';

const [L, H, P] = [3.4, 1.25, 0.95];
const [Y0, MM] = [0.72, 2.9 / 200];
/** Vitesse du liquide au point (x, y) : deux cellules symétriques. `s` = 1 : montée au centre. */
const champ = (x, y, s) => { const [a, b] = [(x / (L / 2)) * Math.PI, (y / H) * Math.PI]; return [s * Math.sin(a) * -Math.cos(b) * 0.9, s * Math.cos(a) * Math.sin(b) * 0.55]; };
function Colorant({ m }) {
  const ref = useRef();
  const N = 900;
  const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const r = alea(17); return Array.from({ length: N }, () => ({ x: (r() - 0.5) * L * 0.96, y: 0.03 + r() * (H - 0.06), z: (r() - 0.5) * P * 0.86, t: 0.2, a: r() * 6 })); }, []);
  const c = useMemo(() => [new THREE.Color('#2f6fd8'), new THREE.Color('#ff3d1f'), new THREE.Color()], []);
  const f = useRef(0);
  useAnime((t, dt) => {
    const s = m.chauffe === 'centre' ? 1 : -1;
    const vise = m.puissance * (m.marche || m.secondes > 0 ? 1 : 0.35);
    f.current += (vise - f.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 1.5));
    const pas = dt >= 1 ? 0 : dt;
    l.forEach((p, i) => {
      const [u, v] = champ(p.x, p.y, s);
      const k = f.current * 0.12 * pas;
      p.x += u * k + (Math.sin(t * 0.9 + p.a) * 0.004) * pas; p.y += v * k;
      p.x = Math.max(-L * 0.485, Math.min(L * 0.485, p.x)); p.y = Math.max(0.025, Math.min(H - 0.035, p.y));
      const pres = m.chauffe === 'centre' ? Math.exp(-((p.x / 0.35) ** 2)) : Math.exp(-(((Math.abs(p.x) - L / 2) / 0.35) ** 2));
      const chaud = (1 - p.y / H) ** 2 * pres * (f.current > 0.2 ? 1 : 0);
      p.t += (chaud > 0.18 ? (1 - p.t) * 2.4 : -p.t * (0.16 + 0.22 * (p.y / H))) * pas * Math.min(1, f.current / 3 + 0.25);
      const [a, b] = [u, v]; const n = Math.hypot(a, b) * Math.min(1, f.current / 2);
      o.position.set(p.x, p.y, p.z); o.rotation.set(0, 0, Math.atan2(b, a) - Math.PI / 2); o.scale.set(1, 1 + 3.4 * n, 1); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); ref.current.setColorAt(i, c[2].lerpColors(c[0], c[1], Math.min(1, Math.max(0, p.t))));
    });
    ref.current.instanceMatrix.needsUpdate = true; ref.current.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false} renderOrder={2} raycast={() => null}><sphereGeometry args={[0.0125, 8, 6]} /><meshStandardMaterial roughness={0.4} emissive="#ffffff" emissiveIntensity={0.05} /></instancedMesh>;
}
let liegeMat = null;
const liege = () => { if (!liegeMat) { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const h = alea(4); g.fillStyle = '#c99d6a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1500; i++) { g.fillStyle = ['#b5844f', '#dbb485', '#8b5f36', '#a9753f'][i % 4]; g.globalAlpha = 0.3 + 0.5 * h(); g.beginPath(); g.ellipse(h() * 256, h() * 256, 2 + 7 * h(), 2 + 4 * h(), h() * 3, 0, 7); g.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; liegeMat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); } return liegeMat; };
function Plaquettes({ m, r }) {
  const refs = [useRef(), useRef()];
  const x = useRef(r.plaquettes);
  useAnime((t, dt) => { x.current += (r.plaquettes - x.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 4)); refs.forEach((q, i) => { const s = i ? 1 : -1; q.current.position.set(s * ((x.current * MM) / 2 + 0.24), H + 0.012 + 0.004 * Math.sin(t * 2 + i), 0); q.current.rotation.z = 0.012 * Math.sin(t * 1.6 + i * 2) * (m.puissance > 0 ? 1 : 0.3); }); });
  return refs.map((q, i) => (
    <group key={i} ref={q}>
      <mesh material={liege()} castShadow><boxGeometry args={[0.48, 0.075, 0.62]} /></mesh>
      <mesh position={[0, 0.045, 0]} receiveShadow><boxGeometry args={[0.44, 0.02, 0.58]} /><meshStandardMaterial color={i ? '#6f9a3f' : '#c9a25a'} roughness={1} /></mesh>
      {[[-0.1, 0.12], [0.08, -0.14], [0.13, 0.16]].map(([a, b], k) => <group key={k} position={[a, 0.055, b]}><mesh position={[0, 0.035, 0]} castShadow><cylinderGeometry args={[0.008, 0.012, 0.07, 8]} /><meshStandardMaterial color="#6b4a2c" /></mesh><mesh position={[0, 0.095, 0]} castShadow><sphereGeometry args={[0.042, 14, 10]} /><meshStandardMaterial color="#3f7a34" roughness={0.9} /></mesh></group>)}
    </group>
  ));
}
function Chauffage({ x, on, puissance }) {
  const ref = useRef();
  useAnime((t) => { const k = on ? puissance / 10 : 0; ref.current.emissiveIntensity = k * (2.2 + 0.25 * Math.sin(t * 9 + x)); });
  return <group position={[x, 0, 0]}><mesh position={[0, 0.27, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.62, 0.54, 0.95]} /></mesh><mesh position={[0, 0.575, 0]}><boxGeometry args={[0.52, 0.07, 0.8]} /><meshStandardMaterial ref={ref} color={on ? '#7a2a1a' : '#4a4e55'} emissive="#ff3a12" emissiveIntensity={0} roughness={0.5} /></mesh><mesh position={[0.2, 0.25, 0.48]} rotation={[Math.PI / 2, 0, 0]} material={inox()}><cylinderGeometry args={[0.06, 0.06, 0.04, 24]} /></mesh></group>;
}
export function PosteConvection({ m, r, actions, sel }) {
  const prise = prises(actions, sel);
  const verre = useMemo(() => materiauVerre(), []);
  const surface = useRef();
  useAnime((t) => { const p = surface.current.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.006 * m.puissance * 0.2 * fbm2(p.getX(i) * 5 + t * 0.6, p.getY(i) * 5)); p.needsUpdate = true; });
  const ecran = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textBaseline = 'middle'; g.textAlign = 'left';
    [['chronomètre', `${fr(m.secondes, 0)} s`], ['vitesse d’une plaquette', `${fr(r.vPlaquettes)} mm/s`], ['écart entre les plaquettes', `${r.plaquettes} mm`]].forEach(([a, b], i) => { g.fillStyle = '#a9bdd6'; g.font = `700 ${h * 0.085}px system-ui, sans-serif`; g.fillText(a, l * 0.05, h * (0.12 + i * 0.31)); g.fillStyle = i === 2 ? '#ffb46b' : '#ffffff'; g.font = `800 ${h * 0.155}px system-ui, sans-serif`; g.fillText(b, l * 0.05, h * (0.26 + i * 0.31)); });
  };
  return (
    <>
      <Interactif {...prise('cuve-convection', { hauteurNom: 2.6 })}>
        <Chauffage x={0} on={m.chauffe === 'centre'} puissance={m.puissance} />
        {[-1.35, 1.35].map((x) => <Chauffage key={x} x={x} on={m.chauffe === 'bords'} puissance={m.puissance} />)}
        <group position={[0, Y0, 0]}>
          <Colorant m={m} />
          <mesh position={[0, H / 2, 0]} renderOrder={3}><boxGeometry args={[L - 0.04, H, P - 0.04]} /><meshPhysicalMaterial color="#bcd9ee" transparent opacity={0.2} roughness={0.05} depthWrite={false} /></mesh>
          <mesh ref={surface} position={[0, H, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={4}><planeGeometry args={[L - 0.04, P - 0.04, 60, 16]} /><meshPhysicalMaterial color="#9ccbe8" transparent opacity={0.4} roughness={0.05} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} /></mesh>
          {[[0, H / 2 + 0.12, P / 2, L, H + 0.3, 0.03], [0, H / 2 + 0.12, -P / 2, L, H + 0.3, 0.03], [-L / 2, H / 2 + 0.12, 0, 0.03, H + 0.3, P], [L / 2, H / 2 + 0.12, 0, 0.03, H + 0.3, P], [0, -0.015, 0, L, 0.03, P]].map(([x, y, z, a, b, c], i) => <mesh key={i} position={[x, y, z]} material={verre} renderOrder={5}><boxGeometry args={[a, b, c]} /></mesh>)}
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <mesh key={`${a}${b}`} position={[a * (L / 2), H / 2 + 0.12, b * (P / 2)]} material={inox()}><boxGeometry args={[0.045, H + 0.32, 0.045]} /></mesh>)}
        </group>
      </Interactif>
      <Interactif {...prise('plaquettes-liege', { hauteurNom: H + 0.5 })} position={[0, Y0, 0]}><Plaquettes m={m} r={r} /></Interactif>
      <Regle />
      <Moniteur dessiner={ecran} cle={`${m.secondes}${r.plaquettes}${m.puissance}`} l={1.6} h={1.0} pied={2.5} position={[0.95, 0, -1.6]} rotation={[0, -0.14, 0]} />
    </>
  );
}
/** Réglette graduée en millimètres, sur le bord de la cuve. */
function Regle() {
  const tex = useMemo(() => { const c = document.createElement('canvas'); c.width = 1400; c.height = 90; const g = c.getContext('2d'); g.fillStyle = '#f7e9b0'; g.fillRect(0, 0, 1400, 90); g.fillStyle = '#16203a'; g.font = '700 32px system-ui, sans-serif'; g.textAlign = 'center'; for (let i = -100; i <= 100; i += 5) { const x = 700 + i * 6.7; g.fillRect(x - 1.5, 0, 3, i % 20 ? 20 : 36); if (i % 20 === 0) g.fillText(Math.abs(i), x, 74); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, []);
  return <mesh position={[0, Y0 + H + 0.2, P / 2 + 0.03]}><planeGeometry args={[1400 / 6.7 * MM, 0.19]} /><meshStandardMaterial map={tex} roughness={0.6} /></mesh>;
}

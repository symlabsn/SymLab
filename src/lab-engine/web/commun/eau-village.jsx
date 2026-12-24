'use client';
// Adduction d'eau d'un village : château d'eau à cuve ouverte, borne-fontaine, pompe solaire.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useSuivi } from '../cadre/pieces';
import { useAnime } from '../figures/Objets3D';
import { avecVent } from '../svt3d/Ambiance';
import { enduit, repeter } from '../svt3d/textures';
import { useEcran } from '../svt3d/verrerie';
import { fondre } from '../svt3d/village';

const cache = {};
const une = (k, f) => (cache[k] ??= f());
const beton = (c = '#cfc9bd', u = 4, v = 2) => une(`beton${c}${u}${v}`, () => new THREE.MeshStandardMaterial({ ...repeter(enduit(c), u, v), roughness: 0.92, side: THREE.DoubleSide }));
const peint = () => une('peint', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15 }));
const jet = () => une('jet', () => avecVent(new THREE.MeshPhysicalMaterial({ color: '#cfeaf8', roughness: 0.05, transparent: true, opacity: 0.72, clearcoat: 1 }), 0.004, 'jet'));
const bx = (a, b, c) => new THREE.BoxGeometry(a, b, c);
const cy = (a, b, h, n = 18) => new THREE.CylinderGeometry(a, b, h, n);

/** Dimensions utiles de la cuve (pour placer une étiquette au niveau de l'eau). */
export const CUVE3D = { r: 1.12, bas: 2.55, h: 1.9 };
/** Château d'eau : cuve cylindrique coupée du côté de la caméra. `k` : remplissage de 0 à 1. */
export function ChateauEau({ k, max = 60, arrivee = 0, ...props }) {
  const { r, bas, h } = CUVE3D;
  const eau = useRef();
  const surface = useRef();
  const filet = useRef();
  const g = useMemo(() => {
    const debut = Math.PI * 0.32; // ouverture tournée vers la caméra (+z)
    const arc = Math.PI * 2 - 2 * debut;
    const paroi = (R) => new THREE.CylinderGeometry(R, R, h + 0.12, 56, 1, true, debut, arc);
    const poteaux = [0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      return cy(0.085, 0.1, bas, 14).translate(Math.cos(a) * r * 0.86, bas / 2, Math.sin(a) * r * 0.86);
    });
    const anneaux = [0.95, 1.8].map((y) => new THREE.TorusGeometry(r * 0.86, 0.05, 8, 6).rotateX(Math.PI / 2).rotateY(0).translate(0, y, 0));
    return {
      parois: mergeGeometries([paroi(r + 0.09), paroi(r + 0.005)].map((q) => q.toNonIndexed())),
      tranche: mergeGeometries([debut, debut + arc].map((a) => bx(0.09, h + 0.12, 0.02).translate(r + 0.045, 0, 0).rotateY(a - Math.PI / 2).toNonIndexed())),
      structure: mergeGeometries([...poteaux, ...anneaux].map((q) => q.toNonIndexed())),
      toit: new THREE.ConeGeometry(r + 0.2, 0.42, 40, 1, true),
      echelle: mergeGeometries([...[-0.13, 0.13].map((x) => cy(0.016, 0.016, bas + h, 6).translate(x, (bas + h) / 2, 0)), ...Array.from({ length: 22 }, (_, i) => cy(0.011, 0.011, 0.26, 6).rotateZ(Math.PI / 2).translate(0, 0.2 + i * 0.2, 0))]),
    };
  }, [r, bas, h]);
  useSuivi(k, (v) => {
    if (!eau.current) return;
    eau.current.visible = v > 0.002;
    eau.current.scale.y = Math.max(0.001, v);
    eau.current.position.y = bas + (v * h) / 2;
    surface.current.position.y = bas + v * h + 0.002;
    filet.current.scale.y = Math.max(0.001, 1 - v);
    filet.current.position.y = bas + h + 0.05 - ((1 - v) * h) / 2;
  }, 2.4);
  const regle = useEcran(
    (c, l, H) => {
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, l, H);
      for (let i = 0; i <= 12; i++) {
        const y = 14 + ((H - 28) * i) / 12;
        const v = max - (i * max) / 12;
        c.fillStyle = v % 10 ? '#5b6b7a' : '#c8261e';
        c.fillRect(0, y - 3, v % 10 ? 34 : 60, 6);
        if (v % 10 === 0) {
          c.fillStyle = '#12233f';
          c.font = '800 54px system-ui, sans-serif';
          c.textBaseline = 'middle';
          c.fillText(String(v), 74, Math.min(H - 26, Math.max(26, y)));
        }
      }
    },
    `regle${max}`,
    { largeur: 150, hauteur: 900 },
  );
  return (
    <group {...props}>
      <mesh position={[0, 0.06, 0]} material={beton('#b9b3a6', 3, 3)} receiveShadow castShadow>
        <cylinderGeometry args={[r + 0.35, r + 0.42, 0.14, 40]} />
      </mesh>
      <mesh geometry={g.structure} material={beton()} castShadow receiveShadow />
      <mesh position={[0, bas - 0.06, 0]} material={beton()} castShadow receiveShadow>
        <cylinderGeometry args={[r + 0.14, r + 0.02, 0.14, 48]} />
      </mesh>
      <mesh geometry={g.parois} position={[0, bas + h / 2, 0]} material={beton('#e3ddcf', 6, 1.6)} castShadow receiveShadow />
      <mesh geometry={g.tranche} position={[0, bas + h / 2, 0]} material={beton('#a59f92', 1, 1)} />
      <mesh geometry={g.toit} position={[0, bas + h + 0.55, 0]} material={beton('#2f6fa8', 6, 1)} castShadow />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[Math.cos(i * 1.047 + 0.52) * r, bas + h + 0.2, Math.sin(i * 1.047 + 0.52) * r]} material={beton()}>
          <boxGeometry args={[0.07, 0.34, 0.07]} />
        </mesh>
      ))}
      <mesh ref={eau} renderOrder={1}>
        <cylinderGeometry args={[r - 0.01, r - 0.01, h, 48]} />
        <meshPhysicalMaterial color="#2f86bf" transparent opacity={0.72} roughness={0.06} clearcoat={1} />
      </mesh>
      <mesh ref={surface} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2} material={une('surface', () => avecVent(new THREE.MeshPhysicalMaterial({ color: '#7cc3ea', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85 }), 0.01, 'cuve'))}>
        <circleGeometry args={[r - 0.01, 48]} />
      </mesh>
      <mesh ref={filet} position={[-0.5, 0, -0.25]} material={jet()} visible={arrivee > 0}>
        <cylinderGeometry args={[0.022 + 0.008 * arrivee, 0.03 + 0.009 * arrivee, h, 14]} />
      </mesh>
      <mesh position={[-0.5, bas + h + 0.1, -0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.95, 16]} />
        <meshStandardMaterial color="#2467a6" roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[-0.5, (bas + h) / 2 + 0.05, -r - 0.05]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, bas + h + 0.1, 16]} />
        <meshStandardMaterial color="#2467a6" roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[0.55, bas + h / 2, 0.93]} rotation={[0, 0.25, 0]}>
        <planeGeometry args={[0.32, h]} />
        <meshStandardMaterial map={regle} roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g.echelle} position={[-r - 0.12, 0, 0.25]} rotation={[0, Math.PI / 2, 0]}>
        <meshStandardMaterial color="#7d868d" metalness={0.7} roughness={0.4} />
      </mesh>
    </group>
  );
}

/** Seau posé sous un robinet ; `k` : remplissage. */
export function Seau({ couleur = '#2f6fb0', k = 0.6, ...props }) {
  const geo = une('seau', () => new THREE.LatheGeometry([[0, 0.01], [0.105, 0.01], [0.15, 0.27], [0.158, 0.275], [0.155, 0.285], [0.143, 0.275], [0.1, 0.02], [0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)), 28));
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color={couleur} roughness={0.45} clearcoat={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.03 + 0.21 * k, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.103 + 0.034 * k, 24]} />
        <meshPhysicalMaterial color="#6fb6d9" roughness={0.05} clearcoat={1} />
      </mesh>
    </group>
  );
}
/** Borne-fontaine à trois robinets ; `debit` : 0 à 1. */
export function BorneFontaine({ debit = 0, ...props }) {
  const jets = useRef();
  useSuivi(debit, (v) => {
    if (!jets.current) return;
    jets.current.visible = v > 0.01;
    jets.current.children.forEach((j) => j.scale.set(0.5 + v, 1, 0.5 + v));
  }, 5);
  const geo = une('borne', () => fondre([
    ...[-0.5, 0, 0.5].flatMap((x) => [
      [cy(0.028, 0.028, 0.2), '#b98a2c', [x, 0.82, 0.24], [Math.PI / 2, 0, 0]],
      [cy(0.024, 0.024, 0.09), '#b98a2c', [x, 0.79, 0.34]],
      [bx(0.11, 0.018, 0.03), '#c8261e', [x, 0.89, 0.25]],
      [cy(0.012, 0.012, 0.06), '#b98a2c', [x, 0.87, 0.25]],
    ]),
    [cy(0.05, 0.05, 1.5), '#2467a6', [0, 0.04, -0.75], [Math.PI / 2, 0, 0]],
  ]));
  return (
    <group {...props}>
      <mesh position={[0, 0.05, 0.25]} material={beton('#bdb6a8', 2, 1)} castShadow receiveShadow>
        <boxGeometry args={[1.75, 0.1, 1.05]} />
      </mesh>
      <mesh position={[0, 0.58, 0]} material={beton('#5aa0c9', 2, 1)} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.98, 0.3]} />
      </mesh>
      <mesh position={[0, 1.1, 0]} material={beton('#e9e4d8', 2, 0.4)} castShadow>
        <boxGeometry args={[1.62, 0.08, 0.42]} />
      </mesh>
      <mesh geometry={geo} material={peint()} castShadow />
      <group ref={jets}>
        {[-0.5, 0, 0.5].map((x) => (
          <mesh key={x} position={[x, 0.51, 0.34]} material={jet()}>
            <cylinderGeometry args={[0.014, 0.024, 0.48, 12]} />
          </mesh>
        ))}
      </group>
      <Seau position={[-0.5, 0.1, 0.36]} couleur="#d2622f" k={0.8} />
      <Seau position={[0, 0.1, 0.36]} couleur="#2f6fb0" k={0.5} />
      <Seau position={[0.5, 0.1, 0.36]} couleur="#e0b02e" k={0.35} />
    </group>
  );
}

const cellules = () => une('cellules', () => {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#dfe5ea';
  x.fillRect(0, 0, 384, 256);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 4; j++) {
      const g = x.createLinearGradient(i * 64, j * 64, i * 64 + 64, j * 64 + 64);
      g.addColorStop(0, '#16305f');
      g.addColorStop(1, '#0c1c3c');
      x.fillStyle = g;
      x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60);
      x.fillStyle = 'rgba(200,215,235,.55)';
      for (const k of [20, 42]) x.fillRect(i * 64 + k, j * 64 + 2, 1.5, 60);
    }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
});
/** Panneau photovoltaïque incliné sur deux pieds, tourné vers +z. */
export function PanneauSolaire({ l = 1.2, h = 0.8, ...props }) {
  return (
    <group {...props}>
      <group position={[0, 0.72, 0]} rotation={[-0.95, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[l + 0.04, h + 0.04, 0.035]} />
          <meshStandardMaterial color="#c3cad0" metalness={0.8} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.019]}>
          <planeGeometry args={[l, h]} />
          <meshPhysicalMaterial map={cellules()} roughness={0.12} clearcoat={1} metalness={0.2} />
        </mesh>
      </group>
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x * l, 0.35, -0.02]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.72, 10]} />
          <meshStandardMaterial color="#8b949b" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}
/** Local de la pompe : abri, tuyau, moteur dont la roue tourne quand `debit` (m³/h) est positif. */
export function StationPompe({ debit = 0, panneaux = true, ...props }) {
  const roue = useRef();
  useAnime((_, dt) => {
    if (roue.current) roue.current.rotation.z -= dt * debit * 1.6;
  });
  const geo = une('pompe', () => fondre([
    [bx(0.62, 0.08, 0.36), '#6f7a82', [0, 0.1, 0]],
    [cy(0.15, 0.15, 0.42, 26), '#1f7a4a', [-0.06, 0.29, 0], [Math.PI / 2, 0, 0]],
    ...[0, 1, 2, 3, 4, 5].map((i) => [new THREE.TorusGeometry(0.155, 0.008, 6, 26), '#176038', [-0.06, 0.29, -0.15 + i * 0.06]]),
    [cy(0.055, 0.055, 0.5), '#2467a6', [0.26, 0.3, 0.05]],
    [cy(0.055, 0.055, 1.6), '#2467a6', [-0.6, 0.1, -0.1], [0, 0, Math.PI / 2]],
  ]));
  return (
    <group {...props}>
      <mesh position={[0, 0.03, 0]} material={beton('#b9b3a6', 2, 1)} receiveShadow>
        <boxGeometry args={[1.5, 0.08, 1]} />
      </mesh>
      <mesh geometry={geo} material={peint()} castShadow receiveShadow />
      <group ref={roue} position={[-0.06, 0.29, 0.235]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
            <boxGeometry args={[0.24, 0.035, 0.016]} />
            <meshStandardMaterial color="#f2b134" roughness={0.4} />
          </mesh>
        ))}
      </group>
      {panneaux && (
        <>
          <PanneauSolaire position={[-0.55, 0, -1]} />
          <PanneauSolaire position={[0.75, 0, -1]} />
        </>
      )}
    </group>
  );
}

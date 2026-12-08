'use client';

// Cube, pavé droit et cylindre à l'échelle (1 cm = K unités), avec un patron qui
// se déplie de façon continue (`patron` de 0 à 1). Chaque face est accrochée à
// sa voisine par une charnière : on voit pourquoi le patron a cette forme.

import { useMemo } from 'react';
import * as THREE from 'three';
import { Edges, Html } from '@react-three/drei';
import Stage3D from '../Stage3D';

const K = 0.55;
const C = {
  base: '#E8A3BE',
  lat: '#F4C9D8',
  top: '#D46F96',
  edge: '#5A1830',
};
const HALF_PI = Math.PI / 2;

function Face({ w, h, color, position = [0, 0, 0], rotation = [0, 0, 0], opacity = 0.92 }) {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[w, h]} />
      <meshStandardMaterial color={color} side={THREE.DoubleSide} transparent opacity={opacity} roughness={0.7} />
      <Edges color={C.edge} />
    </mesh>
  );
}

function Label({ position, children }) {
  return (
    <Html position={position} center zIndexRange={[4, 0]} style={{ pointerEvents: 'none' }}>
      <span className="s3d-tag">{children}</span>
    </Html>
  );
}

const cm = (x) => `${String(x).replace('.', ',')} cm`;

function Pave({ L, l, h, p, labels }) {
  const [x, z, y] = [L * K, l * K, h * K];
  const t = p * HALF_PI;
  return (
    <group>
      {/* base, posée sur le sol */}
      <Face w={x} h={z} color={C.base} rotation={[-HALF_PI, 0, 0]} />
      {/* avant (charnière z = +l/2) */}
      <group position={[0, 0, z / 2]} rotation={[t, 0, 0]}>
        <Face w={x} h={y} color={C.lat} position={[0, y / 2, 0]} />
      </group>
      {/* arrière (charnière z = −l/2), qui porte le dessus */}
      <group position={[0, 0, -z / 2]} rotation={[-t, 0, 0]}>
        <Face w={x} h={y} color={C.lat} position={[0, y / 2, 0]} />
        <group position={[0, y, 0]} rotation={[-t, 0, 0]}>
          <Face w={x} h={z} color={C.top} position={[0, 0, z / 2]} rotation={[-HALF_PI, 0, 0]} />
        </group>
      </group>
      {/* gauche et droite */}
      <group position={[-x / 2, 0, 0]} rotation={[0, 0, t]}>
        <Face w={z} h={y} color={C.lat} position={[0, y / 2, 0]} rotation={[0, HALF_PI, 0]} />
      </group>
      <group position={[x / 2, 0, 0]} rotation={[0, 0, -t]}>
        <Face w={z} h={y} color={C.lat} position={[0, y / 2, 0]} rotation={[0, HALF_PI, 0]} />
      </group>
      {labels && (
        <>
          <Label position={[0, 0.02, z / 2 + 0.3 + p * y]}>L = {cm(L)}</Label>
          <Label position={[-x / 2 - 0.35 - p * y, 0.02, 0]}>l = {cm(l)}</Label>
          {p < 0.05 && <Label position={[x / 2 + 0.3, y / 2, z / 2]}>h = {cm(h)}</Label>}
        </>
      )}
    </group>
  );
}

/** Surface latérale qui se déroule : arc de rayon r/(1−p), tangent en z = r. */
function useLateralGeometry(r, h, p) {
  return useMemo(() => {
    const seg = 64;
    const front = r;
    const R = p >= 0.999 ? Infinity : r / (1 - p);
    const len = 2 * Math.PI * r;
    const pos = [];
    const idx = [];
    for (let i = 0; i <= seg; i += 1) {
      const s = (i / seg) * len - len / 2;
      let x; let z;
      if (R === Infinity) { x = s; z = front; } else {
        const phi = s / R;
        x = R * Math.sin(phi);
        z = front - R + R * Math.cos(phi);
      }
      pos.push(x, 0, z, x, h, z);
      if (i < seg) {
        const a = 2 * i;
        idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, [r, h, p]);
}

function Disc({ r, color }) {
  return (
    <mesh rotation={[-HALF_PI, 0, 0]} position={[0, 0, -r]}>
      <circleGeometry args={[r, 48]} />
      <meshStandardMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.92} roughness={0.7} />
      <Edges color={C.edge} />
    </mesh>
  );
}

function Cylindre({ r: rcm, h: hcm, p, labels }) {
  const r = rcm * K;
  const h = hcm * K;
  const geo = useLateralGeometry(r, h, p);
  const t = p * HALF_PI;
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial color={C.lat} side={THREE.DoubleSide} transparent opacity={0.92} roughness={0.7} />
      </mesh>
      <group position={[0, h, r]} rotation={[t, 0, 0]}><Disc r={r} color={C.top} /></group>
      <group position={[0, 0, r]} rotation={[-t, 0, 0]}><Disc r={r} color={C.base} /></group>
      {labels && (
        <>
          <Label position={[0, h + 0.3 + p * r * 2, r]}>r = {cm(rcm)}</Label>
          <Label position={[(p > 0.9 ? Math.PI * r : r) + 0.5, h / 2, r]}>h = {cm(hcm)}</Label>
          {p > 0.9 && <Label position={[0, -0.35 - 2 * r, r]}>2πr ≈ {cm(Math.round(2 * Math.PI * rcm * 100) / 100)}</Label>}
        </>
      )}
    </group>
  );
}

function Sol() {
  return (
    <gridHelper args={[16, 16, '#8aa5ab', '#c4d3d6']} position={[0, -0.002, 0]} />
  );
}

export default function SolidesScene({ type, dims, patron, labels }) {
  const h = (type === 'cube' ? dims.a : dims.h) * K;
  return (
    <Stage3D camera={[4.4, 3.8, 6]} target={[0, Math.min(h / 2, 2), 0]} maxDistance={22} label={`Vue 3D : ${type}`}>
      <Sol />
      {type === 'cube' && <Pave L={dims.a} l={dims.a} h={dims.a} p={patron} labels={labels} />}
      {type === 'pave' && <Pave L={dims.L} l={dims.l} h={dims.h} p={patron} labels={labels} />}
      {type === 'cylindre' && <Cylindre r={dims.r} h={dims.h} p={patron} labels={labels} />}
    </Stage3D>
  );
}

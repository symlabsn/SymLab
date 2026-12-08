'use client';

// Cellule animale (sphère) ou végétale (prisme à paroi). « Coupe » : les
// enveloppes ne montrent que leur face intérieure (BackSide), on voit donc
// l'intérieur sous tous les angles. Toucher un élément le sélectionne.

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { extend } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

extend({ RoundedBoxGeometry });
import Stage3D from '../Stage3D';

const COL = {
  membrane: '#E9A6B5',
  cytoplasme: '#FBEBD8',
  noyau: '#7A4FA3',
  nucleole: '#4B2A6B',
  paroi: '#5C9A3A',
  vacuole: '#9ED3E6',
  chloroplaste: '#2F8F3A',
};

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function useSel(selection, onSelect, id) {
  const on = selection === id;
  return {
    onClick: (e) => { e.stopPropagation(); onSelect(id); },
    onPointerOver: (e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; },
    onPointerOut: () => { document.body.style.cursor = ''; },
    mat: { emissive: on ? '#F2A900' : '#000000', emissiveIntensity: on ? 0.55 : 0 },
  };
}

function Noyau({ position, scale = [1, 1, 1], selection, onSelect }) {
  const s = useSel(selection, onSelect, 'noyau');
  return (
    <group position={position} scale={scale}>
      <mesh onClick={s.onClick} onPointerOver={s.onPointerOver} onPointerOut={s.onPointerOut}>
        <sphereGeometry args={[0.55, 32, 24]} />
        <meshStandardMaterial color={COL.noyau} roughness={0.5} {...s.mat} />
      </mesh>
      <mesh position={[0.15, 0.1, 0.32]}>
        <sphereGeometry args={[0.16, 16, 12]} />
        <meshStandardMaterial color={COL.nucleole} />
      </mesh>
    </group>
  );
}

function Enveloppe({ id, coupe, selection, onSelect, color, opacity, children }) {
  const s = useSel(selection, onSelect, id);
  return (
    <mesh onClick={s.onClick} onPointerOver={s.onPointerOver} onPointerOut={s.onPointerOut}>
      {children}
      <meshStandardMaterial
        color={color}
        transparent
        opacity={coupe ? Math.min(1, opacity + 0.35) : opacity}
        side={coupe ? THREE.BackSide : THREE.FrontSide}
        depthWrite={false}
        roughness={0.6}
        {...s.mat}
      />
    </mesh>
  );
}

/** Membrane et cytoplasme d'une cellule animale ; en coupe : demi-sphère arrière et face coupée. */
function CorpsAnimal({ r, coupe, selection, onSelect }) {
  const mem = useSel(selection, onSelect, 'membrane');
  const cyt = useSel(selection, onSelect, 'cytoplasme');
  if (!coupe) {
    return (
      <>
        <Enveloppe id="membrane" coupe={false} selection={selection} onSelect={onSelect} color={COL.membrane} opacity={0.35}>
          <sphereGeometry args={[r, 48, 32]} />
        </Enveloppe>
        <Enveloppe id="cytoplasme" coupe={false} selection={selection} onSelect={onSelect} color={COL.cytoplasme} opacity={0.3}>
          <sphereGeometry args={[r * 0.96, 40, 28]} />
        </Enveloppe>
      </>
    );
  }
  return (
    <>
      <mesh onClick={mem.onClick} onPointerOver={mem.onPointerOver} onPointerOut={mem.onPointerOut}>
        <sphereGeometry args={[r, 48, 32, Math.PI, Math.PI]} />
        <meshStandardMaterial color={COL.membrane} side={THREE.DoubleSide} roughness={0.6} {...mem.mat} />
      </mesh>
      <mesh onClick={cyt.onClick} onPointerOver={cyt.onPointerOver} onPointerOut={cyt.onPointerOut}>
        <ringGeometry args={[r * 0.94, r, 64]} />
        <meshStandardMaterial color="#C96F86" side={THREE.DoubleSide} {...mem.mat} />
      </mesh>
      <mesh position={[0, 0, -0.002]} onClick={cyt.onClick} onPointerOver={cyt.onPointerOver} onPointerOut={cyt.onPointerOut}>
        <circleGeometry args={[r * 0.94, 64]} />
        <meshStandardMaterial color={COL.cytoplasme} side={THREE.DoubleSide} roughness={0.9} transparent opacity={0.55} depthWrite={false} {...cyt.mat} />
      </mesh>
    </>
  );
}

function Animale({ p, coupe, selection, onSelect }) {
  const split = smooth(0.55, 1, p);
  const sep = 1.15 * split;
  const r = 2 - 0.45 * split;
  const elong = 1 + 0.9 * smooth(0.25, 0.4, p) * (1 - smooth(0.4, 0.55, p));
  const nucSep = 0.75 * smooth(0.38, 0.55, p) + sep * 0.4;
  const twoNuclei = p >= 0.4;
  const halves = split > 0.001 ? [-1, 1] : [0];
  return (
    <group>
      {halves.map((side) => (
        <group key={side} position={[side * sep, 0, 0]}>
          <CorpsAnimal r={r} coupe={coupe} selection={selection} onSelect={onSelect} />
        </group>
      ))}
      {twoNuclei
        ? [-1, 1].map((side) => <Noyau key={side} position={[side * nucSep, 0, 0]} scale={[0.85, 0.85, 0.85]} selection={selection} onSelect={onSelect} />)
        : <Noyau position={[0, 0, 0]} scale={[elong, 1 / Math.sqrt(elong), 1 / Math.sqrt(elong)]} selection={selection} onSelect={onSelect} />}
    </group>
  );
}

const CHLORO = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  const y = ((i * 7) % 5) / 5 - 0.4;
  return [1.55 * Math.cos(a), y * 1.6, 0.95 * Math.sin(a), a];
});

function Chloroplastes({ selection, onSelect, offset = 0, sx = 1 }) {
  const s = useSel(selection, onSelect, 'chloroplaste');
  return CHLORO.map(([x, y, z, a], i) => (
    <mesh
      key={i}
      position={[offset + x * sx, y, z]}
      rotation={[0, -a, 0.4]}
      scale={[0.22, 0.11, 0.13]}
      onClick={s.onClick}
      onPointerOver={s.onPointerOver}
      onPointerOut={s.onPointerOut}
    >
      <sphereGeometry args={[1, 14, 10]} />
      <meshStandardMaterial color={COL.chloroplaste} roughness={0.6} {...s.mat} />
    </mesh>
  ));
}

function Vegetale({ p, coupe, selection, onSelect }) {
  const wall = smooth(0.55, 0.9, p);
  const twoNuclei = p >= 0.4;
  const elong = 1 + 0.9 * smooth(0.25, 0.4, p) * (1 - smooth(0.4, 0.55, p));
  const nucSep = 1.0 * smooth(0.38, 0.55, p);
  const paroiSel = useSel(selection, onSelect, 'paroi');
  const vacSel = useSel(selection, onSelect, 'vacuole');
  const vac = p >= 0.55 ? [-1, 1] : [0];
  return (
    <group>
      {/* paroi rigide */}
      <mesh onClick={paroiSel.onClick} onPointerOver={paroiSel.onPointerOver} onPointerOut={paroiSel.onPointerOut}>
        <boxGeometry args={[4, 2.6, 2.6]} />
        <meshStandardMaterial
          color={COL.paroi}
          transparent
          opacity={coupe ? 0.55 : 0.22}
          side={coupe ? THREE.BackSide : THREE.FrontSide}
          depthWrite={false}
          {...paroiSel.mat}
        />
        <Edges color="#2F5A1E" />
      </mesh>
      {/* nouvelle paroi qui se forme au milieu pendant la division */}
      {wall > 0 && (
        <mesh scale={[1, wall, wall]}>
          <boxGeometry args={[0.06, 2.55, 2.55]} />
          <meshStandardMaterial color={COL.paroi} transparent opacity={0.7} {...paroiSel.mat} />
        </mesh>
      )}
      <Enveloppe id="membrane" coupe={coupe} selection={selection} onSelect={onSelect} color={COL.membrane} opacity={0.18}>
        <roundedBoxGeometry args={[3.85, 2.45, 2.45, 3, 0.18]} />
      </Enveloppe>
      <Enveloppe id="cytoplasme" coupe={coupe} selection={selection} onSelect={onSelect} color={COL.cytoplasme} opacity={0.12}>
        <roundedBoxGeometry args={[3.75, 2.35, 2.35, 3, 0.16]} />
      </Enveloppe>
      {vac.map((side) => (
        <mesh
          key={side}
          position={[side * 0.95, -0.35, 0]}
          scale={side ? [0.75, 0.55, 0.7] : [1.3, 0.6, 0.75]}
          onClick={vacSel.onClick}
          onPointerOver={vacSel.onPointerOver}
          onPointerOut={vacSel.onPointerOut}
        >
          <sphereGeometry args={[1, 32, 24]} />
          <meshStandardMaterial color={COL.vacuole} transparent opacity={0.55} roughness={0.2} {...vacSel.mat} />
        </mesh>
      ))}
      {twoNuclei
        ? [-1, 1].map((side) => <Noyau key={side} position={[side * (0.45 + nucSep * 0.9), 0.7, 0.45]} scale={[0.7, 0.7, 0.7]} selection={selection} onSelect={onSelect} />)
        : <Noyau position={[0, 0.7, 0.45]} scale={[0.8 * elong, 0.8 / Math.sqrt(elong), 0.8 / Math.sqrt(elong)]} selection={selection} onSelect={onSelect} />}
      <Chloroplastes selection={selection} onSelect={onSelect} sx={1.15} />
    </group>
  );
}

/** Multiplication : 2ⁿ petites cellules rangées en boule (jusqu'à 4 096). */
function Amas({ n, type }) {
  const ref = useRef();
  const count = Math.min(2 ** n, 4096);
  const size = Math.max(0.05, 1.1 / Math.cbrt(count));
  const positions = useMemo(() => {
    // Remplissage d'une boule par un réseau cubique centré, trié par distance.
    const side = Math.ceil(Math.cbrt(count * 1.95)) + 1;
    const pts = [];
    for (let i = 0; i < side; i += 1) for (let j = 0; j < side; j += 1) for (let k = 0; k < side; k += 1) {
      pts.push([i - (side - 1) / 2, j - (side - 1) / 2, k - (side - 1) / 2]);
    }
    pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
    return pts.slice(0, count);
  }, [count]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const step = size * 2.05;
    positions.forEach(([x, y, z], i) => {
      m.makeScale(size, size, size);
      m.setPosition(x * step, y * step, z * step);
      ref.current.setMatrixAt(i, m);
    });
    ref.current.count = positions.length;
    ref.current.instanceMatrix.needsUpdate = true;
  }, [positions, size]);

  return (
    <instancedMesh ref={ref} args={[null, null, 4096]} key={type}>
      {type === 'vegetale' ? <boxGeometry args={[1.8, 1.4, 1.4]} /> : <sphereGeometry args={[1, 12, 8]} />}
      <meshStandardMaterial color={type === 'vegetale' ? '#6DB35A' : COL.membrane} roughness={0.6} />
    </instancedMesh>
  );
}

export default function CelluleScene({ vue, type, coupe, division, divisions, selection, onSelect }) {
  return (
    <Stage3D camera={[3.2, 2.6, 5.6]} minDistance={2.5} maxDistance={14} animated={false} label={`Vue 3D : cellule ${type}`}>
      <group rotation={[0, 0.45, 0]}>
        {vue === 'multiplication'
          ? <Amas n={divisions} type={type} />
          : type === 'animale'
            ? <Animale p={vue === 'division' ? division : 0} coupe={coupe} selection={selection} onSelect={onSelect} />
            : <Vegetale p={vue === 'division' ? division : 0} coupe={coupe} selection={selection} onSelect={onSelect} />}
      </group>
    </Stage3D>
  );
}

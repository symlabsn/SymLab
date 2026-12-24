'use client';
// Chantier de fouilles : monolithes de latérite, terrain que l'on creuse, objets découverts,
// laser de chantier, tente et outils. Longueurs en mètres (une unité du repère = 0,5 m).
import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { UNITE } from '@/lab-engine/models/fouilles/modele';
import { une } from '../commun/mesures';
import { matTissu } from '../commun/tissus';
import { alea, fbm2, fbm3, lisse } from '../svt3d/bruit';
import { useAmbiance } from '../svt3d/Ambiance';
import { revolution } from '../svt3d/geometrie';
import { repeter, sol } from '../svt3d/textures';
import { fondre } from '../svt3d/village';

export const auSol = ([x, y]) => [x * UNITE, -y * UNITE];
export const SITE = [8.6, 7.4];

/** Monolithe de latérite taillé : fût un peu irrégulier, sommet arrondi, patine sombre et lichens. */
function geoMonolithe(graine, h) {
  const r = alea(graine);
  const [r0, r1] = [0.19 + r() * 0.03, 0.155 + r() * 0.03];
  const g = new THREE.CylinderGeometry(1, 1, 1, 30, 20, true);
  const p = g.attributes.position;
  const pts = [];
  for (let i = 0; i < p.count; i++) {
    const v = p.getY(i) + 0.5;
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const s = Math.max(0, (v - 0.93) / 0.07);
    const rr = (r0 + (r1 - r0) * v) * (1 - 0.18 * Math.max(0, (v - 0.8) / 0.2) ** 2) * Math.sqrt(Math.max(0, 1 - s * s * 0.999));
    const [cx, cz] = [Math.cos(a), Math.sin(a)];
    const n = 1 + 0.3 * fbm3(cx * 1.2 + graine, v * h * 2.2, cz * 1.2, 4) + 0.12 * fbm3(cx * 5, v * h * 11, cz * 5 + graine, 3);
    pts.push(cx * rr * n, (v + (v > 0.85 ? 0.1 * cx * Math.sin(graine) * (v - 0.85) / 0.15 : 0)) * h, cz * rr * n * 0.92);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.6, uv.getY(i) * h * 1.3);
  g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-5);
  m.computeVertexNormals();
  const q = m.attributes.position;
  const col = [];
  const [A, B, L] = ['#fff2e4', '#a48f86', '#e9f0dc'].map((c) => new THREE.Color(c));
  const c = new THREE.Color();
  for (let i = 0; i < q.count; i++) {
    const [x, y, z] = [q.getX(i), q.getY(i), q.getZ(i)];
    c.copy(A).lerp(B, lisse(-0.35, 0.45, fbm3(x * 5 + graine, y * 3.5, z * 5, 4)));
    c.lerp(L, 0.75 * lisse(0.28, 0.48, fbm3(x * 9, y * 7 + graine * 3, z * 9, 3)));
    col.push(c.r, c.g, c.b);
  }
  m.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return m;
}
const matPierre = () => une('mat-monolithe', () => new THREE.MeshStandardMaterial({ ...repeter(sol('laterite'), 1), color: '#ebe0da', vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }));

/** `etat` : 'debout', 'couche' (à demi enfoui) ou 'enfoui'. Le passage à 'debout' est animé. */
export function Monolithe({ graine = 1, h = 1, etat = 'debout', position }) {
  const geo = une(`mono${graine}-${h}`, () => geoMonolithe(graine, h));
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const cible = etat === 'debout' ? 1 : 0;
  useFrame((_, dt) => {
    const o = ref.current;
    if (!o) return;
    const t = o.userData.t ?? cible;
    const n = anime ? t + Math.sign(cible - t) * Math.min(Math.abs(cible - t), Math.min(dt, 0.05) * 0.55) : cible;
    o.userData.t = n;
    const k = n * n * (3 - 2 * n);
    if (etat === 'enfoui' || o.userData.enfoui) {
      o.userData.enfoui = true;
      o.position.y = -0.14 - h + (h + 0.08) * k;
      o.rotation.z = 0;
    } else {
      o.rotation.z = 1.5 * (1 - k);
      o.position.y = 0.03 - 0.09 * k;
    }
    if (n !== cible) invalidate();
  });
  return (
    <group position={[position[0], 0, position[1]]} rotation={[0, graine * 2.4, 0]}>
      <group ref={ref}>
        <mesh geometry={geo} material={matPierre()} castShadow receiveShadow />
      </group>
    </group>
  );
}

/** Terrain dégagé, avec les carrés ouverts (0,5 m de côté) et les tranchées rectilignes. */
export function SolFouille({ trous, tranchees }) {
  const cle = JSON.stringify([trous, tranchees]);
  const geo = useMemo(() => {
    const [L, P] = SITE;
    const pas = trous.length || tranchees.length ? 0.05 : 0.2;
    const g = new THREE.PlaneGeometry(L, P, Math.round(L / pas), Math.round(P / pas)).rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    const col = new Float32Array(pos.count * 3);
    const carres = trous.map(auSol);
    const lignes = tranchees.map(([a, b]) => ({ a, b: b * UNITE, n: Math.hypot(a, 1) }));
    const [haut, bas] = [new THREE.Color('#fff3df'), new THREE.Color('#a4603f')];
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const [x, z] = [pos.getX(i), pos.getZ(i)];
      let y = 0.018 * fbm2(x * 0.9 + 4, z * 0.9, { octaves: 4 });
      const bord = Math.min(L / 2 - Math.abs(x), P / 2 - Math.abs(z));
      y *= Math.min(1, bord * 2);
      let creux = 0;
      for (const [cx, cz] of carres) creux = Math.max(creux, lisse(0.255, 0.205, Math.max(Math.abs(x - cx), Math.abs(z - cz))) * 0.17);
      if (Math.abs(x) < 3.52 && Math.abs(z) < 3.02) for (const l of lignes) creux = Math.max(creux, lisse(0.12, 0.07, Math.abs(l.a * x + l.b + z) / l.n) * 0.13);
      pos.setY(i, y - creux);
      uv.setXY(i, x * 0.45, z * 0.45);
      const k = Math.min(1, creux / 0.12);
      c.copy(haut).lerp(bas, k * (0.85 + 0.3 * fbm2(x * 6, z * 6, { octaves: 2 })));
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);
  const mat = une('mat-fouille', () => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 1), vertexColors: true, roughness: 1 }));
  return <mesh geometry={geo} material={mat} receiveShadow />;
}

/** Repère matérialisé : une corde par unité, axes de couleur, piquets et graduations au sol. */
export function Carroyage() {
  const geo = une('carroyage', () => {
    const l = [];
    const corde = (a, b, r, c, y = 0.035) => {
      const d = [b[0] - a[0], b[1] - a[1]];
      const L = Math.hypot(...d);
      l.push([new THREE.CylinderGeometry(r, r, L, 6), c, [(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2], d[0] ? [0, 0, Math.PI / 2] : [Math.PI / 2, 0, 0]]);
    };
    const piquet = (x, z, c = '#b98a52') => l.push([new THREE.CylinderGeometry(0.014, 0.01, 0.2, 8), c, [x, 0.06, z]], [new THREE.CylinderGeometry(0.018, 0.018, 0.02, 8), '#e2571f', [x, 0.155, z]]);
    for (let i = -7; i <= 7; i++) {
      const x = i * UNITE;
      corde([x, -3], [x, 3], i ? 0.0065 : 0.012, i ? '#fffdf4' : '#1553c1', i ? 0.035 : 0.04);
      piquet(x, -3.02);
      piquet(x, 3.02);
    }
    for (let j = -6; j <= 6; j++) {
      const z = j * UNITE;
      corde([-3.5, z], [3.5, z], j ? 0.0065 : 0.012, j ? '#fffdf4' : '#c0271c', j ? 0.035 : 0.042);
      piquet(-3.52, z);
      piquet(3.52, z);
    }
    l.push([new THREE.ConeGeometry(0.045, 0.13, 16), '#c0271c', [3.62, 0.045, 0], [0, 0, -Math.PI / 2]], [new THREE.ConeGeometry(0.045, 0.13, 16), '#1553c1', [0, 0.045, -3.12], [-Math.PI / 2, 0, 0]]);
    return fondre(l);
  });
  const nombres = (axe) =>
    une(`nombres-${axe}`, () => {
      const c = document.createElement('canvas');
      const L = axe === 'x' ? 7 : 6;
      c.width = axe === 'x' ? 2048 : 128;
      c.height = axe === 'x' ? 96 : 1755;
      const g = c.getContext('2d');
      const k = 2048 / 7;
      g.font = '800 62px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 12;
      g.lineJoin = 'round';
      g.strokeStyle = 'rgba(255,250,238,.95)';
      for (let i = axe === 'x' ? -6 : -5; i <= (axe === 'x' ? 6 : 5); i++) {
        if (!i) continue;
        const p = axe === 'x' ? [(L / 2 + i * UNITE) * k, 48] : [64, (L / 2 - i * UNITE) * k];
        g.fillStyle = axe === 'x' ? '#c0271c' : '#1553c1';
        g.strokeText(String(i).replace('-', '−'), ...p);
        g.fillText(String(i).replace('-', '−'), ...p);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false });
    });
  return (
    <group>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial vertexColors roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.05, 0.17]} rotation={[-Math.PI / 2, 0, 0]} material={nombres('x')} renderOrder={3}>
        <planeGeometry args={[7, (7 * 96) / 2048]} />
      </mesh>
      <mesh position={[-0.19, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} material={nombres('y')} renderOrder={3}>
        <planeGeometry args={[(7 * 128) / 2048, 6]} />
      </mesh>
    </group>
  );
}
/** Truelle d'archéologue, pointe vers le bas à gauche. */
export function Truelle(props) {
  const geo = une('truelle', () => {
    const lame = new THREE.ExtrudeGeometry(new THREE.Shape([[0, 0], [0.055, 0.1], [0.04, 0.17], [-0.04, 0.17], [-0.055, 0.1]].map((p) => new THREE.Vector2(...p))), { depth: 0.004, bevelEnabled: false });
    return fondre([[lame, '#cfd6da', [0, 0, 0]], [new THREE.CylinderGeometry(0.007, 0.007, 0.08, 8), '#9aa4aa', [0, 0.2, 0.012], [0.3, 0, 0]], [new THREE.CapsuleGeometry(0.018, 0.1, 6, 12), '#a4542a', [0, 0.29, 0.02]]]);
  });
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial vertexColors roughness={0.42} metalness={0.25} />
      </mesh>
    </group>
  );
}
/** Objets découverts (agrandis pour être visibles). */
export function Trouvaille({ id, ...props }) {
  const geo = une(`trouve-${id}`, () => {
    if (id === 'jarre') return fondre([[revolution([[0, 0], [0.05, 0.004], [0.115, 0.05], [0.14, 0.12], [0.12, 0.19], [0.07, 0.235], [0.066, 0.26], [0.092, 0.285], [0.084, 0.29], [0.056, 0.262], [0.058, 0.232], [0.1, 0.18]], 40), '#a8593a', [0, 0, 0]], [new THREE.TorusGeometry(0.133, 0.006, 8, 48), '#5c2b1b', [0, 0.15, 0], [Math.PI / 2, 0, 0]], [new THREE.TorusGeometry(0.112, 0.005, 8, 48), '#5c2b1b', [0, 0.198, 0], [Math.PI / 2, 0, 0]]]);
    if (id === 'perles')
      return fondre(Array.from({ length: 26 }, (_, i) => {
        const a = (i / 26) * 2 * Math.PI;
        const r = 0.13 + 0.012 * Math.sin(3 * a);
        return [new THREE.SphereGeometry(i % 5 ? 0.0145 : 0.021, 14, 10), ['#c8452c', '#e08a3a', '#f0e4c8'][i % 3], [Math.cos(a) * r, 0.015, Math.sin(a) * r * 0.8]];
      }));
    if (id === 'lance') {
      const f = new THREE.ExtrudeGeometry(new THREE.Shape([[0, 0.3], [0.035, 0.17], [0.05, 0.08], [0.02, 0.03], [0.014, -0.1], [-0.014, -0.1], [-0.02, 0.03], [-0.05, 0.08], [-0.035, 0.17]].map((p) => new THREE.Vector2(...p))), { depth: 0.008, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.007, bevelSegments: 2 });
      return fondre([[f, '#6d4431', [-0.08, 0.02, 0.06], [-Math.PI / 2, 0, -0.9]]]);
    }
    return fondre([[new THREE.TorusGeometry(0.095, 0.016, 14, 48), '#b56a35', [0, 0.018, 0], [Math.PI / 2, 0, 0]], [new THREE.SphereGeometry(0.022, 14, 10), '#6fa58a', [0.095, 0.018, 0.01]], [new THREE.SphereGeometry(0.018, 14, 10), '#6fa58a', [-0.09, 0.018, -0.03]]]);
  });
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={id === 'bracelet' ? 0.35 : id === 'perles' ? 0.25 : 0.85} metalness={id === 'bracelet' ? 0.7 : 0} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
/** Laser de chantier sur trépied. */
export function LaserChantier(props) {
  const geo = une('laser-ch', () => {
    const l = [[new THREE.BoxGeometry(0.17, 0.13, 0.15), '#e2571f', [0, 0.4, 0]], [new THREE.BoxGeometry(0.175, 0.03, 0.155), '#22292f', [0, 0.345, 0]], [new THREE.BoxGeometry(0.03, 0.05, 0.155), '#22292f', [-0.05, 0.42, 0]], [new THREE.CylinderGeometry(0.045, 0.05, 0.06, 24), '#22292f', [0, 0.49, 0]], [new THREE.CylinderGeometry(0.035, 0.035, 0.04, 24), '#ff5b4a', [0, 0.535, 0]], [new THREE.CylinderGeometry(0.05, 0.05, 0.02, 20), '#3a444c', [0, 0.32, 0]]];
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * 2 * Math.PI + 0.5;
      l.push([new THREE.CylinderGeometry(0.01, 0.012, 0.36, 8).rotateX(0.42).translate(0, 0.16, -0.095).rotateY(a), '#c4ccd1', [0, 0, 0]]);
    }
    return fondre(l);
  });
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial vertexColors roughness={0.45} metalness={0.1} />
      </mesh>
    </group>
  );
}
/** Tente ouverte avec la table du chantier : carnet, caisses, seau, tamis. */
export function TenteChantier(props) {
  const toile = une('toile-tente', () => {
    const g = new THREE.PlaneGeometry(3.4, 2.4, 30, 22).rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [u, v] = [p.getX(i) / 1.7, p.getZ(i) / 1.2];
      p.setY(i, 2.05 + 0.42 * (1 - Math.abs(v)) - 0.1 * (1 - u * u) * (1 - v * v) + 0.02 * Math.sin(u * 9 + v * 4));
    }
    g.computeVertexNormals();
    return g;
  });
  const geo = une('tente', () => {
    const l = [];
    for (const x of [-1.66, 1.66]) for (const z of [-1.17, 1.17]) l.push([new THREE.CylinderGeometry(0.025, 0.03, 2.1, 10), '#c9ced2', [x, 1.05, z]]);
    l.push([new THREE.BoxGeometry(2, 0.05, 0.8), '#c99a5e', [0, 0.76, 0]]);
    for (const x of [-0.85, 0.85]) l.push([new THREE.BoxGeometry(0.05, 0.75, 0.6), '#8a6238', [x, 0.38, 0]]);
    l.push([new THREE.BoxGeometry(0.44, 0.24, 0.34), '#2f7de0', [-0.6, 0.91, 0]], [new THREE.BoxGeometry(0.36, 0.18, 0.3), '#e9b23c', [0.66, 0.88, -0.1]]);
    l.push([new THREE.TorusGeometry(0.32, 0.03, 8, 40), '#b07a45', [1.35, 0.35, 0.9], [1.25, 0, 0]], [new THREE.CylinderGeometry(0.17, 0.12, 0.28, 24), '#31424d', [-1.3, 0.14, 1]]);
    return fondre(l);
  });
  return (
    <group {...props}>
      <mesh geometry={toile} material={matTissu('vert')} castShadow receiveShadow />
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.75} />
      </mesh>
    </group>
  );
}
/** Carnet de fouille ouvert. */
export function Carnet(props) {
  const tex = une('carnet-tex', () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 360;
    const g = c.getContext('2d');
    g.fillStyle = '#fbf5e3';
    g.fillRect(0, 0, 512, 360);
    g.strokeStyle = '#c9d6e6';
    for (let i = 0; i < 26; i++) g.strokeRect(i * 20, -2, 20, 400), g.strokeRect(-2, i * 20, 600, 20);
    g.strokeStyle = '#8a7a5c';
    g.beginPath();
    g.moveTo(256, 0);
    g.lineTo(256, 360);
    g.stroke();
    g.fillStyle = '#1b2b4d';
    g.font = '700 30px Georgia, serif';
    ['Jarre', 'Perles', 'Lance', 'Bracelet'].forEach((t, i) => g.fillText(`• ${t}`, 24, 60 + i * 66));
    g.lineWidth = 5;
    g.strokeStyle = '#b5452c';
    g.beginPath();
    g.arc(384, 180, 92, 0, 7);
    g.stroke();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
  return (
    <group {...props}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <boxGeometry args={[0.72, 0.5, 0.03]} />
        <meshStandardMaterial color="#7c3f22" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.017, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.68, 0.46]} />
        <meshStandardMaterial map={tex} roughness={0.9} />
      </mesh>
    </group>
  );
}

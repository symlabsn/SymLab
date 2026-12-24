'use client';
// Mesures de terrain : traits tendus entre deux points, mètre ruban posé, jalon rayé, piquet, arbres
// et monuments de hauteur exacte.
import { useMemo } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { alea } from '../svt3d/bruit';
import { feuilleRonde } from '../svt3d/geometrie';
import { bois, enduit, repeter } from '../svt3d/textures';
import { fondre } from '../svt3d/village';

const cache = {};
export const une = (k, f) => (cache[k] ??= f());
const V = (p) => new THREE.Vector3(...p);
const HAUT = new THREE.Vector3(0, 1, 0);

/** Trait cylindrique de `a` à `b` ; `lumineux` : visible à l'ombre (rayon, visée). */
export function Trait({ a, b, r = 0.03, couleur = '#ffd23a', lumineux = true, tirets = 0, opacite = 1 }) {
  const l = V(a).distanceTo(V(b));
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(HAUT, V(b).sub(V(a)).normalize()), [a, b]); // eslint-disable-line react-hooks/exhaustive-deps
  const n = tirets ? Math.max(1, Math.round(l / tirets)) : 1;
  if (l < 1e-4) return null;
  return (
    <group position={a} quaternion={q}>
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} position={[0, (l * (i + 0.5)) / n, 0]}>
          <cylinderGeometry args={[r, r, (l / n) * (tirets ? 0.6 : 1), 8]} />
          {lumineux ? <meshBasicMaterial color={couleur} transparent={opacite < 1} opacity={opacite} toneMapped={false} /> : <meshStandardMaterial color={couleur} roughness={0.5} />}
        </mesh>
      ))}
    </group>
  );
}
const matRuban = () =>
  une('ruban', () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const x = c.getContext('2d');
    x.fillStyle = '#ffcf2e';
    x.fillRect(0, 0, 256, 64);
    x.fillStyle = '#1d1d1d';
    for (let i = 0; i < 10; i++) x.fillRect(i * 25.6, 0, i ? 2.5 : 6, i === 5 ? 34 : i ? 20 : 64);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, side: THREE.DoubleSide });
  });
/** Mètre ruban posé au sol de `a` à `b` ([x, z]) ; une graduation épaisse par `unite`. */
export function Ruban({ a, b, large = 0.16, y = 0.03, unite = 1 }) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(l, large).rotateX(-Math.PI / 2);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) * l) / unite);
    return g;
  }, [l, large, unite]);
  return <mesh geometry={geo} position={[(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2]} rotation={[0, -Math.atan2(b[1] - a[1], b[0] - a[0]), 0]} material={matRuban()} receiveShadow />;
}
/** Jalon de géomètre rouge et blanc, de hauteur exacte `h`. */
export function JalonRaye({ h = 1.5, r = 0.035, bandes = 5, ...props }) {
  const geo = useMemo(() => fondre(Array.from({ length: bandes }, (_, i) => [new THREE.CylinderGeometry(r, r, h / bandes, 14), i % 2 ? '#f6f3ea' : '#d2281e', [0, ((i + 0.5) * h) / bandes, 0]])), [h, r, bandes]);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.45} />
      </mesh>
    </group>
  );
}
/** Piquet de bois planté, avec un fanion de couleur. */
export function Piquet({ h = 1.2, couleur = '#d2622f', e = 1, ...props }) {
  const drapeau = une('fanion', () => {
    const s = new THREE.Shape([[0, 0], [0.42, -0.14], [0, -0.28]].map(([x, y]) => new THREE.Vector2(x, y)));
    return new THREE.ShapeGeometry(s);
  });
  return (
    <group scale={e} {...props}>
      <mesh position={[0, h / 2, 0]} castShadow material={une('piquet', () => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.4, 1), roughness: 0.8 }))}>
        <cylinderGeometry args={[0.035, 0.045, h, 10]} />
      </mesh>
      <mesh geometry={drapeau} position={[0.02, h - 0.02, 0]} castShadow>
        <meshStandardMaterial color={couleur} side={THREE.DoubleSide} roughness={0.7} />
      </mesh>
    </group>
  );
}
/** Rônier : long tronc gris renflé, couronne de feuilles en éventail. `h` : hauteur totale, donnée par la
 *  jeune feuille encore pliée, dressée au centre de la couronne (son ombre est la plus longue). */
export function Ronier({ h = 12, graine = 3, ...props }) {
  const { tronc, feuilles } = useMemo(() => {
    const r = alea(graine);
    const base = h - 1.75;
    const prof = [[0.34, 0], [0.24, 0.05], [0.2, 0.3], [0.21, 0.55], [0.28, 0.68], [0.2, 0.82], [0.17, 1]].map(([x, y]) => new THREE.Vector2(x, y * base));
    const t = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 24);
    const l = [];
    for (let i = 0; i < 34; i++) {
      const [a, inc] = [i * 2.4 + r() * 0.4, -0.8 + (i / 34) * 1.55];
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, inc, 'YZX'));
      const M = new THREE.Matrix4().compose(new THREE.Vector3(0, base, 0), q, new THREE.Vector3(1, 1, 1));
      const tige = new THREE.CylinderGeometry(0.018, 0.035, 0.95, 6).rotateZ(-Math.PI / 2).translate(0.48, 0, 0);
      const eventail = feuilleRonde({ rayon: 0.62, festons: 17, profondeur: 0.34, bombe: 0.16, segA: 51, segR: 3 });
      eventail.rotateX(r() * 1.2 - 0.6).translate(1.3, 0, 0);
      l.push([tige, inc < -0.35 ? '#a08a4a' : '#7f9a3e', M], [eventail, inc < -0.4 ? '#b39b57' : ['#4d7a2a', '#5c8a31', '#6b9639'][i % 3], M]);
    }
    l.push([new THREE.CylinderGeometry(0.01, 0.07, 1.85, 7).translate(0, base + 0.825, 0), '#9aae4c', new THREE.Matrix4()]);
    const f = mergeGeometries(
      l.map(([g0, c, M]) => {
        const g = g0.index ? g0.toNonIndexed() : g0;
        for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k);
        g.applyMatrix4(M);
        const col = new THREE.Color(c);
        g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(Array.from({ length: g.attributes.position.count }, () => [col.r, col.g, col.b]).flat()), 3));
        return g;
      }),
    );
    return { tronc: t, feuilles: f };
  }, [h, graine]);
  return (
    <group {...props}>
      <mesh geometry={tronc} castShadow receiveShadow material={une('m-ronier', () => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 3, 9), roughness: 0.95 }))} />
      <mesh geometry={feuilles} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/** Minaret de hauteur totale `h` : tour carrée, balcon, lanternon et coupole verte. */
export function Minaret({ h = 15, ...props }) {
  const geo = useMemo(() => {
    const bx = (a, b, c) => new THREE.BoxGeometry(a, b, c);
    const cy = (a, b, k, n = 24) => new THREE.CylinderGeometry(a, b, k, n);
    const k = h / 15;
    const [blanc, vert, ocre] = ['#f4efe2', '#2c8a57', '#d9c48f'];
    const l = [
      [bx(3, 0.5, 3), ocre, [0, 0.25, 0]],
      [bx(2.3, 8.3, 2.3), blanc, [0, 4.6, 0]],
      ...[-1, 1].flatMap((x) => [-1, 1].map((z) => [bx(0.28, 8.3, 0.28), ocre, [x * 1.12, 4.6, z * 1.12]])),
      ...[1.9, 3.9, 5.9, 7.7].flatMap((y) => [[bx(2.42, 0.14, 2.42), vert, [0, y, 0]], ...[0, 1, 2, 3].map((i) => [bx(0.5, 1.05, 0.06), '#25485e', [Math.sin((i * Math.PI) / 2) * 1.16, y - 0.85, Math.cos((i * Math.PI) / 2) * 1.16], [0, (i * Math.PI) / 2, 0]])]),
      [bx(3.1, 0.24, 3.1), ocre, [0, 8.85, 0]],
      ...[-1.42, 1.42].flatMap((q) => Array.from({ length: 9 }, (_, i) => -1.42 + i * 0.355).flatMap((u) => [[bx(0.08, 0.62, 0.08), blanc, [u, 9.28, q]], [bx(0.08, 0.62, 0.08), blanc, [q, 9.28, u]]])),
      ...[[0, -1.42, 3, 0.1], [0, 1.42, 3, 0.1], [-1.42, 0, 0.1, 3], [1.42, 0, 0.1, 3]].map(([x, z, a, c]) => [bx(a, 0.1, c), vert, [x, 9.64, z]]),
      [cy(0.85, 0.95, 2.5, 8), blanc, [0, 10.2, 0]],
      [cy(1.08, 1.08, 0.16, 8), vert, [0, 11.5, 0]],
      ...Array.from({ length: 8 }, (_, i) => [cy(0.07, 0.07, 1.1, 10), blanc, [Math.cos((i * Math.PI) / 4) * 0.82, 12.1, Math.sin((i * Math.PI) / 4) * 0.82]]),
      [cy(1.05, 1.05, 0.14, 24), ocre, [0, 12.7, 0]],
      [new THREE.SphereGeometry(0.95, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.25, 1), vert, [0, 12.76, 0]],
      [cy(0.03, 0.04, 0.72, 8), '#d6a93a', [0, 14.2, 0]],
      [new THREE.SphereGeometry(0.1, 12, 10), '#d6a93a', [0, 14.25, 0]],
      [new THREE.TorusGeometry(0.17, 0.035, 8, 22, Math.PI * 1.5), '#d6a93a', [0, 14.76, 0], [0, 0, -Math.PI * 0.25]],
    ];
    return fondre(l).scale(k, k, k);
  }, [h]);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial {...une('t-minaret', () => { const { normalMap } = repeter(enduit('#ffffff'), 1, 1); return { normalMap }; })} vertexColors roughness={0.88} />
      </mesh>
    </group>
  );
}

/** Antenne en treillis rouge et blanc, de hauteur exacte `h`, avec trois paraboles. */
export function AntenneTreillis({ h = 12, ...props }) {
  const geo = useMemo(() => {
    const l = [];
    const barre = (a, b, r, c) => {
      const [u, v] = [V(a), V(b)];
      const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(HAUT, v.clone().sub(u).normalize()));
      l.push([new THREE.CylinderGeometry(r, r, u.distanceTo(v), 6), c, u.add(v).multiplyScalar(0.5).toArray(), [e.x, e.y, e.z]]);
    };
    const tour = h - 1.6;
    const n = Math.round(tour);
    const pieds = (y) => { const c = 0.62 * (1 - (0.72 * y) / tour); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [i * c, y, j * c]); };
    for (let k = 0; k < n; k++) {
      const [a, b, c] = [pieds((k * tour) / n), pieds(((k + 1) * tour) / n), k % 2 ? '#f2efe8' : '#c8281e'];
      for (let i = 0; i < 4; i++) barre(a[i], b[i], 0.045, c), barre(a[i], b[(i + 1) % 4], 0.02, c), barre(b[i], b[(i + 1) % 4], 0.02, c);
    }
    barre([0, tour, 0], [0, h, 0], 0.03, '#c8281e');
    for (const [y, a] of [[tour - 0.8, 0.5], [tour - 1.7, 2.4], [tour - 0.9, 4.2]]) l.push([new THREE.SphereGeometry(0.38, 20, 8, 0, Math.PI * 2, 0, 0.9), '#eef1f3', [Math.sin(a) * 0.15, y, Math.cos(a) * 0.15], [Math.PI / 2, 0, 0]]);
    l.push([new THREE.BoxGeometry(1.9, 0.18, 1.9), '#a9a498', [0, 0.05, 0]], [new THREE.BoxGeometry(0.7, 1.1, 0.5), '#dfe4e7', [1.35, 0.55, 0.3]]);
    return fondre(l);
  }, [h]);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.5} metalness={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/** Vecteur dessiné au sol (ou à hauteur `y`) de a à b, points [x, z] ; pointe conique. */
export function Vecteur({ a, b, y = 0.06, r = 0.06, couleur = '#2f7de0', tirets = 0, opacite = 1 }) {
  const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
  const L = Math.hypot(dx, dz);
  if (L < 0.02) return null;
  const p = Math.min(r * 5.5, L * 0.45);
  const fin = [b[0] - (dx / L) * p * 0.8, b[1] - (dz / L) * p * 0.8];
  return (
    <group>
      <Trait a={[a[0], y, a[1]]} b={[fin[0], y, fin[1]]} r={r} couleur={couleur} tirets={tirets} opacite={opacite} />
      <mesh position={[b[0] - (dx / L) * (p / 2), y, b[1] - (dz / L) * (p / 2)]} rotation={[0, Math.atan2(-dz, dx), -Math.PI / 2, 'YXZ']}>
        <coneGeometry args={[r * 2.6, p, 20]} />
        <meshBasicMaterial color={couleur} toneMapped={false} transparent={opacite < 1} opacity={opacite} />
      </mesh>
    </group>
  );
}

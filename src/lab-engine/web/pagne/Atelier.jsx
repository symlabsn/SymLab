'use client';
// Atelier d'impression au pochoir : table, toile quadrillée, motif, pochoir qui glisse, tourne ou se
// retourne, règles, broche, encres et pagnes qui sèchent. Une case du quadrillage = 0,15 m.
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { une } from '../commun/mesures';
import { matTissu } from '../commun/tissus';
import { useAnime } from '../figures/Objets3D';
import { useAmbiance } from '../svt3d/Ambiance';
import { bois, coton, repeter } from '../svt3d/textures';
import { fondre } from '../svt3d/village';

export const CASE = 0.15;
export const auSol = ([x, y]) => [x * CASE, -y * CASE];
const PI = Math.PI;
const v2 = (p) => new THREE.Vector2(...p);

/** Les découpes du pochoir (unités du quadrillage) : [contour, genre]. */
function decoupes() {
  const q = (d, ...c) => {
    const s = new THREE.Path();
    s.moveTo(...d);
    for (const [a, b, x, y] of c) s.quadraticCurveTo(a, b, x, y);
    return s.getPoints(12);
  };
  const rond = (x, y, r) => Array.from({ length: 28 }, (_, i) => v2([x + r * Math.cos((i / 14) * PI), y + r * Math.sin((i / 14) * PI)]));
  const poly = (...l) => l.map(v2);
  return [
    [q([-0.62, 0.02], [-0.3, 0.52, 0.12, 0.5], [0.42, 0.48, 0.5, 0.27], [0.1, 0.32, -0.1, 0.12], [-0.3, -0.05, -0.62, 0.02]), 'corps'],
    [q([-0.55, -0.06], [-0.28, -0.12, -0.05, 0.05], [0.15, 0.24, 0.5, 0.19], [0.55, -0.2, 0.2, -0.38], [-0.2, -0.5, -0.55, -0.06]), 'corps'],
    [rond(0.72, 0.42, 0.19), 'corps', rond(0.77, 0.46, 0.05)],
    [poly([0.95, 0.5], [1.22, 0.36], [0.93, 0.31]), 'vif'],
    [rond(0.58, 0.72, 0.05), 'vif'],
    [rond(0.73, 0.76, 0.055), 'vif'],
    [rond(0.88, 0.7, 0.045), 'vif'],
    [poly([-0.7, 0.08], [-0.64, 0.17], [-1.08, 0.5], [-1.2, 0.4]), 'vif'],
    [poly([-0.72, -0.04], [-0.72, 0.03], [-1.28, 0.16], [-1.28, 0]), 'vif'],
    [poly([-0.62, -0.12], [-0.68, -0.07], [-1.22, -0.22], [-1.14, -0.36]), 'vif'],
    [poly([-0.02, -0.5], [0.05, -0.5], [0.03, -0.8], [0.2, -0.84], [0.2, -0.9], [-0.1, -0.88]), 'vif'],
    [poly([0.18, -0.47], [0.25, -0.46], [0.29, -0.74], [0.45, -0.78], [0.45, -0.84], [0.16, -0.82]), 'vif'],
  ];
}
/** Encres : [corps, détails]. */
export const ENCRES = { bleu: ['#1c3f94', '#e0701c'], orange: ['#c4511a', '#1c3f94'], vert: ['#17683c', '#d8a01d'], violet: ['#6b2c86', '#d9641a'], biais: ['#a3222b', '#1b2b4d'], pale: ['#8f9bb0', '#b7a68c'], essai: ['#d98a12', '#d98a12'], juste: ['#1f9a55', '#1f9a55'] };
const geoMotif = (encre) =>
  une(`motif-${encre}`, () =>
    fondre(decoupes().map(([c, genre, trou]) => {
      const s = new THREE.Shape(c);
      if (trou) s.holes.push(new THREE.Path(trou));
      return [new THREE.ShapeGeometry(s).rotateX(-PI / 2).scale(CASE, 1, CASE), ENCRES[encre][genre === 'corps' ? 0 : 1], [0, 0, 0]];
    })),
  );
const matEncre = (opacite) => une(`encre-${opacite}`, () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, transparent: true, opacity: opacite, side: THREE.DoubleSide, depthWrite: false }));

/** Matrice d'une figure posée à la hauteur `y` (retournée : demi-tour autour de son axe long). */
export function matricePose({ p, a, m }, y) {
  const [x, z] = auSol(p);
  const M = new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY((a * PI) / 180));
  return m === -1 ? M.multiply(new THREE.Matrix4().makeRotationZ(PI)) : M;
}
/** Mouvement réel dans l'espace, `k` de 0 à 1 : on glisse, on pivote, ou on retourne autour de l'axe. */
export function matriceMouvement(t, k, y, de) {
  if (t.type === 'translation') return new THREE.Matrix4().makeTranslation(t.u[0] * CASE * k, 0.1 * Math.sin(PI * k), -t.u[1] * CASE * k);
  const [cx, cz] = auSol(t.c);
  const [T, R] = [new THREE.Matrix4().makeTranslation(cx, y, cz), new THREE.Matrix4().makeTranslation(-cx, -y, -cz)];
  if (t.type !== 'symetrie') return T.multiply(new THREE.Matrix4().makeRotationY((((t.type === 'centrale' ? 180 : t.angle) * PI) / 180) * k)).multiply(R);
  const f = (t.phi * PI) / 180;
  const axe = new THREE.Vector3(Math.cos(f), 0, -Math.sin(f));
  const [x, z] = auSol(de.p);
  const haut = new THREE.Vector3().crossVectors(axe, new THREE.Vector3(x - cx, 0, z - cz)).y;
  return T.multiply(new THREE.Matrix4().makeRotationAxis(axe, (haut < 0 ? -1 : 1) * PI * k)).multiply(R);
}
/** Motif imprimé ; `cle` change quand le pochoir repart : l'encre apparaît alors après le mouvement. */
export function Motif({ pose, encre, opacite = 0.94, y = 0.004, attendre = null }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const M = useMemo(() => matricePose({ ...pose, m: 1 }, y), [pose, y]);
  const temps = useRef(attendre === null || !anime ? 9 : 0);
  useEffect(() => {
    if (attendre !== null && anime) temps.current = 0;
  }, [attendre, anime]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    temps.current += Math.min(dt, 0.05);
    const k = Math.min(1, Math.max(0, (temps.current - DUREE) / 0.5));
    ref.current.visible = k > 0;
    ref.current.scale.setScalar(k < 1 ? 0.92 + 0.08 * k : 1);
    if (k < 1) invalidate();
  });
  return (
    <group matrixAutoUpdate={false} matrix={M}>
      <group ref={ref}>
        <mesh geometry={geoMotif(encre)} material={matEncre(opacite)} scale={[pose.m, 1, 1]} receiveShadow renderOrder={2} />
      </group>
    </group>
  );
}
const DUREE = 1.5;
/** Pochoir de plastique ambré : rejoue le mouvement `mvt` à chaque changement de `cle`. */
export function Pochoir({ mvt, cle }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const geo = une('pochoir', () => {
    const s = new THREE.Shape([[-1.5, -1.12], [1.45, -1.12], [1.45, 1.02], [-1.5, 1.02]].map(v2));
    s.holes = decoupes().map(([c]) => new THREE.Path(c));
    return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }).rotateX(-PI / 2).scale(CASE, CASE, CASE);
  });
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e9a63c', roughness: 0.25, transparent: true, opacity: 0.62, side: THREE.DoubleSide, clearcoat: 0.6 }), []);
  const temps = useRef(0);
  useEffect(() => {
    temps.current = anime ? 0 : 9;
  }, [cle, anime]);
  useFrame((_, dt) => {
    const o = ref.current;
    if (!o) return;
    temps.current += Math.min(dt, 0.05);
    const repos = () => {
      o.matrix.makeTranslation(-0.86, 0.012, -1).multiply(new THREE.Matrix4().makeRotationY(0.06));
      mat.opacity = 0.62;
    };
    if (!mvt) return repos();
    const s = Math.min(1, temps.current / DUREE);
    const k = s * s * (3 - 2 * s);
    // Une fois l'encre passée, on soulève le pochoir : le motif reste visible.
    const leve = Math.min(1, Math.max(0, (temps.current - DUREE - 0.4) / 0.7));
    if (leve >= 1) return repos();
    o.matrix.makeTranslation(0, 0.1 * leve, 0).multiply(matriceMouvement(mvt.t, k, 0.012, mvt.de)).multiply(matricePose(mvt.de, 0.012));
    mat.opacity = 0.62 * (1 - leve);
    invalidate();
  });
  return (
    <group ref={ref} matrixAutoUpdate={false}>
      <mesh geometry={geo} material={mat} castShadow />
    </group>
  );
}
/** Table d'impression avec la toile de coton quadrillée à la craie bleue. */
export function TableToile() {
  const geo = une('table-pagne', () => {
    const l = [[new THREE.BoxGeometry(2.7, 0.05, 2.2), '#ffffff', [0, -0.03, -0.12]], [new THREE.BoxGeometry(2.5, 0.1, 0.05), '#d9c3a0', [0, -0.1, 0.9]], [new THREE.BoxGeometry(2.5, 0.1, 0.05), '#d9c3a0', [0, -0.1, -1.14]]];
    for (const x of [-1.22, 1.22]) for (const z of [-1.1, 0.86]) l.push([new THREE.BoxGeometry(0.08, 0.86, 0.08), '#d9c3a0', [x, -0.48, z]]);
    return fondre(l);
  });
  const toile = une('toile-pagne', () => {
    const c = document.createElement('canvas');
    c.width = 1792;
    c.height = 1320;
    const g = c.getContext('2d');
    const u = 1792 / 14.6;
    const X = (x) => 896 + x * u;
    const Y = (y) => 660 - y * u;
    g.fillStyle = '#f6efdf';
    g.fillRect(0, 0, 1792, 1320);
    for (let i = -7; i <= 7; i++) {
      g.fillStyle = i ? 'rgba(60,98,165,.62)' : 'rgba(192,39,28,.85)';
      if (i) g.fillRect(X(i) - 1.5, Y(5), 3, 10 * u);
      if (i && Math.abs(i) <= 5) g.fillRect(X(-7), Y(i) - 1.5, 14 * u, 3);
    }
    g.fillStyle = 'rgba(192,39,28,.85)';
    g.fillRect(X(-7), Y(0) - 2, 14 * u, 4);
    g.fillStyle = 'rgba(21,83,193,.85)';
    g.fillRect(X(0) - 2, Y(5), 4, 10 * u);
    g.font = '800 42px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let i = -6; i <= 6; i += 1) {
      if (!i) continue;
      const t = String(i).replace('-', '−');
      g.fillStyle = 'rgba(160,30,22,.85)';
      g.fillText(t, X(i), Y(0) + 28);
      g.fillStyle = 'rgba(21,83,193,.85)';
      if (Math.abs(i) <= 4) g.fillText(t, X(0) - 28, Y(i));
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return new THREE.MeshStandardMaterial({ map: t, normalMap: coton().normalMap ?? null, normalScale: new THREE.Vector2(0.3, 0.3), roughness: 0.95 });
  });
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial {...repeter(bois('clair'), 1.4, 1)} vertexColors roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.001, 0]} rotation={[-PI / 2, 0, 0]} material={toile} receiveShadow>
        <planeGeometry args={[14.6 * CASE, (14.6 * CASE * 1320) / 1792]} />
      </mesh>
    </group>
  );
}
/** Règle de laiton posée sur la toile : axe passant par `c`, incliné de `phi`. */
export function Regle({ c, phi, couleur = '#d9a441', l = 11 }) {
  const [x, z] = auSol(c);
  // La règle s'arrête au bord de la table.
  const f = (phi * PI) / 180;
  const portee = Math.min(l / 2, Math.abs(Math.cos(f)) > 1e-6 ? 7.6 / Math.abs(Math.cos(f)) : 99, Math.abs(Math.sin(f)) > 1e-6 ? 5.6 / Math.abs(Math.sin(f)) : 99);
  return (
    <group position={[x, 0.012, z]} rotation={[0, f, 0]}>
      <mesh castShadow>
        <boxGeometry args={[portee * 2 * CASE, 0.012, 0.018]} />
        <meshStandardMaterial color={couleur} metalness={0.7} roughness={0.32} />
      </mesh>
    </group>
  );
}
export function Broche({ c, couleur = '#c0271c' }) {
  const [x, z] = auSol(c);
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.045, 0]} castShadow>
        <cylinderGeometry args={[0.006, 0.004, 0.09, 12]} />
        <meshStandardMaterial color="#cfd6da" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.095, 0]} castShadow>
        <sphereGeometry args={[0.02, 20, 14]} />
        <meshStandardMaterial color={couleur} roughness={0.35} />
      </mesh>
    </group>
  );
}
/** Pots d'encre, éponge, pinceau et pile de pochoirs sur le bord de la table. */
export function Encres() {
  const geo = une('encres', () => {
    const l = [];
    const pot = (x, z, c) => l.push([new THREE.CylinderGeometry(0.062, 0.05, 0.075, 28, 1, true), '#e8ecef', [x, 0.038, z]], [new THREE.CylinderGeometry(0.057, 0.057, 0.004, 28), c, [x, 0.062, z]], [new THREE.CylinderGeometry(0.05, 0.05, 0.004, 28), '#e8ecef', [x, 0.003, z]]);
    pot(0.35, -1, '#1c3f94');
    pot(0.52, -1.02, '#d9641a');
    pot(0.69, -0.99, '#17683c');
    l.push([new THREE.BoxGeometry(0.13, 0.045, 0.09), '#e9c94a', [0.89, 0.024, -1], [0, 0.4, 0]], [new THREE.BoxGeometry(0.128, 0.012, 0.088), '#1c3f94', [0.89, 0.05, -1], [0, 0.4, 0]]);
    l.push([new THREE.CylinderGeometry(0.008, 0.01, 0.24, 12), '#a4542a', [1.12, 0.02, -1.02], [PI / 2, 0, 0.5]], [new THREE.CylinderGeometry(0.018, 0.013, 0.06, 14), '#2b2320', [1.055, 0.02, -0.895], [PI / 2, 0, 0.5]]);
    return fondre(l);
  });
  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
}
/** Corde à linge avec des pagnes imprimés qui flottent. */
export function Sechoir(props) {
  const refs = useRef([]);
  const geos = useMemo(() => ['bleu', 'orange', 'vert'].map(() => new THREE.PlaneGeometry(1.35, 1.5, 22, 16)), []);
  const poteaux = une('sechoir', () => fondre([[new THREE.CylinderGeometry(0.04, 0.05, 2.5, 12), '#8a6238', [-2.6, 1.25, 0]], [new THREE.CylinderGeometry(0.04, 0.05, 2.5, 12), '#8a6238', [2.6, 1.25, 0]], [new THREE.CylinderGeometry(0.006, 0.006, 5.2, 6), '#efe6d2', [0, 2.35, 0], [0, 0, PI / 2]]]));
  useAnime((t) => {
    geos.forEach((g, n) => {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const bas = (0.75 - p.getY(i)) / 1.5;
        p.setZ(i, bas * (0.1 * Math.sin(t * 1.7 + n * 1.9 + p.getX(i) * 2.4) + 0.05 * Math.sin(t * 3.1 + p.getX(i) * 6 + n)));
      }
      p.needsUpdate = true;
      g.computeVertexNormals();
    });
  });
  return (
    <group {...props}>
      <mesh geometry={poteaux} castShadow>
        <meshStandardMaterial vertexColors roughness={0.8} />
      </mesh>
      {['bleu', 'orange', 'vert'].map((c, i) => (
        <mesh key={c} ref={(o) => { refs.current[i] = o; }} geometry={geos[i]} material={matTissu(c)} position={[-1.6 + i * 1.6, 1.6, 0]} castShadow />
      ))}
    </group>
  );
}
/** Bassines de teinture posées au sol. */
export function Bassines(props) {
  const geo = une('bassines', () => {
    const l = [];
    [[0, 0, '#1b2f6b'], [0.75, 0.2, '#a5431b'], [0.3, 0.75, '#e4dfd0']].forEach(([x, z, c]) => l.push([new THREE.CylinderGeometry(0.34, 0.26, 0.24, 36, 1, true), '#c9d2d8', [x, 0.12, z]], [new THREE.CylinderGeometry(0.31, 0.31, 0.01, 36), c, [x, 0.17, z]], [new THREE.TorusGeometry(0.34, 0.014, 8, 40), '#dfe5e9', [x, 0.24, z], [PI / 2, 0, 0]]));
    return fondre(l);
  });
  return (
    <mesh geometry={geo} castShadow receiveShadow {...props}>
      <meshStandardMaterial vertexColors roughness={0.35} metalness={0.2} side={THREE.DoubleSide} />
    </mesh>
  );
}

'use client';
// Marché de plein air : étal à toiture de toile, bouteilles de bissap, mangues, pièces, ardoises.
// Unités : 1 = 1 m environ ; les objets sont un peu grossis pour rester lisibles.
import { useMemo } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { alea, fbm3 } from '../svt3d/bruit';
import { bois, repeter } from '../svt3d/textures';
import { useEcran } from '../svt3d/verrerie';
import { matTissu } from './tissus';

const cache = {};
const une = (k, f) => (cache[k] ??= f());
export const matBois = (ton = 'clair') => une(`b${ton}`, () => new THREE.MeshStandardMaterial({ ...repeter(bois(ton), 1.5, 0.6), roughness: 0.8 }));

// ——— Objets à vendre ————————————————————————————————————————————————————————————————————————
const tour = (p, n = 26) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), n);
const BOUTEILLE = {
  verre: () => tour([[0, 0], [0.066, 0], [0.072, 0.01], [0.072, 0.2], [0.066, 0.24], [0.034, 0.3], [0.028, 0.33], [0.028, 0.37], [0.033, 0.374], [0.033, 0.385]]),
  jus: () => tour([[0, 0.006], [0.063, 0.008], [0.066, 0.016], [0.066, 0.2], [0.06, 0.236], [0.03, 0.29], [0, 0.292]]),
  bouchon: () => tour([[0.036, 0.366], [0.037, 0.398], [0.032, 0.404], [0, 0.405]]),
  bague: () => new THREE.CylinderGeometry(0.0735, 0.0735, 0.1, 26, 1, true).translate(0, 0.115, 0),
};
const etiquetteBissap = () =>
  une('etq', () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 110;
    const x = c.getContext('2d');
    x.fillStyle = '#fbf3e2';
    x.fillRect(0, 0, 512, 110);
    x.fillStyle = '#a3123a';
    x.fillRect(0, 0, 512, 14);
    x.fillRect(0, 96, 512, 14);
    x.font = '800 46px Georgia, serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    for (const u of [128, 384]) x.fillText('Bissap', u, 56);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
/** Bouteille de jus de bissap, 0,4 de haut. */
export function Bissap(props) {
  return (
    <group {...props}>
      <mesh geometry={une('g-jus', BOUTEILLE.jus)} castShadow>
        <primitive attach="material" object={une('m-jus', () => new THREE.MeshPhysicalMaterial({ color: '#8e0f2f', roughness: 0.15, emissive: '#3a0010', emissiveIntensity: 0.35 }))} />
      </mesh>
      <mesh geometry={une('g-verre', BOUTEILLE.verre)}>
        <primitive attach="material" object={une('m-verre', () => new THREE.MeshPhysicalMaterial({ color: '#f4fbff', roughness: 0.05, transparent: true, opacity: 0.28, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }))} />
      </mesh>
      <mesh geometry={une('g-bague', BOUTEILLE.bague)}>
        <primitive attach="material" object={une('m-bague', () => new THREE.MeshStandardMaterial({ map: etiquetteBissap(), roughness: 0.7 }))} />
      </mesh>
      <mesh geometry={une('g-bouchon', BOUTEILLE.bouchon)} castShadow>
        <primitive attach="material" object={une('m-bouchon', () => new THREE.MeshPhysicalMaterial({ color: '#f0b429', roughness: 0.4, clearcoat: 0.5 }))} />
      </mesh>
    </group>
  );
}
function geoMangue() {
  const g = new THREE.SphereGeometry(0.1, 34, 24);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const [vert, orange, rouge, c] = ['#7f9a2f', '#efa02a', '#c9402a', '#000'].map((k) => new THREE.Color(k));
  for (let i = 0; i < p.count; i++) {
    let [x, y, z] = [p.getX(i) / 0.1, p.getY(i) / 0.1, p.getZ(i) / 0.1];
    const n = fbm3(x * 2 + 5, y * 2, z * 2);
    c.copy(orange).lerp(vert, THREE.MathUtils.smoothstep(-x + n * 0.5, 0.1, 0.9)).lerp(rouge, THREE.MathUtils.smoothstep(x * 0.6 + y * 0.6 + n * 0.6, 0.35, 1));
    c.offsetHSL(0, 0, (fbm3(x * 14, y * 14, z * 14) - 0.5) * 0.1);
    c.toArray(col, i * 3);
    // Forme de rein : plus longue que haute, un bec du côté de la pointe.
    y = y * 0.86 + 0.16 * x * x - 0.05;
    z *= 0.8;
    p.setXYZ(i, x * 0.125, y * 0.1 + 0.082, z * 0.1);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
export function Mangue(props) {
  return (
    <group {...props}>
      <mesh geometry={une('g-mangue', geoMangue)} castShadow receiveShadow>
        <primitive attach="material" object={une('m-mangue', () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 }))} />
      </mesh>
      <mesh position={[-0.118, 0.105, 0]} rotation={[0, 0, 0.9]}>
        <cylinderGeometry args={[0.006, 0.008, 0.035, 8]} />
        <meshStandardMaterial color="#5a4324" roughness={0.9} />
      </mesh>
    </group>
  );
}
/** Pièces de 50 F en piles de 10 : `n` pièces. */
export function Pieces({ n, ...props }) {
  const geo = une('g-piece', () => tour([[0, 0], [0.052, 0], [0.054, 0.003], [0.054, 0.013], [0.052, 0.016], [0.046, 0.0145], [0, 0.0145]], 30));
  const m = une('m-piece', () => new THREE.MeshStandardMaterial({ color: '#d5d8dc', metalness: 0.9, roughness: 0.32 }));
  const N = 120;
  return (
    <group {...props}>
      <instancedMesh
        args={[geo, m, N]}
        castShadow
        receiveShadow
        ref={(im) => {
          if (!im) return;
          const M = new THREE.Matrix4();
          const r = alea(4);
          const k = Math.min(N, Math.round(n));
          for (let i = 0; i < k; i++) {
            const pile = Math.floor(i / 10);
            M.makeRotationY(r() * 6);
            M.setPosition((pile % 4) * 0.125 + (r() - 0.5) * 0.006, (i % 10) * 0.0165, Math.floor(pile / 4) * 0.125 + (r() - 0.5) * 0.006);
            im.setMatrixAt(i, M);
          }
          im.count = k;
          im.instanceMatrix.needsUpdate = true;
          im.computeBoundingSphere();
        }}
      />
    </group>
  );
}

// ——— Ardoise ————————————————————————————————————————————————————————————————————————————————
/** `lignes` : [[texte, taille, couleur], …] réparties de haut en bas ; `pied` : chevalet derrière. */
export function Ardoise({ l = 1, h = 0.6, lignes, fond = '#23322f', cadre = 'fonce', ...props }) {
  const tex = useEcran(
    (c, L, H) => {
      c.fillStyle = fond;
      c.fillRect(0, 0, L, H);
      c.fillStyle = 'rgba(255,255,255,.04)';
      for (let i = 0; i < 40; i++) c.fillRect((i * 137) % L, (i * 71) % H, 110, 3);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      const s = lignes.reduce((t, k) => t + k[1], 0);
      let y = (H - s * 1.18) / 2;
      for (const [t, taille, couleur] of lignes) {
        c.font = `700 ${taille}px "Comic Sans MS", "Segoe Print", system-ui`;
        c.fillStyle = couleur ?? '#f4f6f2';
        c.fillText(t, L / 2, y + taille * 0.59, L - 40);
        y += taille * 1.18;
      }
    },
    JSON.stringify(lignes),
    { largeur: 720, hauteur: Math.round((720 * h) / l) },
  );
  return (
    <group {...props}>
      <mesh position={[0, 0, -0.022]} material={matBois(cadre)} castShadow>
        <boxGeometry args={[l + 0.08, h + 0.08, 0.04]} />
      </mesh>
      <mesh>
        <planeGeometry args={[l, h]} />
        <meshStandardMaterial map={tex} roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Pièce de tissu plate : le motif garde sa taille quelle que soit l'étoffe. */
export function geoTissu(l, p, maille = 0.7) {
  const g = new THREE.PlaneGeometry(l, p);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * l) / maille, (uv.getY(i) * p) / maille);
  return g;
}
// ——— Étal ———————————————————————————————————————————————————————————————————————————————————
/** Toiture de toile qui pend un peu entre ses quatre poteaux. */
function geoToile(l, p) {
  const g = new THREE.PlaneGeometry(l, p, 30, 14).rotateX(-Math.PI / 2);
  const q = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < q.count; i++) {
    uv.setXY(i, uv.getX(i) * l, uv.getY(i) * p);
    const [u, v] = [(2 * q.getX(i)) / l, (2 * q.getZ(i)) / p];
    q.setY(i, -0.16 * (1 - u * u) * (1 - v * v) - v * 0.16 + 0.03 * Math.sin(u * 9) * (1 - v * v * 0.4));
  }
  g.computeVertexNormals();
  return g;
}
/** Étal : table garnie d'une nappe, quatre poteaux, toiture en tissu. `h` : hauteur de la table. */
export function Etal({ l = 4, p = 1.4, h = 0.85, toile = 'orange', nappe = 'bleu', toit = 2.6, children, ...props }) {
  const g = useMemo(() => {
    const poteaux = [];
    for (const x of [-1, 1]) for (const z of [-1, 1]) poteaux.push(new THREE.CylinderGeometry(0.035, 0.045, toit + (z < 0 ? 0.16 : -0.16), 9).translate((x * (l + 0.2)) / 2, (toit + (z < 0 ? 0.16 : -0.16)) / 2, (z * (p + 0.5)) / 2));
    const pieds = [];
    for (const x of [-1, 1]) for (const z of [-1, 1]) pieds.push(new THREE.BoxGeometry(0.09, h, 0.09).translate(x * (l / 2 - 0.12), h / 2, z * (p / 2 - 0.12)));
    return { bois: mergeGeometries([...poteaux.map((k) => k.toNonIndexed()), ...pieds.map((k) => k.toNonIndexed())]), toile: geoToile(l + 0.7, p + 0.9), dessus: geoTissu(l + 0.02, p + 0.02), devant: geoTissu(l + 0.02, 0.41) };
  }, [l, p, h, toit]);
  return (
    <group {...props}>
      <mesh geometry={g.bois} material={matBois('fonce')} castShadow receiveShadow />
      {toit > 0 && <mesh geometry={g.toile} position={[0, toit, 0]} material={matTissu(toile)} castShadow receiveShadow />}
      <mesh position={[0, h - 0.03, 0]} material={matBois('clair')} castShadow receiveShadow>
        <boxGeometry args={[l, 0.06, p]} />
      </mesh>
      {nappe && (
        <>
          <mesh geometry={g.dessus} position={[0, h + 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} material={matTissu(nappe)} receiveShadow />
          <mesh geometry={g.devant} position={[0, h - 0.2, p / 2 + 0.012]} material={matTissu(nappe)} receiveShadow castShadow />
        </>
      )}
      <group position={[0, h, 0]}>{children}</group>
    </group>
  );
}
/** Plateau rectangulaire en vannerie, bord relevé. */
export function Plateau({ l = 1.6, p = 0.9, teinte = '#c79a55', ...props }) {
  const t = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        x.fillStyle = (i + j) % 2 ? '#fff' : '#d8cdb8';
        x.fillRect(i * 16, j * 16, 16, 16);
        x.strokeStyle = 'rgba(70,45,15,.55)';
        x.strokeRect(i * 16, j * 16, 16, 16);
      }
    const k = new THREE.CanvasTexture(c);
    k.wrapS = k.wrapT = THREE.RepeatWrapping;
    k.repeat.set(l * 3, p * 3);
    k.colorSpace = THREE.SRGBColorSpace;
    return k;
  }, [l, p]);
  const bord = useMemo(() => {
    const e = 0.035;
    const b = (x, z, a, c) => new THREE.BoxGeometry(a, 0.075, c).translate(x, 0.037, z);
    return mergeGeometries([b(0, p / 2, l, e), b(0, -p / 2, l, e), b(l / 2, 0, e, p), b(-l / 2, 0, e, p)]);
  }, [l, p]);
  return (
    <group {...props}>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[l, p]} />
        <meshStandardMaterial map={t} color={teinte} roughness={0.95} />
      </mesh>
      <mesh geometry={bord} castShadow receiveShadow>
        <meshStandardMaterial color="#a9793a" roughness={0.9} />
      </mesh>
    </group>
  );
}
/** Cagette en lattes de bois, ouverte sur le dessus ; `l` × `h` × `p`. */
export function Cagette({ l = 0.6, h = 0.26, p = 0.42, ...props }) {
  const g = useMemo(() => {
    const t = [];
    const b = (x, y, z, a, c, d) => t.push(new THREE.BoxGeometry(a, c, d).translate(x, y, z));
    for (const y of [0.06, h / 2, h - 0.05]) {
      for (const s of [-1, 1]) b(0, y, (s * p) / 2, l, h * 0.22, 0.012), b((s * l) / 2, y, 0, 0.012, h * 0.22, p);
    }
    for (let i = 0; i < 5; i++) b(0, 0.012, (i - 2) * (p / 5), l, 0.012, p / 6.5);
    for (const x of [-1, 1]) for (const z of [-1, 1]) b((x * (l - 0.03)) / 2, h / 2 + 0.02, (z * (p - 0.03)) / 2, 0.03, h + 0.05, 0.03);
    return mergeGeometries(t);
  }, [l, h, p]);
  return (
    <group {...props}>
      <mesh geometry={g} material={matBois('clair')} castShadow receiveShadow />
    </group>
  );
}

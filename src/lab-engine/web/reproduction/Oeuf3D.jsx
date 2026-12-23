'use client';
// Développement du poulet : deux œufs sur leur lampe à mirer, une couveuse derrière. Trois regards :
// la coquille, le mirage (lumière à travers l'œuf), l'intérieur par une fenêtre ouverte. L'œuf 2
// n'a pas été fécondé.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { COUVAISON, JOUR_ARRET, couveuseBonne, mirageLisible, structuresVisibles } from '@/lab-engine/models/reproduction/modele';
import { VoileSombre } from '../anatomie/pieces';
import { useDouce } from '../nutrition/Effets3D';
import { peindre } from '../respiration/flux3d';
import { Etiquette, Interactif, Laboratoire, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { useAfficheur } from '../svt3d/ferme';
import { useVerre } from '../svt3d/verrerie';
import { Jeune } from './betes';
import { membrane } from './gametes3d';
import { Doux, Legendes } from './outils3d';

// 1 unité = 5 cm : œuf de 57 × 43 mm.
const A = 0.57;
const B = 0.43;
const HAUT = 0.835;
const bande = (t, x) => {
  if (x <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return t[i - 1][1] + ((t[i][1] - t[i - 1][1]) * (x - t[i - 1][0])) / (t[i][0] - t[i - 1][0]);
  return t[t.length - 1][1];
};
/** Bord de la chambre à air (−1 petit bout, 1 gros bout) : elle grandit pendant la couvaison. */
const bordChambre = (j) => bande([[0, 0.84], [7, 0.72], [14, 0.6], [20, 0.46]], j);

/** Œuf couché, gros bout vers +x. `garder(x, y, z)` : facettes conservées ; `max` : coupe droite. */
function geoOeuf({ k = 1, max = 1, garder = null, seg = 96 }) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  g.rotateZ(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = Math.min(p.getX(i), max);
    const ouvert = p.getX(i) > max ? Math.sqrt(Math.max(0, 1 - u * u)) / Math.max(1e-4, Math.sqrt(Math.max(1e-8, 1 - p.getX(i) ** 2))) : 1;
    const plat = p.getX(i) > max ? (1 - p.getX(i)) / (1 - max) : 1;
    const e = B * (1 + 0.12 * u) * k * Math.min(ouvert, 40) * (p.getX(i) > max ? plat : 1);
    p.setXYZ(i, u * A * k, p.getY(i) * e, p.getZ(i) * e);
  }
  if (garder) {
    const t = [];
    const { array } = g.index;
    for (let i = 0; i < array.length; i += 3) {
      const [a, b, c] = [array[i], array[i + 1], array[i + 2]];
      if (garder((p.getX(a) + p.getX(b) + p.getX(c)) / 3, (p.getY(a) + p.getY(b) + p.getY(c)) / 3, (p.getZ(a) + p.getZ(b) + p.getZ(c)) / 3)) t.push(a, b, c);
    }
    g.setIndex(t);
  }
  g.computeVertexNormals();
  return g;
}
const casse = (x, y, z) => fbm3(x * 9 + 4, y * 9, z * 9) * 0.22;
const horsFenetre = (x, y, z) => z < 0 || ((x - 0.035) / 0.5) ** 2 + ((y - 0.01) / 0.335) ** 2 > 0.92 + casse(x, y, z);
const teinteCoquille = (x, y, z) => {
  const t = fbm3(x * 26, y * 26, z * 26);
  return new THREE.Color('#dba874').lerp(new THREE.Color('#b57c48'), t * 0.8).multiplyScalar(0.94 + 0.12 * fbm3(x * 90, y * 90, z * 90));
};
const matCoquille = () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, sheen: 0.2, side: THREE.DoubleSide });

// ——— Mirage : l'image de la lumière à travers l'œuf ———————————————————————————————————————————————
/** Vaisseaux dessinés depuis l'embryon : troncs qui se divisent. */
function ramifier(x, r, p, a, l, e, n) {
  let [u, v] = p;
  let an = a;
  x.lineWidth = e;
  x.beginPath();
  x.moveTo(u, v);
  const pas = Math.max(3, Math.round(l / 9));
  for (let i = 0; i < pas; i++) {
    an += (r() - 0.5) * 0.5;
    u += Math.cos(an) * 9;
    v += Math.sin(an) * 9 * 0.86;
    x.lineTo(u, v);
    if (n > 0 && i > 0 && r() < 0.3) {
      const garde = [u, v, an];
      x.stroke();
      ramifier(x, r, [u, v], an + (r() < 0.5 ? 1 : -1) * (0.5 + r() * 0.5), l * 0.52, e * 0.62, n - 1);
      [u, v, an] = garde;
      x.lineWidth = e;
      x.beginPath();
      x.moveTo(u, v);
    }
  }
  x.stroke();
}
function dessinerMirage(x, L, H, j, vivant, feconde) {
  const X = (u) => ((u + 1) / 2) * L;
  const g = x.createRadialGradient(L * 0.46, H * 0.92, 10, L * 0.46, H * 0.55, L * 0.62);
  g.addColorStop(0, '#fff0b8');
  g.addColorStop(0.35, '#ffbf55');
  g.addColorStop(0.72, '#ee7c1e');
  g.addColorStop(1, '#a63c0a');
  x.fillStyle = g;
  x.fillRect(0, 0, L, H);
  const uc = X(bordChambre(vivant || !feconde ? j : j));
  // Jaune : une ombre ronde et floue.
  const ombre = (cx, cy, r, c, a) => {
    const o = x.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
    const rgb = new THREE.Color(c);
    const s = (q) => `rgba(${[rgb.r, rgb.g, rgb.b].map((v) => Math.round(255 * v ** (1 / 2.2))).join()},${q})`;
    o.addColorStop(0, s(a));
    o.addColorStop(0.75, s(a * 0.7));
    o.addColorStop(1, s(0));
    x.fillStyle = o;
    x.beginPath();
    x.arc(cx, cy, r, 0, 7);
    x.fill();
  };
  ombre(L * 0.45, H * 0.45, H * 0.44, '#d4530a', 0.5);
  const jj = feconde ? (vivant ? j : Math.min(j, JOUR_ARRET)) : 0;
  if (jj >= 3) {
    const r = alea(11);
    const force = Math.min(1, (jj - 2) / 5);
    const c = [L * 0.45, H * 0.4];
    x.strokeStyle = vivant ? `rgba(120,14,8,${0.55 + 0.35 * force})` : 'rgba(110,50,30,0.35)';
    x.lineCap = 'round';
    const n = jj < 5 ? 5 : 9;
    for (let i = 0; i < n; i++) ramifier(x, r, c, (i / n) * 6.283 + r() * 0.4, H * (0.16 + 0.42 * force), 2.2 + 3.4 * force, 2);
    const t = H * bande([[3, 0.018], [5, 0.04], [8, 0.085], [12, 0.17], [16, 0.3], [20, 0.4]], jj);
    ombre(c[0] + t * 0.2, c[1] + t * 0.3, t * 1.7, '#3a0503', 0.95);
    if (jj < 11) {
      x.fillStyle = 'rgba(20,2,2,0.95)';
      x.beginPath();
      x.arc(c[0] - t * 0.5, c[1] - t * 0.1, Math.max(3, t * 0.42), 0, 7);
      x.fill();
    }
    // À partir du 10e jour, l'embryon occupe peu à peu tout l'œuf : il fait de l'ombre.
    const plein = Math.max(0, Math.min(1, (jj - 9) / 7));
    if (plein) {
      x.fillStyle = `rgba(38,6,3,${plein * 0.95})`;
      x.fillRect(0, 0, uc, H);
    }
  }
  // Chambre à air : claire, bord net.
  const ch = x.createLinearGradient(uc, 0, L, 0);
  ch.addColorStop(0, '#ffe7a6');
  ch.addColorStop(1, '#ffb347');
  x.fillStyle = ch;
  x.beginPath();
  x.moveTo(uc + 14, 0);
  x.quadraticCurveTo(uc - 14, H / 2, uc + 14, H);
  x.lineTo(L, H);
  x.lineTo(L, 0);
  x.fill();
  x.strokeStyle = 'rgba(120,40,5,0.6)';
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(uc + 14, 0);
  x.quadraticCurveTo(uc - 14, H / 2, uc + 14, H);
  x.stroke();
}
function useMirage(j, vivant, feconde) {
  const m = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 484;
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({ map, toneMapped: false });
    mat.onBeforeCompile = (s) => {
      s.uniforms.uT = TEMPS;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vNo; varying vec3 vVi;').replace('#include <project_vertex>', '#include <project_vertex>\nvNo = normalize(normalMatrix * normal); vVi = -mvPosition.xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vNo; varying vec3 vVi; uniform float uT;').replace('#include <opaque_fragment>', 'float bM = abs(dot(normalize(vNo), normalize(vVi)));\noutgoingLight *= 0.36 + 0.7 * smoothstep(0.0, 0.75, bM);\noutgoingLight *= 0.985 + 0.015 * sin(uT * 5.0);\n#include <opaque_fragment>');
    };
    mat.customProgramCacheKey = () => 'mirage';
    return { c, map, mat };
  }, []);
  useEffect(() => {
    dessinerMirage(m.c.getContext('2d'), m.c.width, m.c.height, j, vivant, feconde);
    m.map.needsUpdate = true;
  }, [m, j, vivant, feconde]);
  useEffect(() => () => (m.map.dispose(), m.mat.dispose()), [m]);
  return m.mat;
}

// ——— Vaisseaux du jaune ————————————————————————————————————————————————————————————————————————————
const D0 = new THREE.Vector3(0.02, 0.36, 0.93).normalize();
const uPortee = { value: 0 };
let resPartage = null;
/** Arbre de vaisseaux posé sur une sphère de rayon 1, autour de D0 ; se découvre avec `uPortee`. */
function reseau() {
  if (resPartage) return resPartage;
  const r = alea(5);
  const gs = [];
  const branche = (p, dir, l, e, n) => {
    const pts = [p.clone()];
    const d = dir.clone();
    const pas = Math.max(4, Math.round(l / 0.07));
    for (let i = 0; i < pas; i++) {
      const q = pts[pts.length - 1];
      d.applyAxisAngle(q, (r() - 0.5) * 0.45);
      const s = q.clone().addScaledVector(d, 0.07).normalize();
      d.addScaledVector(s, -d.dot(s)).normalize();
      pts.push(s);
      if (n > 0 && i > 0 && i < pas - 1 && r() < 0.42) branche(s, d.clone().applyAxisAngle(s, (r() < 0.5 ? 1 : -1) * (0.55 + r() * 0.5)), l * 0.55, e * 0.6, n - 1);
    }
    gs.push(tube(pts.map((q) => q.toArray()), e, e * 0.45, 5, pas * 2));
  };
  const u = new THREE.Vector3(1, 0, 0).cross(D0).normalize();
  for (let i = 0; i < 8; i++) {
    const d = u.clone().applyAxisAngle(D0, (i / 8) * Math.PI * 2 + (r() - 0.5) * 0.3);
    branche(D0.clone().addScaledVector(d, 0.05).normalize(), d, 1.5, 0.021, 2);
  }
  const g = mergeSimple(gs);
  const v = new THREE.Vector3();
  const p = g.attributes.position;
  const a = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) a[i] = v.fromBufferAttribute(p, i).angleTo(D0);
  g.setAttribute('aD', new THREE.BufferAttribute(a, 1));
  resPartage = g;
  return g;
}
function matSang() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#a3150f', roughness: 0.3, clearcoat: 0.8, emissive: '#5a0503', emissiveIntensity: 0.4 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uPortee = uPortee;
    s.uniforms.uT = TEMPS;
    s.vertexShader = `attribute float aD; varying float vD; uniform float uT;\n${s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvD = aD;\ntransformed += normal * 0.0035 * max(0.0, sin(uT * 14.0 - aD * 7.0));')}`;
    s.fragmentShader = `uniform float uPortee; varying float vD;\n${s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vD > uPortee) discard;')}`;
  };
  m.customProgramCacheKey = () => 'vaisseaux-jaune';
  return m;
}
const TAILLE_EMBRYON = [[2, 5.5], [3, 7.5], [4, 9], [5, 11.5], [6, 14], [7, 16.5], [8, 19]];

/** Ce qu'on voit par la fenêtre : blanc, jaune, chalazes, vaisseaux, embryon, chambre à air. */
function Interieur({ j, vivant, feconde }) {
  const jj = feconde ? (vivant ? j : Math.min(j, JOUR_ARRET)) : 0;
  const doux = useDouce(jj);
  const uc = useDouce(bordChambre(j));
  const m = useMemo(
    () => ({
      blanc: membrane('#f6ecc8', { force: 0.34, fond: 0.1 }),
      jaune: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06, emissive: '#7a3300', emissiveIntensity: 0.2 }),
      amnios: membrane('#dfeaf5', { force: 0.62, fond: 0.04 }),
      sang: matSang(),
      disque: new THREE.MeshPhysicalMaterial({ color: '#fff3d8', roughness: 0.35, clearcoat: 0.8 }),
      peau: new THREE.MeshPhysicalMaterial({ color: '#f7efe2', roughness: 0.5, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }),
      chalaze: new THREE.MeshPhysicalMaterial({ color: '#fbf6ea', roughness: 0.4, clearcoat: 0.7, transparent: true, opacity: 0.85 }),
      fond: new THREE.MeshStandardMaterial({ color: '#f2e2cc', roughness: 0.8, side: THREE.BackSide }),
    }),
    [],
  );
  useEffect(() => () => Object.values(m).forEach((x) => x.dispose()), [m]);
  const g = useMemo(() => ({ jaune: peindre(new THREE.SphereGeometry(1, 64, 44), (x, y, z) => new THREE.Color('#f3a51f').lerp(new THREE.Color('#e27f10'), fbm3(x * 2.4, y * 2.4, z * 2.4) * 0.8)), fond: geoOeuf({ k: 0.972 }) }), []);
  const blanc = useMemo(() => geoOeuf({ k: 0.955, max: uc / 0.955, seg: 56 }), [uc]);
  const chal = useMemo(() => mergeSimple([1, -1].map((s) => tube(Array.from({ length: 22 }, (_, i) => [s * (0.3 + i * 0.0085), Math.cos(i * 1.15) * 0.012 - 0.02, 0.1 + Math.sin(i * 1.15) * 0.012]), 0.014, 0.006, 7, 60))), []);
  useEffect(() => () => blanc.dispose(), [blanc]);
  useFrame(() => {
    if (!feconde) return;
    uPortee.value = vivant ? bande([[1.9, 0], [3, 0.42], [5, 0.85], [8, 1.5], [12, 2.2]], doux) : 0.4;
  });
  const rj = 0.325 * bande([[0, 1], [5, 1.06], [10, 1], [14, 0.82], [18, 0.55], [20.5, 0.18]], doux);
  const pj = [bande([[0, -0.045], [9, -0.045], [14, -0.16], [20, -0.18]], doux), bande([[0, 0.0], [9, -0.015], [14, -0.16], [20, -0.19]], doux), bande([[0, 0], [9, -0.03], [14, 0.06], [20, 0.12]], doux)];
  const L = bande(TAILLE_EMBRYON, doux);
  const sEmb = (L / 9) * 20;
  const stade = jj < 2 ? 'disque' : jj < 8 ? 'embryon' : jj < 14 ? 'moyen' : 'replie';
  const surJaune = [pj[0] + D0.x * (rj + 0.03), pj[1] + D0.y * (rj + 0.02), pj[2] + D0.z * (rj + 0.035)];
  const lisseBlanc = bande([[0, 1], [9, 0.8], [14, 0]], doux);
  return (
    <>
      <mesh geometry={g.fond} material={m.fond} receiveShadow />
      <pointLight position={[-0.1, 0.5, 1.1]} intensity={0.9} distance={2.4} color="#fff4e2" />
      <mesh position={[uc * A, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[B * Math.sqrt(1 - uc * uc) * (1 + 0.12 * uc) * 0.96, B * Math.sqrt(1 - uc * uc) * (1 + 0.12 * uc) * 0.96, 0.05]} material={m.peau} renderOrder={4}>
        <sphereGeometry args={[1, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      </mesh>
      {lisseBlanc > 0.05 && <mesh geometry={blanc} material={m.blanc} renderOrder={5} />}
      {jj < 6 && <mesh geometry={chal} material={m.chalaze} renderOrder={2} position={[pj[0] + 0.02, 0, 0]} />}
      {rj > 0.07 && (
        <group position={pj} scale={rj}>
          <mesh geometry={g.jaune} material={m.jaune} castShadow receiveShadow scale={[1.04, 1, 1]} />
          {jj >= 2 && jj < 14 && <mesh geometry={reseau()} material={m.sang} scale={[1.053, 1.014, 1.014]} />}
        </group>
      )}
      {stade === 'disque' && (
        <mesh material={m.disque} position={[pj[0] + D0.x * rj, pj[1] + D0.y * rj, pj[2] + D0.z * rj]} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), D0)} scale={[0.045 + 0.03 * doux, 0.045 + 0.03 * doux, 0.012]}>
          <sphereGeometry args={[1, 32, 20]} />
        </mesh>
      )}
      {stade === 'embryon' && (
        <group position={surJaune}>
          <Jeune nom="embryon" scale={sEmb} rotation={[-0.25, 0.1, 0.15]} teinte={vivant ? null : '#b9a79b'} vif={vivant ? 1 : 0} />
          {jj >= 4 && (
            <mesh material={m.amnios} scale={sEmb * 0.0062} renderOrder={6}>
              <sphereGeometry args={[1, 40, 28]} />
            </mesh>
          )}
        </group>
      )}
      {stade === 'moyen' && (
        <group position={[-0.02, 0.06, bande([[8, 0.33], [14, 0.2]], doux)]}>
          <Jeune nom="embryon-poulet" scale={20 * bande([[8, 0.78], [10, 0.95], [12, 1.08], [14, 1.18]], doux)} teinte={jj > 11 ? '#fff3cf' : null} />
          <mesh material={m.amnios} scale={0.0176 * 20 * bande([[8, 0.8], [10, 1.02], [12, 1.12], [14, 1.15]], doux)} renderOrder={6}>
            <sphereGeometry args={[1, 40, 28]} />
          </mesh>
        </group>
      )}
      {stade === 'replie' && <Jeune nom="poussin-replie" position={[bande([[14, -0.11], [20, -0.06]], doux), 0.03, 0.02]} scale={20 * bande([[14, 0.74], [17, 0.86], [20, 0.95]], doux)} vif={jj >= 19 ? 3 : 1.4} />}
    </>
  );
}

// ——— Lampe à mirer, couveuse ———————————————————————————————————————————————————————————————————————
function Lampe({ allumee }) {
  return (
    <group>
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.3, 0.34, 48]} />
        <meshStandardMaterial color="#23272e" roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.375, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.215, 0.036, 16, 48]} />
        <meshStandardMaterial color="#111316" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.352, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.02, 36]} />
        <meshStandardMaterial color="#fff6dd" emissive="#ffe2a0" emissiveIntensity={allumee ? 3 : 0} roughness={0.4} />
      </mesh>
      {allumee && <pointLight position={[0, 0.42, 0.5]} intensity={0.35} distance={1.6} color="#ffb861" />}
    </group>
  );
}
function Couveuse({ temperature, ...props }) {
  const ecran = useAfficheur(`${temperature.toFixed(1).replace('.', ',')} °C`, { couleur: couveuseBonne(temperature) ? '#7dff9a' : '#ff9d5c' });
  const verre = useVerre({ opacite: 0.1, bord: 0.6 });
  const oeufs = useMemo(() => geoOeuf({ k: 0.62, seg: 28 }), []);
  return (
    <group {...props}>
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.48, 1.35]} />
        <meshStandardMaterial color="#eceff2" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2.56, 0.06, 1.41]} />
        <meshStandardMaterial color="#2f6fb5" roughness={0.45} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} geometry={oeufs} position={[-0.95 + (i % 6) * 0.38, 0.74, i < 6 ? 0.3 : -0.25]} rotation={[0, 0, 1.2]} castShadow>
          <meshStandardMaterial color={['#d6a572', '#c08a56', '#e2bd92'][i % 3]} roughness={0.65} />
        </mesh>
      ))}
      <mesh position={[0, 0.53, 0]} material={verre} scale={[1.22, 0.78, 0.66]} renderOrder={5}>
        <sphereGeometry args={[1, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <mesh position={[0, 0.25, 0.685]}>
        <planeGeometry args={[0.62, 0.23]} />
        <meshBasicMaterial map={ecran} toneMapped={false} />
      </mesh>
    </group>
  );
}

const PLACES = { 1: [-0.68, HAUT, 0], 2: [0.7, HAUT, 0] };
const LIEUX = { coquille: [-0.38, 0.27, 0.12], chambre: [0.5, 0.06, 0.1], blanc: [-0.46, -0.06, 0.1], jaune: [-0.24, -0.13, 0.27], vaisseaux: [0.16, 0.18, 0.28], embryon: [0.0, 0.1, 0.38] };
const LIEUX_TARD = { ...LIEUX, jaune: [-0.18, -0.24, 0.24], embryon: [0.02, 0.08, 0.24], vaisseaux: [-0.3, -0.2, 0.2] };

function Oeuf({ n, r, coquilles }) {
  const j = r.jours.poule;
  const feconde = n === 1;
  const vivant = couveuseBonne(r.temperature) || j <= JOUR_ARRET;
  const mirage = useMirage(j, vivant, feconde);
  const { vue } = r;
  const beche = feconde && vivant && j === COUVAISON - 1;
  return (
    <>
      {vue === 'mirage' ? <mesh geometry={coquilles.entiere} material={mirage} /> : <mesh geometry={vue === 'dedans' ? coquilles.ouverte : coquilles.entiere} material={coquilles.mat} castShadow receiveShadow />}
      {vue === 'dedans' && <Interieur j={j} vivant={vivant} feconde={feconde} />}
      {beche && vue === 'dehors' && (
        <group position={[0.32, 0.17, 0.352]} rotation={[-0.42, 0.5, 0]}>
          <mesh>
            <circleGeometry args={[0.05, 7]} />
            <meshStandardMaterial color="#3a1d12" roughness={0.9} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[Math.cos(i * 1.26) * 0.062, Math.sin(i * 1.26) * 0.062, 0.012]} rotation={[0.5 * Math.sin(i), 0.5, i]} castShadow>
              <circleGeometry args={[0.03, 4]} />
              <meshStandardMaterial color="#e6caa2" side={THREE.DoubleSide} roughness={0.7} />
            </mesh>
          ))}
        </group>
      )}
    </>
  );
}

export const cadrageOeuf = (aspect) => {
  const etroit = aspect < 0.95;
  const d = etroit ? 4.4 / aspect : 4.3 * Math.max(1, 1.12 / aspect);
  const cible = [etroit ? 0.06 : 0, 0.92 - d * (etroit ? 0.118 : 0.07), 0];
  return { position: [cible[0], cible[1] + d * 0.24, d * 0.97], cible };
};
export const LIMITES_OEUF = { min: 0.9, max: 9, polaire: 1.5 };

export default function Oeuf3D({ r, actions, choisi, calque }) {
  const j = r.jours.poule;
  const bon = couveuseBonne(r.temperature);
  const eclos = bon && j >= COUVAISON;
  const repere = useRef();
  const poussin = useRef();
  const { anime } = useAmbiance();
  // Mirage : la salle est plongée dans le noir.
  const sombre = r.vue === 'mirage' && !eclos;
  const { gl, size } = useThree();
  useFrame((_, dt) => {
    const c = sombre ? 0.1 : 1;
    gl.toneMappingExposure += (c - gl.toneMappingExposure) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 5) : 1);
  });
  const coquilles = useMemo(() => {
    const t = (g) => peindre(g, teinteCoquille);
    const scie = (x, y, z) => 0.1 + 0.05 * Math.sin(Math.atan2(z, y) * 9) + casse(x, y, z) * 0.35;
    return { entiere: uvPlan(t(geoOeuf({}))), ouverte: t(geoOeuf({ garder: horsFenetre, seg: 150 })), petite: t(geoOeuf({ garder: (x, y, z) => x < scie(x, y, z), seg: 120 })), grosse: t(geoOeuf({ garder: (x, y, z) => x > scie(x, y, z) + 0.03, seg: 120 })), mat: matCoquille() };
  }, []);
  useEffect(() => () => Object.values(coquilles).forEach((x) => x.dispose()), [coquilles]);
  useFrame(() => {
    if (poussin.current && anime) {
      const t = TEMPS.value;
      poussin.current.position.y = 0.02 * Math.max(0, Math.sin(t * 5)) * (Math.sin(t * 0.5) > 0.4 ? 1 : 0);
      poussin.current.rotation.y = -0.35 + 0.18 * Math.sin(t * 0.4);
    }
  });
  // Sur téléphone, trois légendes à la fois : la choisie, puis celles qui n'ont pas été touchées.
  const serre = size.width < 600;
  const ids = useMemo(() => {
    const l = eclos ? [] : structuresVisibles(r);
    if (!serre) return l;
    const rang = (id) => (id === choisi ? 0 : r.structures.includes(`poule:${id}`) ? 2 : 1);
    return [...l].sort((a, b) => rang(a) - rang(b)).slice(0, 3);
  }, [r, eclos, serre, choisi]);
  const lisible = mirageLisible(r);
  const nom = (n) => (r.designe === 2 && n === 2 ? 'Œuf 2 : non fécondé' : `Œuf ${n}`);
  return (
    <>
      <Laboratoire table={[8, 5]} moderne plateau="verre" soleil={[-0.35, 0.8, 0.55]} etendueOmbres={3.2} />
      <Couveuse temperature={r.temperature} position={[0.05, 0, -2.35]} />
      <VoileSombre force={sombre ? 0.95 : 0} position={[0, 1, 0]} rayon={3} />
      {[1, 2].map((n) =>
        n === 1 && eclos ? null : (
          <group key={n} position={PLACES[n]}>
            <Interactif rayon={0.1} halo={false} desactive={!lisible || r.designe === 2} onSelect={() => actions.designer(n)}>
              <group ref={n === 1 ? repere : undefined}>
                <Oeuf n={n} r={r} coquilles={coquilles} />
              </group>
            </Interactif>
            <Etiquette position={[0, 0.62, 0]} variante={`cu-tag${r.designe === 2 && n === 2 ? ' cu-tag--choisi' : ''}`}>
              {nom(n)}
            </Etiquette>
          </group>
        ),
      )}
      {[1, 2].map((n) => (
        <group key={`l${n}`} position={[PLACES[n][0], 0, 0]} visible={!(n === 1 && eclos)}>
          <Lampe allumee={r.vue === 'mirage'} />
        </group>
      ))}
      {eclos && (
        <>
          <Doux position={[-0.72, 0, 0.1]} taille={1}>
            <group ref={poussin}>
              <Jeune nom="poussin" scale={17} vif={1.4} />
            </group>
          </Doux>
          <mesh geometry={coquilles.petite} material={coquilles.mat} position={[-1.35, 0.36, 0.55]} rotation={[0.5, 0.5, 0.35]} castShadow receiveShadow />
          <mesh geometry={coquilles.grosse} material={coquilles.mat} position={[-0.32, 0.37, 0.72]} rotation={[0.2, 2.6, -0.5]} castShadow receiveShadow />
          <Etiquette position={[-0.6, 1.78, 0]} variante="cu-tag">
            Poussin éclos
          </Etiquette>
        </>
      )}
      <Legendes calque={calque} repere={repere} lieux={j >= 13 ? LIEUX_TARD : LIEUX} ids={ids} choisi={choisi} />
    </>
  );
}
/** Projection de l'image du mirage sur l'œuf, vue de face. */
function uvPlan(g) {
  const p = g.attributes.position;
  const u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) / A + 1) / 2, (p.getY(i) / (B * 1.03) + 1) / 2);
  return g;
}

'use client';
// Véhicules de Dakar, à l'échelle 1 (mètres), avant tourné vers +x : le car rapide peint à la main.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { fondre } from './village';

const cache = new Map();
const unique = (cle, faire) => {
  if (!cache.has(cle)) cache.set(cle, faire());
  return cache.get(cle);
};
const bx = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cy = (a, b, h, n = 24) => new THREE.CylinderGeometry(a, b, h, n);

/** Carrosserie : profil vu de côté, extrudé sur la largeur, arêtes adoucies. */
function coque(points, largeur, arrondi = 0.05) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))), { depth: largeur - 2 * arrondi, bevelEnabled: true, bevelThickness: arrondi, bevelSize: arrondi, bevelSegments: 4 });
  return g.translate(0, 0, -(largeur - 2 * arrondi) / 2);
}

export const peinture = () => unique('peinture', () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.25 }));
export const vitres = () => unique('vitres', () => new THREE.MeshPhysicalMaterial({ color: '#24333f', roughness: 0.08, metalness: 0.1, clearcoat: 1 }));
const chrome = () => unique('chrome', () => new THREE.MeshStandardMaterial({ color: '#c9ced3', roughness: 0.25, metalness: 0.9 }));

const roueGeo = () =>
  unique('roue', () => {
    const p = [[new THREE.TorusGeometry(0.29, 0.105, 14, 32), '#1b1b1d', [0, 0, 0], [0, 0, 0], [1, 1, 1.15]], [cy(0.22, 0.22, 0.14), '#d9dbd6', [0, 0, 0], [Math.PI / 2, 0, 0]], [cy(0.08, 0.08, 0.2, 16), '#7d8288', [0, 0, 0], [Math.PI / 2, 0, 0]]];
    for (let k = 0; k < 6; k++) p.push([cy(0.018, 0.018, 0.17, 8), '#5a5f64', [Math.cos((k * Math.PI) / 3) * 0.14, Math.sin((k * Math.PI) / 3) * 0.14, 0], [Math.PI / 2, 0, 0]]);
    return fondre(p);
  });
/** Roue de 80 cm ; tourne quand `avance` (ref, mètres parcourus) change. */
export function Roue({ avance, rayon = 0.395, ...props }) {
  const ref = useRef();
  const mat = unique('mat-roue', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }));
  useAnime(() => {
    if (ref.current && avance) ref.current.rotation.z = -avance.current / rayon;
  });
  return (
    <group {...props} scale={rayon / 0.395}>
      <mesh ref={ref} geometry={roueGeo()} material={mat} castShadow />
    </group>
  );
}

/** Décor peint sur le flanc : filets, losanges, étoiles et soleils, comme sur les vrais cars. */
function flanc(couleurs, nom) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const x = c.getContext('2d');
  const [haut, bas] = couleurs;
  x.fillStyle = bas;
  x.fillRect(0, 0, 1024, 256);
  x.fillStyle = haut;
  x.fillRect(0, 0, 1024, 70);
  x.fillStyle = '#f7f4ea';
  x.fillRect(0, 66, 1024, 12);
  x.fillStyle = '#c8372d';
  x.fillRect(0, 78, 1024, 7);
  // Vagues et feuillages.
  x.lineWidth = 7;
  for (const [y, coul] of [[214, haut], [230, '#f7f4ea']]) {
    x.strokeStyle = coul;
    x.beginPath();
    for (let i = 0; i <= 1024; i += 8) x[i ? 'lineTo' : 'moveTo'](i, y + Math.sin(i / 26) * 8);
    x.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const cx = 60 + i * 113;
    if (i === 4) continue;
    x.save();
    x.translate(cx, 146);
    if (i % 2) {
      for (let k = 0; k < 12; k++) {
        x.rotate(Math.PI / 6);
        x.fillStyle = k % 2 ? '#f7f4ea' : haut;
        x.beginPath();
        x.moveTo(0, -8);
        x.lineTo(38, 0);
        x.lineTo(0, 8);
        x.fill();
      }
      x.fillStyle = '#c8372d';
      x.beginPath();
      x.arc(0, 0, 14, 0, 7);
      x.fill();
    } else {
      x.fillStyle = '#c8372d';
      x.rotate(Math.PI / 4);
      x.fillRect(-26, -26, 52, 52);
      x.fillStyle = '#f7f4ea';
      x.fillRect(-18, -18, 36, 36);
      x.fillStyle = '#2f8a4f';
      x.fillRect(-10, -10, 20, 20);
    }
    x.restore();
  }
  x.fillStyle = '#f7f4ea';
  x.beginPath();
  x.arc(512, 146, 50, 0, 7);
  x.fill();
  x.fillStyle = '#c8372d';
  x.font = '900 74px system-ui, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(nom, 512, 151);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const TEINTES = { A: ['#f3bd27', '#1f5fae'], B: ['#f7f4ea', '#1c8a5a'] };
/** Car rapide de 6 m. `ligne` : A (jaune et bleu) ou B (blanc et vert) ; `avance` : ref en mètres. */
export function CarRapide({ ligne = 'A', avance, children, ...props }) {
  const [haut, bas] = TEINTES[ligne] ?? TEINTES.A;
  const geo = unique(`car-${ligne}`, () => {
    const caisse = coque([[-2.95, 0.55], [2.05, 0.55], [2.05, 1.5], [1.75, 2.42], [-2.95, 2.42]], 2.0, 0.06);
    const p = [
      [caisse, haut],
      [coque([[1.9, 0.55], [2.95, 0.55], [2.98, 1.1], [2.75, 1.36], [1.95, 1.46]], 1.72, 0.07), bas],
      [bx(5.2, 0.14, 1.7), '#2a2c30', [-0.4, 0.5, 0]],
      [bx(5.0, 0.08, 1.9), '#f4f1e6', [-0.55, 2.5, 0]],
      [bx(0.14, 0.18, 1.95), '#d9dbd6', [3.1, 0.55, 0]],
      [bx(0.14, 0.18, 1.9), '#d9dbd6', [-3.05, 0.55, 0]],
      [bx(0.5, 0.05, 1.5), '#8c9196', [-3.2, 0.42, 0]],
      // Feux arrière.
      [bx(0.04, 0.22, 0.14), '#c8372d', [-3.03, 0.95, 0.85]],
      [bx(0.04, 0.22, 0.14), '#c8372d', [-3.03, 0.95, -0.85]],
    ];
    // Ailes au-dessus des roues.
    for (const x of [2.1, -1.75]) for (const z of [0.93, -0.93]) p.push([new THREE.TorusGeometry(0.5, 0.075, 10, 20, Math.PI), bas, [x, 0.42, z]]);
    // Galerie de toit et bagages.
    for (const z of [0.85, -0.85]) p.push([bx(3.6, 0.04, 0.04), '#5a5f64', [-0.8, 2.78, z]]);
    for (let i = 0; i < 5; i++) p.push([bx(0.035, 0.26, 0.035), '#5a5f64', [-2.55 + i * 0.88, 2.66, 0.85]], [bx(0.035, 0.26, 0.035), '#5a5f64', [-2.55 + i * 0.88, 2.66, -0.85]]);
    p.push([bx(0.9, 0.34, 0.7), ligne === 'A' ? '#8c4a2f' : '#3b5b8c', [-1.6, 2.72, 0.2]], [new THREE.SphereGeometry(0.36, 20, 14), '#d8c9a4', [-0.6, 2.8, -0.2], [0, 0, 0], [1.3, 0.75, 1]], [cy(0.3, 0.24, 0.3), '#c0392b', [0.25, 2.7, 0.3]]);
    return fondre(p);
  });
  const verre = unique('car-vitres', () => {
    const p = [];
    for (const s of [1, -1]) {
      for (let i = 0; i < 5; i++) p.push([bx(0.72, 0.56, 0.02), '#fff', [-2.45 + i * 0.86, 1.98, s * 1.005]]);
      p.push([bx(0.6, 0.56, 0.02), '#fff', [1.6 - 0.14, 1.98, s * 1.005], [0, 0, 0]]);
    }
    // Pare-brise en deux glaces et lunette arrière.
    for (const z of [0.46, -0.46]) p.push([bx(0.02, 0.78, 0.84), '#fff', [1.955, 1.98, z], [0, 0, 0.315]]);
    p.push([bx(0.02, 0.55, 1.5), '#fff', [-3.015, 1.98, 0]]);
    return fondre(p);
  });
  const metal = unique('car-chrome', () => {
    const p = [[bx(0.03, 0.42, 0.95), '#fff', [2.985, 0.95, 0]]];
    for (const z of [0.66, -0.66]) p.push([new THREE.TorusGeometry(0.135, 0.025, 8, 24), '#fff', [3.03, 0.98, z], [0, Math.PI / 2, 0]]);
    for (const z of [1.13, -1.13]) p.push([bx(0.04, 0.3, 0.16), '#fff', [2.15, 1.75, z]], [cy(0.012, 0.012, 0.2, 6), '#fff', [2.08, 1.75, z * 0.95], [Math.PI / 2, 0, 0]]);
    return fondre(p);
  });
  const image = unique(`car-flanc-${ligne}`, () => new THREE.MeshPhysicalMaterial({ map: flanc([haut, bas], ligne), roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 }));
  const phare = unique('car-phare', () => new THREE.MeshPhysicalMaterial({ color: '#fff7dc', emissive: '#ffe9a8', emissiveIntensity: 0.35, roughness: 0.1, clearcoat: 1 }));
  return (
    <group {...props}>
      <mesh geometry={geo} material={peinture()} castShadow receiveShadow />
      <mesh geometry={verre} material={vitres()} />
      <mesh geometry={metal} material={chrome()} />
      {[1, -1].map((s) => (
        <mesh key={s} position={[-0.42, 1.1, s * 1.004]} rotation={[0, s > 0 ? 0 : Math.PI, 0]} material={image} receiveShadow>
          <planeGeometry args={[4.9, 1.05]} />
        </mesh>
      ))}
      {[0.66, -0.66].map((z) => (
        <mesh key={z} position={[3.02, 0.98, z]} rotation={[0, 0, -Math.PI / 2]} material={phare}>
          <cylinderGeometry args={[0.12, 0.12, 0.06, 24]} />
        </mesh>
      ))}
      {[2.1, -1.75].map((x) => [0.86, -0.86].map((z) => <Roue key={`${x}${z}`} avance={avance} position={[x, 0.395, z]} />))}
      {children}
    </group>
  );
}

/** Chaussée goudronnée le long de x, avec bande centrale et bas-côtés sableux. */
export function Chaussee({ longueur = 60, largeur = 7, centrale = true, ...props }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4c4d50', roughness: 0.95 }), []);
  return (
    <group {...props}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} material={mat} receiveShadow>
        <planeGeometry args={[longueur, largeur]} />
      </mesh>
      {centrale &&
        Array.from({ length: Math.floor(longueur / 3) }, (_, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-longueur / 2 + 1.5 + i * 3, 0.018, 0]} receiveShadow>
            <planeGeometry args={[1.5, 0.12]} />
            <meshStandardMaterial color="#e9e6da" roughness={0.9} />
          </mesh>
        ))}
    </group>
  );
}

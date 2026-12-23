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

// ——— Moto ————————————————————————————————————————————————————————————————————————————————————

const RM = 0.29;
const roueMoto = () =>
  unique('roue-moto', () => {
    const p = [
      [new THREE.TorusGeometry(RM - 0.035, 0.036, 12, 40), '#19191b'],
      [new THREE.TorusGeometry(RM - 0.072, 0.012, 8, 40), '#cfd4d8', [0, 0, 0], [0, 0, 0], [1, 1, 2]],
      [cy(0.045, 0.045, 0.1, 18), '#aab0b5', [0, 0, 0], [Math.PI / 2, 0, 0]],
      [cy(0.075, 0.075, 0.03, 20), '#8a9095', [0, 0, 0.03], [Math.PI / 2, 0, 0]],
    ];
    // Rayons croisés.
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2;
      p.push([cy(0.0022, 0.0022, RM - 0.11, 5), '#e2e6e9', [Math.cos(a) * 0.128, Math.sin(a) * 0.128, (k % 2 ? 1 : -1) * 0.018], [(k % 2 ? 1 : -1) * 0.1, 0, a - Math.PI / 2 + (k % 4 < 2 ? 0.22 : -0.22)]]);
    }
    return fondre(p);
  });
/** Tube courbe passant par des points. */
const tube = (points, r, n = 24) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((q) => new THREE.Vector3(...q))), n, r, 10);
/** Barre droite entre deux points. */
const barre = (a, b, r) => tube([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b], r, 2);
/** Garde-boue : portion de tore aplatie autour d'une roue. */
const gardeBoue = (debut, ouverture) => new THREE.TorusGeometry(RM + 0.035, 0.055, 8, 24, ouverture).rotateZ(debut).scale(1, 1, 1.05);

/**
 * Moto de livraison (petite cylindrée à cadre bas), 1,9 m, avant vers +x. `couleur` des carénages ;
 * `caisse` : lettre peinte sur le caisson, ou null ; `avance` : ref en mètres.
 */
export function Moto({ couleur = '#c0392b', caisse = null, avance, children, ...props }) {
  const geo = unique(`moto-${couleur}`, () =>
    fondre([
      // Tablier, carénage du cadre bas, garde-boue, flancs sous la selle.
      [coque([[0.3, 0.42], [0.4, 0.42], [0.47, 0.66], [0.42, 0.9], [0.33, 0.93], [0.29, 0.7]], 0.36, 0.03), couleur],
      [coque([[-0.12, 0.44], [0.32, 0.42], [0.36, 0.62], [0.1, 0.57], [-0.12, 0.66]], 0.16, 0.03), couleur],
      [coque([[-0.78, 0.68], [-0.42, 0.5], [-0.08, 0.5], [-0.05, 0.7], [-0.5, 0.74], [-0.82, 0.8]], 0.2, 0.035), couleur],
      [gardeBoue(0.5, 1.9), couleur, [0.62, RM, 0]],
      [gardeBoue(0.75, 1.7), '#2b2d31', [-0.6, RM, 0]],
      [coque([[0.3, 0.92], [0.46, 0.9], [0.44, 1.02], [0.32, 1.05]], 0.22, 0.04), couleur],
    ]),
  );
  const noir = unique('moto-noir', () => {
    const p = [
      // Selle biplace, poignées, moteur, repose-pieds, feu arrière, bavette.
      [coque([[-0.74, 0.8], [-0.02, 0.75], [0.02, 0.79], [-0.1, 0.83], [-0.4, 0.82], [-0.55, 0.88], [-0.76, 0.89]], 0.23, 0.045), '#17181a'],
      [cy(0.017, 0.017, 0.12, 12), '#17181a', [0.27, 1.05, 0.31], [Math.PI / 2, 0, 0]],
      [cy(0.017, 0.017, 0.12, 12), '#17181a', [0.27, 1.05, -0.31], [Math.PI / 2, 0, 0]],
      [bx(0.09, 0.022, 0.09), '#17181a', [0.02, 0.29, 0.25]],
      [bx(0.09, 0.022, 0.09), '#17181a', [0.02, 0.29, -0.25]],
      [bx(0.03, 0.07, 0.13), '#c8221c', [-0.85, 0.76, 0]],
      [bx(0.02, 0.13, 0.19), '#f2f3f0', [-0.88, 0.62, 0], [0, 0, 0.2]],
      [cy(0.012, 0.012, 0.1, 10), '#e8862a', [-0.84, 0.72, 0.11], [Math.PI / 2, 0, 0]],
      [cy(0.012, 0.012, 0.1, 10), '#e8862a', [-0.84, 0.72, -0.11], [Math.PI / 2, 0, 0]],
      // Rétroviseurs.
      [new THREE.SphereGeometry(0.055, 16, 10), '#17181a', [0.24, 1.24, 0.27], [0, 0, 0], [0.35, 0.7, 1]],
      [new THREE.SphereGeometry(0.055, 16, 10), '#17181a', [0.24, 1.24, -0.27], [0, 0, 0], [0.35, 0.7, 1]],
      [barre([0.27, 1.06, 0.2], [0.24, 1.22, 0.26], 0.006), '#17181a'],
      [barre([0.27, 1.06, -0.2], [0.24, 1.22, -0.26], 0.006), '#17181a'],
      // Carter de chaîne et porte-bagages.
      [coque([[-0.62, 0.23], [0.02, 0.27], [0.02, 0.35], [-0.62, 0.34]], 0.03, 0.008), '#33363b', [0, 0, 0.09]],
    ];
    return fondre(p);
  });
  const metal = unique('moto-metal', () => {
    const p = [
      // Bloc-moteur couché, ailettes, carters ronds.
      [bx(0.26, 0.17, 0.2), '#9aa0a5', [0.02, 0.34, 0]],
      [cy(0.085, 0.085, 0.26, 22), '#a9afb4', [0.03, 0.33, 0], [Math.PI / 2, 0, 0]],
      [cy(0.055, 0.055, 0.18, 18), '#7f858a', [0.22, 0.38, 0], [0, 0, -1.35]],
      ...Array.from({ length: 6 }, (_, i) => [cy(0.08, 0.08, 0.008, 18), '#c2c7cb', [0.17 + i * 0.025, 0.37 + i * 0.0055, 0], [0, 0, -1.35]]),
      // Fourche, guidon, amortisseurs, bras oscillant, béquille, échappement.
      ...[0.085, -0.085].flatMap((z) => [
        [barre([0.62, RM, z], [0.4, 0.88, z], 0.019), '#d5dade'],
        [barre([0.6, 0.34, z], [0.52, 0.56, z], 0.026), '#9aa0a5'],
        [barre([-0.6, RM, z * 1.1], [0.0, 0.33, z * 1.1], 0.018), '#6d7378'],
        [barre([-0.58, 0.32, z * 1.35], [-0.42, 0.62, z * 1.35], 0.012), '#d5dade'],
        ...Array.from({ length: 7 }, (_, i) => [new THREE.TorusGeometry(0.026, 0.006, 6, 14), '#e9ecee', [-0.555 + i * 0.019, 0.37 + i * 0.036, z * 1.35], [Math.PI / 2 - 0.4, 0.45, 0]]),
      ]),
      [tube([[0.27, 1.05, 0.35], [0.31, 1.04, 0.16], [0.36, 0.98, 0], [0.31, 1.04, -0.16], [0.27, 1.05, -0.35]], 0.012), '#d5dade'],
      [tube([[0.26, 0.34, -0.06], [0.24, 0.22, -0.12], [0.0, 0.2, -0.15], [-0.25, 0.24, -0.16]], 0.017), '#c9ced3'],
      [barre([-0.24, 0.24, -0.16], [-0.82, 0.36, -0.17], 0.04), '#c9ced3'],
      [barre([-0.1, 0.25, 0.12], [-0.2, 0.02, 0.24], 0.011), '#6d7378'],
      [barre([-0.02, 0.29, -0.27], [-0.02, 0.29, 0.27], 0.011), '#6d7378'],
      // Porte-bagages.
      ...[0.1, -0.1].map((z) => [barre([-0.5, 0.9, z], [-0.98, 0.93, z], 0.009), '#c9ced3']),
      [barre([-0.98, 0.93, 0.1], [-0.98, 0.93, -0.1], 0.009), '#c9ced3'],
      [new THREE.TorusGeometry(0.075, 0.012, 8, 28), '#d5dade', [0.475, 0.97, 0], [0, Math.PI / 2, 0]],
    ];
    return fondre(p);
  });
  const matMetal = unique('mat-moto-metal', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.82 }));
  const matRoue = unique('mat-roue-moto', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.25 }));
  const phare = unique('moto-phare', () => new THREE.MeshPhysicalMaterial({ color: '#fff9e6', emissive: '#ffe9a8', emissiveIntensity: 0.3, roughness: 0.08, clearcoat: 1 }));
  const lettre = useMemo(() => {
    if (!caisse) return null;
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = couleur;
    x.fillRect(0, 0, 256, 256);
    x.strokeStyle = '#ffffff';
    x.lineWidth = 8;
    x.strokeRect(14, 14, 228, 228);
    x.fillStyle = '#ffffff';
    x.font = '900 170px system-ui, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(caisse, 128, 140);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.45, clearcoat: 0.4 });
  }, [caisse, couleur]);
  const roues = useRef([]);
  useAnime(() => avance && roues.current.forEach((r) => r && (r.rotation.z = -avance.current / RM)));
  return (
    <group {...props}>
      <mesh geometry={geo} material={peinture()} castShadow receiveShadow />
      <mesh geometry={noir} material={unique('mat-moto-noir', () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, clearcoat: 0.25 }))} castShadow receiveShadow />
      <mesh geometry={metal} material={matMetal} castShadow receiveShadow />
      <mesh position={[0.47, 0.97, 0]} rotation={[0, 0, -Math.PI / 2]} material={phare}>
        <sphereGeometry args={[0.072, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      {[0.62, -0.6].map((x, i) => (
        <mesh key={x} ref={(r) => (roues.current[i] = r)} position={[x, RM, 0]} geometry={roueMoto()} material={matRoue} castShadow />
      ))}
      {lettre && (
        <mesh position={[-0.86, 1.16, 0]} material={lettre} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.42, 0.44]} />
        </mesh>
      )}
      {children}
    </group>
  );
}

// ——— Pirogue ————————————————————————————————————————————————————————————————————————————————

const texPirogue = () =>
  unique('tex-pirogue', () => {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 256;
    const x = c.getContext('2d');
    const bandes = [['#f7f4ea', 0, 34], ['#c8372d', 34, 22], ['#f3bd27', 56, 18], ['#1f6fae', 74, 92], ['#f7f4ea', 166, 12], ['#1c8a5a', 178, 78]];
    for (const [f, y, h] of bandes) {
      x.fillStyle = f;
      x.fillRect(0, y, 2048, h);
    }
    // Losanges, étoiles et triangles peints sur la bande bleue.
    for (let i = 0; i < 26; i++) {
      const cx = 40 + i * 79;
      x.fillStyle = ['#f3bd27', '#f7f4ea', '#c8372d'][i % 3];
      x.save();
      x.translate(cx, 120);
      if (i % 2) {
        x.rotate(Math.PI / 4);
        x.fillRect(-20, -20, 40, 40);
        x.fillStyle = '#1f6fae';
        x.fillRect(-9, -9, 18, 18);
      } else {
        x.beginPath();
        for (let k = 0; k < 10; k++) {
          const a = (k * Math.PI) / 5 - Math.PI / 2;
          const r = k % 2 ? 12 : 30;
          x.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        x.fill();
      }
      x.restore();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
const geoPirogue = () =>
  unique('geo-pirogue', () => {
    // Sections en U le long de la coque ; la proue et la poupe se relèvent.
    const [nx, na] = [48, 14];
    const [ext, int] = [[], []].map(() => ({ p: [], u: [], i: [] }));
    for (const [o, e] of [[ext, 0], [int, 0.045]]) {
      for (let k = 0; k <= nx; k++) {
        const t = k / nx;
        const s = 2 * t - 1;
        const w = Math.max(0.01, 0.78 * Math.sin(Math.PI * Math.min(1, Math.max(0, t))) ** 0.62 - e);
        const haut = 0.62 + 1.15 * Math.abs(s) ** 3.2;
        const bas = -0.28 + 1.5 * Math.abs(s) ** 5 + e;
        for (let a = 0; a <= na; a++) {
          const b = (a / na) * Math.PI;
          const c = Math.cos(b);
          o.p.push(s * 4.6 * (1 - e * 0.02), bas + (haut - bas) * (1 - Math.sin(b) ** 0.7), Math.sign(c) * Math.abs(c) ** 0.6 * w);
          o.u.push(t, 1 - Math.sin(b) ** 0.7 < 0 ? 0 : 1 - Math.sin(b) ** 0.7);
          if (k < nx && a < na) {
            const q = k * (na + 1) + a;
            if (e) o.i.push(q, q + na + 1, q + 1, q + 1, q + na + 1, q + na + 2);
            else o.i.push(q, q + 1, q + na + 1, q + 1, q + na + 2, q + na + 1);
          }
        }
      }
    }
    return [ext, int].map((o) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(o.u, 2));
      g.setIndex(o.i);
      g.computeVertexNormals();
      return g;
    });
  });
/** Pirogue de pêche peinte, 9,2 m, proue vers +x ; flotteur à y = 0 ; `children` : pêcheurs, filets. */
export function Pirogue({ children, ...props }) {
  const [ext, int] = geoPirogue();
  const bordages = unique('pirogue-bancs', () =>
    fondre([
      ...[-2.4, -0.9, 0.7, 2.3].map((x) => [bx(0.24, 0.05, 1.35), '#a8743f', [x, 0.42, 0]]),
      [new THREE.TorusGeometry(0.34, 0.07, 8, 20), '#2f8a5a', [1.5, 0.12, 0.1], [Math.PI / 2, 0, 0]],
      [new THREE.TorusGeometry(0.25, 0.06, 8, 20), '#37a06b', [1.5, 0.2, 0.1], [Math.PI / 2, 0, 0]],
      [bx(0.5, 0.36, 0.44), '#e9eef1', [-1.65, 0.16, 0.1]],
      // Moteur hors-bord.
      [bx(0.3, 0.42, 0.26), '#2a2e33', [-3.95, 1.45, 0.42]],
      [bx(0.12, 1.3, 0.1), '#8c9196', [-4.0, 0.7, 0.42]],
    ]),
  );
  return (
    <group {...props}>
      <mesh geometry={ext} material={unique('mat-pirogue', () => new THREE.MeshPhysicalMaterial({ map: texPirogue(), roughness: 0.5, clearcoat: 0.35, side: THREE.DoubleSide }))} castShadow receiveShadow />
      <mesh geometry={int} material={unique('mat-pirogue-int', () => new THREE.MeshStandardMaterial({ color: '#b98a55', roughness: 0.85, side: THREE.DoubleSide }))} receiveShadow />
      <mesh geometry={bordages} material={unique('mat-pirogue-bois', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }))} castShadow receiveShadow />
      {children}
    </group>
  );
}

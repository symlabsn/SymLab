'use client';
// Bulles-loupes (bibliothèque SVT) : une fenêtre ronde posée dans la scène montre en 3D ce que
// l'œil ne voit pas (globules rouges, parasites, cellules du foie, bactéries).
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from './Ambiance';
import { alea } from './bruit';

/** Fenêtre ronde de rayon 1 (à mettre à l'échelle) ; le contenu vit entre z = -0.3 et z = 0.25. */
export function Bulle({ rayon = 0.6, fond = '#7a1f1c', bord = '#f4f7fb', children, ...props }) {
  const mats = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(110, 100, 10, 128, 128, 130);
    const b = new THREE.Color(fond);
    const css = (k) => `#${b.clone().multiplyScalar(k).getHexString()}`;
    g.addColorStop(0, css(1.5));
    g.addColorStop(0.65, css(1));
    g.addColorStop(1, css(0.45));
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return { fond: new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), bord: new THREE.MeshStandardMaterial({ color: bord, metalness: 0.35, roughness: 0.3 }), verre: new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.07, roughness: 0.05, clearcoat: 1, depthWrite: false }) };
  }, [fond, bord]);
  return (
    <group {...props}>
      <group scale={rayon}>
        <mesh material={mats.fond} position={[0, 0, -0.32]}>
          <circleGeometry args={[1.04, 64]} />
        </mesh>
        <mesh material={mats.bord} castShadow>
          <torusGeometry args={[1.06, 0.055, 14, 72]} />
        </mesh>
        <mesh material={mats.bord} position={[0, 0, -0.17]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.07, 1.07, 0.34, 64, 1, true]} />
        </mesh>
        {/* Lumière propre à la loupe : le contenu reste lisible la nuit. */}
        <pointLight position={[-0.5, 0.7, 1.4]} intensity={2.4 * rayon * rayon} distance={3.4 * rayon} decay={1.4} />
        {children}
        <mesh material={mats.verre} position={[0, 0, 0.02]} scale={[1, 1, 0.26]} renderOrder={8}>
          <sphereGeometry args={[1.02, 40, 20, 0, Math.PI, 0, Math.PI]} />
        </mesh>
      </group>
    </group>
  );
}

let globulePartage = null;
/** Globule rouge : disque creusé des deux côtés (rayon 1). */
export function globule() {
  if (globulePartage) return globulePartage;
  const pts = [];
  for (let i = 0; i <= 14; i++) {
    const r = i / 14;
    pts.push(new THREE.Vector2(r * 0.985, 0.13 + 0.2 * Math.pow(Math.sin(Math.min(1, r * 1.12) * Math.PI * 0.72), 2) * r));
  }
  const haut = pts.map((p) => p.clone());
  const bord = Array.from({ length: 7 }, (_, i) => {
    const a = Math.PI / 2 - ((i + 1) / 8) * Math.PI;
    const h = haut.at(-1).y;
    return new THREE.Vector2(0.985 + Math.cos(a) * 0.1, Math.sin(a) * h);
  });
  const bas = haut.map((p) => new THREE.Vector2(p.x, -p.y)).reverse();
  const g = new THREE.LatheGeometry([...haut, ...bord, ...bas].reverse(), 34);
  g.rotateX(Math.PI / 2);
  g.computeVertexNormals();
  globulePartage = g;
  return g;
}
let matsSang = null;
export const materiauxSang = () =>
  (matsSang ??= {
    globule: new THREE.MeshPhysicalMaterial({ color: '#cf2f27', roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.4 }),
    infecte: new THREE.MeshPhysicalMaterial({ color: '#e2665a', roughness: 0.35, transparent: true, opacity: 0.5, clearcoat: 0.6, depthWrite: false }),
    parasite: new THREE.MeshStandardMaterial({ color: '#6a35b8', emissive: '#4a1f96', emissiveIntensity: 0.55, roughness: 0.45 }),
    noyau: new THREE.MeshStandardMaterial({ color: '#f3c23c', emissive: '#a97a10', emissiveIntensity: 0.4 }),
    foie: new THREE.MeshPhysicalMaterial({ color: '#a5583c', roughness: 0.5, transparent: true, opacity: 0.62, clearcoat: 0.3, depthWrite: false }),
    noyauFoie: new THREE.MeshStandardMaterial({ color: '#5a2b4a', roughness: 0.6 }),
  });

/** Plasmodium jeune : petit anneau violet et son noyau ; mûr : amas de grains. */
function Plasmodium({ mur = false }) {
  const m = materiauxSang();
  if (mur)
    return Array.from({ length: 9 }, (_, i) => (
      <mesh key={i} material={i % 3 ? m.parasite : m.noyau} position={[Math.cos(i * 2.4) * 0.09 * Math.sqrt(i), Math.sin(i * 2.4) * 0.09 * Math.sqrt(i), (i % 3) * 0.04]}>
        <sphereGeometry args={[0.095, 12, 8]} />
      </mesh>
    ));
  return (
    <>
      <mesh material={m.parasite}>
        <torusGeometry args={[0.24, 0.075, 10, 26]} />
      </mesh>
      <mesh material={m.noyau} position={[0.24, 0.05, 0.03]}>
        <sphereGeometry args={[0.1, 12, 10]} />
      </mesh>
    </>
  );
}

/**
 * Goutte de sang : globules rouges qui dérivent ; `infectes` (0 à 1) : part des globules où
 * vivent des plasmodiums ; quelques-uns éclatent et libèrent de jeunes parasites. `paleur` (0 à 1) :
 * anémie, globules moins nombreux, plus petits et plus pâles.
 */
export function Sang({ infectes = 0, nombre = 24, graine = 3, paleur = 0 }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const m = materiauxSang();
  const pale = useMemo(() => (paleur > 0 ? new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#cf2f27').lerp(new THREE.Color('#eea79c'), paleur * 0.85), roughness: 0.42, clearcoat: 0.4 }) : null), [paleur]);
  const l = useMemo(() => {
    const r = alea(graine);
    // Rangées décalées : les globules ne se traversent pas.
    return Array.from({ length: nombre }, (_, i) => ({ x: (i % 6) / 6 + r() * 0.05, y: (Math.floor(i / 6) - 1.5) * 0.46 + (r() - 0.5) * 0.1, z: -0.1 + (i % 2) * 0.17, a: r() * 6, b: (r() - 0.5) * 1.5, v: 0.028 + r() * 0.01, e: 0.17 + r() * 0.03, rang: r() }));
  }, [nombre, graine]);
  useFrame(() => {
    const t = anime ? TEMPS.value : 0;
    ref.current?.children.forEach((g, i) => {
      const p = l[i];
      const x = (((p.x + t * 0.02 + (Math.floor(i / 6) % 2) * 0.08) % 1) - 0.5) * 2.5;
      const d = Math.hypot(x, p.y);
      g.visible = d < 0.98 && ((i * 7) % 24) / 24 >= paleur * 0.5;
      g.position.set(x, p.y + Math.sin(t * 0.5 + p.a) * 0.025, p.z);
      g.rotation.set(p.b + Math.sin(t * 0.3 + p.a) * 0.3, Math.sin(t * 0.23 + p.a) * 0.5, p.a);
      // Près du bord, le globule passe derrière le cadre : il s'efface en rapetissant.
      g.scale.setScalar(p.e * (1 - paleur * 0.2) * Math.min(1, Math.max(0.02, (0.98 - d) / 0.14)));
    });
  });
  return (
    <group ref={ref}>
      {l.map((p, i) => {
        const inf = p.rang < infectes;
        return (
          <group key={i}>
            <mesh geometry={globule()} material={inf ? m.infecte : (pale ?? m.globule)} renderOrder={inf ? 4 : 0} />
            {inf && (
              <group scale={1.45}>
                <Plasmodium mur={i % 3 === 0} />
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}

/** Cellules du foie où les plasmodiums se multiplient ; `avance` 0 à 1. */
export function Foie({ avance = 0.6 }) {
  const m = materiauxSang();
  const ref = useRef();
  const { anime } = useAmbiance();
  const cel = useMemo(() => {
    const r = alea(9);
    const l = [];
    for (let j = -2; j <= 2; j++)
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.47 + (j % 2 ? 0.235 : 0);
        const y = j * 0.41;
        if (Math.hypot(x, y) < 0.86) l.push({ x, y, inf: (i + j * 2 + 8) % 3 === 0, a: r() * 6, n: 4 + Math.floor(r() * 4) });
      }
    return l;
  }, []);
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.25, 0.25, 0.26, 6, 1);
    g.rotateX(Math.PI / 2);
    return g;
  }, []);
  useFrame(() => {
    const t = anime ? TEMPS.value : 0;
    ref.current?.children.forEach((g, i) => {
      g.rotation.z = Math.sin(t * 0.6 + i) * 0.12;
    });
  });
  return (
    <>
      {cel.map((c, i) => (
        <mesh key={i} geometry={geo} material={m.foie} position={[c.x, c.y, -0.05]} renderOrder={5} />
      ))}
      {cel.map((c, i) => (
        <mesh key={`n${i}`} material={m.noyauFoie} position={[c.x + 0.07, c.y + 0.07, -0.06]}>
          <sphereGeometry args={[0.062, 14, 10]} />
        </mesh>
      ))}
      <group ref={ref}>
        {cel
          .filter((c) => c.inf)
          .map((c, i) => (
            <group key={i} position={[c.x - 0.03, c.y - 0.04, 0.0]}>
              {Array.from({ length: Math.round(2 + avance * 12) }, (_, k) => (
                <mesh key={k} material={k % 4 ? m.parasite : m.noyau} position={[Math.cos(k * 2.4) * 0.036 * Math.sqrt(k), Math.sin(k * 2.4) * 0.036 * Math.sqrt(k), (k % 3) * 0.02]}>
                  <sphereGeometry args={[0.027, 8, 6]} />
                </mesh>
              ))}
            </group>
          ))}
      </group>
    </>
  );
}

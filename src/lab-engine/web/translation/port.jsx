'use client';
// Terminal à conteneurs : dalle de béton, conteneurs de 20 pieds, portique sur pneus, navire à quai,
// chariot élévateur. Mètres, objets originaux.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Eau } from '../commun/eau';
import { useAnime } from '../figures/Objets3D';
import { TEMPS } from '../svt3d/Ambiance';
import { fondre } from '../svt3d/village';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const bx = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cy = (r, h, n = 16) => new THREE.CylinderGeometry(r, r, h, n);
const canvas = (l, h, dessin) => {
  const c = document.createElement('canvas');
  [c.width, c.height] = [l, h];
  dessin(c.getContext('2d'), l, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
};
/** Tôle ondulée peinte ; les nervures sont ombrées dans la texture et dans le relief. */
const tole = (couleur) =>
  mat(`t${couleur}`, () => {
    const map = canvas(512, 256, (x, l, h) => {
      x.fillStyle = couleur;
      x.fillRect(0, 0, l, h);
      for (let i = 0; i < 24; i++) {
        const u = (i * l) / 24;
        const g = x.createLinearGradient(u, 0, u + l / 24, 0);
        [[0, 'rgba(255,255,255,.2)'], [0.3, 'rgba(0,0,0,0)'], [0.55, 'rgba(0,0,0,.34)'], [0.8, 'rgba(0,0,0,.06)'], [1, 'rgba(255,255,255,.2)']].forEach(([k, c]) => g.addColorStop(k, c));
        x.fillStyle = g;
        x.fillRect(u, 14, l / 24, h - 28);
      }
      x.fillStyle = 'rgba(0,0,0,.28)';
      x.fillRect(0, 0, l, 12);
      x.fillRect(0, h - 12, l, 12);
      // Coulures de rouille discrètes.
      for (let i = 0; i < 26; i++) {
        x.fillStyle = `rgba(110,55,20,${0.05 + (i % 5) * 0.025})`;
        x.fillRect((i * 97) % l, (i * 53) % h, 2 + (i % 3), 18 + ((i * 31) % 60));
      }
    });
    return new THREE.MeshPhysicalMaterial({ map, bumpMap: map, bumpScale: 2, roughness: 0.55, clearcoat: 0.25 });
  });
const sombre = () => mat('sombre', () => new THREE.MeshStandardMaterial({ color: '#2b3036', roughness: 0.6, metalness: 0.4 }));
export const COULEURS_CONTENEUR = ['#b5482a', '#1f5f8b', '#2f7d5b', '#c98a1b', '#7a3b52', '#5a6b78'];
export function Conteneur({ couleur = COULEURS_CONTENEUR[0], ...props }) {
  return (
    <group {...props}>
      <mesh position={[0, 1.3, 0]} material={tole(couleur)} castShadow receiveShadow>
        <boxGeometry args={[6.06, 2.52, 2.44]} />
      </mesh>
      {[-1, 1].flatMap((x) => [-1, 1].flatMap((z) => [0.06, 2.55].map((y) => (
        <mesh key={`${x}${z}${y}`} position={[x * 2.96, y + 0.03, z * 1.16]} material={sombre()}>
          <boxGeometry args={[0.18, 0.14, 0.16]} />
        </mesh>
      ))))}
      {[-0.75, -0.3, 0.3, 0.75].map((z) => (
        <mesh key={z} position={[3.06, 1.3, z]} material={mat('barre', () => new THREE.MeshStandardMaterial({ color: '#c9ced2', metalness: 0.7, roughness: 0.35 }))}>
          <cylinderGeometry args={[0.025, 0.025, 2.3, 8]} />
        </mesh>
      ))}
    </group>
  );
}
const dalle = () =>
  mat('dalle', () => {
    const map = canvas(512, 512, (x, l) => {
      x.fillStyle = '#a9a79f';
      x.fillRect(0, 0, l, l);
      let g = 7;
      const r = () => ((g = (g * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 5200; i++) {
        x.fillStyle = r() > 0.5 ? `rgba(255,255,255,${r() * 0.1})` : `rgba(40,36,30,${r() * 0.12})`;
        x.fillRect(r() * l, r() * l, 1 + r() * 3, 1 + r() * 3);
      }
      for (let i = 0; i < 9; i++) {
        const [a, b, c] = [r() * l, r() * l, 20 + r() * 50];
        const d = x.createRadialGradient(a, b, 0, a, b, c);
        d.addColorStop(0, 'rgba(50,45,38,.16)');
        d.addColorStop(1, 'rgba(50,45,38,0)');
        x.fillStyle = d;
        x.fillRect(0, 0, l, l);
      }
      x.strokeStyle = 'rgba(55,52,46,.55)';
      x.lineWidth = 3;
      x.strokeRect(0, 0, l / 2, l / 2);
      x.strokeRect(l / 2, l / 2, l / 2, l / 2);
      x.strokeRect(0, 0, l, l);
    });
    map.repeat.set(16, 8);
    return new THREE.MeshStandardMaterial({ map, roughness: 0.92 });
  });

/** Dalle du quai (64 m sur 30 m), mer et navire derrière, piles de conteneurs. */
export function Terminal() {
  return (
    <group>
      <mesh position={[0, 0.004, -0.5]} rotation={[-Math.PI / 2, 0, 0]} material={dalle()} receiveShadow>
        <planeGeometry args={[64, 32]} />
      </mesh>
      <mesh position={[0, -0.6, -16.7]} material={mat('bordure', () => new THREE.MeshStandardMaterial({ color: '#8f8b80', roughness: 0.9 }))}>
        <boxGeometry args={[64, 1.4, 0.5]} />
      </mesh>
      <mesh position={[0, 0.02, -15.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[64, 0.35]} />
        <meshStandardMaterial color="#e8b92a" roughness={0.8} />
      </mesh>
      <Eau taille={[160, 60]} couleur="#3f7f94" maille={4} position={[0, 0.02, -47]} />
      <Navire position={[1, 0, -23]} />
      {[[-9.4, 0, 0], [-9.4, 1, 3], [-2.6, 0, 1], [-2.6, 1, 4], [4.2, 0, 5], [11, 0, 2], [11, 1, 0]].map(([x, n, c]) => (
        <Conteneur key={`${x}${n}`} couleur={COULEURS_CONTENEUR[c]} position={[x, n * 2.62, -12.6]} />
      ))}
      {[-7, 0, 7].map((x, i) => (
        <mesh key={x} position={[x, 0.28, -16.2]} castShadow>
          <cylinderGeometry args={[0.24, 0.34, 0.56 + i * 0.001, 20]} />
          <meshStandardMaterial color="#2b3036" roughness={0.5} metalness={0.5} />
        </mesh>
      ))}
    </group>
  );
}
function Navire(props) {
  const coque = useMemo(() => {
    const s = new THREE.Shape([[-27, 5.6], [24, 5.6], [30, 6.6], [25.5, -1.2], [-25.5, -1.2]].map(([x, y]) => new THREE.Vector2(x, y)));
    return new THREE.ExtrudeGeometry(s, { depth: 8, bevelEnabled: true, bevelSize: 0.5, bevelThickness: 1.2, bevelSegments: 3 }).translate(0, 0, -4);
  }, []);
  return (
    <group {...props}>
      <mesh geometry={coque} castShadow receiveShadow>
        <meshPhysicalMaterial color="#7c2d25" roughness={0.45} clearcoat={0.3} />
      </mesh>
      <mesh position={[-22, 9.4, 0]} castShadow>
        <boxGeometry args={[5, 7.4, 7]} />
        <meshStandardMaterial color="#eef1f2" roughness={0.6} />
      </mesh>
      {[-13, -6.4, 0.2, 6.8, 13.4].flatMap((x, i) => [0, 1].map((n) => <Conteneur key={`${x}${n}`} couleur={COULEURS_CONTENEUR[(i * 2 + n) % 6]} position={[x, 6.2 + n * 2.62, 2.6]} />))}
    </group>
  );
}
/** Portique sur pneus : le chariot se déplace en x, tout le portique en z. */
export function Portique({ portique, chariot, cable, hauteur = 8.6, demi = 12.4 }) {
  const jaune = mat('jaune', () => new THREE.MeshPhysicalMaterial({ color: '#e7a41c', roughness: 0.42, clearcoat: 0.4 }));
  return (
    <group ref={portique}>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * demi, 0, 0]}>
          {[-2.4, 2.4].map((z) => (
            <group key={z}>
              <mesh position={[0, hauteur / 2 + 0.5, z * 0.8]} rotation={[z > 0 ? -0.055 : 0.055, 0, 0]} material={jaune} castShadow>
                <boxGeometry args={[0.42, hauteur, 0.42]} />
              </mesh>
              <mesh position={[0, 0.55, z]} rotation={[Math.PI / 2, 0, Math.PI / 2]} material={sombre()} castShadow>
                <cylinderGeometry args={[0.55, 0.55, 0.42, 26]} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 1.1, 0]} material={jaune} castShadow>
            <boxGeometry args={[0.5, 0.5, 5.4]} />
          </mesh>
        </group>
      ))}
      {[-1.5, 1.5].map((z) => (
        <mesh key={z} position={[0, hauteur + 1, z]} material={jaune} castShadow>
          <boxGeometry args={[demi * 2 + 0.8, 0.62, 0.34]} />
        </mesh>
      ))}
      <group ref={chariot}>
        <mesh position={[0, hauteur + 1.45, 0]} material={sombre()} castShadow>
          <boxGeometry args={[2, 0.4, 3.4]} />
        </mesh>
        <mesh position={[1.7, hauteur + 0.1, 0]} castShadow>
          <boxGeometry args={[1.1, 1.3, 1.2]} />
          <meshPhysicalMaterial color="#9fc6da" roughness={0.1} clearcoat={1} transparent opacity={0.75} />
        </mesh>
        {/* Câbles et palonnier : `cable` règle leur longueur. */}
        <group ref={cable}>
          <mesh material={jaune} castShadow>
            <boxGeometry args={[6, 0.26, 0.5]} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 2.9, -0.04, 0]} material={jaune}>
              <boxGeometry args={[0.24, 0.2, 2.4]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
/** Chariot élévateur qui suit une ligne brisée de points (x, y), en boucle. */
export function ChariotElevateur({ points, vitesse = 4 }) {
  const ref = useRef();
  const geo = mat('geo-chariot', () =>
    fondre([
      [bx(1.9, 0.7, 1.15), '#e7a41c', [-0.35, 0.72, 0]],
      [bx(0.55, 0.95, 1.12), '#2b3036', [-1.35, 0.85, 0]],
      [bx(0.5, 0.18, 0.5), '#2b3036', [-0.55, 1.15, 0]],
      [bx(0.12, 0.55, 0.5), '#2b3036', [-0.85, 1.45, 0]],
      ...[-0.5, 0.5].flatMap((z) => [
        [bx(0.07, 1.25, 0.07), '#2b3036', [0.42, 1.65, z]],
        [bx(0.07, 1.25, 0.07), '#2b3036', [-1.2, 1.65, z]],
        [bx(0.1, 2.5, 0.1), '#4a525a', [0.72, 1.35, z * 0.7]],
        [bx(1.15, 0.05, 0.13), '#8c9196', [1.35, 0.34, z * 0.55]],
        [cy(0.34, 0.24, 22), '#1d2024', [0.4, 0.34, z * 1.08], [Math.PI / 2, 0, 0]],
        [cy(0.26, 0.22, 22), '#1d2024', [-1.2, 0.26, z * 1.05], [Math.PI / 2, 0, 0]],
      ]),
      [bx(1.75, 0.06, 1.12), '#e7a41c', [-0.4, 2.3, 0]],
      // Caisse portée par les fourches.
      [bx(1, 0.12, 1), '#a8743f', [1.4, 0.43, 0]],
      [bx(0.92, 0.72, 0.92), '#c99a5c', [1.4, 0.86, 0]],
    ]),
  );
  const cle = points.map((p) => `${p.x},${p.y}`).join();
  const l = useMemo(() => points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y)), [cle]); // eslint-disable-line react-hooks/exhaustive-deps
  useAnime(() => {
    if (!ref.current) return;
    let s = (TEMPS.value * vitesse) % (l.reduce((a, b) => a + b, 0) + vitesse * 1.5);
    let i = 0;
    while (i < l.length - 1 && s > l[i]) s -= l[i++];
    const k = Math.min(1, s / (l[i] || 1));
    const [a, b] = [points[i], points[i + 1]];
    ref.current.position.set(a.x + (b.x - a.x) * k, 0, -(a.y + (b.y - a.y) * k));
    ref.current.rotation.y = Math.atan2(b.y - a.y, b.x - a.x);
  });
  return (
    <group ref={ref} position={[points[0].x, 0, -points[0].y]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.6} />
      </mesh>
    </group>
  );
}

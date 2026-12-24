'use client';
// Bord de mer : plage qui descend dans l'eau, phare de maçonnerie, pirogue au large.
import { useMemo } from 'react';
import * as THREE from 'three';
import { fbm2 } from '../svt3d/bruit';
import { enduit, repeter, sol } from '../svt3d/textures';
import { fondre } from '../svt3d/village';
import { Eau } from './eau';
import { une } from './mesures';

export const NIVEAU_MER = -0.6;
/** Teintes du ciel au bord de la mer, à passer à <Exterieur ciel={CIEL_MER} />. */
export const CIEL_MER = { zenith: '#3f86d2', horizon: '#dcebf3', solCouleur: '#b9d3df', brume: '#cfe2ea' };
/** Plage à gauche (x < bord), mer à droite jusqu'à l'horizon. À utiliser avec solVisible={false}. */
export function Rivage({ bord = 6, couleurEau = '#2f7f93' }) {
  const [plage, mousse] = useMemo(() => {
    const g = new THREE.PlaneGeometry(190, 300, 190, 60).rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      // Maille resserrée près du rivage et de la scène.
      const u = (p.getX(i) + 95) / 190;
      const v = p.getZ(i) / 150;
      const z = Math.sign(v) * Math.abs(v) ** 1.8 * 260;
      const x = bord + 14 - 175 * (1 - u) ** 1.9;
      const e = x - bord - 1.6 * fbm2(z * 0.06 + 4, 2, { octaves: 3 }) * Math.min(1, Math.abs(z) / 12);
      const bas = e <= 0 ? 0 : Math.max(-2.6, -0.17 * e ** 1.35);
      p.setXYZ(i, x, bas, z);
      const mouille = THREE.MathUtils.smoothstep(bas, NIVEAU_MER - 0.1, NIVEAU_MER + 0.45);
      const k = 0.94 + 0.12 * fbm2(x * 0.18, z * 0.18, { octaves: 2 });
      c.set([k * (0.62 + 0.38 * mouille), k * (0.6 + 0.38 * mouille), k * (0.56 + 0.38 * mouille)], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 4, p.getZ(i) / 4);
    g.computeVertexNormals();
    // Liseré d'écume le long du rivage.
    const n = 160;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const z = -90 + (180 * i) / n;
      const x = bord + (0.6 / 0.17) ** (1 / 1.35) + 1.6 * fbm2(z * 0.06 + 4, 2, { octaves: 3 }) * Math.min(1, Math.abs(z) / 12);
      const l = 0.5 + 0.5 * fbm2(z * 0.4, 7, { octaves: 2 });
      pts.push(x - l * 0.3, 0, z, x + l, 0, z);
    }
    const m = new THREE.BufferGeometry();
    m.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    m.setIndex(Array.from({ length: n }, (_, i) => [2 * i, 2 * i + 2, 2 * i + 1, 2 * i + 1, 2 * i + 2, 2 * i + 3]).flat());
    return [g, m];
  }, [bord]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 1, 1), vertexColors: true, roughness: 0.95 }), []);
  return (
    <>
      <mesh geometry={plage} material={mat} receiveShadow />
      <Eau taille={[600, 700]} couleur={couleurEau} maille={5} position={[300 + bord - 1, NIVEAU_MER, 0]} />
      <mesh geometry={mousse} position={[0, NIVEAU_MER + 0.012, 0]}>
        <meshBasicMaterial color="#ffffff" transparent opacity={0.6} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </>
  );
}
/** Phare de hauteur totale `h` : fût conique à bandes, galerie, lanterne vitrée et dôme. */
export function Phare({ h = 20, ...props }) {
  const [geo, verre] = useMemo(() => {
    const k = h / 20;
    const cy = (a, b, l, n = 40, ouvert = false) => new THREE.CylinderGeometry(a, b, l, n, 1, ouvert);
    const bx = (a, b, c) => new THREE.BoxGeometry(a, b, c);
    const [blanc, rouge, gris] = ['#f6f1e6', '#b9352b', '#4a5056'];
    const rayon = (y) => 2.05 - 0.052 * y;
    const l = [[cy(2.5, 2.7, 0.7), '#b9ae99', [0, 0.35, 0]]];
    const bandes = [[0.7, 5, blanc], [5, 8.2, rouge], [8.2, 12, blanc], [12, 15.2, rouge]];
    bandes.forEach(([a, b, c]) => l.push([cy(rayon(b), rayon(a), b - a), c, [0, (a + b) / 2, 0]]));
    l.push([cy(1.75, 1.2, 0.55), blanc, [0, 15.45, 0]], [cy(1.95, 1.95, 0.18), gris, [0, 15.8, 0]]);
    for (let i = 0; i < 24; i++) l.push([cy(0.028, 0.028, 1, 6), gris, [Math.cos((i * Math.PI) / 12) * 1.85, 16.35, Math.sin((i * Math.PI) / 12) * 1.85]]);
    for (const y of [16.4, 16.85]) l.push([new THREE.TorusGeometry(1.85, 0.03, 6, 48), gris, [0, y, 0], [Math.PI / 2, 0, 0]]);
    l.push([cy(1.05, 1.05, 0.7), blanc, [0, 16.2, 0]], [cy(1.12, 1.12, 0.1), gris, [0, 16.6, 0]]);
    for (let i = 0; i < 10; i++) l.push([bx(0.06, 1.75, 0.06), gris, [Math.cos((i * Math.PI) / 5) * 1.03, 17.5, Math.sin((i * Math.PI) / 5) * 1.03], [0, (-i * Math.PI) / 5, 0]]);
    l.push([cy(0.42, 0.42, 1.1, 20), '#ffe9a8', [0, 17.4, 0]], [new THREE.TorusGeometry(0.44, 0.05, 8, 24), '#d6a93a', [0, 17.4, 0], [Math.PI / 2, 0, 0]], [cy(1.2, 1.2, 0.12), gris, [0, 18.4, 0]]);
    l.push([new THREE.SphereGeometry(1.15, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.85, 1), rouge, [0, 18.45, 0]], [cy(0.03, 0.05, 0.6, 8), gris, [0, 19.7, 0]], [new THREE.SphereGeometry(0.13, 14, 10), '#d6a93a', [0, 19.5, 0]]);
    // Porte et fenêtres tournées vers la plage et vers la caméra.
    for (const [a, y, l2, h2, c] of [[2.5, 1.75, 1, 2.1, '#6b4426'], [2.5, 6.6, 0.55, 1, '#23404f'], [2.5, 10.1, 0.5, 0.95, '#23404f'], [2.5, 13.5, 0.45, 0.9, '#23404f']]) {
      const r = rayon(y) + 0.005;
      l.push([bx(0.1, h2 + 0.24, l2 + 0.24), '#e2d8c2', [Math.cos(a) * r, y, Math.sin(a) * r], [0, -a, 0]], [bx(0.14, h2, l2), c, [Math.cos(a) * r, y, Math.sin(a) * r], [0, -a, 0]]);
    }
    return [fondre(l).scale(k, k, k), cy(1, 1, 1.72, 40, true).translate(0, 17.5, 0).scale(k, k, k)];
  }, [h]);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial normalMap={une('t-phare', () => repeter(enduit('#ffffff'), 3, 3).normalMap)} vertexColors roughness={0.7} />
      </mesh>
      <mesh geometry={verre}>
        <meshPhysicalMaterial color="#cfe8f2" transparent opacity={0.3} roughness={0.05} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

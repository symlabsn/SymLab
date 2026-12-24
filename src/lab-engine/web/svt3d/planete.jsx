'use client';
// Cartes et globes de la Terre (bibliothèque SVT) : continents, limites des plaques.
import * as THREE from 'three';
import { LIMITES_PLAQUES } from '@/lab-engine/models/planete/plaques';
import { terresDeroulees } from '../optique/terres';
import { fbm2 } from './bruit';

export const CARTE = { l: 7.4, h: 3.7 };
/** Position d'un point (longitude, latitude) sur la carte plane. */
export const surCarte = (lon, lat) => [(lon / 360) * CARTE.l, (lat / 180) * CARTE.h];
const memoire = new Map();
/** Carte du monde peinte (projection plate carrée), avec ou sans limites de plaques. */
export function toileMonde(plaques = false) {
  if (memoire.has(plaques)) return memoire.get(plaques);
  const [W, H] = [2048, 1024];
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const P = (lon, lat) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];
  const mer = g.createLinearGradient(0, 0, 0, H); mer.addColorStop(0, '#a9cde0'); mer.addColorStop(0.5, '#3f86b8'); mer.addColorStop(1, '#a9cde0'); g.fillStyle = mer; g.fillRect(0, 0, W, H);
  g.save(); g.beginPath();
  for (const t of terresDeroulees()) { for (let i = 0; i < t.length; i += 2) { const [x, y] = P(t[i], t[i + 1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); }
  g.shadowColor = 'rgba(10,40,70,.55)'; g.shadowBlur = 12; g.fillStyle = '#8aa65a'; g.fill(); g.shadowBlur = 0; g.clip();
  for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) {
    const lat = 90 - (y / H) * 180;
    const n = fbm2(x * 0.011, y * 0.011, { octaves: 4 });
    const sec = Math.exp(-(((Math.abs(lat) - 23) / 11) ** 2));
    const froid = Math.max(0, (Math.abs(lat) - 58) / 14);
    const [a, b, d] = froid + n * 0.4 > 0.75 ? [240, 244, 246] : [118 + 92 * sec + 40 * n, 150 + 30 * sec + 30 * n, 82 + 40 * sec + 20 * n];
    g.fillStyle = `rgba(${a | 0},${b | 0},${d | 0},.8)`; g.fillRect(x, y, 8, 8);
  }
  g.restore();
  g.strokeStyle = 'rgba(40,60,50,.55)'; g.lineWidth = 1.6;
  for (const t of terresDeroulees()) { g.beginPath(); for (let i = 0; i < t.length; i += 2) { const [x, y] = P(t[i], t[i + 1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.5; for (let l = -150; l < 180; l += 30) { const [x] = P(l, 0); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let l = -60; l < 90; l += 30) { const [, y] = P(0, l); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  if (plaques) for (const [e, k] of [[13, 'rgba(255,255,255,.9)'], [7, '#d11f4a']]) { g.strokeStyle = k; g.lineWidth = e; g.lineJoin = 'round'; g.lineCap = 'round'; for (const l of LIMITES_PLAQUES) { g.beginPath(); l.forEach(([a, b], i) => { const [x, y] = P(a, b); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  memoire.set(plaques, t);
  return t;
}
/** Grande carte encadrée, face vers +z, centrée. */
export function CarteMonde({ plaques = false, ...props }) {
  const { l, h } = CARTE;
  return (
    <group {...props}>
      <mesh position={[0, 0, -0.06]} castShadow><boxGeometry args={[l + 0.22, h + 0.22, 0.1]} /><meshStandardMaterial color="#6b4a30" roughness={0.7} /></mesh>
      <mesh receiveShadow><planeGeometry args={[l, h]} /><meshStandardMaterial map={toileMonde(plaques)} roughness={0.75} /></mesh>
      {[-l * 0.36, l * 0.36].map((x) => <mesh key={x} position={[x, -h / 2 - 0.4, -0.12]} castShadow><boxGeometry args={[0.14, 1.1, 0.1]} /><meshStandardMaterial color="#6b4a30" roughness={0.7} /></mesh>)}
    </group>
  );
}

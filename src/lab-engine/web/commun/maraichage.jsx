'use client';
// Planches maraîchères : tomates tuteurées et oignons sur une butte de terre. Chaque planche est un
// seul objet coloré par sommet (1,5 m × 0,9 m), partagé par toutes les planches de même culture.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { alea } from '../svt3d/bruit';
import { useAmbiance } from '../svt3d/Ambiance';
import { feuille } from '../svt3d/geometrie';
import { repeter, sol } from '../svt3d/textures';

const cache = {};
const une = (k, f) => (cache[k] ??= f());
/** Peint une géométrie : `teinte(x, y, z)` → couleur, ou couleur unie ; garde ce que la fusion exige. */
function peindre(g, teinte) {
  const q = g.index ? g.toNonIndexed() : g;
  const p = q.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    c.set(typeof teinte === 'function' ? teinte(p.getX(i), p.getY(i), p.getZ(i)) : teinte);
    c.toArray(col, i * 3);
  }
  q.setAttribute('color', new THREE.BufferAttribute(col, 3));
  for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'color'].includes(k)) q.deleteAttribute(k);
  return q;
}
const VERTS = ['#3f7d2a', '#558f30', '#2f6a27', '#6a9d3a'];
const L = 1.5;
const P = 0.9;
function tomates(loin) {
  const r = alea(21);
  const g = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      const [x, z] = [(i - 1.5) * 0.36 + (r() - 0.5) * 0.04, (j - 0.5) * 0.42 + (r() - 0.5) * 0.04];
      g.push(peindre(new THREE.CylinderGeometry(0.012, 0.014, 0.78, 6).translate(x + 0.03, 0.44, z), '#b58a52'));
      g.push(peindre(new THREE.CylinderGeometry(0.009, 0.014, 0.62, 6).translate(x, 0.36, z), '#4c7a2c'));
      const n = loin ? 9 : 20;
      for (let k = 0; k < n; k++) {
        const h = 0.12 + 0.6 * (k / n);
        const l = 0.2 * (1.15 - 0.55 * (k / n));
        const f = feuille({ longueur: l, largeur: l * 0.62, forme: 'ovale', courbure: 0.55, pli: 0.2, ondulation: 0.45, segL: loin ? 3 : 6, segW: loin ? 2 : 4 });
        g.push(peindre(f.rotateX(-0.25 - r() * 0.5).rotateY(k * 2.4 + r()).translate(x, h, z), VERTS[k % 4]));
      }
      for (let k = 0; k < 7; k++) {
        const a = k * 2.4 + r();
        const d = 0.085 + r() * 0.03;
        const mure = k < 5;
        g.push(peindre(new THREE.SphereGeometry(0.034 + r() * 0.01, loin ? 6 : 14, loin ? 4 : 10).scale(1, 0.86, 1).translate(x + Math.cos(a) * d, 0.18 + k * 0.066, z + Math.sin(a) * d), mure ? ['#d3271c', '#e23a22', '#c21f1a'][k % 3] : '#9bb843'));
      }
    }
  return mergeGeometries(g);
}
function oignons(loin) {
  const r = alea(33);
  const g = [];
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 4; j++) {
      const [x, z] = [(i - 3) * 0.205 + (r() - 0.5) * 0.03, (j - 1.5) * 0.2 + (r() - 0.5) * 0.03];
      g.push(peindre(new THREE.SphereGeometry(0.045, loin ? 6 : 14, loin ? 4 : 10).scale(1, 0.85, 1).translate(x, 0.075, z), (_x, y) => (y > 0.1 ? '#d9c6cf' : '#9c3b63')));
      for (let k = 0; k < (loin ? 5 : 6); k++) {
        const h = 0.26 + r() * 0.1;
        const f = new THREE.ConeGeometry(0.011, h, loin ? 3 : 7, loin ? 2 : 3).translate(0, h / 2, 0);
        const p = f.attributes.position;
        const pli = 0.35 + r() * 0.5;
        for (let q = 0; q < p.count; q++) p.setX(q, p.getX(q) + pli * p.getY(q) ** 2 * 1.4);
        f.computeVertexNormals();
        g.push(peindre(f.rotateY(k * 1.05 + r()).translate(x, 0.095, z), ['#5f9b48', '#4b8a3c', '#77ad58'][k % 3]));
      }
    }
  return mergeGeometries(g);
}
function butte() {
  const g = new THREE.BoxGeometry(L, 0.14, P, 24, 3, 16);
  const p = g.attributes.position;
  const r = alea(8);
  for (let i = 0; i < p.count; i++) {
    const haut = p.getY(i) > 0.06;
    const k = haut ? 0.93 : 1.03;
    const sillon = haut ? 0.012 * Math.cos((p.getZ(i) / P) * 25) : 0;
    p.setXYZ(i, p.getX(i) * k, p.getY(i) + sillon + (haut ? (r() - 0.5) * 0.016 : 0), p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g.translate(0, 0.02, 0);
}
const matPlantes = () => une('plantes', () => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }));
const matTerre = (humide) => une(`terre${humide}`, () => new THREE.MeshStandardMaterial({ ...repeter(sol('terreau'), 1.2, 0.8), color: humide ? '#a88a6c' : '#d8c0a0', roughness: humide ? 0.75 : 0.97 }));

/** `culture` : 'tomate', 'oignon' ou null (terre nue). */
export function PlancheCultivee({ culture = null, humide = true, ...props }) {
  const { qualite } = useAmbiance();
  const loin = qualite !== 'haute';
  return (
    <group {...props}>
      <mesh geometry={une('butte', butte)} material={matTerre(humide && !!culture)} castShadow receiveShadow />
      {culture && <mesh geometry={une(`${culture}${loin}`, () => (culture === 'tomate' ? tomates(loin) : oignons(loin)))} position={[0, 0.07, 0]} material={matPlantes()} castShadow receiveShadow />}
    </group>
  );
}
export const TAILLE_PLANCHE = [L, P];

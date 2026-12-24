'use client';
// Cerveau humain (bibliothèque SVT) : hémisphères à circonvolutions, scissures, cervelet et tronc.
// Avant vers +x, haut vers +y, hémisphère gauche vers +z ; longueur ≈ 1 unité. Les aires de
// l'hémisphère gauche sont pesées sommet par sommet : le site les teinte en douceur.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from './Ambiance';
import { fbm3, lisse, perlin3 } from './bruit';
import { boyau } from './corps';
import { spherePleine } from './geometrie';

const cache = {};
const unique = (k, f) => (cache[k] ??= f());
export const ORDRE_ZONES = ['moteur-pied', 'moteur-main', 'moteur-visage', 'sensible-pied', 'sensible-main', 'sensible-visage', 'vue', 'ouie', 'parole', 'comprehension'];
export const COULEUR_ZONE = { moteur: '#ff4a26', sensible: '#1f86ff', vue: '#12a8a0', ouie: '#f0a500', parole: '#9a3df0', comprehension: '#d0359c' };
export const couleurZone = (id) => COULEUR_ZONE[id.split('-')[0]];
/** Sillon central vu de côté : x selon la hauteur. */
const sillon = (y) => 0.075 - (y + 0.02) * 0.34 + 0.012 * Math.sin(y * 26);
const ovale = (x, y, cx, cy, rx, ry) => lisse(1.25, 0.8, Math.hypot((x - cx) / rx, (y - cy) / ry));
/** Poids des dix aires en un point de la face externe de l'hémisphère gauche. */
function poids(x, y) {
  const d = x - sillon(y);
  const bande = (s) => lisse(0.004, 0.022, d * s) * lisse(0.098, 0.08, d * s);
  const haut = lisse(0.225, 0.245, y);
  const milieu = lisse(0.085, 0.105, y) * lisse(0.24, 0.22, y);
  const bas = lisse(-0.05, -0.03, y) * lisse(0.1, 0.08, y);
  return [bande(1) * haut, bande(1) * milieu, bande(1) * bas, bande(-1) * haut, bande(-1) * milieu, bande(-1) * bas, lisse(-0.36, -0.385, x), ovale(x, y, 0.03, -0.115, 0.12, 0.042), ovale(x, y, 0.255, 0.0, 0.066, 0.062), ovale(x, y, -0.175, -0.05, 0.085, 0.06)];
}
/** Aire touchée au point (x, y), ou null. */
export function zoneEn(x, y) {
  const p = poids(x, y);
  const i = p.indexOf(Math.max(...p));
  return p[i] > 0.35 ? ORDRE_ZONES[i] : null;
}
/** Centre de chaque aire sur la face externe (pour poser l'électrode et les noms). */
export const CENTRES = {
  'moteur-pied': [0.02, 0.275], 'moteur-main': [0.075, 0.165], 'moteur-visage': [0.115, 0.03], 'sensible-pied': [-0.08, 0.275], 'sensible-main': [-0.03, 0.165], 'sensible-visage': [0.0, 0.03],
  vue: [-0.42, -0.02], ouie: [0.03, -0.115], parole: [0.255, 0], comprehension: [-0.175, -0.05],
};
const LOBES = [
  [0, 0.02, 0.1, 0.49, 0.325, 0.24], [0.2, 0.03, 0.1, 0.3, 0.27, 0.2], [-0.28, -0.03, 0.1, 0.24, 0.22, 0.17], [0.07, -0.17, 0.17, 0.3, 0.135, 0.135],
];
/** Distance du centre à la surface dans la direction (a, b, c). */
function rayon(a, b, c) {
  let r = 0.02;
  for (const [x, y, z, u, v, w] of LOBES) {
    const A = (a / u) ** 2 + (b / v) ** 2 + (c / w) ** 2;
    const B = -((a * x) / u ** 2 + (b * y) / v ** 2 + (c * z) / w ** 2);
    const C = (x / u) ** 2 + (y / v) ** 2 + (z / w) ** 2 - 1;
    const D = B * B - A * C;
    if (D <= 0) continue;
    const t = (-B + Math.sqrt(D)) / A;
    const h = Math.max(0, 0.03 - Math.abs(t - r));
    r = Math.max(r, t) + (h * h) / 0.12;
  }
  return r;
}
export const surface = (x, y) => {
  // Profondeur z de la face externe au-dessus de (x, y).
  let [a, b] = [0, 0.42];
  for (let i = 0; i < 22; i++) {
    const z = (a + b) / 2;
    const n = Math.hypot(x, y, z);
    if (rayon(x / n, y / n, z / n) > n) a = z;
    else b = z;
  }
  return (a + b) / 2;
};
function hemisphere(s, seg) {
  return unique(`h${s}${seg}`, () => {
    const g = spherePleine(seg);
    const p = g.attributes.position;
    const n = p.count;
    const col = new Float32Array(n * 3);
    const zones = [0, 1, 2].map(() => new Float32Array(n * 4));
    const [clair, rose, creux] = ['#eec1b0', '#dc9c8b', '#7d3733'].map((c) => new THREE.Color(c));
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      let [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      z = Math.max(z, 0);
      const l = Math.hypot(x, y, z) || 1;
      const r = rayon(x / l, y / l, z / l);
      [x, y, z] = [(x / l) * r, (y / l) * r, (z / l) * r];
      // Sillons : là où un bruit sinueux change de signe.
      const q = 5 * s;
      const w = fbm3(x * 5 + q, y * 5, z * 5, 2) * 0.55;
      const v = perlin3(x * 10.5 + w * 3 + q, y * 10.5 - w * 2, z * 10.5 + w * 2.5);
      const v2 = perlin3(x * 19 + 7 - w, y * 19 + q, z * 19 + w * 2);
      let k = Math.max(1 - lisse(0, 0.15, Math.abs(v)), 0.42 * (1 - lisse(0, 0.09, Math.abs(v2))));
      // Grandes scissures de la face externe.
      const ext = lisse(0.06, 0.14, z);
      const ds = Math.abs(x - sillon(y));
      k = Math.max(k * (1 - 0.7 * ext * lisse(0.05, 0.02, ds)), ext * lisse(0.013, 0.003, ds) * lisse(-0.03, 0.0, y));
      const t = Math.min(1, Math.max(0, (0.31 - x) / 0.5));
      const yl = -0.115 + 0.17 * t + 0.02 * Math.sin(t * 9);
      const lat = ext * lisse(0.026, 0.004, Math.abs(y - yl)) * lisse(0.33, 0.3, x) * lisse(-0.21, -0.16, x);
      k = Math.max(k, lat);
      const f = 1 - 0.07 * Math.pow(k, 0.8) - 0.05 * lat;
      p.setXYZ(i, x * f, y * f, s * (z * f + 0.008));
      const veine = lisse(0.06, 0.0, Math.abs(perlin3(x * 6 + 31, y * 6 + q, z * 6))) * 0.18;
      c.copy(clair).lerp(rose, 0.5 + 0.5 * v2).lerp(creux, Math.min(1, k * 0.92 + veine * (1 - k)));
      col.set([c.r, c.g, c.b], i * 3);
      if (s > 0 && z > 0.03) poids(x, y).forEach((u, j) => (zones[j >> 2][i * 4 + (j & 3)] = u * lisse(0.03, 0.07, z)));
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    zones.forEach((z, j) => g.setAttribute(`zone${j}`, new THREE.BufferAttribute(z, 4)));
    if (s < 0) {
      // Symétrie : on remet les faces à l'endroit.
      const id = g.index.array;
      for (let i = 0; i < id.length; i += 3) [id[i], id[i + 1]] = [id[i + 1], id[i]];
    }
    g.computeVertexNormals();
    return g;
  });
}
const cervelet = () => unique('cervelet', () => {
  const g = spherePleine(40);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const pli = Math.abs(Math.sin((y * 1.5 + x * 0.35 + 0.12 * fbm3(x * 2, y * 2, z * 2, 2)) * 15));
    const mil = lisse(0.16, 0.0, Math.abs(z));
    const k = 0.94 + 0.06 * Math.pow(pli, 0.5) - 0.1 * mil;
    p.setXYZ(i, -0.27 + x * 0.17 * k, -0.255 + y * 0.115 * k, z * 0.225 * k);
    c.set('#7d3a36').lerp(new THREE.Color('#dc9f8e'), Math.pow(pli, 0.6) * (1 - 0.4 * mil));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
});
const tronc = () => unique('tronc', () => boyau([[-0.02, -0.1, 0], [-0.05, -0.2, 0], [-0.085, -0.29, 0], [-0.125, -0.4, 0], [-0.15, -0.52, 0]], (u) => 0.062 + 0.026 * Math.exp(-(((u - 0.45) / 0.15) ** 2)) - 0.026 * lisse(0.6, 1, u), 40, 20));
/** Matériau du cortex : `uA` règle la force de chaque aire, `uN` une aire abîmée. */
function materiauCortex() {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.32 });
  const u = { uA: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uN: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uC: { value: Array.from({ length: 12 }, (_, i) => new THREE.Color(ORDRE_ZONES[i] ? couleurZone(ORDRE_ZONES[i]) : '#000')) } };
  m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 zone0; attribute vec4 zone1; attribute vec4 zone2;\nvarying vec4 vZ0; varying vec4 vZ1; varying vec4 vZ2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvZ0 = zone0; vZ1 = zone1; vZ2 = zone2;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec4 vZ0; varying vec4 vZ1; varying vec4 vZ2;\nuniform vec4 uA[3]; uniform vec4 uN[3]; uniform vec3 uC[12];\nfloat lueur = 0.0; vec3 teinteZ = vec3(0.0);')
      .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
{
  vec4 z[3]; z[0] = vZ0; z[1] = vZ1; z[2] = vZ2;
  float nec = 0.0;
  for (int j = 0; j < 3; j++) for (int i = 0; i < 4; i++) {
    float w = z[j][i] * uA[j][i];
    teinteZ += uC[j * 4 + i] * w; lueur += w;
    nec += z[j][i] * uN[j][i];
  }
  if (lueur > 0.001) diffuseColor.rgb = mix(diffuseColor.rgb, (teinteZ / lueur) * (0.3 + 0.95 * diffuseColor.r), min(1.0, lueur) * 0.92);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.10, 0.045, 0.05), min(1.0, nec) * 0.88);
}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += teinteZ * max(0.0, lueur - 0.6) * 0.8;');
  };
  return m;
}
/**
 * Cerveau. `aires` : { id: force de 0 à 1 } ; `abimee` : aire détruite ; `onZone(id, point)` : zone
 * touchée ; `gauche` : seul l'hémisphère gauche est dessiné en entier.
 */
export function CerveauDetaille({ aires = {}, abimee = null, onZone, fin = true, ...props }) {
  const { qualite } = useAmbiance();
  const seg = fin ? (qualite === 'basse' ? 56 : 92) : 36;
  const mat = useMemo(() => materiauCortex(), []);
  useEffect(() => () => mat.dispose(), [mat]);
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.1) * 6) : 1;
    const { uA, uN } = mat.userData.u;
    ORDRE_ZONES.forEach((id, i) => {
      const f = aires[id] ?? 0;
      const vise = f >= 1 && anime ? 0.86 + 0.14 * Math.sin(TEMPS.value * 5) : f;
      const [v, c] = [uA.value[i >> 2], i & 3];
      v.setComponent(c, v.getComponent(c) + (vise - v.getComponent(c)) * k);
      const w = uN.value[i >> 2];
      w.setComponent(c, w.getComponent(c) + ((abimee === id ? 1 : 0) - w.getComponent(c)) * k);
    });
  });
  const lisseMat = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35 }), []);
  const ref = useRef();
  const toucher = onZone && ((e) => {
    if (e.delta > 6) return;
    const q = ref.current.worldToLocal(e.point.clone());
    const id = zoneEn(q.x, q.y);
    e.stopPropagation();
    onZone(id, [q.x, q.y, q.z]);
  });
  return (
    <group {...props} ref={ref}>
      <mesh geometry={hemisphere(1, seg)} material={mat} castShadow receiveShadow onClick={toucher} />
      <mesh geometry={hemisphere(-1, fin ? 56 : 32)} material={mat} castShadow receiveShadow />
      <mesh geometry={cervelet()} material={lisseMat} castShadow receiveShadow />
      <mesh geometry={tronc()} castShadow receiveShadow>
        <meshPhysicalMaterial color="#e6c2ac" roughness={0.45} clearcoat={0.4} />
      </mesh>
    </group>
  );
}

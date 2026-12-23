'use client';
// Matières des sédiments et des roches : textures calculées (galets, sable, argile, coquilles, sel, craie),
// grains de quartz usés ou non, coquillages.
import { useMemo } from 'react';
import * as THREE from 'three';
import { alea, fbm2, fbm3, lisse, worley2 } from '../svt3d/bruit';
import { fabriquer, rgb } from '../svt3d/textures';

const mel = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const GALETS = ['#8d8377', '#a89a86', '#6f6a64', '#b9a58c', '#7d6350', '#c9bfae'].map(rgb);
const PEINTRES = {
  galets: (u, v, o) => {
    const [d1, d2, id] = worley2(u * 9, v * 9, 9, 3);
    const b = lisse(0.03, 0.2, d2 - d1);
    const f = fbm2(u * 40, v * 40, { periode: 40, octaves: 3 });
    o.c = mel(rgb('#5b4c3a'), GALETS[Math.floor(id * 5.99)], b).map((x) => x * (0.86 + 0.3 * f + 0.12 * (1 - d1)));
    o.h = b * (0.9 - 0.5 * d1 * d1) + 0.08 * f;
    o.r = 0.82;
  },
  sable: (u, v, o) => {
    const [d1, d2, id] = worley2(u * 80, v * 80, 80, 6);
    const n = fbm2(u * 6, v * 6, { periode: 6 });
    const lit = Math.sin((v * 26 + 1.3 * fbm2(u * 3, v * 3, { periode: 3 })) * Math.PI * 2);
    o.c = mel(rgb('#d9b173'), rgb(id > 0.86 ? '#8a5f34' : id > 0.5 ? '#efd6a2' : '#c99a58'), 0.6).map((x) => x * (0.9 + 0.14 * n + 0.05 * lit));
    o.h = 0.4 + 0.5 * lisse(0, 0.4, d2 - d1) + 0.1 * lit;
    o.r = 0.92;
  },
  argile: (u, v, o) => {
    const w = fbm2(u * 3, v * 3, { periode: 3 });
    const lit = Math.sin((v * 34 + 1.6 * w) * Math.PI * 2);
    const n = fbm2(u * 14, v * 60, { octaves: 3, periode: 0 });
    o.c = mel(rgb('#6b747c'), rgb('#8d938f'), 0.5 + 0.35 * lit + 0.4 * w).map((x) => x * (0.95 + 0.12 * n));
    o.h = 0.5 + 0.2 * lit + 0.1 * n;
    o.r = 0.62;
  },
  coquilles: (u, v, o) => {
    const n = fbm2(u * 22, v * 22, { periode: 22, octaves: 3 });
    let c = mel(rgb('#dfd0ac'), rgb('#c9b58a'), 0.5 + 0.5 * n);
    let h = 0.3 + 0.2 * n;
    // Débris de coquilles : arcs clairs, dans tous les sens.
    for (const [k, g] of [[11, 4], [17, 9]]) {
      const x = u * k;
      const y = v * k;
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) {
          const X = Math.floor(x) + i;
          const Y = Math.floor(y) + j;
          const q = Math.abs(Math.sin(((X + k) % k) * 127.1 + ((Y + k) % k) * 311.7 + g) * 43758.5453);
          const a = (q % 1) * 6.28;
          const [cx, cy] = [X + 0.5 + 0.35 * Math.sin(q * 3), Y + 0.5 + 0.35 * Math.cos(q * 5)];
          const [dx, dy] = [x - cx, y - cy];
          const r = Math.hypot(dx, dy);
          const t = Math.atan2(dy, dx) - a;
          const ouvert = Math.cos(t) > -0.15 ? 1 : 0;
          const e = ouvert * lisse(0.075, 0.03, Math.abs(r - 0.34 - 0.1 * Math.sin(q * 9)));
          if (e > 0) {
            c = mel(c, rgb(q * 7 % 1 > 0.5 ? '#fbf4e2' : '#b98f6b'), e);
            h = Math.max(h, 0.3 + 0.6 * e);
          }
        }
    }
    o.c = c;
    o.h = h;
    o.r = 0.8;
  },
  sel: (u, v, o) => {
    const [d1, d2, id] = worley2(u * 16, v * 16, 16, 8);
    const f = fbm2(u * 30, v * 30, { periode: 30, octaves: 2 });
    const facette = 0.5 + 0.5 * Math.sin(id * 40 + (u * Math.cos(id * 6.28) + v * Math.sin(id * 6.28)) * 90);
    o.c = mel(rgb('#cfdfe8'), rgb('#ffffff'), 0.35 + 0.5 * facette * lisse(0, 0.1, d2 - d1)).map((x) => x * (0.96 + 0.05 * f));
    o.h = lisse(0, 0.14, d2 - d1) * (0.6 + 0.4 * id) + 0.1 * facette;
    o.r = 0.16 + 0.25 * (1 - facette);
  },
  craie: (u, v, o) => {
    const n = fbm2(u * 7, v * 7, { periode: 7 });
    const f = fbm2(u * 50, v * 50, { periode: 50, octaves: 2 });
    o.c = [0.95, 0.945, 0.91].map((x) => x * (0.97 + 0.05 * n + 0.03 * f));
    o.h = 0.5 + 0.3 * n + 0.1 * f;
    o.r = 1;
  },
};
export const matiere = (id) => fabriquer(`sediment-${id}`, PEINTRES[id], { relief: { galets: 3.2, sable: 1.2, argile: 0.9, coquilles: 2.6, sel: 2.2, craie: 0.9 }[id] });

// ——— Grain de quartz ——————————————————————————————————————————————————————————————————————————————
/** Grain de quartz qui s'use : forme anguleuse (cible 0) mélangée à une forme arrondie (cible 1). */
export function geoGrain(graine = 1, detail = 40) {
  const r = alea(graine);
  const plans = Array.from({ length: 15 }, () => {
    const n = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
    return { n, d: 0.72 + 0.3 * r() };
  });
  for (const a of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) plans.push({ n: new THREE.Vector3(...a).add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.5)).normalize(), d: 0.85 + 0.25 * r() });
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  const rond = new Float32Array(p.count * 3);
  const nRond = new Float32Array(p.count * 3);
  const nVif = new Float32Array(p.count * 3);
  const e = [1.02 + 0.1 * r(), 0.86 + 0.08 * r(), 0.94 + 0.08 * r()];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let R = 9;
    let q = plans[0];
    for (const x of plans) {
      const c = x.n.dot(v);
      if (c > 0.05 && x.d / c < R) {
        R = x.d / c;
        q = x;
      }
    }
    R = Math.min(R, 1.35);
    // Éclats en vaguelettes sur les cassures.
    const w = 0.012 * Math.sin(20 * Math.hypot(v.x - q.n.y, v.y - q.n.z, v.z - q.n.x));
    const k = 0.93 + 0.05 * fbm3(v.x * 1.6 + graine, v.y * 1.6, v.z * 1.6, 2);
    rond.set([v.x * k * e[0], v.y * k * e[1], v.z * k * e[2]], i * 3);
    const m = new THREE.Vector3(v.x / e[0], v.y / e[1], v.z / e[2]).normalize();
    nRond.set([m.x, m.y, m.z], i * 3);
    const t = q.n.clone().addScaledVector(v, 0.12 + w * 6).normalize();
    nVif.set([t.x, t.y, t.z], i * 3);
    p.setXYZ(i, v.x * (R + w), v.y * (R + w), v.z * (R + w));
  }
  g.setAttribute('normal', new THREE.BufferAttribute(nVif, 3));
  g.morphTargetsRelative = false;
  g.morphAttributes.position = [new THREE.BufferAttribute(rond, 3)];
  g.morphAttributes.normal = [new THREE.BufferAttribute(nRond, 3)];
  return g;
}
const piqures = () =>
  fabriquer('piqures', (u, v, o) => {
    const [d] = worley2(u * 96, v * 96, 96, 2);
    o.c = [1, 1, 1];
    o.h = lisse(0, 0.5, d);
    o.r = 1;
  }, { taille: 1024, relief: 0.9 });
/** Aspect du grain : vif et vitreux, poli par l'eau, ou dépoli par le vent. */
export function materiauGrain() {
  const t = piqures();
  const m = new THREE.MeshPhysicalMaterial({ color: '#e8d3ac', roughness: 0.35, clearcoat: 0.3, clearcoatRoughness: 0.2, normalMap: t.normalMap, normalScale: new THREE.Vector2(0, 0) });
  const clair = new THREE.Color('#e9d2a8');
  const poli = new THREE.Color('#e6bd78');
  const mat = new THREE.Color('#efe3cd');
  m.userData.user = (u, agent) => {
    const vent = agent === 'vent';
    m.color.copy(clair).lerp(vent ? mat : poli, u);
    m.roughness = 0.38 + (vent ? 0.62 : -0.3) * u;
    m.clearcoat = vent ? 0.3 * (1 - u) : 0.3 + 0.7 * u;
    m.clearcoatRoughness = vent ? 0.3 : 0.2 - 0.16 * u;
    m.normalScale.setScalar(vent ? 0.75 * u : 0);
  };
  return m;
}

/** Valve de coquillage, côtes rayonnantes ; largeur 1. */
export function geoCoquille() {
  const [n, m] = [48, 14];
  const pos = [];
  const idx = [];
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 1.16 - 0.08 * Math.PI;
      const t = j / m;
      const R = 0.5 * t * (1 + 0.035 * Math.cos(i * Math.PI * 0.67));
      const c = 0.03 * t * Math.cos((i / n) * 60) + 0.012 * Math.sin(t * 34);
      pos.push(Math.cos(a) * R, Math.sin(a) * R * 0.95, 0.2 * Math.sin(Math.min(1, t * 1.02) * Math.PI * 0.62) - 0.2 + c * 0.6 + 0.2 * (1 - t) * t);
      if (i < n && j < m) {
        const q = j * (n + 1) + i;
        idx.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
export const useMatCoquille = () => useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f1dfc6', roughness: 0.45, clearcoat: 0.4, side: THREE.DoubleSide }), []);

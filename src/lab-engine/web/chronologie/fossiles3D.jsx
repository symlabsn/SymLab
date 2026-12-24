'use client';
// Fossiles en relief (bibliothèque du poste « falaises ») : trilobite, ammonite, nummulites, mésosaure, coquille d'arche,
// chacun sculpté par le calcul et posé sur sa gangue de roche. Taille : environ 1 unité.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { alea, fbm2, fbm3, lisse } from '../svt3d/bruit';
import { rocher } from '../svt3d/geometrie';
import { ASPECTS, materiauRoche } from '../svt3d/roche-solide';

/** Surface z = h(x, y) sur un disque aplati de demi-axes a et b ; `ton(x, y, h)` : clarté de 0 à 1. */
function relief(a, b, h, ton, c1, c2, n = 150, m = 110) {
  const pos = []; const col = []; const idx = []; const [A, B, C] = [new THREE.Color(c1), new THREE.Color(c2), new THREE.Color()];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const r = j / m; const t = (i / n) * Math.PI * 2; const [x, y] = [Math.cos(t) * r * a, Math.sin(t) * r * b]; const z = h(x, y, r); pos.push(x, y, z); C.lerpColors(A, B, Math.min(1, Math.max(0, ton(x, y, z, r)))); col.push(C.r, C.g, C.b); if (i < n && j < m) { const k = j * (n + 1) + i; idx.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const matPoli = (r = 0.5, v = 0.35) => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: r, clearcoat: v, clearcoatRoughness: 0.35, side: THREE.DoubleSide });

/** Trilobite : tête en croissant avec deux yeux, treize anneaux, queue ; trois lobes en long. */
function geoTrilobite() {
  const [a, b] = [0.42, 0.62];
  const h = (x, y) => {
    const v = y / b; const large = Math.sqrt(Math.max(0, 1 - v * v)); const u = x / (a * large + 1e-4);
    const axe = Math.abs(u) < 0.36 ? 0.075 * Math.cos((u / 0.36) * 1.5708) : 0; const cotes = 0.1 * (1 - Math.abs(u) ** 2.4) * large;
    let z = cotes + axe * large ** 0.4;
    if (v < 0.42 && v > -0.72) { const p = (0.42 - v) / 1.14; const s = p * 13 + (Math.abs(u) > 0.36 ? 0.8 * (Math.abs(u) - 0.36) : 0); z += 0.017 * (0.5 - Math.abs((s % 1) - 0.5)) * 2 * large ** 0.3 - 0.012; }
    if (v <= -0.72) z += 0.006 * Math.cos(Math.atan2(v + 0.62, u * 0.6) * 11);
    if (v >= 0.42) { z += 0.012 * lisse(0.42, 0.46, v); const gl = Math.hypot(u * 0.9, (v - 0.62) * 2.4); z += 0.07 * Math.max(0, 1 - gl * gl * 2.4); for (const s of [-1, 1]) { const d = Math.hypot((u - s * 0.52) * 1.05, (v - 0.6) * 1.25); z += 0.085 * Math.max(0, 1 - (d / 0.17) ** 2); } }
    if (Math.abs(Math.abs(u) - 0.38) < 0.05 && v < 0.8) z -= 0.02 * (1 - Math.abs(Math.abs(u) - 0.38) / 0.05);
    return z + 0.004 * fbm2(x * 30, y * 30, { octaves: 3 });
  };
  const corps = relief(a, b, h, (x, y, z) => z * 5 + 0.2 * fbm2(x * 9, y * 9), '#2b1a12', '#a8693e', 170, 130);
  return corps;
}
/** Ammonite : tube enroulé en spirale, de plus en plus gros, orné de côtes. */
function geoAmmonite() {
  const pos = []; const col = []; const idx = []; const [n, m] = [1300, 12]; const c = new THREE.Color(); const [A, B] = [new THREE.Color('#5a4632'), new THREE.Color('#d9b98a')];
  const tours = 5.4; const b = 0.0705; // chaque tour est 1,56 fois plus grand que le précédent et le touche
  for (let i = 0; i <= n; i++) {
    const t = i / n; const th = t * tours * 6.2832; const R = Math.exp(b * th); const r = 0.255 * R;
    const cote = Math.sin(th * 27); const k = 1 + 0.07 * Math.max(-0.5, cote) * lisse(0.1, 0.4, t) * (t > 0.93 ? Math.max(0, (1 - t) / 0.07) : 1);
    for (let j = 0; j <= m; j++) { const p = (j / m) * 6.2832; const rr = r * k; const x0 = R + Math.cos(p) * rr * 1.05; const z = Math.sin(p) * rr * 1.05; pos.push(Math.cos(th) * x0, Math.sin(th) * x0, z); const f = 0.42 + 0.35 * cote + 0.25 * Math.sin(p) + 0.3 * fbm3(Math.cos(th) * x0 * 0.2, Math.sin(th) * x0 * 0.2, z * 0.2, 3); c.lerpColors(A, B, Math.min(1, Math.max(0, f))); col.push(c.r, c.g, c.b); if (i < n && j < m) { const q = i * (m + 1) + j; idx.push(q, q + m + 1, q + 1, q + 1, q + m + 1, q + m + 2); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); g.center();
  const s = 1.12 / (g.boundingBox.max.x - g.boundingBox.min.x); g.scale(s, s, s); return g;
}
/** Nummulites : lentilles entières et une lentille coupée qui montre sa spirale de petites loges. */
function geoNummulite(coupee) {
  const h = (x, y, r) => {
    if (!coupee) return 0.075 * Math.sqrt(Math.max(0, 1 - r * r)) + 0.004 * Math.cos(Math.atan2(y, x) * 24 + r * 9) * r;
    const th = Math.atan2(y, x) / 6.2832; const s = (r * 9 - th) % 1; const mur = Math.abs(((s + 1) % 1) - 0.5) > 0.36; const nb = Math.floor(r * 9 - th); const loge = Math.abs(((th * (8 + nb * 5)) % 1 + 1) % 1 - 0.5) > 0.42;
    return 0.03 + (mur || loge ? 0.012 : 0);
  };
  return relief(0.3, 0.3, h, (x, y, z, r) => (coupee ? (z > 0.035 ? 0.95 : 0.12) : 0.55 + 0.35 * fbm2(x * 12, y * 12) - 0.3 * r ** 6), '#8a6a48', '#f0dcb4', coupee ? 220 : 48, coupee ? 100 : 16);
}
/** Os : tube effilé le long de points, avec des extrémités renflées. */
function os(points, r, renfle = 1.35) {
  const c = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))); const n = Math.max(6, points.length * 5); const g = new THREE.TubeGeometry(c, n, 1, 8, false); const p = g.attributes.position; const q = new THREE.Vector3(); const o = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { const t = Math.floor(i / 9) / n; c.getPointAt(Math.min(1, t), o); q.fromBufferAttribute(p, i).sub(o); const k = (Array.isArray(r) ? r[0] + (r[1] - r[0]) * t : r) * (1 + (renfle - 1) * Math.abs(2 * t - 1) ** 6); p.setXYZ(i, o.x + q.x * k, o.y + q.y * k, o.z + q.z * k); }
  g.computeVertexNormals(); g.deleteAttribute('uv'); return g;
}
/** Mésosaure : long museau garni de dents fines, corps mince, quatre pattes palmées, longue queue. */
function geoMesosaure() {
  const l = []; const colonne = (t) => { const x = -0.44 + 1.24 * t; return [x, 0.13 * Math.sin(t * 5.2 + 0.4) * (0.4 + 0.8 * t), 0.02]; };
  for (let i = 0; i < 58; i++) { const t = i / 57; const [x, y, z] = colonne(t); const s = 0.017 * (1 - 0.72 * Math.max(0, t - 0.35) / 0.65); const g = new THREE.SphereGeometry(s, 8, 6).toNonIndexed(); g.scale(0.62, 1.25, 1); g.deleteAttribute('uv'); g.translate(x, y, z); l.push(g); if (t > 0.06 && t < 0.42) for (const c of [-1, 1]) { const L = 0.15 * Math.sin(((t - 0.03) / 0.42) * Math.PI) ** 0.6; l.push(os([[x, y, z], [x + 0.02, y + c * L * 0.6, z + 0.018], [x + 0.055, y + c * L, z - 0.004]], [0.0085, 0.0045], 1)); } if (t > 0.45 && t < 0.92) for (const c of [-1, 1]) l.push(os([[x, y, z], [x + 0.012, y + c * 0.045 * (1 - t), z]], 0.003, 1)); }
  const [cx, cy] = colonne(0);
  l.push(os([[cx, cy, 0.02], [cx - 0.05, cy + 0.01, 0.03], [cx - 0.1, cy + 0.005, 0.03]], [0.02, 0.034], 1));
  for (const c of [-1, 1]) l.push(os([[cx - 0.09, cy + c * 0.02, 0.025], [cx - 0.2, cy + c * 0.017 - 0.01, 0.022], [cx - 0.32, cy + c * 0.004 - 0.02, 0.018]], [0.014, 0.004], 1));
  for (let i = 0; i < 26; i++) for (const c of [-1, 1]) { const t = i / 26; const x = cx - 0.12 - 0.19 * t; const y = cy - 0.01 - 0.01 * t + c * (0.018 - 0.013 * t); l.push(os([[x, y, 0.022], [x - 0.004, y + c * 0.022, 0.016]], [0.0024, 0.0008], 1)); }
  const patte = (t0, c, L, arriere) => { const [x, y, z] = colonne(t0); const e = [x + (arriere ? 0.05 : 0.02), y + c * 0.12 * L, z]; const p = [e[0] + (arriere ? 0.07 : 0.05), e[1] + c * 0.09 * L, z - 0.004]; l.push(os([[x, y + c * 0.03, z], e], 0.0115), os([e, p], 0.0075), os([[e[0], e[1] + c * 0.008, e[2]], [p[0] + 0.012, p[1], p[2]]], 0.006)); for (let d = 0; d < 5; d++) { const a = (d - 1.2) * 0.32 + (arriere ? 0.25 : 0.1); const D = 0.11 * L * (1 - 0.09 * Math.abs(d - 2)); l.push(os([[p[0] + d * 0.006, p[1], p[2]], [p[0] + Math.sin(a) * D * 0.55, p[1] + c * Math.cos(a) * D * 0.55, 0.012], [p[0] + Math.sin(a) * D, p[1] + c * Math.cos(a) * D, 0.008]], [0.0052, 0.0028], 1.2)); } };
  for (const c of [-1, 1]) { patte(0.08, c, 0.8, false); patte(0.4, c, 1, true); }
  const g = mergeGeometries(l.map((x) => { const y = x.index ? x.toNonIndexed() : x; for (const k of Object.keys(y.attributes)) if (!['position', 'normal'].includes(k)) y.deleteAttribute(k); return y; }), false);
  l.forEach((x) => x.dispose());
  g.computeVertexNormals(); const p = g.attributes.position; const col = new Float32Array(p.count * 3); const [A, B, C] = [new THREE.Color('#2a1a12'), new THREE.Color('#7c5436'), new THREE.Color()]; for (let i = 0; i < p.count; i++) { C.lerpColors(A, B, 0.5 + 0.6 * fbm3(p.getX(i) * 14, p.getY(i) * 14, p.getZ(i) * 14, 3) + p.getZ(i) * 7); col.set([C.r, C.g, C.b], 3 * i); } g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
/** Coquille d'arche (« pagne ») : bombée, à grosses côtes rayonnantes, crochet décalé. */
function geoArche() {
  const pos = []; const col = []; const idx = []; const [n, m] = [150, 36]; const c = new THREE.Color(); const [A, B] = [new THREE.Color('#a5835c'), new THREE.Color('#fbf1dc')];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
    const v = j / m; const a = (i / n) * Math.PI * 1.7 - Math.PI * 0.35 - 1.5708 + 0.0; const w = Math.pow(v, 0.8); const cote = Math.cos((i / n) * 6.2832 * 13);
    const large = 0.52 * (1 + 0.1 * Math.sin(a)); const [x, y] = [Math.cos(a) * w * large * 1.06 + 0.1 * (1 - w), -Math.sin(a) * -w * 0.47 * (Math.sin(a) > 0 ? 0.62 : 1.08) + 0.26 * (1 - w)];
    const z = 0.36 * Math.sin(Math.PI * Math.min(1, 0.18 + 0.82 * (1 - v)) * 0.5) * (1 - v ** 3.4) + 0.016 * cote * v ** 0.6 * (1 - 0.3 * v); pos.push(x, y, z);
    const stries = Math.sin(v * 46 + 2 * fbm2(x * 4, y * 4)); c.lerpColors(A, B, Math.min(1, Math.max(0, 0.62 + 0.24 * cote + 0.12 * stries - 0.25 * lisse(0.86, 1, v)))); col.push(c.r, c.g, c.b);
    if (i < n && j < m) { const q = j * (n + 1) + i; idx.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const cache = new Map();
const unique = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
/** Dalle de roche au bord cassé, dessus vers +z. */
function geoDalle(l, h, e, graine) {
  return unique(`dalle${l}${h}${e}${graine}`, () => {
    const s = new THREE.Shape(); const N = 60; for (let i = 0; i <= N; i++) { const a = (i / N) * 6.2832; const k = 0.93 + 0.1 * fbm2(Math.cos(a) * 1.6 + graine, Math.sin(a) * 1.6, { octaves: 4 }); const q = (Math.abs(Math.cos(a)) ** 4 + Math.abs(Math.sin(a)) ** 4) ** -0.25; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q * l * k, Math.sin(a) * q * h * k); }
    const g = new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 4 }); g.translate(0, 0, -e - 0.02); return g;
  });
}
function Gangue({ roche, l = 0.62, h = 0.72, e = 0.12, graine = 3, echelle = 1.4 }) {
  const r = useMemo(() => materiauRoche({ ...ASPECTS[roche], tache: roche === 'calcaire' ? 0.25 : ASPECTS[roche].tache }, { echelle }), [roche, echelle]);
  useEffect(() => () => r.mat.dispose(), [r]);
  return <mesh geometry={geoDalle(l, h, e, graine)} material={r.mat} castShadow receiveShadow />;
}
/** Un fossile debout, face vers +z, centré. `roche` : matière de la dalle qui le porte. */
export function FossileRelief({ id, roche = 'calcaire', dalle = true, ...props }) {
  const mat = useMemo(() => matPoli(id === 'mesosaure' ? 0.62 : 0.48, id === 'ammonite' || id === 'trilobite' ? 0.55 : 0.25), [id]);
  useEffect(() => () => mat.dispose(), [mat]);
  const petits = useMemo(() => { const h = alea(4); return Array.from({ length: 9 }, (_, i) => [[-0.34, 0.36], [0.05, 0.46], [0.38, 0.32], [-0.42, -0.02], [0.44, -0.08], [-0.3, -0.4], [0.06, -0.5], [0.36, -0.44], [0.0, 0.02]][i].concat(0.42 + 0.3 * h(), h() * 0.5 - 0.25, h() * 0.5 - 0.25)); }, []);
  return (
    <group {...props}>
      {id === 'trilobite' && <>{dalle && <Gangue roche={roche} graine={3} />}<mesh geometry={unique('trilobite', geoTrilobite)} material={mat} castShadow receiveShadow /></>}
      {id === 'ammonite' && <>{dalle && <Gangue roche={roche} l={0.7} h={0.68} graine={7} />}<mesh geometry={unique('ammonite', geoAmmonite)} material={mat} position={[0, 0, 0.05]} castShadow receiveShadow /></>}
      {id === 'nummulite' && <>{dalle && <Gangue roche={roche} l={0.72} h={0.72} graine={11} />}{petits.map(([x, y, s, rx, ry], i) => i === 8 ? null : <mesh key={i} geometry={unique('num', () => geoNummulite(false))} material={mat} position={[x, y, 0.01]} rotation={[rx, ry, 0]} scale={s} castShadow />)}<mesh geometry={unique('numc', () => geoNummulite(true))} material={mat} position={[0, -0.02, 0.03]} scale={1.05} castShadow /></>}
      {id === 'mesosaure' && <>{dalle && <Gangue roche={roche} l={0.98} h={0.46} e={0.09} graine={14} echelle={1.1} />}<mesh geometry={unique('mesosaure', geoMesosaure)} material={mat} position={[-0.02, -0.02, 0.0]} castShadow receiveShadow /></>}
      {id === 'coquille' && <>{dalle && <Gangue roche={roche} l={0.7} h={0.62} graine={5} />}<mesh geometry={unique('arche', geoArche)} material={mat} position={[-0.03, 0.0, 0.0]} castShadow receiveShadow /></>}
    </group>
  );
}
/** Bloc de roche au pied de la falaise. */
export function Eboulis({ roche, places, graine = 2 }) {
  const r = useMemo(() => materiauRoche(ASPECTS[roche], { echelle: 1.2 }), [roche]);
  useEffect(() => () => r.mat.dispose(), [r]);
  const g = useMemo(() => [0, 1, 2].map((i) => rocher(1, graine + i, { detail: 3, aplati: 0.7, rugosite: 0.3 })), [graine]);
  useEffect(() => () => g.forEach((x) => x.dispose()), [g]);
  return places.map(([x, y, z, s, a], i) => <mesh key={i} geometry={g[i % 3]} material={r.mat} position={[x, y, z]} rotation={[0, a, 0]} scale={s} castShadow receiveShadow />);
}

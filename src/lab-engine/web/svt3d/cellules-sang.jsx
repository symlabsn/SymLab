'use client';
// Cellules du sang en volume : hématies (loupe.jsx), hématies en faucille, globules blancs à noyau visible, plaquettes ;
// écoulement dans un vaisseau ouvert. Le vaisseau est couché le long de x, ouvert vers l'avant.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useAnime } from '../figures/Objets3D';
import { alea, fbm3 } from './bruit';
import { boyau } from './corps';
import { globule } from './loupe';

const cache = {};
const unique = (k, f) => (cache[k] ??= f());
/** Hématie en faucille (longueur ≈ 2,6 pour un rayon d'hématie de 1). */
export const faucille = () => unique('faucille', () => { const g = boyau(Array.from({ length: 11 }, (_, i) => { const a = -1.25 + (i / 10) * 2.5; return [Math.sin(a) * 1.45, Math.cos(a) * 1.05 - 0.75, 0]; }), (u) => 0.4 * Math.pow(Math.sin(Math.PI * (0.03 + 0.94 * u)), 0.85) + 0.02, 40, 12); g.scale(1, 1, 0.6); g.computeVertexNormals(); return g; });
const bosses = (r, amp, freq, seg = 28) => { const g = new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)); const p = g.attributes.position; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + amp * fbm3(v.x * freq + 3, v.y * freq, v.z * freq, 3); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; };
const membrane = () => unique('membrane', () => bosses(1, 0.16, 3.2));
export const plaquette = () => unique('plaquette', () => { const g = bosses(1, 0.5, 2.4, 14); g.scale(1, 0.55, 1); return g; });
/** Noyaux : lobes du polynucléaire, boule du lymphocyte, haricot du monocyte, gros noyau du blaste. */
const NOYAUX = {
  polynucleaire: () => unique('n-poly', () => mergeGeometries([[-0.42, 0.18, 0.05], [0.02, 0.4, 0.1], [0.42, 0.08, 0], [0.12, -0.36, 0.08]].map(([x, y, z]) => bosses(0.29, 0.12, 4, 16).translate(x, y, z)).concat([boyau([[-0.42, 0.18, 0.05], [0.02, 0.4, 0.1], [0.42, 0.08, 0], [0.12, -0.36, 0.08]], 0.075, 30, 8)]))),
  lymphocyte: () => unique('n-lym', () => bosses(0.82, 0.07, 3)),
  monocyte: () => unique('n-mono', () => boyau([[-0.4, -0.28, 0], [-0.46, 0.18, 0], [0, 0.42, 0.05], [0.46, 0.18, 0], [0.4, -0.28, 0]], (u) => 0.33 * Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * u)), 0.4), 36, 14)),
  blaste: () => unique('n-bla', () => bosses(0.84, 0.16, 2)),
};
/** Géométrie du noyau d'un globule blanc de rayon 1. */
export const noyau = (type) => NOYAUX[type]();
const mats = () => unique('mats', () => ({
  cytoplasme: new THREE.MeshPhysicalMaterial({ color: '#dfe3ff', roughness: 0.3, clearcoat: 0.7, transparent: true, opacity: 0.4, depthWrite: false }),
  noyau: new THREE.MeshPhysicalMaterial({ color: '#6a37a8', roughness: 0.5, clearcoat: 0.3 }),
  plaquette: new THREE.MeshPhysicalMaterial({ color: '#c79be0', roughness: 0.45, clearcoat: 0.4 }),
}));
/** Globule blanc de rayon 1. */
export function Leucocyte({ type = 'polynucleaire', ...props }) {
  const m = mats();
  return (
    <group {...props}>
      <mesh geometry={NOYAUX[type]()} material={m.noyau} />
      <mesh geometry={membrane()} material={m.cytoplasme} renderOrder={4} />
    </group>
  );
}
export const matPlaquette = () => mats().plaquette;
export const matHematie = (couleur) => unique(`h${couleur}`, () => new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.4 }));

/**
 * Écoulement dans un vaisseau de longueur `l` et de rayon `r` : `nombre` hématies, part de `faucilles`,
 * `blancs` (types), `plaquettes`, `vitesse` ; `bouchon` (0 à 1) : les cellules s'entassent au milieu.
 */
export function Ecoulement({ l = 7, r = 1, nombre = 70, faucilles = 0, blancs = ['polynucleaire', 'lymphocyte'], plaquettes = 14, vitesse = 0.6, couleur = '#cf2f27', taille = 0.2, bouchon = 0, pouls = 0, graine = 5, rayon = null }) {
  const N = 130;
  const refs = { h: useRef(), f: useRef(), p: useRef(), b: useRef() };
  const temps = useRef(0);
  const vu = useRef({ vitesse, bouchon, faucilles, nombre });
  const c = useMemo(() => { const g = alea(graine); return Array.from({ length: N }, (_, i) => ({ u: (i * 0.61803) % 1, a: g() * 6.283, d: Math.sqrt(g()), w: g(), q: g() * 6, k: 0.9 + g() * 0.2 })); }, [graine]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const lieu = (p, t, marge) => {
    const v = 1.25 - 0.6 * p.d * p.d;
    let u = (((p.u + (t * v) / l) % 1) + 1) % 1;
    const b = vu.current.bouchon;
    if (b > 0.01) u = u + (0.5 + (p.w - 0.5) * 0.34 - u) * b * 0.82;
    const x = (u - 0.5) * l;
    const R = (rayon ? rayon(x) : r) - marge;
    return [x, Math.sin(p.a) * p.d * R, Math.cos(p.a) * p.d * R * 0.9, Math.min(1, Math.min(u, 1 - u) * 22)];
  };
  useAnime((t, dt) => {
    const q = dt >= 1 ? 1 : 1 - Math.exp(-dt * 1.8);
    for (const [k, v] of [['vitesse', vitesse], ['bouchon', bouchon], ['faucilles', faucilles], ['nombre', nombre]]) vu.current[k] += (v - vu.current[k]) * q;
    temps.current += (dt >= 1 ? 0 : dt) * vu.current.vitesse * (1 + pouls * Math.max(0, Math.sin(t * 7.3)) * 1.6);
    const T = temps.current;
    c.forEach((p, i) => {
      const [x, y, z, e] = lieu(p, T, taille);
      const la = i < vu.current.nombre ? 1 : 0;
      const f = p.w < vu.current.faucilles ? 1 : 0;
      o.position.set(x, y, z);
      o.rotation.set(p.q + T * 0.9 * p.k, p.a + T * 0.6, p.q * 2 + T * 0.4);
      o.scale.setScalar(Math.max(1e-4, taille * p.k * e * la * (1 - f)));
      o.updateMatrix();
      refs.h.current.setMatrixAt(i, o.matrix);
      o.scale.setScalar(Math.max(1e-4, taille * 0.95 * p.k * e * la * f));
      o.updateMatrix();
      refs.f.current.setMatrixAt(i, o.matrix);
    });
    refs.h.current.instanceMatrix.needsUpdate = refs.f.current.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 40; i++) {
      const p = c[(i * 3 + 1) % N];
      const [x, y, z, e] = lieu({ ...p, u: (p.u + 0.5) % 1, a: p.a + 2 }, T, 0.06);
      o.position.set(x, y, z);
      o.rotation.set(T + i, T * 0.7, i);
      o.scale.setScalar(Math.max(1e-4, taille * 0.4 * e * (i < plaquettes ? 1 : 0)));
      o.updateMatrix();
      refs.p.current.setMatrixAt(i, o.matrix);
    }
    refs.p.current.instanceMatrix.needsUpdate = true;
    refs.b.current.children.forEach((g, i) => {
      const [x, y, z, e] = lieu({ u: (i + 0.35) / blancs.length, a: i * 2.1, d: 0.62, w: 0.5 }, T * 0.7, taille * 1.7);
      g.position.set(x, y, z);
      g.rotation.set(T * 0.5 + i, T * 0.3, 0);
      g.scale.setScalar(Math.max(1e-4, taille * 1.6 * e * (blancs[i] === 'lymphocyte' ? 0.72 : blancs[i] === 'monocyte' ? 1.2 : 1)));
    });
  });
  return (
    <group>
      <instancedMesh ref={refs.h} args={[globule(), matHematie(couleur), N]} frustumCulled={false} castShadow />
      <instancedMesh ref={refs.f} args={[faucille(), matHematie('#a81f2a'), N]} frustumCulled={false} castShadow />
      <instancedMesh ref={refs.p} args={[plaquette(), matPlaquette(), 40]} frustumCulled={false} />
      <group ref={refs.b}>{blancs.map((b, i) => <Leucocyte key={`${b}${i}`} type={b} />)}</group>
    </group>
  );
}
/** Paroi d'un vaisseau ouvert vers l'avant : couche interne lisse, muscle, enveloppe. `rayon(x)` donne la lumière. */
export function ParoiVaisseau({ l = 7, r = 1, ep = 0.22, rayon = null, couleurs = ['#f0a79a', '#c4574c', '#e6c9a8'], ouverture = 1.9 }) {
  const cle = rayon ? Array.from({ length: 9 }, (_, i) => rayon((i / 8 - 0.5) * l).toFixed(2)).join() : '';
  const [couches, bords] = useMemo(() => {
    const R = rayon ?? (() => r);
    // angle mesuré autour de x ; la partie ouverte est tournée vers +z et un peu vers le haut
    const [a0, a1] = [0.25 + ouverture / 2, 0.25 + Math.PI * 2 - ouverture / 2];
    const nappe = (e, bosse) => { const g = new THREE.PlaneGeometry(1, 1, 110, 44); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * l; const a = a0 + (p.getY(i) + 0.5) * (a1 - a0); const q = (e === 0 ? R(x) : r + e) + bosse * fbm3(x * 1.6, Math.cos(a) * 2, Math.sin(a) * 2, 3); p.setXYZ(i, x, Math.sin(a) * q, Math.cos(a) * q); } g.computeVertexNormals(); return g; };
    const bord = (e0, e1) => mergeGeometries([a0, a1].map((a) => { const g = new THREE.PlaneGeometry(1, 1, 110, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * l; const q = p.getY(i) < 0 ? (e0 === 0 ? R(x) : r + e0) : r + e1; p.setXYZ(i, x, Math.sin(a) * q, Math.cos(a) * q); } g.computeVertexNormals(); return g; }));
    const e = [0, ep * 0.18, ep * 0.72, ep];
    return [[nappe(0, 0.012), nappe(ep, 0.02)], [bord(e[0], e[1]), bord(e[1], e[2]), bord(e[2], e[3])]];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [l, r, ep, cle, ouverture]);
  const bout = useMemo(() => { const [a0, a1] = [0.25 + ouverture / 2, 0.25 + Math.PI * 2 - ouverture / 2]; const R = rayon ?? (() => r); return [-1, 1].map((s) => { const g = new THREE.RingGeometry(R((s * l) / 2), r + ep, 60, 1, Math.PI - a1, a1 - a0); g.rotateY(Math.PI / 2); g.translate((s * l) / 2, 0, 0); return g; }); }, [l, r, ep, ouverture]); // eslint-disable-line react-hooks/exhaustive-deps
  const m = (c) => <meshPhysicalMaterial color={c} roughness={0.45} clearcoat={0.4} clearcoatRoughness={0.4} side={THREE.DoubleSide} />;
  return (
    <group>
      <mesh geometry={couches[0]} receiveShadow>{m(couleurs[0])}</mesh>
      <mesh geometry={couches[1]} castShadow receiveShadow>{m(couleurs[2])}</mesh>
      {bords.map((g, i) => <mesh key={i} geometry={g}>{m([couleurs[0], couleurs[1], couleurs[2]][i])}</mesh>)}
      {bout.map((g, i) => <mesh key={i} geometry={g}>{m(couleurs[1])}</mesh>)}
    </group>
  );
}

/** Dépôt gras (athérome) dans une artère de rayon `r` : `rayon(x)` donne la lumière qui reste. */
export function Depot({ l = 7, r = 1, rayon, ouverture = 1.9, couleur = '#f0cf6e' }) {
  const cle = Array.from({ length: 9 }, (_, i) => rayon((i / 8 - 0.5) * l).toFixed(3)).join();
  const geos = useMemo(() => {
    const [a0, a1] = [0.25 + ouverture / 2, 0.25 + Math.PI * 2 - ouverture / 2];
    const [NX, NA] = [90, 40];
    const ep = (x, a) => Math.max(0, r - rayon(x)) * (0.86 + 0.5 * fbm3(x * 2.2, Math.cos(a) * 1.4 + 3, Math.sin(a) * 1.4, 3) - 0.18);
    const faire = (pts, nx, na) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3)); const idx = []; for (let i = 0; i < nx - 1; i++) for (let j = 0; j < na - 1; j++) { const k = i * na + j; const y = [k, k + 1, k + na, k + na + 1]; if (y.some((q) => pts[q][3] > 0.012)) idx.push(k, k + na, k + 1, k + 1, k + na, k + na + 1); } g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap((q) => q.slice(0, 3)), 3)); g.computeVertexNormals(); return g; };
    const xs = Array.from({ length: NX }, (_, i) => (i / (NX - 1) - 0.5) * l * 0.995);
    const P = (x, a, q, e) => [x, Math.sin(a) * q, Math.cos(a) * q, e];
    const nappe = xs.flatMap((x) => Array.from({ length: NA }, (_, j) => { const a = a0 + (j / (NA - 1)) * (a1 - a0); const e = ep(x, a); return P(x, a, r - e - 0.004, e); }));
    const bords = [a0, a1].map((a) => xs.flatMap((x) => { const e = ep(x, a); return [P(x, a, r, e), P(x, a, r - e - 0.004, e)]; }));
    return [faire(nappe, NX, NA), ...bords.map((b) => faire(b, NX, 2))];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, l, r, ouverture]);
  return geos.map((g, i) => <mesh key={i} geometry={g} castShadow receiveShadow><meshPhysicalMaterial color={couleur} roughness={0.5} clearcoat={0.5} side={THREE.DoubleSide} /></mesh>);
}

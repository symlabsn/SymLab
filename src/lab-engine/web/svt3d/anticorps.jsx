'use client';
// Anticorps et antigènes (bibliothèque SVT). L'anticorps est un Y dont les deux pointes portent un creux ; chaque antigène
// a la forme du creux qui lui correspond : coin pour X, bouton rond pour Y. Formes symboliques.
import { useMemo } from 'react';
import * as THREE from 'three';
import { fusionner } from './geometrie';

/** Angle des bras avec la tige, longueur d'un bras. */
export const ANGLE_BRAS = 0.72;
export const BRAS = 0.98;
const L = 0.2;
/** Profil du creux, du bord (1) au fond : hauteur de matière au point x. */
const CREUX = { X: (x) => BRAS - 0.27 * Math.max(0, 1 - Math.abs(x) / (L * 0.9)), Y: (x) => BRAS - Math.sqrt(Math.max(0, 0.165 ** 2 - x * x)), autre: (x) => BRAS - (Math.abs(x) < 0.1 ? 0.17 : 0) };
const forme = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; };
const extruder = (pts, p, fin) => { const g = new THREE.ExtrudeGeometry(forme(pts), { depth: p, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.022, bevelSegments: fin ? 5 : 1, curveSegments: 6 }); g.translate(0, 0, -p / 2); g.computeVertexNormals(); return g; };
const teinter = (g, c) => { const k = new THREE.Color(c); const n = g.attributes.position.count; const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const suite = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [x, f(x)]; });
const cache = {};
/** Contours de l'anticorps : { pts, s, legere } ; s = 0 pour la tige, sinon le bras à incliner de s × ANGLE_BRAS. */
export function contours(type, fin = true) {
  const c = CREUX[type]; const n = fin ? 14 : 5;
  return [-1, 1].flatMap((s) => [
    { s: 0, pts: [[s * 0.03, -1], [s * 0.2, -1], [s * 0.2, 0.02], [s * 0.03, 0.1]] },
    { s, pts: [[-s * L, 0], [-s * 0.015, 0], ...suite(-s * 0.015, -s * L, n, c)] },
    { s, legere: true, pts: [[s * 0.015, 0.22], [s * L, 0.22], ...suite(s * L, s * 0.015, n, c)] },
  ]);
}
export const contourAntigene = (type, fin = true) => (type === 'X' ? [[0, 0.02], [0.165, 0.275], [0.165, 0.33], [0.075, 0.36], [0.075, 0.55], [-0.075, 0.55], [-0.075, 0.36], [-0.165, 0.33], [-0.165, 0.275]] : [...suite(-0.142, 0.142, fin ? 16 : 6, (x) => 0.165 - Math.sqrt(Math.max(0, 0.142 ** 2 - x * x))), [0.142, 0.2], [0.075, 0.27], [0.075, 0.55], [-0.075, 0.55], [-0.075, 0.27], [-0.142, 0.2]]);
/** Anticorps entier, pied en bas. `type` : 'X', 'Y' ou 'autre'. Couleurs : chaîne lourde, chaîne légère. */
export function geoAnticorps(type, lourde, legere, fin = false) {
  return (cache[`${type}${lourde}${legere}${fin}`] ??= (() => {
    const poser = (g, s) => { if (s) { g.rotateZ(-s * ANGLE_BRAS); g.translate(s * 0.1, 0.02, 0); } return g; };
    const l = contours(type, fin).map((c) => teinter(poser(extruder(c.pts, 0.17, fin), c.s), c.legere ? legere : lourde));
    // Ponts entre les chaînes
    const pont = (w, y, s) => { const b = new THREE.CylinderGeometry(0.02, 0.02, w, 8); b.rotateZ(Math.PI / 2); b.translate(0, y, 0.11); l.push(teinter(poser(b, s), '#ffe07a')); };
    if (fin) { for (const s of [-1, 1]) for (const y of [0.34, 0.46]) pont(0.13, y, s); for (const y of [-0.18, -0.34]) pont(0.16, y, 0); }
    return fusionner(l.map((g) => { const n = g.index ? g.toNonIndexed() : g; n.deleteAttribute('uv'); return n; }));
  })());
}
/** Antigène : la pointe est en bas, à y = 0 quand elle touche le fond du creux ; le pied monte jusqu'à y = 0.5. */
export function geoAntigene(type, fin = false) {
  return (cache[`antigene${type}${fin}`] ??= extruder(contourAntigene(type, fin), 0.13, fin));
}
/** Place d'une pointe : vecteur du fond du creux et direction du bras (s = −1 à gauche, 1 à droite). */
export const pointe = (s, recul = 0) => { const d = BRAS - 0.27 + recul; return [s * 0.1 + s * Math.sin(ANGLE_BRAS) * d, 0.02 + Math.cos(ANGLE_BRAS) * d]; };
export function Anticorps({ type, lourde, legere, ...props }) {
  const geo = useMemo(() => geoAnticorps(type, lourde, legere, true), [type, lourde, legere]);
  return <mesh geometry={geo} castShadow {...props}><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.7} clearcoatRoughness={0.25} /></mesh>;
}

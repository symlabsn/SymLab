'use client';
// Rein ouvert et appareil urinaire (bibliothèque SVT). Le rein est une moitié de haricot : la face coupée montre le cortex
// granuleux, les pyramides striées, puis les calices et le bassinet, l'artère, la veine et l'uretère.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { fbm3, lisse } from './bruit';
import { boyau } from './corps';
import { fusionner } from './geometrie';

const DEMI = 1.62; // demi-ouverture de l'arc (radians)
/** Axe du haricot et rayon : hile tourné vers −x, hauteur ≈ 2. */
const axe = (u) => { const a = (2 * u - 1) * DEMI; return [-0.34 + 0.5 * Math.cos(a), 0.66 * Math.sin(a)]; };
const normale = (u) => { const [a, b] = [axe(Math.max(0, u - 1e-3)), axe(Math.min(1, u + 1e-3))]; const [x, y] = [b[0] - a[0], b[1] - a[1]]; const l = Math.hypot(x, y); return [y / l, -x / l]; };
const rayon = (u) => 0.43 * Math.sqrt(Math.max(0, 1 - Math.abs(2 * u - 1) ** 3.2));
/** Point de la face coupée : u le long du haricot, v de −1 (bord du hile) à 1 (bord externe). */
export const surCoupe = (u, v) => { const [a, n, r] = [axe(u), normale(u), rayon(u)]; return [a[0] + n[0] * r * v, a[1] + n[1] * r * v]; };
const PYR = [0.1, 0.225, 0.345, 0.5, 0.655, 0.775, 0.9];
/** Pyramides : base large vers l'extérieur, pointe vers le bassinet. */
function pyramide(u, v) {
  let k = 0; let d = 0;
  for (const c of PYR) { const h = (v + 0.3) / 0.88; if (h <= 0 || h >= 1.02) continue; const l = 0.012 + 0.046 * Math.pow(h, 0.75); const q = 1 - Math.abs(u - c) / l; const haut = 1 - Math.max(0, h - 0.9) / 0.12; const w = Math.min(1, q * 3.2) * haut; if (w > k) { k = w; d = (u - c) / l; } }
  return [Math.max(0, k), d];
}
let faces = null;
/** Face coupée et coque arrière, en une grille ; `zone` : 0 cortex, 1 pyramide, 2 creux du bassinet. */
function geoCoupe() {
  if (faces) return faces;
  const [nu, nv] = [230, 116]; const p = []; const c = []; const z = []; const idx = [];
  const [cortex, cortex2, pyr, pyr2, gras] = ['#a5493a', '#c0604a', '#7c2430', '#a13c42', '#efcf9e'].map((x) => new THREE.Color(x)); const col = new THREE.Color();
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const [u, v] = [i / nu, (j / nv) * 2 - 1]; const [x, y] = surCoupe(u, v);
    const [k, d] = pyramide(u, v); const b = fbm3(x * 9, y * 9, 1, 4); const grain = fbm3(x * 34, y * 34, 5, 2);
    const creux = lisse(-0.12, -0.42, v + b * 0.12) * lisse(0.02, 0.14, u) * lisse(0.98, 0.86, u);
    col.copy(cortex).lerp(cortex2, 0.5 + 0.5 * b + grain * 0.55);
    if (v > 0.56) col.lerp(cortex2, 0.25);
    const strie = 0.5 + 0.5 * Math.sin(d * 21 + b * 1.4); const q = new THREE.Color().copy(pyr).lerp(pyr2, strie * 0.75 + 0.1); col.lerp(q, k);
    if (k > 0 && v > 0.5) col.lerp(cortex2, lisse(0.5, 0.62, v) * 0.5);
    col.lerp(gras, creux * 0.92);
    if (v > 0.955 || v < -0.97) col.set('#d9a08c');
    p.push(x, y, 0.045 * k * (1 - d * d * 0.7) + 0.012 * grain - 0.12 * creux + (Math.abs(v) > 0.985 ? -0.01 : 0));
    c.push(col.r, col.g, col.b); z.push(creux > 0.5 ? 2 : k > 0.45 ? 1 : 0);
    if (i < nu && j < nv) { const a = i * (nv + 1) + j; idx.push(a, a + 1, a + nv + 1, a + 1, a + nv + 2, a + nv + 1); }
  }
  const coupe = new THREE.BufferGeometry(); coupe.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); coupe.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); coupe.setAttribute('zone', new THREE.Float32BufferAttribute(z, 1)); coupe.setIndex(idx); coupe.computeVertexNormals();
  // L'orientation des triangles dépend du sens de la grille : la face doit regarder vers +z.
  if (coupe.attributes.normal.getZ(Math.floor(z.length / 2)) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]]; coupe.setIndex(idx); coupe.computeVertexNormals(); }
  return (faces = { coupe, dos: geoHaricot(true) });
}
/** Rein entier, ou seulement sa moitié arrière. */
function geoHaricot(moitie = false) {
  const [nu, nv] = [90, moitie ? 26 : 48]; const p = []; const c = []; const idx = []; const col = new THREE.Color(); const [a1, a2] = [new THREE.Color('#9c3f33'), new THREE.Color('#bb5a45')];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu; const t = moitie ? (j / nv) * Math.PI : (j / nv) * 2 * Math.PI; const [a, n, r] = [axe(u), normale(u), rayon(u)];
    const [x, y, z] = [a[0] + n[0] * r * Math.cos(t), a[1] + n[1] * r * Math.cos(t), -r * Math.sin(t) * 0.86]; const b = fbm3(x * 4, y * 4, z * 4, 3);
    p.push(x * (1 + b * 0.02), y * (1 + b * 0.02), z * (1 + b * 0.05)); col.copy(a1).lerp(a2, 0.5 + b); c.push(col.r, col.g, col.b);
    if (i < nu && j < nv) { const q = i * (nv + 1) + j; idx.push(q, q + nv + 1, q + 1, q + 1, q + nv + 1, q + nv + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
let entier = null;
export const reinEntier = () => (entier ??= geoHaricot(false));

const TIGE = [-0.42, -0.02];
/** Calices en coupelle au bout de chaque pyramide, réunis dans le bassinet, qui se prolonge par l'uretère. */
function geoBassinet() {
  const g = [];
  for (const c of PYR) { const [x, y] = surCoupe(c, -0.24); const m = c < 0.4 ? -0.3 : c > 0.6 ? 0.3 : 0; const [bx, by] = [-0.24, m]; g.push(boyau([[x, y, 0.03], [x + (bx - x) * 0.5, y + (by - y) * 0.45, 0.04], [bx, by, 0.02], [TIGE[0], TIGE[1], 0]], (u) => 0.066 - 0.026 * Math.sin(Math.PI * Math.min(1, u * 1.6)) + 0.03 * u, 34, 14)); }
  g.push(boyau([[-0.25, 0.3, 0.02], [-0.34, 0.12, 0.02], TIGE.concat(0), [-0.52, -0.16, 0], [-0.57, -0.4, 0.01]], (u) => 0.075 + 0.055 * Math.sin(Math.PI * Math.min(1, u * 1.25)) - 0.052 * u, 50, 18));
  g.push(boyau([[-0.25, -0.3, 0.02], [-0.34, -0.12, 0.02], TIGE.concat(0)], (u) => 0.07 + 0.05 * u, 26, 16));
  return fusionner(g);
}
const geoUretere = () => boyau([[-0.565, -0.36, 0.01], [-0.6, -0.62, 0.02], [-0.58, -0.86, 0.03], [-0.6, -1.12, 0.02]], (u) => 0.05 + 0.006 * Math.sin(u * 34), 50, 14);
/** Vaisseaux : un tronc, des branches entre les pyramides, puis des arcs au bord du cortex. */
function geoVaisseaux(dy, z, r) {
  const g = [boyau([[-1.02, dy * 1.5, z], [-0.72, dy * 1.25, z], [-0.46, dy, z + 0.03]], r, 30, 14)];
  const entre = PYR.slice(1).map((c, i) => (c + PYR[i]) / 2);
  entre.forEach((c, i) => {
    const q = c + (dy > 0 ? 0.006 : -0.006); const [a, b, e] = [surCoupe(q, -0.42), surCoupe(q, 0.1), surCoupe(q, 0.56)];
    g.push(boyau([[-0.48, dy, z + 0.03], [-0.36, dy * 0.4 + a[1] * 0.4, z + 0.05], [a[0], a[1], 0.06], [b[0], b[1], 0.045], [e[0], e[1], 0.03]], (u) => r * (0.72 - 0.42 * u), 44, 10));
    const [f, h] = [Math.max(0.06, PYR[i] + 0.004), PYR[i + 1] - 0.004];
    g.push(boyau([f, (f + q) / 2, q, (q + h) / 2, h].map((w, k) => { const s = surCoupe(w, 0.56 + (k === 2 ? 0 : 0.05)); return [s[0], s[1], 0.03]; }), r * 0.24, 30, 8));
  });
  return fusionner(g);
}
let organes = null;
const pieces = () => (organes ??= { bassinet: geoBassinet(), uretere: geoUretere(), artere: geoVaisseaux(0.15, 0.05, 0.047), veine: geoVaisseaux(-0.09, 0.02, 0.058) });

const Nue = ({ children }) => children;
/** Matière d'organe avec traceur : `u.vert` (0 à 1) et `u.choix` (surbrillance). */
function matiereTracee(couleur, opts = {}) {
  const u = { vert: { value: 0 }, choix: { value: 0 } };
  const m = new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.38, clearcoat: 0.65, clearcoatRoughness: 0.35, ...opts });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uVert: u.vert, uChoix: u.choix }); s.fragmentShader = `uniform float uVert;\nuniform float uChoix;\n${s.fragmentShader}`.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05,0.55,0.16), uVert*0.75);\ntotalEmissiveRadiance += vec3(0.02,0.9,0.24)*uVert*0.8 + vec3(0.1,0.32,1.0)*uChoix*0.55;'); };
  m.customProgramCacheKey = () => 'tracee'; m.userData.u = u; return m;
}
export function useMatieresTracees(def) { const m = useMemo(() => Object.fromEntries(Object.entries(def()).map(([k, [c, o]]) => [k, matiereTracee(c, o)])), []); useEffect(() => () => Object.values(m).forEach((x) => x.dispose()), [m]); return m; } // eslint-disable-line react-hooks/exhaustive-deps
function matiereCoupe() {
  const u = { vert: { value: new THREE.Vector2() }, choix: { value: -1 } };
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.4, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uV: u.vert, uC: u.choix });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float zone;\nvarying float vZone;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvZone = zone;');
    s.fragmentShader = `uniform vec2 uV;\nuniform float uC;\nvarying float vZone;\n${s.fragmentShader}`.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat py = 1.0 - min(1.0, abs(vZone - 1.0));\nfloat co = 1.0 - min(1.0, vZone);\nfloat ve = co*uV.x + py*uV.y;\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05,0.5,0.15), ve*0.55);\ntotalEmissiveRadiance += vec3(0.02,0.8,0.2)*ve*0.42 + vec3(0.1,0.32,1.0)*0.5*(1.0 - min(1.0, abs(vZone - uC)));');
  };
  m.customProgramCacheKey = () => 'rein-coupe'; m.userData.u = u; return m;
}
/**
 * Rein gauche ouvert, hauteur ≈ 2, hile vers −x. `choisi` : partie surlignée ; `onPartie(id)` ; `vert()` renvoie
 * { sang, rein, bassinet, uretere } de 0 à 1 ; `gonfle` : le bassinet se dilate quand l'uretère est bouché.
 */
export function ReinOuvert({ choisi = '', onPartie = null, vert = null, gonfle = 0, Partie = Nue, ...props }) {
  const g = geoCoupe(); const p = pieces();
  const mc = useMemo(matiereCoupe, []);
  const m = useMatieresTracees(() => ({ dos: ['#ffffff', { vertexColors: true }], bassinet: ['#f0cf94', {}], uretere: ['#e9bd84', {}], artere: ['#c9241f', {}], veine: ['#4257ad', {}] }));
  const bas = useMemo(() => ({ v: 0, m: null }), []);
  useAnime((_, dt) => {
    const x = vert?.() ?? {}; const q = Math.min(1, dt * 4); const vers = (u, v) => { u.value += (v - u.value) * q; };
    const c = mc.userData.u; c.vert.value.x += ((x.rein ?? 0) * 0.8 - c.vert.value.x) * q; c.vert.value.y += ((x.rein ?? 0) * 0.95 - c.vert.value.y) * q; c.choix.value = { cortex: 0, pyramides: 1 }[choisi] ?? -9;
    vers(m.bassinet.userData.u.vert, x.bassinet ?? 0); vers(m.uretere.userData.u.vert, x.uretere ?? 0); vers(m.artere.userData.u.vert, Math.max(0, (x.sang ?? 0) - 0.35)); vers(m.veine.userData.u.vert, Math.max(0, (x.sang ?? 0) - 0.55));
    for (const k of ['bassinet', 'uretere', 'artere', 'veine']) m[k].userData.u.choix.value = choisi === k ? 1 : 0;
    bas.v += (gonfle - bas.v) * Math.min(1, dt * 1.6); if (bas.m) bas.m.scale.set(1, 1 + 0.12 * bas.v, 1 + 0.45 * bas.v);
  });
  const toucher = (id) => (e) => { if (!onPartie) return; e.stopPropagation(); onPartie(id); };
  return (
    <group {...props}>
      <Partie id="rein">
        <mesh geometry={g.dos} material={m.dos} castShadow receiveShadow />
        <mesh geometry={g.coupe} material={mc} receiveShadow onClick={(e) => { if (!onPartie) return; e.stopPropagation(); const z = e.face ? g.coupe.attributes.zone.getX(e.face.a) : 0; onPartie(z === 2 ? 'bassinet' : z === 1 ? 'pyramides' : 'cortex'); }} />
      </Partie>
      <mesh ref={(x) => { bas.m = x; }} geometry={p.bassinet} material={m.bassinet} castShadow onClick={toucher('bassinet')} />
      <mesh geometry={p.uretere} material={m.uretere} castShadow onClick={toucher('uretere')} />
      <mesh geometry={p.veine} material={m.veine} castShadow onClick={toucher('veine')} />
      <mesh geometry={p.artere} material={m.artere} castShadow onClick={toucher('artere')} />
    </group>
  );
}

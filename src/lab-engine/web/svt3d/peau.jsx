'use client';
// Bloc de peau coupé (bibliothèque SVT) : couche cornée, épiderme et ses cellules, derme et ses fibres, graisse, poil.
// Le bloc est centré en x, posé sur y = 0 ; sa coupe est tournée vers +z. Le gonflement étire le derme autour de la plaie.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { alea, fbm2, fbm3 } from './bruit';
import { boyau } from './corps';
import { bois, repeter } from './textures';

/** Demi-largeur, hauteur et profondeur du bloc. */
export const PEAU = { b: 1.55, h: 2.7, p: 1.5, epiderme: 0.36, graisse: 2.2 };
/** Écharde : point d'entrée (x, profondeur 0) et pointe (x, profondeur). */
export const ECHARDE = { x0: 0.24, x1: -0.16, d1: 1.02 };
const RONDEUR = 0.95;
/** Hauteur de la surface au point x (z = face avant) quand la peau gonfle de `g` (0 à 1). */
export const surface = (x, g, z = 0) => PEAU.h + 0.34 * g * Math.exp(-(((x - 0.05) / RONDEUR) ** 2) - (z / 1.1) ** 2);
/** Passe de (x, profondeur) à la hauteur dans la scène. */
export const hauteurPeau = (x, d, g) => surface(x, g) * (1 - d / PEAU.h);

let toiles = null;
function toilePeau() {
  if (toiles) return toiles;
  const [W, H] = [1500, 1306];
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); const r = alea(12);
  const X = (x) => ((x + PEAU.b) / (2 * PEAU.b)) * W; const Y = (d) => (d / PEAU.h) * H; const u = W / (2 * PEAU.b);
  const papille = (x) => PEAU.epiderme + 0.075 * Math.sin(x * 9.3) + 0.035 * Math.sin(x * 21 + 1);
  // Derme : fond, fibres de collagène, noyaux allongés, petits capillaires coupés
  const fond = g.createLinearGradient(0, Y(0.3), 0, Y(2.3)); fond.addColorStop(0, '#f2bfb1'); fond.addColorStop(1, '#e9a896'); g.fillStyle = fond; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 1500; i++) {
    const x = r() * W; const y = Y(0.42 + r() * 1.85); const l = 40 + r() * 170; const a = (fbm2(x / 260, y / 260) + (r() - 0.5) * 0.4) * 1.1;
    g.strokeStyle = ['rgba(255,236,226,.5)', 'rgba(214,132,118,.4)', 'rgba(247,208,196,.55)', 'rgba(190,104,96,.22)'][i % 4]; g.lineWidth = 1.5 + r() * 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5, y + Math.sin(a) * l * 0.5 + (r() - 0.5) * 34, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  for (let i = 0; i < 90; i++) { g.save(); g.translate(r() * W, Y(0.55 + r() * 1.6)); g.rotate((r() - 0.5) * 1.6); g.fillStyle = 'rgba(112,62,132,.75)'; g.beginPath(); g.ellipse(0, 0, 11 + r() * 5, 3.6, 0, 0, 7); g.fill(); g.restore(); }
  for (let i = 0; i < 9; i++) { const [x, y] = [r() * W, Y(0.8 + r() * 0.75)]; g.fillStyle = '#f0a79a'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.fillStyle = '#c23a32'; g.beginPath(); g.arc(x, y, 8.5, 0, 7); g.fill(); }
  // Graisse : grandes cellules claires serrées
  g.fillStyle = '#eec26a'; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 10) g.lineTo(x, Y(PEAU.graisse + 0.05 * Math.sin(x / 60) + 0.03 * Math.sin(x / 23))); g.lineTo(W, H); g.fill();
  for (let l = 0; l < 5; l++) for (let i = 0; i < 17; i++) { const x = (i + (l % 2) * 0.5 + r() * 0.2) * (W / 16.5) - 30; const y = Y(PEAU.graisse + 0.12) + l * 46; const e = 40 + r() * 8; const q = g.createRadialGradient(x - 10, y - 12, 4, x, y, e); q.addColorStop(0, '#fff0bd'); q.addColorStop(0.8, '#f6d47f'); q.addColorStop(1, '#d9a244'); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, e, e * 0.82, r(), 0, 7); g.fill(); g.strokeStyle = 'rgba(176,118,34,.6)'; g.lineWidth = 2.5; g.stroke(); }
  // Épiderme : rangées de cellules, de plus en plus plates vers la surface, pigment à la base
  g.beginPath(); g.moveTo(0, 0); for (let x = -PEAU.b; x <= PEAU.b + 0.01; x += 0.01) g.lineTo(X(x), Y(papille(x))); g.lineTo(W, 0); g.closePath(); g.fillStyle = '#a06a45'; g.fill();
  const rangs = 9;
  for (let j = rangs; j >= 0; j--) {
    const k = j / rangs; const n = Math.round(56 + 44 * k);
    for (let i = 0; i <= n; i++) {
      const x = -PEAU.b + ((i + (j % 2) * 0.5) * 2 * PEAU.b) / n; const d = 0.1 + (papille(x) - 0.115) * k + 0.004 * Math.sin(i * 3.1); const [lx, ly] = [((PEAU.b * u) / n) * 0.94, 5 + 12 * k];
      const t = 0.86 + 0.28 * r(); const base = j >= rangs - 1 ? [96, 54, 32] : [176 - 26 * k, 120 - 24 * k, 82 - 18 * k];
      g.fillStyle = `rgb(${base.map((v) => Math.round(v * t)).join()})`; g.beginPath(); g.ellipse(X(x), Y(d), lx, ly, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(74,40,22,.55)'; g.lineWidth = 1.6; g.stroke();
      if (j > 1) { g.fillStyle = 'rgba(70,32,92,.85)'; g.beginPath(); g.ellipse(X(x), Y(d), lx * 0.36, ly * 0.45, 0, 0, 7); g.fill(); }
    }
  }
  // Couche cornée : lamelles mortes qui se détachent
  g.fillStyle = '#7a4b2e'; g.fillRect(0, 0, W, Y(0.1));
  for (let i = 0; i < 260; i++) { const [x, y] = [r() * W, Y(r() * 0.105)]; g.fillStyle = ['#c79a72', '#8f5c3a', '#dcb48c', '#6c4127'][i % 4]; g.globalAlpha = 0.8; g.beginPath(); g.ellipse(x, y, 26 + r() * 40, 2.2 + r() * 1.6, (r() - 0.5) * 0.12, 0, 7); g.fill(); } g.globalAlpha = 1;
  // Racine du poil
  const px = X(-1.12); const q = g.createLinearGradient(px - 30, 0, px + 30, 0); q.addColorStop(0, '#8a5333'); q.addColorStop(0.5, '#e6b890'); q.addColorStop(1, '#8a5333'); g.fillStyle = q; g.beginPath(); g.moveTo(px - 24, 0); g.lineTo(px + 6, Y(1.2)); g.quadraticCurveTo(px + 28, Y(1.42), px + 62, Y(1.2)); g.lineTo(px + 24, 0); g.fill(); g.fillStyle = '#2a1a12'; g.beginPath(); g.moveTo(px - 7, 0); g.lineTo(px + 28, Y(1.22)); g.lineTo(px + 42, Y(1.22)); g.lineTo(px + 7, 0); g.fill();
  // Canal creusé par l'écharde
  const [ax, bx, by] = [X(ECHARDE.x0), X(ECHARDE.x1), Y(ECHARDE.d1 + 0.05)]; const bords = [[], []];
  for (let i = 0; i <= 26; i++) { const t = i / 26; const l = (0.17 * (1 - t) ** 0.7 + 0.055) * u; bords[0].push([ax + (bx - ax) * t - l * (0.8 + r() * 0.45), by * t]); bords[1].unshift([ax + (bx - ax) * t + l * (0.8 + r() * 0.45), by * t]); }
  g.filter = 'blur(9px)'; g.fillStyle = 'rgba(178,44,34,.55)'; g.beginPath(); [...bords[0], ...bords[1]].forEach(([x, y], i) => (i ? g.lineTo(x + (x < ax ? -14 : 14), y) : g.moveTo(x - 14, y))); g.fill(); g.filter = 'none';
  g.fillStyle = '#6d1712'; g.beginPath(); [...bords[0], ...bords[1]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.arc(bx, by, 0.05 * u, 0, 7); g.fill();
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const bosses = new THREE.CanvasTexture(c); bosses.anisotropy = 4;
  return (toiles = { map, bosses });
}
const dessus = (() => { let g = null; return () => (g ??= (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#8a5638'; x.fillRect(0, 0, 512, 512); const r = alea(3); for (let i = 0; i < 1500; i++) { x.strokeStyle = i % 2 ? 'rgba(58,32,18,.28)' : 'rgba(196,146,106,.22)'; x.lineWidth = 1 + r() * 2; const [a, b, t] = [r() * 512, r() * 512, (r() < 0.5 ? 0.6 : 2.3) + (r() - 0.5) * 0.7]; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(t) * 46, b + Math.sin(t) * 46); x.stroke(); } const m = new THREE.CanvasTexture(c); m.wrapS = m.wrapT = THREE.RepeatWrapping; m.repeat.set(3, 1.5); m.colorSpace = THREE.SRGBColorSpace; return m; })()); })();

const NX = 90;
/** Géométries que le gonflement déforme : coupe avant, dessus, côtés. */
function geosPeau() {
  const avant = new THREE.PlaneGeometry(1, 1, NX, 44); const haut = new THREE.PlaneGeometry(1, 1, NX, 26); const cotes = new THREE.PlaneGeometry(1, 1, 1, 26);
  return { avant, haut, cotes: [cotes, cotes.clone()], arriere: new THREE.PlaneGeometry(2 * PEAU.b, PEAU.h) };
}
function deformer(G, g) {
  const entaille = (x, z) => 0.1 * Math.exp(-(((x - ECHARDE.x0) / 0.14) ** 2) - (z / 0.2) ** 2) - 0.05 * Math.exp(-(((x - ECHARDE.x0) / 0.34) ** 2) - (z / 0.4) ** 2);
  let p = G.avant.attributes.position; const uv = G.avant.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = (uv.getX(i) - 0.5) * 2 * PEAU.b; const d = (1 - uv.getY(i)) * PEAU.h; const y = hauteurPeau(x, d, g) - entaille(x, 0) * Math.max(0, 1 - d / 0.4); p.setXYZ(i, x, y, 0.02 * fbm3(x * 2, d * 2, 1, 3)); }
  p.needsUpdate = true; G.avant.computeVertexNormals();
  p = G.haut.attributes.position; const uh = G.haut.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = (uh.getX(i) - 0.5) * 2 * PEAU.b; const z = -uh.getY(i) * PEAU.p; p.setXYZ(i, x, surface(x, g, z) - entaille(x, z) + 0.018 * fbm2(x * 7, z * 7), z); }
  p.needsUpdate = true; G.haut.computeVertexNormals();
  G.cotes.forEach((c, k) => { const s = k ? 1 : -1; const q = c.attributes.position; const v = c.attributes.uv; for (let i = 0; i < q.count; i++) { const z = -PEAU.p * (k ? 1 - v.getX(i) : v.getX(i)) * 1; q.setXYZ(i, s * PEAU.b, v.getY(i) * surface(s * PEAU.b, g, z), z); } q.needsUpdate = true; c.computeVertexNormals(); });
}
/** `etat()` renvoie { gonflement, rougeur } (0 à 1), lu à chaque image. */
export function BlocPeau({ etat, ...props }) {
  const G = useMemo(() => { const x = geosPeau(); deformer(x, 0); return x; }, []);
  const t = toilePeau(); const bas = useRef({ g: 0, r: 0 });
  const mats = useMemo(() => ({
    avant: new THREE.MeshPhysicalMaterial({ map: t.map, bumpMap: t.bosses, bumpScale: 1.6, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.45 }),
    haut: new THREE.MeshPhysicalMaterial({ map: dessus(), bumpMap: dessus(), bumpScale: 1.2, roughness: 0.62, clearcoat: 0.15, side: THREE.DoubleSide }),
    cotes: new THREE.MeshPhysicalMaterial({ map: t.map, roughness: 0.6, side: THREE.DoubleSide }),
  }), [t]);
  const teinte = useMemo(() => ({ blanc: new THREE.Color('#ffffff'), rouge: new THREE.Color('#ff9a86'), rougeHaut: new THREE.Color('#ff8f78') }), []);
  useAnime((_, dt) => {
    const e = etat(); const k = Math.min(1, dt * 5); const b = bas.current;
    b.r += (e.rougeur - b.r) * k; const g = b.g + (e.gonflement - b.g) * k;
    if (Math.abs(g - b.g) > 0.0015 || dt >= 1) { b.g = g; deformer(G, g); }
    mats.avant.color.copy(teinte.blanc).lerp(teinte.rouge, b.r * 0.85); mats.haut.color.copy(teinte.blanc).lerp(teinte.rougeHaut, b.r); mats.haut.emissive.set('#b3200f'); mats.haut.emissiveIntensity = 0.22 * b.r;
  });
  const poil = useMemo(() => boyau([[-1.12, PEAU.h - 0.1, -0.03], [-1.19, PEAU.h + 0.4, 0], [-1.38, PEAU.h + 0.85, 0.05], [-1.7, PEAU.h + 1.15, 0.08]], (u) => 0.021 * (1 - 0.75 * u), 40, 10), []);
  const autres = useMemo(() => [[-0.7, -0.75], [0.95, -0.55], [0.5, -1.15], [-1.25, -1.1], [1.3, -1.2]].map(([x, z]) => boyau([[x, PEAU.h - 0.06, z], [x - 0.08, PEAU.h + 0.35, z], [x - 0.3, PEAU.h + 0.7, z + 0.05]], (u) => 0.017 * (1 - 0.75 * u), 30, 8)), []);
  return (
    <group {...props}>
      <mesh geometry={G.avant} material={mats.avant} receiveShadow />
      <mesh geometry={G.haut} material={mats.haut} castShadow receiveShadow />
      {G.cotes.map((g, i) => <mesh key={i} geometry={g} material={mats.cotes} castShadow receiveShadow />)}
      <mesh geometry={G.arriere} position={[0, PEAU.h / 2, -PEAU.p]} rotation={[0, Math.PI, 0]} castShadow><meshStandardMaterial color="#d99a86" roughness={0.7} /></mesh>
      {[poil, ...autres].map((g, i) => <mesh key={i} geometry={g} castShadow><meshStandardMaterial color="#17100d" roughness={0.45} /></mesh>)}
    </group>
  );
}
/** Écharde de bois : elle entre en biais, sa pointe est au fond du canal. */
export function Echarde({ gonflement = () => 0 }) {
  const ref = useRef();
  const geo = useMemo(() => { const g = new THREE.CylinderGeometry(0.105, 0.012, 2.05, 9, 30); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const a = Math.atan2(z, x); const k = 1 + 0.32 * fbm3(Math.cos(a) * 1.6, y * 0.8, Math.sin(a) * 1.6, 2) + 0.12 * Math.sin(a * 5); const h = y > 0.98 ? 0.16 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7) : 0; p.setXYZ(i, x * k * 1.25, y + h, z * k * 0.8); } g.computeVertexNormals(); return g; }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.6, 1.4), color: '#e6bd84', roughness: 0.8 }), []);
  const angle = Math.atan2(ECHARDE.x0 - ECHARDE.x1, ECHARDE.d1);
  useAnime(() => { const g = gonflement(); ref.current.position.set(ECHARDE.x1, hauteurPeau(ECHARDE.x1, ECHARDE.d1, g), 0.015); });
  return <group ref={ref} rotation={[0.04, 0, -angle]}><mesh geometry={geo} material={mat} position={[0, 1.02, 0]} castShadow receiveShadow /></group>;
}

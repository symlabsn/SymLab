'use client';
// Tranches de terrain (bibliothèque SVT) : un corps rempli entre deux courbes, avec une face avant texturée
// et un dessus en relief. Les courbes peuvent changer à chaque image : plaques, plis, failles, dépôts.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { alea, fbm2 } from './bruit';

/**
 * - `profil(u, p)` remplit p = [x haut, y haut, x bas, y bas, s, v haut, v bas] pour u de 0 à 1 ; s : abscisse attachée à la
 *   roche ; v : hauteur dans la texture (1 et 0 si on ne dit rien), pour rogner ou épaissir une couche sans l'étirer ;
 * - `cle()` : nombre qui change quand le corps doit être recalculé ;
 * - `relief(s, z, x, y)` : hauteur ajoutée au dessus ; `teinte(s, z, y, c)` : couleur du dessus (THREE.Color) ;
 * - `face` : matériau de la tranche, `dessus` : matériau du dessus (couleurs de sommets si `teinte`).
 */
export function Corps({ profil, cle, nu = 90, nv = 3, nz = 8, z = [-1.1, 1.1], face, dessus = null, relief = null, teinte = null, echelle = 1, bouts = true, ombre = true, ordre }) {
  const [z0, z1] = z;
  const geos = useMemo(() => {
    const N = (nu + 1) * (nv + 1);
    const f = new THREE.BufferGeometry();
    const nCotes = bouts ? 2 : 0;
    const total = N * 2 + nCotes * 2 * (nv + 1);
    f.setAttribute('position', new THREE.BufferAttribute(new Float32Array(total * 3), 3));
    f.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(total * 3), 3));
    f.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(total * 2), 2));
    const idx = [];
    for (let b = 0; b < 2; b++) for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const k = b * N + i * (nv + 1) + j; const [a, c, d, e] = [k, k + 1, k + nv + 1, k + nv + 2]; if (b) idx.push(a, d, c, c, d, e); else idx.push(a, c, d, c, e, d); }
    for (let q = 0; q < nCotes; q++) for (let j = 0; j < nv; j++) { const k = N * 2 + q * 2 * (nv + 1) + j; const l = k + nv + 1; if (q) idx.push(k, k + 1, l, k + 1, l + 1, l); else idx.push(k, l, k + 1, k + 1, l, l + 1); }
    f.setIndex(idx);
    const d = new THREE.BufferGeometry();
    const M = (nu + 1) * (nz + 1);
    for (const [n, t] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) d.setAttribute(n, new THREE.BufferAttribute(new Float32Array(M * t).fill(n === 'color' ? 1 : 0), t));
    const id = [];
    for (let i = 0; i < nu; i++) for (let j = 0; j < nz; j++) { const k = i * (nz + 1) + j; id.push(k, k + 1, k + nz + 1, k + 1, k + nz + 2, k + nz + 1); }
    d.setIndex(id);
    return { f, d };
  }, [nu, nv, nz, bouts]);
  useEffect(() => () => { geos.f.dispose(); geos.d.dispose(); }, [geos]);
  const vu = useRef(null);
  useAnime(() => {
    const v = cle ? cle() : 0;
    if (vu.current === v) return;
    vu.current = v;
    const p = [0, 0, 0, 0, 0, 1, 0];
    const c = new THREE.Color();
    const [fp, fn, fu] = ['position', 'normal', 'uv'].map((n) => geos.f.attributes[n].array);
    const [dp, du, dc] = ['position', 'uv', 'color'].map((n) => geos.d.attributes[n].array);
    const N = (nu + 1) * (nv + 1);
    for (let i = 0; i <= nu; i++) {
      profil(i / nu, p);
      const [xh, yh, xb, yb, s, vh, vb] = p;
      const bord = [z1, z0].map((zz) => yh + (relief ? relief(s, zz, xh, yh) : 0));
      for (let b = 0; b < 2; b++) for (let j = 0; j <= nv; j++) {
        const k = b * N + i * (nv + 1) + j; const w = j / nv;
        const [x, y] = [xh + (xb - xh) * w, bord[b] + (yb - bord[b]) * w];
        fp[3 * k] = x; fp[3 * k + 1] = y; fp[3 * k + 2] = b ? z0 : z1;
        fn[3 * k + 2] = b ? -1 : 1;
        const v = vh + (vb - vh) * w;
        fu[2 * k] = s * echelle; fu[2 * k + 1] = v;
        if (bouts && (i === 0 || i === nu)) { const q = N * 2 + (i ? 1 : 0) * 2 * (nv + 1) + b * (nv + 1) + j; fp[3 * q] = x; fp[3 * q + 1] = y; fp[3 * q + 2] = b ? z0 : z1; fn[3 * q] = i ? 1 : -1; fu[2 * q] = (b ? z0 : z1) * echelle; fu[2 * q + 1] = v; }
      }
      for (let j = 0; j <= nz; j++) {
        const k = i * (nz + 1) + j; const zz = z0 + ((z1 - z0) * j) / nz;
        const y = yh + (relief ? relief(s, zz, xh, yh) : 0);
        dp[3 * k] = xh; dp[3 * k + 1] = y; dp[3 * k + 2] = zz;
        du[2 * k] = s * echelle; du[2 * k + 1] = zz * echelle;
        if (teinte) { teinte(s, zz, y, c, xh); dc[3 * k] = c.r; dc[3 * k + 1] = c.g; dc[3 * k + 2] = c.b; }
      }
    }
    for (const g of [geos.f, geos.d]) for (const a of Object.values(g.attributes)) a.needsUpdate = true;
    geos.d.computeVertexNormals();
  });
  return (
    <>
      <mesh geometry={geos.f} material={face} castShadow={ombre} receiveShadow frustumCulled={false} renderOrder={ordre} />
      {dessus !== false && <mesh geometry={geos.d} material={dessus ?? face} castShadow={ombre} receiveShadow frustumCulled={false} renderOrder={ordre} />}
    </>
  );
}

// ——— Roches de la tranche : textures peintes, répétées le long de la couche
const PEINTES = {
  granite: { fond: '#c3a08a', grains: [['#efe3d6', 2600, 5], ['#a9705c', 1800, 5], ['#3b3431', 1100, 3.4], ['#d9c2b0', 1500, 4]] },
  basalte: { fond: '#4a4c50', grains: [['#5f6267', 2400, 3], ['#33353a', 2400, 3], ['#7d8286', 500, 1.6]], prismes: true },
  manteau: { fond: '#7c8a4e', grains: [['#93a35c', 2200, 5], ['#5f6d3b', 2200, 5], ['#3e4a2b', 500, 3], ['#b9c47e', 500, 3]] },
  asthenosphere: { fond: '#d8743a', grains: [['#ea9148', 1600, 11], ['#bd5a2c', 1500, 11], ['#f3ad5e', 700, 8]], flou: true },
  calcaire: { fond: '#e3d6b4', grains: [['#f1e7cc', 1500, 4], ['#c9b98f', 1300, 3]], lits: 5 },
  gres: { fond: '#cf9a5b', grains: [['#e4b87e', 3000, 2.6], ['#ad7a42', 2600, 2.4]], lits: 4 },
  argile: { fond: '#8f9a93', grains: [['#a4aea6', 900, 3], ['#76827b', 900, 3]], lits: 11 },
  marne: { fond: '#a9a184', grains: [['#c0b99c', 1200, 3], ['#8d8569', 1000, 3]], lits: 8 },
  sable: { fond: '#e2c28a', grains: [['#f0d7a6', 3600, 2], ['#c29f63', 3000, 2]], lits: 3 },
  sediments: { fond: '#b7a077', grains: [['#cdb88e', 1600, 3], ['#94805a', 1500, 3]], lits: 9 },
};
const faites = new Map();
/** Toile d'une roche, 512 × 256, qui se répète en largeur. */
export function toileRoche(id) {
  if (faites.has(id)) return faites.get(id);
  const { fond, grains, lits = 0, prismes = false, flou = false } = PEINTES[id];
  const [W, H] = [512, 256];
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const h = alea(id.length * 31 + id.charCodeAt(0));
  g.fillStyle = fond; g.fillRect(0, 0, W, H);
  if (flou) g.filter = 'blur(5px)';
  for (const [k, n, t] of grains) { g.fillStyle = k; for (let i = 0; i < n; i++) { const [x, y, r, a] = [h() * W, h() * H, t * (0.35 + h()), h() * 3]; g.globalAlpha = 0.35 + 0.5 * h(); for (const dx of x < 20 ? [0, W] : x > W - 20 ? [0, -W] : [0]) { g.beginPath(); g.ellipse(x + dx, y, r, r * (0.4 + 0.5 * h()), a, 0, 7); g.fill(); } } }
  g.filter = 'none'; g.globalAlpha = 1;
  for (let l = 1; l <= lits; l++) { const y0 = (l / (lits + 1)) * H; g.strokeStyle = `rgba(40,28,16,${0.16 + 0.22 * h()})`; g.lineWidth = 1 + 1.6 * h(); const f = h() * 6; g.beginPath(); for (let x = 0; x <= W; x += 8) g.lineTo(x, y0 + 3 * Math.sin((x / W) * 6.283 * 2 + f) + 1.6 * Math.sin((x / W) * 6.283 * 5 + f)); g.stroke(); }
  if (prismes) { g.strokeStyle = 'rgba(15,16,20,.5)'; g.lineWidth = 2; for (let x = 0; x < W; x += 26) { g.beginPath(); g.moveTo(x + h() * 6, 0); g.lineTo(x + h() * 6, H); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  faites.set(id, t);
  return t;
}
const mats = new Map();
/** Matériau de tranche d'une roche ; `chaud` : elle rayonne un peu. */
export function matRoche(id, { teinte = '#ffffff', chaud = 0, rx = 1, ry = 1 } = {}) {
  const k = `${id}${teinte}${chaud}${rx}${ry}`;
  if (!mats.has(k)) { const t = rx === 1 && ry === 1 ? toileRoche(id) : toileRoche(id).clone(); if (t !== toileRoche(id)) { t.repeat.set(rx, ry); t.needsUpdate = true; } mats.set(k, new THREE.MeshStandardMaterial({ map: t, color: teinte, roughness: 0.92, side: THREE.DoubleSide, ...(chaud ? { emissive: '#ff6a1f', emissiveMap: t, emissiveIntensity: chaud } : {}) })); }
  return mats.get(k);
}
let sommets = null;
/** Dessus en couleurs de sommets, avec un grain fin. */
export const matDessus = () => (sommets ??= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }));
const T = (k) => new THREE.Color(k);
const PAYS = { mer: T('#3d4a4f'), sable: T('#d3bd8a'), herbe: T('#6f8a3f'), foret: T('#46662f'), roche: T('#8a7a68'), haut: T('#a39a90'), neige: T('#f7fafc') };
/** Couleur d'un paysage selon l'altitude y au-dessus du niveau de base `mer` (unités de la scène). */
export function paysage(s, z, y, mer, c, neige = 0.75) {
  const n = fbm2(s * 3.1 + 11, z * 3.1, { octaves: 4 });
  const h = y - mer + 0.05 * n;
  if (h < 0) c.lerpColors(PAYS.sable, PAYS.mer, Math.min(1, -h * 5));
  else if (h < 0.05) c.lerpColors(PAYS.sable, PAYS.herbe, h / 0.05);
  else if (h < 0.3) c.lerpColors(PAYS.herbe, PAYS.foret, Math.min(1, Math.max(0, n * 2 + 0.5)));
  else if (h < 0.55) c.lerpColors(PAYS.foret, PAYS.roche, (h - 0.3) / 0.25);
  else if (h < neige) c.lerpColors(PAYS.roche, PAYS.haut, (h - 0.55) / Math.max(0.01, neige - 0.55));
  else c.lerpColors(PAYS.haut, PAYS.neige, Math.min(1, (h - neige) * 9));
  c.multiplyScalar(0.88 + 0.5 * n);
}

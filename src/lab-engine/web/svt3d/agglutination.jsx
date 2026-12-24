'use client';
// Globules rouges, antigènes A, B et D, anticorps, et leur agglutination (bibliothèque SVT). Formes symboliques : coin pour A,
// bouton rond pour B, carré pour D ; chaque anticorps porte le creux qui correspond.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { geoAnticorps, geoAntigene } from './anticorps';
import { alea, lisse } from './bruit';
import { fusionner } from './geometrie';
import { globule } from './loupe';

const TAU = Math.PI * 2;
export const TEINTE = { A: '#1f62d6', B: '#e0741c', D: '#1f9a58' };
/** Forme et couleurs de chaque anticorps. */
export const ANTI = { A: ['X', '#2f7fd8', '#8cc4f7'], B: ['Y', '#d97726', '#f9c08a'], D: ['autre', '#1f8f52', '#8fdcb0'] };
const cache = {};
const nu = (g) => { const n = g.index ? g.toNonIndexed() : g; n.deleteAttribute('uv'); return n; };
const teinter = (g, c) => { const k = new THREE.Color(c); const n = g.attributes.position.count; const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
/** Antigène dressé : pied en y = 0, sommet en y = 0,55. */
export function picot(x, fin = false) {
  return (cache[`picot${x}${fin}`] ??= (() => {
    if (x === 'D') { const a = new THREE.BoxGeometry(0.19, 0.3, 0.15); a.translate(0, 0.4, 0); const b = new THREE.BoxGeometry(0.12, 0.3, 0.1); b.translate(0, 0.14, 0); return fusionner([nu(a), nu(b)]); }
    const g = nu(geoAntigene(ANTI[x][0], fin).clone()); g.rotateZ(Math.PI); g.translate(0, 0.55, 0); return g;
  })());
}
/** Hauteur de la face du globule à la distance r du centre (rayon 1). */
const face = (r) => 0.13 + 0.2 * Math.sin(Math.min(1, r * 1.12) * Math.PI * 0.72) ** 2 * r;
/** Places des antigènes : douze sur la tranche, six sur chaque face. { p, q } : pied et orientation. */
export const PLACES = (() => {
  const l = []; const haut = new THREE.Vector3(0, 1, 0);
  const poser = (p, n) => l.push({ p, q: new THREE.Quaternion().setFromUnitVectors(haut, n.normalize()) });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; poser(new THREE.Vector3(Math.cos(a) * 1.07, Math.sin(a) * 1.07, 0), new THREE.Vector3(Math.cos(a), Math.sin(a), 0)); }
  for (const s of [1, -1]) for (let i = 0; i < 6; i++) { const a = ((i + 0.5) / 6) * TAU; poser(new THREE.Vector3(Math.cos(a) * 0.7, Math.sin(a) * 0.7, s * (face(0.7) - 0.02)), new THREE.Vector3(Math.cos(a) * 0.35, Math.sin(a) * 0.35, s)); }
  return l;
})();
/** Antigène posé à la place `i` : un D toutes les quatre places, les autres se partagent le reste. */
export const antigeneEn = (i, ags, rh) => (i % 4 === 3 ? (rh ? 'D' : null) : ags.length ? ags[(i % 4 === 2 ? i + 1 : i) % ags.length] : null);
/** Globule rouge portant ses antigènes, d'un seul bloc coloré. */
export function geoHematie(ags, rh, taille = 0.42) {
  return (cache[`h${ags.join('')}${rh}${taille}`] ??= (() => {
    const l = [teinter(nu(globule().clone()), '#d0332b')]; const m = new THREE.Matrix4(); const e = new THREE.Vector3(taille, taille, taille);
    PLACES.forEach(({ p, q }, i) => { const x = antigeneEn(i, ags, rh); if (x) l.push(teinter(picot(x).clone().applyMatrix4(m.compose(p, q, e)), TEINTE[x])); });
    return fusionner(l);
  })());
}
/** Places des globules : dispersés, ou réunis en deux amas serrés. */
const places = (n, R, graine) => (cache[`p${n}|${R}|${graine}`] ??= (() => {
  const r = alea(graine); const libres = Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + 0.5; const d = 0.84 * Math.sqrt((i + 0.45) / n); return [Math.cos(a) * d, Math.sin(a) * d, r() * TAU, (r() - 0.5) * 1.7, (r() - 0.5) * 1.7]; });
  const pas = 2.62 * R; const hexa = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos((i / 6) * TAU), Math.sin((i / 6) * TAU)])]; const seul = n <= 7;
  const amas = Array.from({ length: n }, (_, i) => { const g = seul ? 0 : i % 2; const k = seul ? i : i >> 1; const [x, y] = hexa[k % 7]; const [cx, cy] = seul ? [0, 0] : g ? [0.4, -0.26] : [-0.42, 0.24]; const c = 0.2 + g; return [cx + (x * Math.cos(c) - y * Math.sin(c)) * pas, cy + (x * Math.sin(c) + y * Math.cos(c)) * pas]; });
  // Au plus proche : chaque globule rejoint l'amas voisin.
  const reste = [...amas]; const but = libres.map(([x, y]) => { let b = 0; reste.forEach(([u, v], i) => { if (Math.hypot(u - x, v - y) < Math.hypot(reste[b][0] - x, reste[b][1] - y)) b = i; }); return reste.splice(b, 1)[0]; });
  const liens = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.hypot(but[i][0] - but[j][0], but[i][1] - but[j][1]) < pas * 1.1) liens.push([i, j]);
  return { libres, but, liens };
})());
/**
 * Goutte de sang : globules portant `ags` (et D si `rh`), anticorps `anti` du plasma. `mele` : les anticorps sont là ;
 * `lie` : les globules s'agglutinent ; `flux` : ils coulent vers la droite ; `arrive` (0 à 1) : part des globules visibles.
 */
export function Melange({ ags = [], rh = false, anti = [], mele = true, lie = false, flux = 0, arrive = 1, n = 13, R = 0.125, na = 26, graine = 7, ea = 0.86 }) {
  const { libres, but, liens } = places(n, R, graine); const corps = useRef(); const ac = [useRef(), useRef()]; const o = useMemo(() => new THREE.Object3D(), []); const pos = useMemo(() => Array.from({ length: n }, () => new THREE.Vector3()), [n]);
  const v = useRef({ mele: mele ? 1 : 0, lie: lie ? 1 : 0, arrive, t: 0 }); const c = useRef({}); const colle = anti.findIndex((x) => ags.includes(x) || (x === 'D' && rh)); c.current = { mele, lie, flux, arrive, colle };
  const flottants = useMemo(() => { const r = alea(graine + 4); return [0, 1].map(() => Array.from({ length: na }, () => [r() * 1.8 - 0.9, r() * 1.8 - 0.9, r() * TAU, r()])); }, [na, graine]);
  useAnime((t, dt) => {
    const x = v.current; const b = c.current; const q = (k) => Math.min(1, dt * k);
    x.mele += ((b.mele ? 1 : 0) - x.mele) * q(2); x.lie += ((b.lie && b.mele ? 1 : 0) * lisse(0.3, 0.8, x.mele) - x.lie) * q(1.6); x.arrive += (b.arrive - x.arrive) * q(4); x.t += Math.min(dt, 0.1) * b.flux * (1 - x.lie);
    const w = 1 - x.lie;
    for (let i = 0; i < n; i++) {
      const [lx, ly, a, rx, ry] = libres[i]; const X = b.flux ? ((lx + 1.15 + x.t * (0.8 + 0.4 * Math.abs(rx))) % 2.3) - 1.15 : lx; const Y = b.flux ? ly * 0.62 : ly;
      pos[i].set((X + 0.03 * Math.sin(t * 0.8 + i * 2)) * w + but[i][0] * x.lie, (Y + 0.03 * Math.cos(t * 0.7 + i)) * w + but[i][1] * x.lie, 0.04 * Math.sin(i * 3) * w);
      const d = Math.hypot(pos[i].x, pos[i].y); o.position.copy(pos[i]); o.rotation.set(rx * w + 0.2 * w * Math.sin(t * 0.4 + a), ry * w + 0.25 * w * Math.sin(t * 0.33 + i), a + 0.1 * w * Math.sin(t * 0.3 + i));
      o.scale.setScalar(R * Math.max(1e-4, Math.min(1, (1.0 - d) / 0.12)) * Math.min(1, Math.max(1e-4, x.arrive * n - i))); o.updateMatrix(); corps.current.setMatrixAt(i, o.matrix);
    }
    corps.current.instanceMatrix.needsUpdate = true;
    ac.forEach((ref, k) => {
      if (!ref.current) return;
      for (let i = 0; i < na; i++) {
        const [fx, fy, fr, fw] = flottants[k][i]; const lien = b.colle === k ? liens[i] : null; const vu = lisse(fw * 0.4, fw * 0.4 + 0.25, x.mele);
        let [X, Y, A] = [fx * 0.95 + 0.06 * Math.sin(t * 0.7 + i), fy * 0.95 + 0.06 * Math.cos(t * 0.6 + i) + 0.6 * (1 - lisse(0, 0.6, x.mele)), fr + 0.4 * Math.sin(t * 0.4 + i)];
        if (lien && x.lie > 0.001) { const [p, s] = [pos[lien[0]], pos[lien[1]]]; const an = Math.atan2(s.y - p.y, s.x - p.x); const c2 = lisse(0.3, 1, x.lie); X += ((p.x + s.x) / 2 + Math.sin(an) * R * 0.62 - X) * c2; Y += ((p.y + s.y) / 2 - Math.cos(an) * R * 0.62 - Y) * c2; A += (an - A) * c2; }
        const d = Math.hypot(X, Y); o.position.set(X, Y, 0.16); o.rotation.set(0, 0, A); o.scale.setScalar(Math.max(1e-4, R * ea * vu * (d < 0.94 ? 1 : 0))); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix);
      }
      ref.current.instanceMatrix.needsUpdate = true;
    });
  });
  return (
    <group>
      <instancedMesh key={`${ags.join('')}${rh}${n}`} ref={corps} args={[geoHematie(ags, rh), undefined, n]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.38} clearcoat={0.6} clearcoatRoughness={0.3} /></instancedMesh>
      {anti.map((a, k) => <instancedMesh key={a} ref={ac[k]} args={[geoAnticorps(...ANTI[a]), undefined, na]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.6} /></instancedMesh>)}
    </group>
  );
}

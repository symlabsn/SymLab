'use client';
// Chaleur de la vie : deux flacons isolants ouverts sur le devant, graines de niébé germées, bouillies ou sèches, thermomètres, eau de chaux.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { CONTENUS, DUREE_GRAINES, LISTE_CONTENUS, temperature } from '@/lab-engine/models/effort/modele';
import { TubeChaux, Tuyau } from '../acides/Verrerie';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { ThermometreVerre, inox } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { useVerre } from '../svt3d/verrerie';
import { prises } from './noms';

const POLICE = 'system-ui, sans-serif';
export const COULEUR_FLACON = { A: '#ff9a5c', B: '#6fb6ff' };
export function dessinerChauffe(g, W, H, m) {
  const pts = (c) => Array.from({ length: 49 }, (_, i) => (m.h * i) / 48).map((h) => [h, temperature(c, h)]);
  dessinerGraphe(g, W, H, { axeX: { min: 0, max: DUREE_GRAINES, pas: 12 }, axeY: { min: 20, max: 40, pas: 5 }, titreX: 'heures', titreY: 'température (°C)', series: ['B', 'A'].filter((k) => m[k]).map((k) => ({ couleur: COULEUR_FLACON[k], points: pts(m[k]), l: 7 })) });
  g.textAlign = 'right'; g.textBaseline = 'middle'; g.font = `800 ${H * 0.056}px ${POLICE}`; g.fillStyle = COULEUR_FLACON.A; g.fillText('flacon A', W * 0.76, H * 0.05); g.fillStyle = COULEUR_FLACON.B; g.fillText('flacon B', W * 0.96, H * 0.05);
}
// ——— Graines de niébé : haricot crème à œil noir ; germée : tégument fendu et radicule blanche ; bouillie : plus sombre, ridée
const graines = {};
const graine = (etat) => (graines[etat] ??= (() => {
  const g = new THREE.SphereGeometry(1, 34, 24); const p = g.attributes.position; const col = []; const [creme, oeil, bord] = { germees: ['#ecdcae', '#2a1c14', '#c9ab6b'], bouillies: ['#b58a58', '#3a2417', '#8a6238'], seches: ['#e8d3a0', '#1f150f', '#c4a262'] }[etat].map((c) => new THREE.Color(c)); const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const ride = etat === 'bouillies' ? 0.09 * fbm3(x * 4, y * 4, z * 4, 3) : 0.02 * fbm3(x * 3, y * 3, z * 3, 2); const creux = 0.22 * Math.max(0, z) ** 2 * Math.exp(-x * x * 5); const k = 1 + ride - creux; const d = Math.hypot(x / 0.34, y / 0.5, (z - 0.86) / 0.35); p.setXYZ(i, x * k, y * 0.68 * k, z * 0.62 * k); c.copy(creme).lerp(bord, 0.5 * Math.max(0, fbm3(x * 2 + 4, y * 2, z * 2, 3) + 0.3)); if (d < 1) c.lerp(oeil, 1 - THREE.MathUtils.smoothstep(d, 0.72, 1)); col.push(c.r, c.g, c.b); }
  let [pos, idx] = [Array.from(p.array), Array.from(g.index.array)];
  if (etat !== 'seches') { const r = boyau([[0.1, 0.1, 0.45], [0.35, 0.5, 0.72], [0.95, 0.68, 0.6], [1.5, 0.3, 0.42], [1.75, -0.25, 0.3]], (u) => 0.17 * (1 - 0.78 * u), 26, 10); const b = pos.length / 3; const t = new THREE.Color(etat === 'germees' ? '#fbf7ea' : '#c7a877'); pos = pos.concat(Array.from(r.attributes.position.array)); for (let i = 0; i < r.attributes.position.count; i++) col.push(t.r, t.g, t.b); idx = idx.concat(Array.from(r.index.array, (i) => i + b)); }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); q.setIndex(idx); q.computeVertexNormals(); return q;
})());
let matiereGraine = null;
const matGraine = () => (matiereGraine ??= new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.48, clearcoat: 0.3, clearcoatRoughness: 0.4 }));
/** Tas de graines dans un cylindre de rayon `R` et de hauteur `h`. */
function Tas({ etat, R, h, n, taille, seed = 3 }) {
  const ref = useRef();
  const poser = (mesh) => { ref.current = mesh; if (!mesh) return; const q = alea(seed); const o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const a = i * 2.39996 + q(); const y = h * ((i + 0.5) / n); const d = R * Math.sqrt(0.28 + 0.72 * q()) * 0.92; o.position.set(Math.cos(a) * d, y + (i > n * 0.86 ? 0.04 * (1 - d / R) : 0), Math.sin(a) * d); o.rotation.set(q() * 6, q() * 6, q() * 6); o.scale.setScalar(taille * (0.88 + 0.24 * q())); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); } mesh.instanceMatrix.needsUpdate = true; };
  return <instancedMesh key={etat} ref={poser} args={[graine(etat), matGraine(), n]} castShadow receiveShadow frustumCulled={false} />;
}
const HF = 1.46; const RF = 0.5; const OUV = 1.05; // ouverture de la coupe (rad, de part et d'autre de +z)
/** Flacon à double paroi coupé sur le devant : enveloppe d'acier, vide, ampoule argentée, graines, bouchon percé, thermomètre. */
function Flacon({ nom, contenu, T }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.7 }); const arc = [OUV, Math.PI * 2 - 2 * OUV]; const halo = useRef(); const but = useRef(); but.current = Math.max(0, (T - 25) / 13);
  useAnime((t) => { halo.current.material.opacity = 0.3 * but.current * (0.8 + 0.2 * Math.sin(t * 2)); });
  return (
    <group>
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow><cylinderGeometry args={[RF + 0.03, RF + 0.06, 0.1, 64]} /><meshPhysicalMaterial color="#2f5d8c" roughness={0.4} clearcoat={0.5} /></mesh>
      <mesh position={[0, 0.1 + HF / 2, 0]} castShadow><cylinderGeometry args={[RF, RF, HF, 64, 1, true, ...arc]} /><meshPhysicalMaterial color="#3c74ad" metalness={0.35} roughness={0.32} clearcoat={0.7} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.12 + HF / 2, 0]}><cylinderGeometry args={[RF - 0.09, RF - 0.09, HF - 0.06, 64, 1, true, ...arc]} /><meshPhysicalMaterial color="#e8edf2" metalness={0.9} roughness={0.16} side={THREE.DoubleSide} /></mesh>
      {[OUV, -OUV].map((a) => <mesh key={a} position={[Math.sin(a) * (RF - 0.045), 0.1 + HF / 2, Math.cos(a) * (RF - 0.045)]} rotation={[0, a - Math.PI / 2, 0]}><planeGeometry args={[0.09, HF]} /><meshStandardMaterial color="#dfe6ec" side={THREE.DoubleSide} roughness={0.5} /></mesh>)}
      <mesh position={[0, 0.12 + HF / 2, 0]} material={verre} renderOrder={6}><cylinderGeometry args={[RF - 0.095, RF - 0.095, HF - 0.06, 48, 1, true, -OUV, 2 * OUV]} /></mesh>
      {contenu && <group position={[0, 0.17, 0]}><Tas etat={contenu} R={RF - 0.17} h={0.86} n={150} taille={0.078} seed={nom === 'A' ? 3 : 8} /></group>}
      <mesh ref={halo} position={[0, 0.62, 0.05]}><cylinderGeometry args={[RF - 0.12, RF - 0.12, 0.95, 40]} /><meshBasicMaterial color="#ff7a2a" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
      <mesh position={[0, 0.1 + HF + 0.02, 0]} castShadow><cylinderGeometry args={[RF - 0.08, RF - 0.13, 0.2, 48]} /><meshStandardMaterial color="#e9e4d6" roughness={0.95} /></mesh>
      <ThermometreVerre T={T} min={20} max={40} chiffre={5} l={1.05} position={[0, 0.95, 0.1]} />
    </group>
  );
}
/** Coupelle de graines au choix. */
function Coupelle({ etat, z = 3 }) {
  return (
    <group>
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow><cylinderGeometry args={[0.27, 0.18, 0.18, 44, 1, true]} /><meshPhysicalMaterial color="#f4f7fa" roughness={0.3} clearcoat={0.7} side={THREE.DoubleSide} /></mesh><mesh position={[0, 0.01, 0]}><cylinderGeometry args={[0.18, 0.18, 0.02, 40]} /><meshPhysicalMaterial color="#e9eef3" roughness={0.35} /></mesh>
      <group position={[0, 0.06, 0]}><Tas etat={etat} R={0.22} h={0.13} n={34} taille={0.066} seed={z} /></group>
    </group>
  );
}
const X = { A: -1.42, B: -0.02 };
export function PosteGraines({ m, r, actions, sel }) {
  const prise = prises(actions, sel);
  return (
    <>
      {['A', 'B'].map((k) => (
        <group key={k}>
          <Interactif {...prise('flacons-isolants', { nom: m[k] ? `Flacon ${k}, ${CONTENUS[m[k]].nom}` : `Flacon ${k}, vide`, hauteurNom: 2.55 })} position={[X[k], 0, 0]}><Flacon nom={k} contenu={m[k]} T={r[`T${k}`]} /></Interactif>
          <Ecriteau texte={`${k} : ${fr(r[`T${k}`], 1)} °C`} sous={m[k] ? CONTENUS[m[k]].nom : 'flacon vide'} l={0.95} h={0.34} fond={k === 'A' ? '#fdeadb' : '#e1eefc'} position={[X[k], 2.98, -0.35]} />
          <Interactif {...prise('eau-chaux-graines', { nom: m.chaux ? (r.trouble[k] ? 'Eau de chaux blanche' : 'Eau de chaux limpide') : 'Eau de chaux', hauteurNom: 1.15, onSelect: actions.testerAir })} position={[X[k] + 0.73, 0.05, 0.42]}>
            <TubeChaux trouble={r.trouble[k] ? 1 : 0} scale={0.8} />
          </Interactif>
          <Tuyau points={[[X[k] + 0.2, 1.62, 0.05], [X[k] + 0.24, 1.98, 0.08], [X[k] + 0.55, 2.02, 0.25], [X[k] + 0.72, 1.6, 0.4], [X[k] + 0.73, 0.35, 0.42]]} r={0.018} />
        </group>
      ))}
      <Interactif {...prise('flacons-isolants', { nom: 'Température des deux flacons', hauteurNom: 1.95 })} position={[1.82, 0, -0.25]}><Moniteur dessiner={(c, W, H) => dessinerChauffe(c, W, H, m)} cle={JSON.stringify([m.A, m.B, Math.round(m.h * 2)])} l={1.36} h={1.16} pied={0.42} /></Interactif>
      <group position={[1.78, 2.28, -0.6]}>
        <mesh position={[0, -0.02, 0]} castShadow receiveShadow><boxGeometry args={[1.84, 0.05, 0.62]} /><meshStandardMaterial color="#c79a63" roughness={0.6} /></mesh>
        {[-0.86, 0.86].map((x) => <mesh key={x} position={[x, -1.16, -0.2]} material={inox()} castShadow><cylinderGeometry args={[0.022, 0.022, 2.3, 14]} /></mesh>)}
        {LISTE_CONTENUS.map((c, i) => <group key={c} position={[(i - 1) * 0.6, 0.01, 0.02]}><Interactif nom={`Verser : ${CONTENUS[c].nom}`} halo={false} hauteurNom={0.45} onSelect={() => actions.remplir(!m.A || (m.B && m.A) ? 'A' : 'B', c)}><Coupelle etat={c} z={i + 4} /></Interactif><Ecriteau texte={CONTENUS[c].nom.replace('graines ', '')} l={0.52} h={0.17} position={[0, 0.3, -0.2]} /></group>)}
      </group>
      <Ecriteau texte={`${fr(m.h, 0)} h`} sous="durée de l’essai" l={0.72} h={0.36} position={[1.12, 3.0, -0.6]} />
    </>
  );
}

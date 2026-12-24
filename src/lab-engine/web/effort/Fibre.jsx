'use client';
// Dans le muscle : un petit vaisseau apporte glucose et dioxygène, une fibre ouverte avec sa mitochondrie libère l'énergie, se raccourcit et chauffe.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { GLUCOSE_MAX, KJ_PAR_GRAMME, O2_MAX, O2_PAR_GLUCOSE } from '@/lab-engine/models/effort/modele';
import { useAnime } from '../figures/Objets3D';
import { Tissu } from '../immunite/Phagocytose';
import { Ecriteau } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { matHematie } from '../svt3d/cellules-sang';
import { boyau } from '../svt3d/corps';
import { globule } from '../svt3d/loupe';
import { geoCO2, geoEau, geoGlucose, geoO2, mole } from './molecules';
import { TEINTE, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
let carteLueur;
/** Halo aux bords doux, pour la chaleur libérée. */
function lueur() {
  if (carteLueur) return carteLueur; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const d = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  d.addColorStop(0, 'rgba(255,255,255,.95)'); d.addColorStop(0.4, 'rgba(255,255,255,.42)'); d.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); return (carteLueur = new THREE.CanvasTexture(c));
}
const lisse = THREE.MathUtils.smoothstep;
const MITO = [0.3, 1.55, 0.34]; const CAP_Y = 2.92;
/** Rangées d'attente : un glucose et ses six dioxygènes par rangée. */
const rang = (i) => 1.98 - i * 0.3;
const placeG = (i) => [-1.7, rang(i), 0.5];
const placeO = (j) => [-1.4 + (j % O2_PAR_GLUCOSE) * 0.15, rang(Math.floor(j / O2_PAR_GLUCOSE)), 0.5];

export function dessinerBilan(g, W, H, m, r) {
  g.fillStyle = '#fbfdff'; g.fillRect(0, 0, W, H); g.fillStyle = '#1f4e8c'; g.fillRect(0, 0, W, H * 0.12); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${H * 0.062}px ${POLICE}`; g.fillText('Bilan de la fibre', W / 2, H * 0.062);
  const ligne = (y, nom, v, c) => { g.fillStyle = c; g.beginPath(); g.arc(W * 0.09, y, H * 0.02, 0, 7); g.fill(); g.textAlign = 'left'; g.fillStyle = '#10233f'; g.font = `600 ${H * 0.05}px ${POLICE}`; g.fillText(nom, W * 0.15, y, W * 0.58); g.textAlign = 'right'; g.font = `800 ${H * 0.056}px ${POLICE}`; g.fillText(v, W * 0.93, y); };
  const titre = (y, t) => { g.textAlign = 'left'; g.fillStyle = '#5b6f8c'; g.font = `800 ${H * 0.042}px ${POLICE}`; g.fillText(t, W * 0.06, y); };
  titre(H * 0.175, 'UTILISÉ'); ligne(H * 0.245, 'glucose', `${m.brulees}`, '#e0a100'); ligne(H * 0.32, 'dioxygène', `${m.brulees * 6}`, '#e0352b'); titre(H * 0.405, 'REJETÉ'); ligne(H * 0.475, 'dioxyde de carbone', `${r.CO2f}`, '#2a2d33'); ligne(H * 0.55, 'eau', `${r.eau}`, '#57b6d9'); titre(H * 0.635, 'ÉNERGIE LIBÉRÉE'); ligne(H * 0.705, 'par gramme de glucose', `${KJ_PAR_GRAMME} kJ`, '#e2621b');
  const [x, y, w, h] = [W * 0.06, H * 0.76, W * 0.88, H * 0.1]; const k = r.kJ / (GLUCOSE_MAX * KJ_PAR_GRAMME * 2); const l = Math.min(1, k) * w; g.fillStyle = '#e6edf5'; g.fillRect(x, y, w, h); g.fillStyle = TEINTE.mouvement; g.fillRect(x, y, l * 0.25, h); g.fillStyle = TEINTE.chaleur; g.fillRect(x + l * 0.25, y, l * 0.75, h);
  g.font = `800 ${H * 0.041}px ${POLICE}`; g.textAlign = 'left'; g.fillStyle = TEINTE.mouvement; g.fillText(`mouvement ${fr(r.mouvementF, 0)} kJ`, x, H * 0.92); g.textAlign = 'right'; g.fillStyle = TEINTE.chaleur; g.fillText(`chaleur ${fr(r.chaleurF, 0)} kJ`, x + w, H * 0.92);
}
/** Gaine ouverte de la fibre : demi-tube strié, plus un ruban de bord. */
const gaine = (() => { let q = null; return () => (q ??= (() => { const g = new THREE.CylinderGeometry(1.06, 1.06, 4.1, 72, 140, true, Math.PI * 0.62, Math.PI * 1.02); g.rotateZ(Math.PI / 2); const p = g.attributes.position; const col = new Float32Array(p.count * 3); const [a, b, c] = [new THREE.Color('#c9544a'), new THREE.Color('#8f2a26'), new THREE.Color()]; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const k = 1 + 0.03 * fbm3(x * 1.5, y * 1.5, z * 1.5, 3); p.setY(i, y * k); p.setZ(i, z * k); c.copy(a).lerp(b, 0.5 + 0.5 * Math.sin(x * 21)); col.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g; })()); })();
/** Myofibrilles : cylindres rayés de bandes claires et sombres. */
const fibrille = (() => { let q = null; return () => (q ??= (() => { const g = new THREE.CylinderGeometry(0.1, 0.1, 4, 22, 200); g.rotateZ(Math.PI / 2); const p = g.attributes.position; const col = new Float32Array(p.count * 3); const c = new THREE.Color(); for (let i = 0; i < p.count; i++) { const u = (((p.getX(i) + 2) / 0.2) % 1 + 1) % 1; c.set(u < 0.06 || u > 0.94 ? '#5a1210' : u > 0.27 && u < 0.73 ? '#a8302a' : '#f0a596'); col.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g; })()); })();
/** Mitochondrie ouverte : enveloppe lisse, replis de la membrane interne. */
function Mitochondrie({ film }) {
  const [dehors, replis] = useMemo(() => { const g = new THREE.SphereGeometry(1, 72, 48, Math.PI * 0.98, Math.PI * 1.04); g.scale(0.74, 0.42, 0.36); const q = [[-0.66, 0, -0.02]]; for (let i = 0; i < 9; i++) { const x = -0.54 + i * 0.135; const h = 0.3 * Math.sqrt(Math.max(0.05, 1 - (x / 0.72) ** 2)); q.push([x, i % 2 ? h : -h, 0.02], [x + 0.045, i % 2 ? h : -h, 0.02]); } q.push([0.66, 0, -0.02]); return [g, boyau(q, 0.036, 320, 14)]; }, []);
  const [bord, ref, halo] = [useMemo(() => new THREE.TorusGeometry(1, 0.045, 14, 90), []), useRef(), useRef()];
  useAnime((t) => { const u = film.current; const k = lisse(u, 0.3, 0.45) * (1 - lisse(u, 0.72, 0.95)); ref.current.emissiveIntensity = 0.12 + 1.5 * k * (0.75 + 0.25 * Math.sin(t * 16)); halo.current.scale.setScalar(0.001 + 2.5 * k * (1 + 0.05 * Math.sin(t * 13))); halo.current.material.opacity = 0.75 * k; });
  return (
    <group position={MITO}>
      <mesh geometry={dehors} castShadow><meshPhysicalMaterial color="#e08a35" roughness={0.45} clearcoat={0.5} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={bord} scale={[0.74, 0.42, 1]}><meshPhysicalMaterial color="#f0a653" roughness={0.4} clearcoat={0.6} /></mesh>
      <mesh geometry={replis}><meshPhysicalMaterial ref={ref} color="#c25a1c" emissive="#ffb02e" emissiveIntensity={0.12} roughness={0.4} clearcoat={0.5} /></mesh>
      <sprite ref={halo} position={[0, 0, 0.25]}><spriteMaterial map={lueur()} color="#ffcf5a" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></sprite>
    </group>
  );
}
/** Instances pilotées : `place(i, u, t)` renvoie [x, y, z, taille] ou null. */
function Molecules({ geo, max, place }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const f = useRef(); f.current = place; const vu = useRef([]);
  useAnime((t, dt) => {
    for (let i = 0; i < max; i++) {
      const q = f.current(i, t); const e = (vu.current[i] ??= { p: null, s: 0 }); const k = Math.min(1, Math.min(dt, 0.1) * 5);
      if (q) { if (!e.p || q[4]) e.p = [q[5]?.[0] ?? q[0], q[5]?.[1] ?? q[1], q[5]?.[2] ?? q[2]]; if (!q[4]) for (let j = 0; j < 3; j++) e.p[j] += (q[j] - e.p[j]) * k; e.s += (q[3] - e.s) * (q[4] ? 1 : k); if (q[4] && e.s < 0.002) e.p = null; } else { e.s += (0 - e.s) * k; if (e.s < 0.002) e.p = null; }
      if (e.p) o.position.set(...e.p); else e.s = 0; o.rotation.set(0.5 * Math.sin(t * 0.7 + i), 0.6 * Math.cos(t * 0.6 + i * 2), i + 0.3 * Math.sin(t * 0.5 + i)); o.scale.setScalar(e.s + 1e-5); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mole(), max]} frustumCulled={false} raycast={() => null} />;
}
function Capillaire() {
  const N = 13; const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const l = useMemo(() => { const q = alea(4); return Array.from({ length: N }, () => [(q() - 0.5) * 0.26, (q() - 0.5) * 0.26, q() * 6]); }, []);
  useAnime((t) => { l.forEach(([y, z, a], i) => { const u = (i / N + t * 0.045) % 1; o.position.set(-3.1 + 6.4 * u, y, z); o.rotation.set(a + t * 0.4, a, a * 2 + t * 0.3); o.scale.setScalar(0.17); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <group position={[0, CAP_Y, 0]}><mesh rotation={[0, 0, Math.PI / 2]} renderOrder={6}><cylinderGeometry args={[0.36, 0.36, 7, 48, 1, true]} /><meshPhysicalMaterial color="#f2a59a" transparent opacity={0.36} roughness={0.2} clearcoat={0.7} side={THREE.DoubleSide} depthWrite={false} /></mesh><instancedMesh ref={ref} args={[globule(), matHematie('#cf2f27'), N]} frustumCulled={false} raycast={() => null} /></group>;
}
export function PosteFibre({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const film = useRef(0); const u = m.marche ? m.u : 0; const lot = m.marche ? m.lot : 0; const corps = useRef(); const vu = useRef(0);
  // Entre deux tics du modèle, l'animation continue à la même vitesse (5 s pour une oxydation).
  useAnime((_, dt) => { if (!lot) film.current = 0; else film.current = Math.max(u, Math.min(1, film.current + Math.min(dt, 0.1) / 5)); const c = lisse(film.current, 0.42, 0.62) * (1 - lisse(film.current, 0.82, 1)); vu.current += (c - vu.current) * Math.min(1, Math.min(dt, 0.1) * 8); corps.current.scale.set(1 - 0.13 * vu.current, 1 + 0.07 * vu.current, 1 + 0.07 * vu.current); });
  const entre = (p, i, n, s) => { const w = lisse(film.current, 0.02 + 0.12 * (i / Math.max(1, n)), 0.28 + 0.08 * (i / Math.max(1, n))); return [THREE.MathUtils.lerp(p[0], MITO[0] - 0.1, w), THREE.MathUtils.lerp(p[1], MITO[1], w) + 0.12 * Math.sin(w * Math.PI), p[2] + 0.12 * Math.sin(w * Math.PI), s * (1 - lisse(w, 0.8, 1)), true]; };
  const sort = (i, n, s, dx) => { const w = lisse(film.current, 0.56 + 0.16 * (i / n), 0.8 + 0.19 * (i / n)); if (!lot || i >= n || w <= 0) return null; const a = i * 2.4; return [MITO[0] + (dx + 0.5 * Math.cos(a)) * w, MITO[1] + (CAP_Y - MITO[1]) * w + 0.1 * Math.sin(a), 0.5 * (1 - w) + 0.18, s * lisse(w, 0, 0.15) * (1 - lisse(w, 0.93, 1)), true]; };
  const depart = (p) => [p[0] + 0.3, CAP_Y, 0.2];
  const G = (i) => { if (i >= m.g) return null; const p = placeG(i); return i < lot ? entre(p, i, lot, 0.15) : [...p, 0.15, false, depart(p)]; };
  const O = (i) => { if (i >= m.o) return null; const p = placeO(i); return i < lot * O2_PAR_GLUCOSE ? entre(p, i, lot * O2_PAR_GLUCOSE, 0.062) : [...p, 0.062, false, depart(p)]; };
  const bilan = useToile((g, W, H) => dessinerBilan(g, W, H, m, r), JSON.stringify([m.brulees]), 700, 900);
  return (
    <>
      <Tissu devant={false} />
      <Capillaire />
      <Interactif {...prise('fibre-musculaire', { hauteurNom: 0.95, onSelect: () => (r.reactions ? actions.oxyder() : actions.voir('fibre-musculaire')) })} position={[-0.5, 1.42, 0]} scale={[0.9, 1, 1]}>
        <group ref={corps}>
          <mesh geometry={gaine()} castShadow receiveShadow><meshPhysicalMaterial vertexColors roughness={0.5} clearcoat={0.35} side={THREE.DoubleSide} /></mesh>
          {[[-0.72, 0.28], [-0.72, 0.04], [-0.72, -0.2], [-0.52, 0.42], [-0.5, 0.16], [-0.5, -0.1], [-0.88, 0.1]].map(([y, z]) => <mesh key={`${y}${z}`} geometry={fibrille()} position={[0, y, z]} castShadow receiveShadow><meshPhysicalMaterial vertexColors roughness={0.42} clearcoat={0.4} /></mesh>)}
        </group>
      </Interactif>
      <Mitochondrie film={film} />
      <Molecules geo={geoGlucose()} max={GLUCOSE_MAX} place={G} /><Molecules geo={geoO2()} max={O2_MAX} place={O} />
      <Molecules geo={geoCO2()} max={O2_MAX} place={(i) => sort(i, lot * 6, 0.062, 0.7)} /><Molecules geo={geoEau()} max={O2_MAX} place={(i) => sort(i, lot * 6, 0.055, -0.2)} />
      <Ecriteau texte="petit vaisseau" l={0.84} h={0.2} position={[1.1, CAP_Y + 0.42, 0.3]} /><Ecriteau texte="mitochondrie" l={0.8} h={0.2} fond="#fdeccb" position={[MITO[0], MITO[1] - 0.66, 0.72]} /><Ecriteau texte="fibrilles" l={0.6} h={0.2} fond="#fbe3e0" position={[-1.35, 0.42, 0.8]} />
      <group position={[1.9, 1.42, 0.3]} rotation={[0, -0.12, 0]}><mesh castShadow><boxGeometry args={[1.22, 1.58, 0.05]} /><meshStandardMaterial color="#27476f" roughness={0.6} /></mesh><mesh position={[0, 0, 0.03]}><planeGeometry args={[1.16, 1.5]} /><meshBasicMaterial map={bilan} toneMapped={false} /></mesh></group>
    </>
  );
}

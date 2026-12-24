'use client';
// Courbe d'anticorps : souris dans sa cage, seringues d'antigènes, tubes de sang, loupe sur le plasma, écran de suivi.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { DUREE_COURBE, anticorps } from '@/lab-engine/models/immunite/modele';
import { useAnime } from '../figures/Objets3D';
import { Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { geoAnticorps } from '../svt3d/anticorps';
import { alea } from '../svt3d/bruit';
import { Bulle, globule } from '../svt3d/loupe';
import { matHematie } from '../svt3d/cellules-sang';
import { Souris } from '../svt3d/savane';
import { ANTICORPS, COULEUR, echelleCourbe, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
/** Écran : courbes jusqu'au jour affiché, injections repérées par des traits, prélèvements par des ronds. */
export function dessinerCourbe(g, W, H, m) {
  const { max, pas } = echelleCourbe(m); const jours = []; if (m.injecte) { for (let j = 0; j < m.j; j += 0.5) jours.push(j); jours.push(m.j); }
  const v = jours.map((j) => [j, anticorps(j, m.jour2, m.rappel)]); const y = m.jour2 !== null && m.rappel !== 'X';
  dessinerGraphe(g, W, H, { axeX: { min: 0, max: DUREE_COURBE, pas: 10 }, axeY: { min: 0, max, pas }, titreX: 'jours', titreY: 'anticorps (UA)', series: [...(y ? [{ couleur: '#ff9a4d', points: v.filter(([j]) => j >= m.jour2).map(([j, a]) => [j, a.y]) }] : []), { couleur: '#6fb6ff', points: v.map(([j, a]) => [j, a.x]) }, { couleur: '#6fb6ff', l: 0, ronds: H * 0.018, points: m.releves.map((j) => [j, anticorps(j, m.jour2, m.rappel).x]) }, ...(y ? [{ couleur: '#ff9a4d', l: 0, ronds: H * 0.018, points: m.releves.filter((j) => j >= m.jour2).map((j) => [j, anticorps(j, m.jour2, m.rappel).y]) }] : [])] });
  const X = (j) => W * 0.115 + (j / DUREE_COURBE) * (W - W * 0.145); g.textBaseline = 'middle';
  const trait = (j, t) => { g.setLineDash([10, 8]); g.strokeStyle = '#ffd166'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(j), H * 0.13); g.lineTo(X(j), H * 0.87); g.stroke(); g.setLineDash([]); g.fillStyle = '#ffd166'; g.font = `800 ${H * 0.05}px ${POLICE}`; g.textAlign = 'left'; g.fillText(t, X(j) + W * 0.008, H * 0.155); };
  if (m.injecte) trait(0, 'X'); if (m.jour2 !== null) trait(m.jour2, { X: 'X', Y: 'Y', XY: 'X + Y' }[m.rappel]);
  g.textAlign = 'right'; g.font = `800 ${H * 0.055}px ${POLICE}`; g.fillStyle = '#6fb6ff'; g.fillText('anti-X', W * (y ? 0.8 : 0.96), H * 0.05); if (y) { g.fillStyle = '#ff9a4d'; g.fillText('anti-Y', W * 0.96, H * 0.05); }
}
function Cage() {
  const [l, h, p] = [2.24, 0.95, 1.2]; const ref = useRef();
  const copeaux = useMemo(() => { const r = alea(8); return Array.from({ length: 700 }, () => [(r() - 0.5) * (l - 0.14), 0.05 + r() * 0.07, (r() - 0.5) * (p - 0.14), r() * 6.3, (r() - 0.5) * 0.9, 0.7 + r() * 0.8, r()]); }, [l, p]);
  const poser = (e) => { ref.current = e; if (!e) return; const o = new THREE.Object3D(); const c = new THREE.Color(); copeaux.forEach(([x, y, z, a, b, s, t], i) => { o.position.set(x, y, z); o.rotation.set(b, a, b * 0.7); o.scale.setScalar(s); o.updateMatrix(); e.setMatrixAt(i, o.matrix); e.setColorAt(i, c.set(['#e9cfa2', '#d9b783', '#f3dfba'][Math.floor(t * 3)])); }); e.instanceMatrix.needsUpdate = true; e.instanceColor.needsUpdate = true; };
  const verre = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dfeef8', roughness: 0.06, transparent: true, opacity: 0.24, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), []);
  return (
    <group>
      <mesh position={[0, 0.03, 0]} receiveShadow castShadow><boxGeometry args={[l, 0.06, p]} /><meshStandardMaterial color="#cfdde8" roughness={0.4} /></mesh>
      <instancedMesh ref={poser} args={[undefined, undefined, 700]} castShadow receiveShadow><boxGeometry args={[0.12, 0.012, 0.045]} /><meshStandardMaterial roughness={0.95} /></instancedMesh>
      {[[0, p / 2, l, 0], [0, -p / 2, l, 0], [-l / 2, 0, p, 1], [l / 2, 0, p, 1]].map(([x, z, w, q], i) => <mesh key={i} position={[x, h / 2, z]} rotation={[0, q ? Math.PI / 2 : 0, 0]} material={verre} renderOrder={7} raycast={() => null}><planeGeometry args={[w, h]} /></mesh>)}
      {[[0, p / 2, l + 0.05, 0.05], [0, -p / 2, l + 0.05, 0.05], [-l / 2, 0, 0.05, p + 0.05], [l / 2, 0, 0.05, p + 0.05]].map(([x, z, a, b], i) => <mesh key={i} position={[x, h, z]} material={inox()} castShadow><boxGeometry args={[a, 0.04, b]} /></mesh>)}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <mesh key={`${a}${b}`} position={[(a * l) / 2, h / 2, (b * p) / 2]} raycast={() => null}><cylinderGeometry args={[0.022, 0.022, h, 12]} /><meshPhysicalMaterial color="#e6f1f8" roughness={0.1} transparent opacity={0.55} clearcoat={1} /></mesh>)}
      {Array.from({ length: 17 }, (_, i) => -l / 2 + 0.13 + i * 0.124).map((x) => <mesh key={x} position={[x, h + 0.01, -0.28]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow><cylinderGeometry args={[0.009, 0.009, p * 0.52, 8]} /></mesh>)}
      <group position={[-0.76, h + 0.02, -0.32]} rotation={[0, 0, 0.35]}><mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.11, 0.11, 0.42, 28]} /><meshPhysicalMaterial color="#bfe0f2" roughness={0.06} transparent opacity={0.55} clearcoat={1} /></mesh><mesh position={[0, -0.09, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.07, 0.09, 0.09, 20]} /></mesh><mesh position={[0, -0.26, 0]} material={inox()}><cylinderGeometry args={[0.018, 0.018, 0.28, 12]} /></mesh></group>
    </group>
  );
}
function Seringue({ x, g, m, i }) {
  const ref = useRef(); const piston = useRef(); const liq = useRef();
  // La seringue X sert la première fois ; ensuite celles du deuxième contact.
  const sert = m.jour2 === null ? x === 'X' : m.rappel.includes(x); const vide = m.jour2 !== null ? m.rappel.includes(x) || x === 'X' : m.injecte && x === 'X' && m.rappel === 'Y';
  useAnime(() => { const on = g.current.nom === 'injecter' && g.current.u < 1 && sert; const u = on ? plateau(g.current.u, 0.3, 0.75) : 0; const v = on ? 1 - Math.min(1, Math.max(0, (g.current.u - 0.36) / 0.3)) : vide ? 0 : 1; ref.current.position.set(0.34 + (i * 0.12 - 2.32) * u, 0.1 + 1.22 * u, i * 0.24 - (0.35 + i * 0.24) * u); ref.current.rotation.set(0, 0, Math.PI / 2 - (Math.PI / 2 - 0.25) * u); piston.current.position.y = 0.1 + 0.26 * v; liq.current.scale.y = Math.max(0.001, v); liq.current.position.y = -0.15 + 0.125 * v; });
  return (
    <group ref={ref}>
      <mesh renderOrder={6}><cylinderGeometry args={[0.065, 0.065, 0.36, 28, 1, true]} /><meshPhysicalMaterial color="#e8f4fa" transparent opacity={0.35} roughness={0.08} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <mesh ref={liq}><cylinderGeometry args={[0.056, 0.056, 0.25, 24]} /><meshPhysicalMaterial color={COULEUR[x]} roughness={0.2} clearcoat={0.6} /></mesh>
      <group ref={piston}><mesh position={[0, -0.1, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.056, 0.056, 0.045, 22]} /></mesh><mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.018, 0.018, 0.3, 12]} /><meshStandardMaterial color="#f4f6f8" /></mesh><mesh position={[0, 0.21, 0]}><cylinderGeometry args={[0.065, 0.065, 0.02, 22]} /><meshStandardMaterial color="#f4f6f8" /></mesh></group>
      <mesh position={[0, 0.185, 0]}><boxGeometry args={[0.24, 0.016, 0.06]} /><meshStandardMaterial color="#f4f6f8" /></mesh><mesh position={[0, -0.205, 0]}><cylinderGeometry args={[0.026, 0.016, 0.06, 16]} /><meshStandardMaterial color={COULEUR[x]} /></mesh><mesh position={[0, -0.3, 0]} material={inox()}><cylinderGeometry args={[0.005, 0.003, 0.14, 8]} /></mesh>
    </group>
  );
}
/** Loupe sur le plasma : le nombre d'anticorps suit le taux calculé. */
const N = 46;
function Plasma({ r }) {
  const o = useMemo(() => new THREE.Object3D(), []); const refs = [useRef(), useRef()]; const v = useRef([0, 0]); const but = useRef(r.ac); but.current = r.ac;
  const l = useMemo(() => { const h = alea(19); return Array.from({ length: N }, (_, i) => { const a = i * 2.39996; const R = 0.84 * Math.sqrt((i + 0.5) / N); return [Math.cos(a) * R, Math.sin(a) * R, h() * 6.28, h()]; }); }, []);
  useAnime((t, dt) => {
    const k = Math.min(1, dt * 5); const n = [Math.min(N, but.current.x < 0.3 ? 0 : 1 + but.current.x * 0.36), Math.min(N, but.current.y < 0.3 ? 0 : 1 + but.current.y * 0.36)];
    refs.forEach((ref, q) => { v.current[q] += (n[q] - v.current[q]) * k; for (let i = 0; i < N; i++) { const [a, b, c, w] = l[(i * 17 + q * 11) % N]; const vu = Math.min(1, Math.max(0, v.current[q] - i)); const [x, y] = [a + 0.07 * Math.sin(t * 0.8 + w * 9), b + 0.07 * Math.cos(t * 0.7 + w * 5)]; o.position.set(x, y, 0.05 + 0.1 * w); o.rotation.set(0, 0.4 * Math.sin(t + i), c + 0.3 * Math.sin(t * 0.5 + i)); o.scale.setScalar(Math.max(1e-4, 0.125 * vu * (Math.hypot(x, y) < 0.9 ? 1 : 0))); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); } ref.current.instanceMatrix.needsUpdate = true; });
  });
  return (
    <>
      {[[-0.5, 0.45], [0.55, -0.35], [0.1, 0.05], [-0.4, -0.55]].map(([x, y], i) => <mesh key={i} geometry={globule()} material={matHematie('#cf2f27')} position={[x, y, -0.14]} rotation={[1.1 + i, i, 0.3]} scale={0.2} />)}
      {['antiX', 'antiY'].map((k, q) => <instancedMesh key={k} ref={refs[q]} args={[geoAnticorps(...ANTICORPS[k]), undefined, N]} frustumCulled={false}><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.6} /></instancedMesh>)}
    </>
  );
}
function Tubes({ m }) {
  return (
    <group>
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow><boxGeometry args={[1.5, 0.05, 0.24]} /><meshStandardMaterial color="#e9eef3" roughness={0.5} /></mesh><mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[1.5, 0.06, 0.28]} /><meshStandardMaterial color="#e9eef3" roughness={0.5} /></mesh>
      {Array.from({ length: 8 }, (_, i) => { const j = m.releves.slice(-8)[i]; const x = -0.62 + i * 0.177; return j === undefined ? <mesh key={i} position={[x, 0.187, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.05, 20]} /><meshStandardMaterial color="#8a97a5" /></mesh> : <group key={i} position={[x, 0.27, 0]}><mesh position={[0, -0.08, 0]}><cylinderGeometry args={[0.042, 0.03, 0.16, 18]} /><meshPhysicalMaterial color="#8e1512" roughness={0.25} clearcoat={0.7} /></mesh><mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.043, 0.043, 0.12, 18]} /><meshPhysicalMaterial color="#f1c95a" roughness={0.1} clearcoat={1} /></mesh><mesh position={[0, 0.16, 0]} castShadow><cylinderGeometry args={[0.055, 0.055, 0.08, 18]} /><meshStandardMaterial color="#7a4bb0" /></mesh></group>; })}
    </group>
  );
}
function Calendrier({ m }) {
  const j = Math.round(m.j); const tex = useToile((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8332b'; g.fillRect(0, 0, w, h * 0.27); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `800 ${h * 0.18}px ${POLICE}`; g.fillText('jour', w / 2, h * 0.145); g.fillStyle = '#10233f'; g.font = `800 ${h * 0.5}px ${POLICE}`; g.fillText(m.injecte ? j : '—', w / 2, h * 0.66); }, `${m.injecte}${j}`, 300, 300);
  return <group rotation={[-0.2, 0, 0]}><mesh position={[0, 0.33, 0]} castShadow><boxGeometry args={[0.66, 0.66, 0.06]} /><meshStandardMaterial color="#e9e2d0" /></mesh><mesh position={[0, 0.33, 0.032]}><planeGeometry args={[0.62, 0.62]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></group>;
}
export function PosteCourbe({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.6); const souris = useRef();
  useAnime((t) => { souris.current.position.x = 0.4 + 0.05 * Math.sin(t * 0.23); souris.current.rotation.y = -0.18 + 0.12 * Math.sin(t * 0.17); });
  return (
    <>
      <Interactif {...prise('souris-immunisee', { hauteurNom: 1.4 })} position={[-0.92, 0, -0.35]}><Cage /><group ref={souris} position={[0.1, 0.1, 0.12]}><Souris robe="blanche" scale={11} /></group></Interactif>
      <Interactif nom="Le sang de la souris, agrandi" halo={false} hauteurNom={3.3} onSelect={() => actions.voir('souris-immunisee')}>
        <group position={[-0.92, 2.36, -0.75]}><Bulle rayon={0.8} fond="#f3d489"><Plasma r={r} /></Bulle></group><mesh position={[-0.92, 0.75, -1.2]} material={inox()} castShadow><cylinderGeometry args={[0.035, 0.035, 1.7, 18]} /></mesh><mesh position={[-0.92, 0.04, -1.2]} material={plastiqueNoir()}><cylinderGeometry args={[0.32, 0.36, 0.08, 36]} /></mesh>
      </Interactif>
      <Interactif {...prise('seringues-antigenes', { hauteurNom: 0.6, onSelect: () => actions.injecter() })} position={[1.12, 0, 0.12]}><mesh position={[0.3, 0.02, 0.12]} castShadow receiveShadow material={inox()}><boxGeometry args={[1.05, 0.04, 0.62]} /></mesh>{['X', 'Y'].map((x, i) => <Seringue key={x} x={x} i={i} g={g} m={m} />)}</Interactif>
      <Interactif nom="Tubes de sang prélevés" halo={false} hauteurNom={0.6} onSelect={() => actions.prelever()} position={[-0.98, 0, 0.92]}><Tubes m={m} /></Interactif>
      <Interactif nom="Calendrier" halo={false} hauteurNom={0.9} onSelect={() => actions.jours()} position={[0.56, 0, 0.1]}><Calendrier m={m} /></Interactif>
      <Interactif nom="Taux d’anticorps dans le sang" halo={false} hauteurNom={3.7} onSelect={() => actions.voir('souris-immunisee')} position={[1.36, 0, -0.95]} rotation={[0, -0.08, 0]}><Moniteur dessiner={(c, w, h) => dessinerCourbe(c, w, h, m)} cle={`${m.injecte}${m.jour2}${m.rappel}${m.releves.join()}${Math.round(m.j * 2)}`} l={2.42} h={1.85} pied={1.35} /></Interactif>
    </>
  );
}

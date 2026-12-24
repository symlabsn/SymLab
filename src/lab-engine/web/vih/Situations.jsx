'use client';
// Situations de la vie : objet agrandi sur un plateau tournant, présentoir de neuf cases, quatre voies à choisir, quatre affiches.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { BARRIERES, LISTE_BARRIERES, LISTE_SITUATIONS, LISTE_VOIES, SITUATIONS, VOIES } from '@/lab-engine/models/vih/modele';
import { useAnime } from '../figures/Objets3D';
import { Poche } from '../groupes/Transfusion';
import { inox, useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Habitant } from '../svt3d/habitants';
import { Anophele } from '../svt3d/moustiques';
import { Seringue } from '../svt3d/soins';
import { TEINTE, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const M = ({ c, r = 0.5, k = 0 }) => <meshPhysicalMaterial color={c} roughness={r} clearcoat={k} />;
/** Repas partagé : grand plat de riz, poisson, légumes, deux cuillères. */
function Repas() {
  const riz = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const N = 420; const plat = useMemo(() => new THREE.LatheGeometry([[0, 0.02], [0.42, 0.02], [0.62, 0.1], [0.7, 0.19], [0.72, 0.19], [0.64, 0.08], [0.44, 0], [0, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 60), []);
  const l = useMemo(() => { const r = alea(6); return Array.from({ length: N }, () => { const a = r() * 6.283; const d = 0.58 * Math.sqrt(r()); return [Math.cos(a) * d, 0.215 - 0.24 * d * d, Math.sin(a) * d, r() * 6, r() * 0.9 - 0.45]; }); }, []);
  const poser = (ref) => { riz.current = ref; if (!ref) return; l.forEach(([x, y, z, a, b], i) => { o.position.set(x, y, z); o.rotation.set(b, a, Math.PI / 2 + b); o.scale.set(0.011, 0.024, 0.011); o.updateMatrix(); ref.setMatrixAt(i, o.matrix); }); ref.instanceMatrix.needsUpdate = true; };
  const feu = useMemo(() => new THREE.SphereGeometry(1, 20, 14), []);
  return (
    <group>
      <mesh geometry={plat} castShadow receiveShadow><meshStandardMaterial color="#d5dbe1" metalness={0.75} roughness={0.28} side={2} /></mesh><mesh position={[0, 0.05, 0]} scale={[0.6, 0.16, 0.6]} receiveShadow><sphereGeometry args={[1, 40, 20]} /><M c="#c9762f" r={0.85} /></mesh><instancedMesh ref={poser} args={[feu, undefined, N]} raycast={() => null}><meshStandardMaterial color="#e39a4c" roughness={0.7} /></instancedMesh>
      <group position={[0.02, 0.25, -0.02]} rotation={[0, 0.5, 0]}><mesh scale={[0.27, 0.07, 0.11]} geometry={feu} castShadow><M c="#8a4f24" r={0.6} k={0.3} /></mesh><mesh position={[0.3, 0, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[0.4, 1, 1]} castShadow><coneGeometry args={[0.1, 0.12, 4]} /><M c="#7a4420" /></mesh></group>
      {[[-0.3, 0.2, 0.24, '#e8761c', [0.045, 0.16, 0.045], [0.2, 0, 1.3]], [0.25, 0.2, 0.3, '#5b2a6b', [0.075, 0.13, 0.075], [1.4, 0.3, 0.4]], [-0.28, 0.21, -0.26, '#dfe7b8', [0.13, 0.085, 0.13], [0, 0, 0.2]], [0.34, 0.2, -0.24, '#d8431f', [0.075, 0.07, 0.075], [0, 0, 0]]].map(([x, y, z, c, s, q], i) => <mesh key={i} geometry={feu} position={[x, y, z]} scale={s} rotation={q} castShadow><M c={c} r={0.45} k={0.4} /></mesh>)}
      {[[0.62, 0.42, -0.7], [-0.64, 0.38, 2.5]].map(([x, z, a]) => <group key={x} position={[x, 0.235, z]} rotation={[0.1, a, 0.08]}><mesh geometry={feu} scale={[0.09, 0.02, 0.06]} position={[-0.2, -0.01, 0]} material={inox()} castShadow /><mesh position={[0.05, 0.02, 0]} rotation={[0, 0, Math.PI / 2 + 0.08]} material={inox()} castShadow><capsuleGeometry args={[0.013, 0.34, 6, 12]} /></mesh></group>)}
    </group>
  );
}
/** Rasoir à lame, posé sur une serviette. */
function Rasoir() {
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[1.25, 0.06, 0.8]} /><meshStandardMaterial color="#9cc3d8" roughness={0.95} /></mesh>
      <group position={[-0.05, 0.13, 0]} rotation={[0, 0.5, 0.05]}><mesh rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow><cylinderGeometry args={[0.045, 0.05, 0.72, 28]} /></mesh>{Array.from({ length: 13 }, (_, i) => <mesh key={i} position={[-0.3 + i * 0.045, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={inox()}><torusGeometry args={[0.049, 0.007, 8, 24]} /></mesh>)}
        <group position={[0.42, 0.02, 0]}><mesh material={inox()} castShadow><boxGeometry args={[0.13, 0.03, 0.42]} /></mesh><mesh position={[0, 0.022, 0]} castShadow><boxGeometry args={[0.19, 0.006, 0.43]} /><meshStandardMaterial color="#eef3f7" metalness={1} roughness={0.12} /></mesh><mesh position={[0, 0.038, 0]} scale={[1, 0.35, 1]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow><capsuleGeometry args={[0.06, 0.32, 8, 20]} /></mesh><mesh position={[0.094, 0.027, 0.08]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.022, 18]} /><M c="#a8161b" r={0.2} k={1} /></mesh></group>
      </group>
    </group>
  );
}
/** Tee-shirt sur un cintre et pagne plié. */
function Habits() {
  const geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.14, 0.42); s.quadraticCurveTo(0, 0.3, 0.14, 0.42); s.lineTo(0.3, 0.36); s.lineTo(0.55, 0.05); s.lineTo(0.38, -0.06); s.lineTo(0.28, 0.06); s.lineTo(0.3, -0.52); s.quadraticCurveTo(0, -0.57, -0.3, -0.52); s.lineTo(-0.28, 0.06); s.lineTo(-0.38, -0.06); s.lineTo(-0.55, 0.05); s.lineTo(-0.3, 0.36); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 4, curveSegments: 16, steps: 1 }); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y] = [p.getX(i), p.getY(i)]; p.setZ(i, p.getZ(i) * (1 + 0.6 * Math.cos(x * 3)) + 0.03 * Math.sin(x * 15 + y * 3) * Math.max(0, 0.3 - y)); } g.computeVertexNormals(); return g; }, []);
  return (
    <group>
      <group position={[0, 0.86, 0]}><mesh geometry={geo} position={[0, 0, -0.03]} castShadow><meshStandardMaterial color="#e0a322" roughness={0.9} side={2} /></mesh><mesh position={[0, 0.5, 0]} material={inox()}><torusGeometry args={[0.06, 0.01, 10, 24, Math.PI * 1.4]} /></mesh><mesh position={[0, 0.41, 0]} material={inox()}><cylinderGeometry args={[0.009, 0.009, 0.1, 8]} /></mesh></group>
      <mesh position={[0, 0.72, -0.14]} material={inox()} castShadow><cylinderGeometry args={[0.018, 0.018, 1.44, 14]} /></mesh><mesh position={[0, 1.43, -0.07]} rotation={[Math.PI / 2, 0, 0]} material={inox()}><cylinderGeometry args={[0.012, 0.012, 0.16, 10]} /></mesh>
      {['#2f7d5b', '#b8412f', '#23407c'].map((c, i) => <mesh key={c} position={[0.36, 0.05 + i * 0.085, 0.24]} rotation={[0, 0.2 + i * 0.05, 0]} castShadow receiveShadow><boxGeometry args={[0.48, 0.075, 0.36]} /><meshStandardMaterial color={c} roughness={0.95} /></mesh>)}
    </group>
  );
}
/** Nourrisson enveloppé dans un pagne, tête à gauche. */
function Nourrisson(props) {
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.92]} castShadow><capsuleGeometry args={[0.085, 0.22, 12, 28]} /><meshStandardMaterial color="#f2d37a" roughness={0.9} /></mesh>{[-0.08, 0, 0.08].map((x) => <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0.15]}><torusGeometry args={[0.085, 0.007, 8, 30]} /><meshStandardMaterial color="#c9582a" roughness={0.9} /></mesh>)}
      <mesh position={[-0.215, 0.022, 0]} castShadow><sphereGeometry args={[0.07, 30, 22]} /><meshPhysicalMaterial color="#8a5a3d" roughness={0.7} sheen={0.3} /></mesh><mesh position={[-0.232, 0.03, 0]} rotation={[0, 0, 0.5]} castShadow><sphereGeometry args={[0.076, 30, 18, 0, Math.PI * 2, 0, Math.PI * 0.46]} /><meshStandardMaterial color="#fbf3dd" roughness={0.95} side={2} /></mesh>
    </group>
  );
}
const face = -Math.PI / 2;
/** Situation en volume, pied en y = 0, hauteur 1 à 1,7. `petit` : version légère pour le présentoir. */
export function ObjetSituation({ s, petit = false }) {
  const d = petit ? 'loin' : 'proche'; const p = { detail: d, fige: petit };
  switch (s) {
    case 'aiguille': return <group><mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[1.35, 0.05, 0.7]} /><M c="#cfe3ef" r={0.4} k={0.5} /></mesh>{[-1, 1].map((k) => <group key={k}><mesh position={[0, 0.07, k * 0.34]} castShadow><boxGeometry args={[1.38, 0.09, 0.03]} /><M c="#a9cbe0" r={0.4} k={0.5} /></mesh><mesh position={[k * 0.675, 0.07, 0]} castShadow><boxGeometry args={[0.03, 0.09, 0.7]} /><M c="#a9cbe0" r={0.4} k={0.5} /></mesh></group>)}<group position={[0.02, 0.17, 0]} rotation={[0, 0.35, Math.PI / 2 - 0.02]}><Seringue plein={0.25} couleur="#a8161b" scale={1.55} /></group><mesh position={[0.6, 0.065, -0.18]} scale={[1, 0.18, 0.7]}><sphereGeometry args={[0.045, 20, 12]} /><M c="#a8161b" r={0.15} k={1} /></mesh></group>;
    case 'main': return <group><group position={[-0.39, 0, 0.03]}><Habitant {...p} qui="homme" allure={1} teint={2} pose="saluer" /></group><group position={[0.39, 0, -0.03]} rotation={[0, Math.PI, 0]}><Habitant {...p} qui="femme" allure={0} teint={0} pose="saluer" phase={2} /></group></group>;
    case 'don': return <group><mesh position={[0, 0.85, -0.12]} material={inox()} castShadow><cylinderGeometry args={[0.022, 0.022, 1.7, 14]} /></mesh><mesh position={[0, 0.03, -0.12]} material={inox()} castShadow><cylinderGeometry args={[0.28, 0.32, 0.06, 32]} /></mesh><mesh position={[0, 1.68, -0.06]} rotation={[Math.PI / 2, 0, 0]} material={inox()}><cylinderGeometry args={[0.014, 0.014, 0.16, 10]} /></mesh><group position={[0, 1.66, 0.03]} scale={2.1}><Poche p="O+" /></group></group>;
    case 'repas': return <group position={[0, 0.1, 0]} scale={1.08}><mesh position={[0, -0.06, 0]} receiveShadow><cylinderGeometry args={[0.95, 0.95, 0.03, 48]} /><M c="#c2553a" r={0.95} /></mesh><Repas /></group>;
    case 'rapport': return <group><group position={[-0.25, 0, 0]} rotation={[0, face + 0.35, 0]}><Habitant {...p} qui="homme" allure={3} teint={1} pose="debout" /></group><group position={[0.25, 0, 0.02]} rotation={[0, face - 0.35, 0]}><Habitant {...p} qui="femme" allure={5} teint={3} pose="debout" phase={2} /></group></group>;
    case 'moustique': return <group><mesh position={[0, 0.06, 0]} castShadow receiveShadow><cylinderGeometry args={[0.72, 0.76, 0.12, 48]} /><M c="#7d5036" r={0.8} /></mesh><Anophele pose="posee" plein={0.7} position={[0, 0.13, 0]} scale={2.3} /></group>;
    case 'lame': return <Rasoir />;
    case 'mere': return <group rotation={[0, face, 0]}><Habitant {...p} qui="femme" allure={1} teint={4} pose="bercer" /><Nourrisson position={[0.235, 1.12, 0.02]} rotation={[0, Math.PI / 2, 0.16]} /></group>;
    default: return <Habits />;
  }
}
const PLATS = ['aiguille', 'repas', 'lame'];
const ECH = { aiguille: 1.12, main: 0.84, don: 0.84, repas: 0.8, rapport: 0.84, moustique: 0.95, lame: 1.2, mere: 0.9, habits: 0.95 };
function PlateauTournant({ s }) {
  const g = useRef(); useAnime((t) => { g.current.rotation.y = 0.38 * Math.sin(t * 0.45); });
  return <group><mesh position={[0, 0.12, 0]} castShadow receiveShadow><cylinderGeometry args={[0.92, 0.98, 0.24, 64]} /><M c="#e9eef4" r={0.4} k={0.4} /></mesh><mesh position={[0, 0.245, 0]} receiveShadow><cylinderGeometry args={[0.86, 0.86, 0.02, 64]} /><M c="#b9cfe8" r={0.35} /></mesh><group ref={g} position={[0, 0.255, 0]} scale={ECH[s]}><group {...(PLATS.includes(s) ? { rotation: [0.42, 0, 0], position: [0, 0.34, 0] } : {})}><ObjetSituation key={s} s={s} /></group></group></group>;
}
function Case({ s, m, actions }) {
  const v = m.classes[s]; const on = m.vue === s; const tex = useToile((g, w, h) => { g.fillStyle = v ? TEINTE.voie[v] : on ? '#1553c1' : '#fdfbf4'; g.fillRect(0, 0, w, h); g.fillStyle = v || on ? '#fff' : '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.6}px ${POLICE}`; g.fillText(`${v ? '✓ ' : ''}${SITUATIONS[s].court}`, w / 2, h * 0.54, w * 0.94); }, `case${s}${v}${on}`, 420, 100);
  return <><mesh position={[0, 0.33, -0.17]}><planeGeometry args={[0.68, 0.66]} /><meshStandardMaterial color={on ? '#dbe7fb' : '#f1ece0'} roughness={0.9} /></mesh><group position={[0, 0.02, 0]} scale={{ aiguille: 0.44, main: 0.34, don: 0.35, repas: 0.31, rapport: 0.34, moustique: 0.4, lame: 0.5, mere: 0.36, habits: 0.42 }[s]}><group {...(PLATS.includes(s) ? { rotation: [0.85, 0, 0], position: [0, 0.62, 0] } : s === 'moustique' ? { rotation: [0.3, 0, 0], position: [0, 0.35, 0] } : { position: [0, 0.1, 0] })}><ObjetSituation s={s} petit /></group></group><mesh position={[0, -0.03, 0.215]}><planeGeometry args={[0.7, 0.16]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></>;
}
function Presentoir({ m, actions }) {
  const bois = <meshStandardMaterial color="#b98a55" roughness={0.6} />;
  return (
    <group>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, -0.06 + i * 0.86, 0]} castShadow receiveShadow><boxGeometry args={[2.18, 0.05, 0.4]} />{bois}</mesh>)}{[-1.09, -0.363, 0.363, 1.09].map((x) => <mesh key={x} position={[x, 1.23, 0]} castShadow><boxGeometry args={[0.04, 2.6, 0.4]} />{bois}</mesh>)}
      {LISTE_SITUATIONS.map((s, i) => <Interactif key={s} nom={SITUATIONS[s].nom} halo={false} hauteurNom={0.66} onSelect={() => actions.regarder(s)} position={[-0.726 + (i % 3) * 0.726, (2 - Math.floor(i / 3)) * 0.86, 0]}><Case s={s} m={m} actions={actions} /></Interactif>)}
    </group>
  );
}
function PlaqueVoie({ v, m, onClick, ...props }) {
  const on = m.classes[m.vue] === v; const tex = useToile((g, w, h) => { g.fillStyle = on ? '#fff0c2' : '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = TEINTE.voie[v]; g.fillRect(0, 0, w * 0.09, h); g.fillStyle = '#10233f'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.4}px ${POLICE}`; g.fillText(VOIES[v][0].toUpperCase() + VOIES[v].slice(1), w * 0.14, h * 0.54, w * 0.82); if (on) { g.strokeStyle = '#e0a100'; g.lineWidth = h * 0.09; g.strokeRect(0, 0, w, h); } }, `voie${v}${on}`, 560, 120);
  return <Interactif nom={`Classer : ${VOIES[v]}`} halo={false} hauteurNom={0.25} onSelect={onClick} {...props}><mesh castShadow><boxGeometry args={[1.14, 0.27, 0.05]} /><meshStandardMaterial color="#8a97a8" roughness={0.5} /></mesh><mesh position={[0, 0, 0.027]}><planeGeometry args={[1.12, 0.24]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>;
}
const [LA, HA] = [0.78, 0.9]; const FOND = { neuf: '#1f62d6', controle: '#c2341d', protege: '#7a4bb0', suivi: '#c2560c' };
const LIGNES = { neuf: ['Matériel', 'neuf', 'à usage unique'], controle: ['Sang', 'analysé', 'à chaque don'], protege: ['Abstinence,', 'fidélité', 'ou préservatif'], suivi: ['Mère suivie', 'dépistage', 'et traitement'] };
function Affiche({ b, m, onClick, ...props }) {
  const on = m.barrieres[m.vue] === b; const tex = useToile((g, w, h) => {
    const c = FOND[b]; g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, 0, w, h * 0.47); g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.arc(w * 0.85, h * 0.02, w * 0.4, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = w * 0.03; g.lineCap = g.lineJoin = 'round'; g.save(); g.translate(w / 2, h * 0.24); const u = w * 0.01;
    if (b === 'neuf') { g.rotate(0.7); g.strokeRect(-24 * u, -8 * u, 34 * u, 16 * u); g.beginPath(); g.moveTo(10 * u, 0); g.lineTo(30 * u, 0); g.moveTo(-24 * u, 0); g.lineTo(-34 * u, 0); g.moveTo(-34 * u, -8 * u); g.lineTo(-34 * u, 8 * u); g.stroke(); }
    if (b === 'controle') { g.beginPath(); g.moveTo(0, -22 * u); g.bezierCurveTo(22 * u, 2 * u, 16 * u, 22 * u, 0, 22 * u); g.bezierCurveTo(-16 * u, 22 * u, -22 * u, 2 * u, 0, -22 * u); g.fill(); g.strokeStyle = c; g.beginPath(); g.moveTo(-8 * u, 6 * u); g.lineTo(-1 * u, 13 * u); g.lineTo(9 * u, 0); g.stroke(); }
    if (b === 'protege') { g.beginPath(); g.moveTo(0, -22 * u); g.lineTo(20 * u, -14 * u); g.lineTo(18 * u, 6 * u); g.quadraticCurveTo(12 * u, 18 * u, 0, 24 * u); g.quadraticCurveTo(-12 * u, 18 * u, -18 * u, 6 * u); g.lineTo(-20 * u, -14 * u); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(-8 * u, 0); g.lineTo(-1 * u, 8 * u); g.lineTo(10 * u, -7 * u); g.stroke(); }
    if (b === 'suivi') { g.beginPath(); g.arc(-6 * u, -14 * u, 8 * u, 0, 7); g.fill(); g.beginPath(); g.moveTo(-20 * u, 24 * u); g.quadraticCurveTo(-20 * u, -4 * u, -6 * u, -4 * u); g.quadraticCurveTo(8 * u, -4 * u, 8 * u, 24 * u); g.closePath(); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(4 * u, 6 * u, 9 * u, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(5 * u, 5 * u, 6 * u, 0, 7); g.fill(); }
    g.restore(); g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; LIGNES[b].forEach((t, i) => { g.font = `800 ${h * 0.115}px ${POLICE}`; g.fillText(t, w / 2, h * (0.575 + i * 0.15), w * 0.92); }); if (on) { g.strokeStyle = '#39b36a'; g.lineWidth = w * 0.06; g.strokeRect(0, 0, w, h); }
  }, `aff${b}${on}`, 420, Math.round((420 * HA) / LA));
  return <Interactif nom={`Protéger : ${BARRIERES[b]}`} halo={false} hauteurNom={0.58} onSelect={onClick} {...props}><mesh castShadow><boxGeometry args={[LA + 0.05, HA + 0.05, 0.04]} /><meshStandardMaterial color="#5b6b84" roughness={0.5} /></mesh><mesh position={[0, 0, 0.022]}><planeGeometry args={[LA, HA]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>;
}
export function PosteSituations({ m, actions, sel }) {
  const prise = prises(actions, sel);
  return (
    <>
      <Interactif {...prise('presentoir-situations', { nom: SITUATIONS[m.vue].nom, hauteurNom: 1.95 })} position={[-1.34, 0, 0.3]} scale={0.94}><PlateauTournant s={m.vue} /></Interactif>
      <group position={[0.07, 0.34, 0.5]} rotation={[0, -0.04, 0]} scale={0.9}>{LISTE_VOIES.map((v, i) => <PlaqueVoie key={v} v={v} m={m} onClick={() => actions.classer(v)} position={[0, 0.99 - i * 0.31, 0]} />)}<mesh position={[0, 0.5, -0.05]} castShadow><boxGeometry args={[0.06, 1.3, 0.04]} /><meshStandardMaterial color="#8a97a8" metalness={0.6} roughness={0.35} /></mesh><mesh position={[0, -0.28, -0.05]} castShadow><boxGeometry args={[0.8, 0.06, 0.3]} /><meshStandardMaterial color="#8a97a8" metalness={0.6} roughness={0.35} /></mesh></group>
      <Interactif {...prise('presentoir-situations', { nom: undefined })} position={[1.72, 0.36, -0.35]} scale={0.88}><Presentoir m={m} actions={actions} /></Interactif>
      <Interactif {...prise('affiche-protections', { nom: undefined })} position={[-0.92, 2.98, -0.9]} scale={0.86}>{LISTE_BARRIERES.map((b, i) => <Affiche key={b} b={b} m={m} onClick={() => actions.proteger(b)} position={[-1.32 + i * 0.88, 0, 0]} />)}</Interactif>
    </>
  );
}

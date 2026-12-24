'use client';
// Analyses : un tube de sang centrifugé et un pot d'urine par patient, bandelettes à deux tampons, automate de dosage.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { AVIS, PATIENTS, UREE_JOUR, avisJuste, teinteUrine } from '@/lab-engine/models/rein/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';
import { couleurUrine, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
export const TEINTES = { glucose: ['#7cc6df', '#8a4a1c'], proteines: ['#ecd63a', '#3f8f63'] };
export const REFERENCES = [['glucose', '0,7 à 1,1', '0'], ['protéines', '65 à 80', '0'], ['urée', '0,15 à 0,45', '15 à 25']];
/** Tableau des dosages : plasma à gauche, urine à droite, valeurs de référence en petit. */
export function dessinerDosages(g, W, H, m) {
  const p = PATIENTS[m.patient]; const fait = m.dosages.includes(m.patient); const dit = m.avis[m.patient]; const juste = avisJuste(m, m.patient);
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle';
  g.textAlign = 'left'; g.fillStyle = '#7ee0a4'; g.font = `800 ${H * 0.085}px ${POLICE}`; g.fillText(p.nom, W * 0.03, H * 0.08);
  g.textAlign = 'right'; g.fillStyle = dit ? (juste ? '#7ee0a4' : '#ff9a7b') : '#8ba2c4'; g.font = `700 ${H * 0.058}px ${POLICE}`; g.fillText(dit ? `${AVIS[dit].nom}${juste ? ' ✓' : ' ?'}` : 'conclusion : ?', W * 0.97, H * 0.08, W * 0.66);
  g.fillStyle = '#16305a'; g.fillRect(W * 0.03, H * 0.16, W * 0.94, H * 0.11); g.fillStyle = '#fff'; g.font = `800 ${H * 0.06}px ${POLICE}`; g.textAlign = 'center'; g.fillText('plasma', W * 0.49, H * 0.217); g.fillText('urine', W * 0.82, H * 0.217); g.textAlign = 'left'; g.fillStyle = '#bcd0ee'; g.fillText('g/L', W * 0.05, H * 0.217);
  const hors = [[(v) => v > 1.1, (v) => v > 0.1], [(v) => v < 65, (v) => v > 0.5], [(v) => v > 0.45, () => false]];
  REFERENCES.forEach(([n, rp, ru], i) => { const y = H * (0.37 + i * 0.2); g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = `700 ${H * 0.07}px ${POLICE}`; g.fillText(n, W * 0.05, y); [[p.plasma[i], W * 0.49, rp, 0], [p.urine[i], W * 0.82, ru, 1]].forEach(([v, x, r, k]) => { g.textAlign = 'center'; g.font = `800 ${H * 0.085}px ${POLICE}`; g.fillStyle = fait ? (hors[i][k](v) ? '#ffb03a' : '#ffffff') : '#44608a'; g.fillText(fait ? fr(v, v >= 10 ? 0 : i === 2 || (i === 0 && !k) ? (k ? 0 : 1) : v ? 1 : 0) : '—', x, y - H * 0.012); g.font = `600 ${H * 0.04}px ${POLICE}`; g.fillStyle = '#8ba2c4'; g.fillText(`référence : ${r}`, x, y + H * 0.062); }); g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 2; g.beginPath(); g.moveTo(W * 0.03, y + H * 0.1); g.lineTo(W * 0.97, y + H * 0.1); g.stroke(); });
}
/** Tube de sang centrifugé : cellules au fond, plasma jaune au-dessus. */
function TubeSang() {
  const verre = useVerre({ opacite: 0.12, bord: 0.7 }); const [R, H] = [0.15, 1.35];
  const geo = useMemo(() => revolution([[0.0001, 0], [R * 0.7, 0.03], [R, 0.14], [R, H], [R + 0.02, H + 0.02]], 40), [R]);
  const fond = useMemo(() => revolution([[0.0001, 0.012], [R * 0.66, 0.04], [R - 0.012, 0.14], [R - 0.012, 0.56], [0.0001, 0.56]], 36), [R]);
  useEffect(() => () => { geo.dispose(); fond.dispose(); }, [geo, fond]);
  return (
    <group>
      <mesh geometry={fond} castShadow><meshPhysicalMaterial color="#8e1512" roughness={0.3} clearcoat={0.6} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.572, 0]}><cylinderGeometry args={[R - 0.012, R - 0.012, 0.025, 36]} /><meshStandardMaterial color="#f3e6da" roughness={0.6} /></mesh>
      <mesh position={[0, 0.86, 0]}><cylinderGeometry args={[R - 0.012, R - 0.012, 0.55, 36]} /><meshPhysicalMaterial color="#f1c95a" roughness={0.1} clearcoat={1} transparent opacity={0.86} /></mesh>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <mesh position={[0, H + 0.06, 0]} castShadow><cylinderGeometry args={[R + 0.03, R + 0.03, 0.17, 30]} /><meshStandardMaterial color="#7a4bb0" roughness={0.5} /></mesh>
    </group>
  );
}
/** Pot d'urine : couleur selon la concentration, mousse quand il y a des protéines. */
function PotUrine({ patient }) {
  const p = PATIENTS[patient]; const verre = useVerre({ opacite: 0.12, bord: 0.7 }); const [R, H] = [0.36, 0.74];
  const bulles = useMemo(() => { const h = alea(6); return Array.from({ length: 150 }, () => { const d = Math.sqrt(h()); const a = h() * 6.28; return [Math.cos(a) * d, Math.sin(a) * d, 0.018 + h() * 0.032, h()]; }); }, []);
  const ref = useRef(); useEffect(() => { if (!ref.current) return; const o = new THREE.Object3D(); bulles.forEach(([x, z, s, e], i) => { o.position.set(x * (R - 0.05), 0.5 + e * 0.05, z * (R - 0.05)); o.scale.setScalar(s); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; }, [bulles, patient, R]);
  return (
    <group>
      <mesh position={[0, 0.265, 0]}><cylinderGeometry args={[R - 0.02, R - 0.04, 0.47, 48]} /><meshPhysicalMaterial color={couleurUrine(teinteUrine(UREE_JOUR / p.V))} roughness={0.08} clearcoat={1} transparent opacity={0.84} /></mesh>
      {p.urine[1] > 0.5 && <instancedMesh ref={ref} args={[undefined, undefined, 150]} raycast={() => null}><sphereGeometry args={[1, 10, 8]} /><meshPhysicalMaterial color="#fffdf2" roughness={0.15} clearcoat={1} transparent opacity={0.75} depthWrite={false} /></instancedMesh>}
      <mesh position={[0, H / 2, 0]} material={verre} renderOrder={6}><cylinderGeometry args={[R, R - 0.02, H, 48, 1, true]} /></mesh>
      <mesh position={[0, 0.012, 0]} material={verre}><cylinderGeometry args={[R - 0.02, R - 0.02, 0.024, 48]} /></mesh>
      <mesh position={[0, H, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[R, 0.014, 10, 60]} /><meshPhysicalMaterial color="#eef6fa" roughness={0.1} transparent opacity={0.7} /></mesh>
    </group>
  );
}
/** Bandelette et sa carte de lecture. `de` : du portoir vers le pot. */
function Bandelette({ m, g }) {
  const ref = useRef(); const p = PATIENTS[m.patient]; const lue = m.bandelettes.includes(m.patient); const plus = [p.urine[0] > 0.2, p.urine[1] > 0.3];
  useAnime(() => { const on = g.current.nom === 'tremper' && g.current.u < 1; const u = on ? plateau(g.current.u, 0.32, 0.62) : 0; ref.current.position.set(-1.15 * u, 0.72 + 0.62 * u - (on && g.current.u > 0.3 && g.current.u < 0.62 ? 0.42 * Math.sin(((g.current.u - 0.3) / 0.32) * Math.PI) : 0), -0.02 + 0.1 * u); });
  const carte = useToile((c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.textBaseline = 'middle'; c.font = `800 ${h * 0.12}px ${POLICE}`; [['glucose', TEINTES.glucose], ['protéines', TEINTES.proteines]].forEach(([n, l], i) => { const y = h * (0.14 + i * 0.5); c.fillStyle = '#10233f'; c.textAlign = 'left'; c.fillText(n, w * 0.06, y); ['absent', 'présent'].forEach((t, k) => { c.fillStyle = l[k]; c.fillRect(w * (0.06 + k * 0.47), y + h * 0.08, w * 0.4, h * 0.14); c.fillStyle = '#10233f'; c.textAlign = 'center'; c.font = `700 ${h * 0.095}px ${POLICE}`; c.fillText(i ? `${t}es` : t, w * (0.26 + k * 0.47), y + h * 0.285); c.font = `800 ${h * 0.12}px ${POLICE}`; }); }); }, 'carte-bandelettes', 420, 420);
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow material={plastiqueNoir()}><boxGeometry args={[0.4, 0.06, 0.4]} /></mesh>
      <mesh position={[0, 0.16, -0.05]} castShadow><boxGeometry args={[0.26, 0.24, 0.07]} /><meshStandardMaterial color="#39424e" roughness={0.6} /></mesh>
      <group ref={ref} rotation={[-0.1, 0, 0]}>
        <mesh castShadow><boxGeometry args={[0.17, 1.1, 0.014]} /><meshStandardMaterial color="#ffffff" roughness={0.7} /></mesh>
        {['glucose', 'proteines'].map((q, i) => <mesh key={q} position={[0, 0.04 - i * 0.26, 0.012]}><boxGeometry args={[0.155, 0.17, 0.016]} /><meshStandardMaterial color={TEINTES[q][lue && plus[i] ? 1 : 0]} roughness={0.9} /></mesh>)}
      </group>
      <group position={[0.62, 0.02, 0.02]} rotation={[-0.3, 0, 0]}><mesh position={[0, 0.36, 0]} castShadow><boxGeometry args={[0.74, 0.74, 0.02]} /><meshStandardMaterial color="#f4f6f8" /></mesh><mesh position={[0, 0.36, 0.012]}><planeGeometry args={[0.72, 0.72]} /><meshBasicMaterial map={carte} toneMapped={false} /></mesh></group>
    </group>
  );
}
/** Automate : deux godets, un bras qui prélève pendant le dosage. */
function Automate({ g }) {
  const bras = useRef();
  useAnime((t) => { const on = g.current.nom === 'doser' && g.current.u < 1; const u = on ? g.current.u : 0; bras.current.position.x = on ? -0.36 + 0.72 * (0.5 - 0.5 * Math.cos(u * Math.PI * 4)) : 0; bras.current.position.y = on ? -0.08 * Math.abs(Math.sin(u * Math.PI * 4)) : 0; });
  return (
    <group>
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow><boxGeometry args={[1.35, 0.34, 0.7]} /><meshPhysicalMaterial color="#e9edf2" roughness={0.35} clearcoat={0.4} /></mesh>
      <mesh position={[0, 0.17, 0.352]}><boxGeometry args={[1.2, 0.05, 0.01]} /><meshStandardMaterial color="#1f8f6a" emissive="#1fbf80" emissiveIntensity={0.5} /></mesh>
      {[-0.36, 0.36].map((x, i) => <group key={x} position={[x, 0.4, 0.05]}><mesh><cylinderGeometry args={[0.09, 0.075, 0.14, 26]} /><meshPhysicalMaterial color={i ? '#efd05a' : '#f1c95a'} roughness={0.1} clearcoat={1} transparent opacity={0.85} /></mesh></group>)}
      <mesh position={[0, 0.74, -0.22]} material={inox()} castShadow><boxGeometry args={[1.1, 0.05, 0.05]} /></mesh>{[-0.52, 0.52].map((x) => <mesh key={x} position={[x, 0.54, -0.22]} material={inox()} castShadow><boxGeometry args={[0.05, 0.4, 0.05]} /></mesh>)}
      <group ref={bras}><mesh position={[0, 0.7, -0.06]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.13, 0.13, 0.36]} /></mesh><mesh position={[0, 0.57, 0.05]} material={inox()}><cylinderGeometry args={[0.012, 0.006, 0.2, 10]} /></mesh></group>
    </group>
  );
}
function Fiche({ id, m, onClick, ...props }) {
  const p = PATIENTS[id]; const dit = m.avis[id]; const juste = avisJuste(m, id); const on = m.patient === id;
  const tex = useToile((g, w, h) => { g.fillStyle = on ? '#1553c1' : juste ? '#d6f3dd' : dit ? '#fbdfd6' : '#fdfbf4'; g.fillRect(0, 0, w, h); g.fillStyle = on ? '#fff' : '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.42}px ${POLICE}`; g.fillText(`${p.nom}${juste ? ' ✓' : dit ? ' ?' : ''}`, w / 2, h * 0.53, w * 0.92); }, `${id}${on}${dit}${juste}`, 420, 150);
  return <Interactif nom={p.dit} halo={false} hauteurNom={0.5} onSelect={onClick} {...props}><group rotation={[-0.55, 0, 0]}><mesh position={[0, 0.17, 0]} castShadow receiveShadow><boxGeometry args={[0.86, 0.32, 0.03]} /><meshStandardMaterial color="#e9e2d0" roughness={0.6} /></mesh><mesh position={[0, 0.17, 0.017]}><planeGeometry args={[0.84, 0.3]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></group></Interactif>;
}
export function PosteAnalyse({ m, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.4); const p = PATIENTS[m.patient];
  return (
    <>
      <Interactif {...prise('tubes-analyse', { hauteurNom: 1.95 })}>
        <group position={[-1.72, 0, -0.1]}><mesh position={[0, 0.05, 0]} castShadow receiveShadow material={plastiqueNoir()}><boxGeometry args={[0.52, 0.1, 0.5]} /></mesh><mesh position={[0, 0.42, 0]} material={inox()} castShadow><torusGeometry args={[0.18, 0.02, 10, 40]} /></mesh><group position={[0, 0.1, 0]}><TubeSang /></group></group>
        <group position={[-0.85, 0, 0]}><PotUrine patient={m.patient} /></group>
        <Ecriteau texte="plasma" sous="au-dessus des cellules" l={0.86} h={0.26} position={[-1.72, 0, 0.48]} /><Ecriteau texte="urine" sous={`${fr(p.V, 1)} L par jour`} l={0.76} h={0.26} position={[-0.85, 0, 0.56]} />
      </Interactif>
      <Interactif {...prise('bandelettes-urine', { hauteurNom: 1.6 })} position={[0.3, 0, 0.1]}><Bandelette m={m} g={g} /></Interactif>
      <Interactif nom="Automate de dosage" halo={false} hauteurNom={3.2} onSelect={() => actions.voir('tubes-analyse')} position={[0.86, 0, -1.35]}><Moniteur dessiner={(c, w, h) => dessinerDosages(c, w, h, m)} cle={`${m.patient}|${m.dosages.length}|${m.avis[m.patient]}`} l={2.75} h={1.62} pied={1.12} /></Interactif>
      <Interactif nom="Automate de dosage" halo={false} hauteurNom={1} onSelect={() => actions.doser()} position={[2.12, 0, -0.35]} rotation={[0, -0.25, 0]} scale={0.88}><Automate g={g} /></Interactif>
      {Object.keys(PATIENTS).map((id, i) => <Fiche key={id} id={id} m={m} onClick={() => actions.patient(id)} position={[-1.85 + i * 0.94, 0, 1.5]} />)}
    </>
  );
}

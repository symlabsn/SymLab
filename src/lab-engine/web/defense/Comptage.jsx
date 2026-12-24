'use client';
// Compter des globules blancs : microscope, lame gravée, tubes de quatre patients, deux modèles géants, écran avec la case agrandie.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LISTE_PATIENTS, NORMES, PATIENTS } from '@/lab-engine/models/defense/modele';
import { nombre } from '@/lab-engine/models/defense/moteur';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { Leucocyte } from '../svt3d/cellules-sang';
import { Microscope } from '../svt3d/microscope';
import { cellulesCase, peindreGlobule, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
/** Case agrandie à gauche ; à droite, la lame entière et le résultat. */
export function dessinerComptage(g, W, H, m, r) {
  const i = Math.min(9, Math.floor(m.cases >= 10 ? 0 : m.cases)); const f = H * 0.062;
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, H); const [x0, y0, C] = [W * 0.025, H * 0.115, H * 0.85];
  g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#ffffff'; g.font = `800 ${f}px ${POLICE}`; g.fillText(`Sang de ${PATIENTS[m.patient].nom}`, x0, H * 0.058); g.textAlign = 'right'; g.fillStyle = '#ffd166'; g.fillText(`case ${i + 1}`, x0 + C, H * 0.058);
  const fond = g.createRadialGradient(x0 + C / 2, y0 + C / 2, C * 0.1, x0 + C / 2, y0 + C / 2, C * 0.75); fond.addColorStop(0, '#fbf8f3'); fond.addColorStop(1, '#ece2dc'); g.fillStyle = fond; g.fillRect(x0, y0, C, C);
  g.strokeStyle = 'rgba(40,64,96,.28)'; g.lineWidth = 2; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x0 + (C * k) / 4, y0); g.lineTo(x0 + (C * k) / 4, y0 + C); g.moveTo(x0, y0 + (C * k) / 4); g.lineTo(x0 + C, y0 + (C * k) / 4); g.stroke(); }
  for (const c of cellulesCase(m.patient, i)) peindreGlobule(g, c, x0 + c.x * C, y0 + c.y * C, C * 0.079 * c.t);
  g.strokeStyle = m.cases === 0 ? '#ffd166' : '#5fd08a'; g.lineWidth = 9; g.strokeRect(x0, y0, C, C);
  // Lame entière
  const [x1, L] = [x0 + C + W * 0.035, W - (x0 + C + W * 0.035) - W * 0.025]; const c = L / 5;
  g.fillStyle = '#8fc2ff'; g.textAlign = 'left'; g.font = `700 ${f * 0.82}px ${POLICE}`; g.fillText('la lame : 10 cases', x1, H * 0.058);
  for (let k = 0; k < 10; k++) { const [x, y] = [x1 + (k % 5) * c, y0 + Math.floor(k / 5) * c]; const vu = k < Math.floor(m.cases); g.fillStyle = vu ? '#dff5e5' : '#f3ede8'; g.fillRect(x, y, c, c); g.strokeStyle = '#3d5878'; g.lineWidth = 2; g.strokeRect(x, y, c, c); for (const q of cellulesCase(m.patient, k)) { g.fillStyle = q.type === 'lymphocyte' ? '#2f6fc9' : '#a04a9a'; g.beginPath(); g.arc(x + q.x * c, y + q.y * c, c * 0.055, 0, 7); g.fill(); } if (k === i) { g.strokeStyle = '#ffd166'; g.lineWidth = 6; g.strokeRect(x + 3, y + 3, c - 6, c - 6); } }
  // Résultats
  const y2 = y0 + 2 * c + H * 0.055; const pas = (H * 0.965 - y2) / 4;
  const vus = m.cases === 0 ? [m.l, m.p] : r.vus; const total = r.total;
  const lignes = total ? [['lymphocytes', total.lymphocytes, NORMES.lymphocytes, '#7db4ff'], ['phagocytes', total.phagocytes, NORMES.phagocytes, '#e29ae0'], ['total', total.total, NORMES.total, '#ffffff']] : [['lymphocytes', vus[0], null, '#7db4ff'], ['phagocytes', vus[1], null, '#e29ae0']];
  g.fillStyle = '#c6d6ec'; g.font = `600 ${f * 0.72}px ${POLICE}`; g.textAlign = 'left'; g.fillText(total ? 'par mm³ de sang' : m.cases === 0 ? 'ton compte, case 1' : 'cellules vues', x1, y2 + pas * 0.22);
  lignes.forEach(([t, v, n, co], k) => { const y = y2 + pas * (1.0 + k); const hors = n && (v < n[0] || v > n[1]); g.textAlign = 'left'; g.fillStyle = co; g.font = `700 ${f * 0.8}px ${POLICE}`; g.fillText(t, x1, y, L * 0.58); g.textAlign = 'right'; g.fillStyle = hors ? '#ff8a6b' : '#ffffff'; g.font = `800 ${f * (n ? 1 : 1.2)}px ${POLICE}`; g.fillText(nombre(v), x1 + L, y, L * 0.4); if (n) { g.fillStyle = hors ? '#ff8a6b' : '#9fb4cf'; g.font = `600 ${f * 0.66}px ${POLICE}`; g.fillText(`normal : ${nombre(n[0])} à ${nombre(n[1])}`, x1 + L, y + pas * 0.44, L); } });
}
function Tube({ p, choisi, ...props }) {
  const tex = useToile((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.62}px ${POLICE}`; g.fillText(PATIENTS[p].nom, w / 2, h * 0.54); }, p, 260, 90);
  return (
    <group {...props}>
      <mesh position={[0, 0.27, 0]}><cylinderGeometry args={[0.075, 0.062, 0.4, 24]} /><meshPhysicalMaterial color="#8e1512" roughness={0.18} clearcoat={0.8} /></mesh><mesh position={[0, 0.53, 0]}><cylinderGeometry args={[0.077, 0.077, 0.13, 24]} /><meshPhysicalMaterial color="#dfeef6" roughness={0.08} transparent opacity={0.5} clearcoat={1} /></mesh>
      <mesh position={[0, 0.64, 0]} castShadow><cylinderGeometry args={[0.094, 0.094, 0.12, 24]} /><meshStandardMaterial color={choisi ? '#e0a100' : '#7a4bb0'} roughness={0.5} /></mesh>
      <mesh position={[0, 0.06, 0.155]} rotation={[-0.25, 0, 0]}><planeGeometry args={[0.36, 0.125]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </group>
  );
}
function Modele({ type, nom, sous, fond, onClick, ...props }) {
  const ref = useRef(); useAnime((t) => { ref.current.rotation.set(0.15 * Math.sin(t * 0.4), 0.5 * Math.sin(t * 0.35), 0); });
  return (
    <Interactif nom={`Ajouter un ${nom} à mon compte`} halo={false} hauteurNom={1.25} onSelect={onClick} {...props}>
      <group ref={ref} position={[0, 0.78, 0]} scale={0.34}><Leucocyte type={type} /></group><mesh position={[0, 0.24, -0.02]} material={inox()} castShadow><cylinderGeometry args={[0.022, 0.022, 0.46, 14]} /></mesh><mesh position={[0, 0.03, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.24, 0.27, 0.06, 32]} /></mesh>
      <Ecriteau texte={nom} sous={sous} fond={fond} encre="#ffffff" l={0.98} h={0.3} position={[0, 0.06, 0.3]} />
    </Interactif>
  );
}
function Lame({ m }) {
  const tex = useToile((g, w, h) => { g.fillStyle = '#e4eff3'; g.fillRect(0, 0, w, h); const c = w * 0.1; const [x0, y0] = [(w - 5 * c) / 2, (h - 2 * c) / 2]; for (let k = 0; k < 10; k++) { g.fillStyle = k < Math.floor(m.cases) ? '#cfeed8' : '#f6efe9'; g.fillRect(x0 + (k % 5) * c, y0 + Math.floor(k / 5) * c, c, c); g.strokeStyle = '#27476f'; g.lineWidth = 3; g.strokeRect(x0 + (k % 5) * c, y0 + Math.floor(k / 5) * c, c, c); for (const q of cellulesCase(m.patient, k)) { g.fillStyle = '#6a37a8'; g.beginPath(); g.arc(x0 + ((k % 5) + q.x) * c, y0 + (Math.floor(k / 5) + q.y) * c, 3, 0, 7); g.fill(); } } }, `${m.patient}${Math.floor(m.cases)}`, 700, 260);
  return <group><mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[1.3, 0.05, 0.48]} /><meshPhysicalMaterial color="#b9d3d6" roughness={0.08} clearcoat={1} transparent opacity={0.85} /></mesh><mesh position={[0, 0.057, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.26, 0.45]} /><meshStandardMaterial map={tex} roughness={0.25} /></mesh></group>;
}
export function PosteComptage({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const lampe = useRef(); const vert = useMemo(() => new THREE.MeshBasicMaterial({ color: '#5fd08a', toneMapped: false }), []);
  useAnime((t) => { lampe.current.visible = m.marche ? Math.sin(t * 9) > 0 : m.cases >= 10; });
  return (
    <>
      <Interactif {...prise('microscope-comptage', { hauteurNom: 2.6 })} position={[-0.98, 0, -0.5]} rotation={[0, 0.7, 0]}><group scale={6.2}><Microscope vis={57} objectif={40} prep="sang" nomPrep={PATIENTS[m.patient].nom} lampe={60} /></group></Interactif>
      <Interactif {...prise('lame-comptage', { hauteurNom: 0.4 })} position={[-0.62, 0, 1.74]} rotation={[0, 0.04, 0]}><Lame m={m} /></Interactif>
      <group position={[-1.02, 0, 1.2]}>
        <mesh position={[0, 0.1, 0]} castShadow receiveShadow><boxGeometry args={[1.62, 0.2, 0.24]} /><meshStandardMaterial color="#e9eef3" roughness={0.5} /></mesh>
        {LISTE_PATIENTS.map((p, i) => <Interactif key={p} nom={`Sang de ${PATIENTS[p].nom}`} halo={false} hauteurNom={0.85} onSelect={() => actions.patient(p)} position={[-0.6 + i * 0.4, m.patient === p ? 0.1 : 0, 0]}><Tube p={p} choisi={m.patient === p} /></Interactif>)}
      </group>
      <Interactif {...prise('modeles-leucocytes', { nom: undefined })}>
        <Modele type="lymphocyte" nom="lymphocyte" sous="gros noyau rond" fond="#2f6fc9" onClick={() => actions.plus('l')} position={[0.62, 0.02, -0.12]} />
        <Modele type="polynucleaire" nom="phagocyte" sous="noyau en morceaux" fond="#9a4796" onClick={() => actions.plus('p')} position={[1.9, 0.02, -0.12]} />
      </Interactif>
      <Interactif nom="Image du microscope" halo={false} hauteurNom={3.9} onSelect={() => actions.voir('microscope-comptage')} position={[1.29, 0, -0.85]} rotation={[0, -0.06, 0]}>
        <Moniteur dessiner={(g, w, h) => dessinerComptage(g, w, h, m, r)} cle={`${m.patient}${Math.floor(m.cases)}${m.l}|${m.p}`} l={2.8} h={1.84} pied={1.56} /><mesh ref={lampe} position={[1.36, 1.52, 0.06]} material={vert}><sphereGeometry args={[0.035, 12, 10]} /></mesh>
      </Interactif>
    </>
  );
}

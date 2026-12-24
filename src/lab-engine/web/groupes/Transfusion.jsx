'use client';
// Chambre d'hôpital : mannequin d'entraînement sous perfusion, veine agrandie, huit poches de globules rouges, tableau des essais.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { GROUPES, LISTE_MALADES, MALADES, POCHES, dejaVu, lirePoche, verdict } from '@/lab-engine/models/groupes/modele';
import { direMalade, direPoche } from '@/lab-engine/models/groupes/moteur';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { inox, useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { Melange } from '../svt3d/agglutination';
import { alea } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { Habitant } from '../svt3d/habitants';
import { Bulle } from '../svt3d/loupe';
import { COULEUR, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
/** Fond : mur clair, fenêtre sur un jardin, rideau, prises d'oxygène (flou). */
function peindreChambre(g, W, H) {
  const r = alea(5); const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#eef5f3'); f.addColorStop(1, '#d3e4e0'); g.fillStyle = f; g.fillRect(0, 0, W, H); g.filter = 'blur(3px)';
  g.fillStyle = '#8fbdb4'; g.fillRect(0, H * 0.6, W, H * 0.03); g.fillStyle = '#bcd8d2'; g.fillRect(0, H * 0.63, W, H * 0.37);
  const [x, y, l, h] = [W * 0.36, H * 0.08, W * 0.24, H * 0.42]; g.fillStyle = '#ffffff'; g.fillRect(x - 12, y - 12, l + 24, h + 24); const c = g.createLinearGradient(0, y, 0, y + h); c.addColorStop(0, '#9fd0f3'); c.addColorStop(0.6, '#d8eefb'); g.fillStyle = c; g.fillRect(x, y, l, h); g.fillStyle = '#d9c08a'; g.fillRect(x, y + h * 0.82, l, h * 0.18);
  for (let i = 0; i < 90; i++) { g.fillStyle = ['#3f7d3a', '#5a9a48', '#2f6632'][Math.floor(r() * 3)]; g.beginPath(); g.arc(x + l * (0.1 + 0.8 * r()), y + h * (0.6 + 0.26 * r()), 10 + 16 * r(), 0, 7); g.fill(); } g.fillStyle = '#ffffff'; g.fillRect(x + l / 2 - 5, y, 10, h); g.fillRect(x - 24, y + h + 8, l + 48, 14);
  for (let i = 0; i < 22; i++) { g.fillStyle = i % 2 ? '#7fb7c9' : '#96c8d8'; g.fillRect(W * 0.04 + i * W * 0.0105, H * 0.04, W * 0.011, H * 0.76); } g.fillStyle = '#c3ccd4'; g.fillRect(W * 0.02, H * 0.03, W * 0.27, 8);
  g.fillStyle = '#e4ebee'; g.fillRect(W * 0.66, H * 0.36, W * 0.2, H * 0.06); for (let i = 0; i < 4; i++) { g.fillStyle = ['#2f8f5a', '#e0b22f', '#2f72d0', '#8a97a5'][i]; g.beginPath(); g.arc(W * (0.69 + i * 0.045), H * 0.39, 10, 0, 7); g.fill(); } g.filter = 'none';
}
export function Chambre() {
  const tex = useToile((g, w, h) => peindreChambre(g, w, h), 'chambre-hopital', 1800, 900);
  return <mesh position={[0, 3.4, -6.5]} raycast={() => null}><planeGeometry args={[22, 11]} /><meshBasicMaterial map={tex} toneMapped={false} color="#e8eeee" /></mesh>;
}
const Metal = ({ c = '#dfe6ec' }) => <meshStandardMaterial color={c} metalness={0.55} roughness={0.32} />;
const Blanc = ({ c = '#f7fafc' }) => <meshStandardMaterial color={c} roughness={0.75} />;
export function Lit({ nom, sous = 'mannequin d’entraînement', allure = 2, qui = 'homme' }) {
  const drap = useMemo(() => { const g = new THREE.PlaneGeometry(1.36, 1.02, 60, 44); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y] = [p.getX(i), p.getY(i)]; const b = Math.min(1, Math.abs(y) / 0.51); const h = 0.49 * Math.exp(-((y / 0.36) ** 2)) * (0.75 + 0.25 * Math.cos(x * 2.4 + 0.5)); p.setXYZ(i, x, b > 0.8 ? y * (1 - (b - 0.8) * 0.12) : y, h + 0.012 * Math.sin(x * 16 + y * 9) * (1 - b) - (b > 0.82 ? (b - 0.82) * 1.6 : 0)); } g.computeVertexNormals(); return g; }, []);
  return (
    <group>
      {/* Châssis, matelas, têtes de lit, roues */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow><boxGeometry args={[2.75, 0.1, 1.0]} /><Metal /></mesh><mesh position={[0, 0.555, 0]} castShadow receiveShadow><boxGeometry args={[2.62, 0.18, 0.98]} /><Blanc c="#cfe3ec" /></mesh>
      {[-1.36, 1.36].map((x) => <group key={x} position={[x, 0.7, 0]}><mesh castShadow><boxGeometry args={[0.07, x < 0 ? 0.78 : 0.52, 1.02]} /><Blanc c="#e9eff3" /></mesh><mesh position={[Math.sign(x) * 0.037, 0.05, 0]}><boxGeometry args={[0.01, 0.3, 0.8]} /><meshStandardMaterial color="#3f93a8" roughness={0.5} /></mesh></group>)}
      {[-1.15, 1.15].flatMap((x) => [-0.4, 0.4].map((z) => <group key={`${x}${z}`} position={[x, 0, z]}><mesh position={[0, 0.24, 0]} castShadow><cylinderGeometry args={[0.03, 0.03, 0.34, 16]} /><Metal /></mesh><mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.08, 0.08, 0.05, 24]} /><meshStandardMaterial color="#2b3440" roughness={0.6} /></mesh></group>))}
      <mesh position={[-1.06, 0.71, 0]} rotation={[0, 0, 0.12]} castShadow receiveShadow scale={[0.27, 0.085, 0.4]}><sphereGeometry args={[1, 40, 24]} /><Blanc c="#ffffff" /></mesh>
      <group position={[0.02, 0.65, 0]}><Habitant qui={qui} allure={allure} pose="repos" taille={1.4} detail="proche" fige /></group>
      <mesh geometry={drap} position={[0.6, 0.68, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow><meshStandardMaterial color="#8fc3d6" roughness={0.9} side={2} /></mesh>
      <Ecriteau texte={nom} sous={sous} l={0.86} h={0.32} position={[0.2, 0.3, 0.53]} />
    </group>
  );
}
/** Poche de globules rouges : plastique souple, étiquette du groupe. Le haut est en y = 0. */
const formePoche = (() => { let geo = null; return () => (geo ??= (() => { const g = new THREE.SphereGeometry(1, 48, 32); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const s = (v, e) => Math.sign(v) * Math.abs(v) ** e; p.setXYZ(i, s(x, 0.45) * 0.17, s(y, 0.45) * 0.25 - 0.27, z * 0.075 * (1 - 0.25 * y)); } g.computeVertexNormals(); return g; })()); })();
export function Poche({ p, plein = 1, choisi = false }) {
  const { groupe } = lirePoche(p); const tex = useToile((g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = COULEUR[groupe]; g.fillRect(0, 0, w, h * 0.72); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.6}px ${POLICE}`; g.fillText(direPoche(p), w / 2, h * 0.39); g.fillStyle = '#10233f'; for (let i = 0; i < 24; i++) g.fillRect(w * (0.1 + i * 0.034), h * 0.78, w * (i % 3 ? 0.011 : 0.021), h * 0.16); }, `poche${p}`, 260, 200);
  return (
    <group>
      <mesh geometry={formePoche()} castShadow><meshPhysicalMaterial color={plein > 0.5 ? '#8f1015' : '#b9474a'} roughness={0.22} clearcoat={1} clearcoatRoughness={0.15} /></mesh>
      <mesh position={[0, -0.02, 0]} castShadow><boxGeometry args={[0.3, 0.05, 0.02]} /><meshPhysicalMaterial color="#e9f1f5" roughness={0.3} transparent opacity={0.85} /></mesh>
      {[-0.05, 0.05].map((x) => <mesh key={x} position={[x, -0.55, 0]}><cylinderGeometry args={[0.014, 0.014, 0.08, 12]} /><meshPhysicalMaterial color="#e9f1f5" roughness={0.3} /></mesh>)}
      <mesh position={[0, -0.28, 0.079]}><planeGeometry args={[0.24, 0.185]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      {choisi && <mesh position={[0, -0.27, -0.02]}><planeGeometry args={[0.4, 0.6]} /><meshBasicMaterial color="#1553c1" transparent opacity={0.85} toneMapped={false} /></mesh>}
    </group>
  );
}
function Perfusion({ m, r }) {
  const goutte = useRef(); const tuyau = useMemo(() => boyau([[0, 0, 0], [0, -0.28, 0.02], [-0.06, -0.8, 0.14], [-0.26, -1.35, 0.34], [-0.62, -1.68, 0.42], [-0.86, -1.66, 0.36]], () => 0.017, 70, 10), []); const etat = useRef(); etat.current = m.marche && !(r.v === 'amas' && m.u > 0.45);
  useAnime((t) => { goutte.current.visible = etat.current; goutte.current.position.y = -0.03 - 0.1 * ((t * 1.6) % 1); });
  return (
    <group>
      <mesh position={[0, 1.6, 0]} material={inox()} castShadow><cylinderGeometry args={[0.028, 0.028, 3.16, 18]} /></mesh><mesh position={[0, 3.14, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow><cylinderGeometry args={[0.02, 0.02, 0.5, 14]} /></mesh>
      {[0, 1, 2, 3, 4].map((i) => <group key={i} rotation={[0, (i / 5) * 6.283, 0]}><mesh position={[0.17, 0.1, 0]} rotation={[0, 0, Math.PI / 2 - 0.12]} material={inox()} castShadow><cylinderGeometry args={[0.022, 0.022, 0.34, 12]} /></mesh><mesh position={[0.33, 0.045, 0]} castShadow><sphereGeometry args={[0.045, 18, 12]} /><meshStandardMaterial color="#2b3440" roughness={0.6} /></mesh></group>)}
      <group position={[-0.2, 3.12, 0.05]}><Poche p={m.poche} plein={1 - m.u} />
        <group position={[0, -0.66, 0]}><mesh renderOrder={3}><cylinderGeometry args={[0.034, 0.034, 0.18, 20]} /><meshPhysicalMaterial color="#eef6fa" transparent opacity={0.4} roughness={0.05} depthWrite={false} /></mesh><mesh ref={goutte}><sphereGeometry args={[0.013, 12, 10]} /><meshPhysicalMaterial color="#a8161b" roughness={0.2} /></mesh><mesh position={[0, -0.065, 0]}><cylinderGeometry args={[0.031, 0.031, 0.05, 18]} /><meshPhysicalMaterial color="#8f1015" roughness={0.2} /></mesh></group>
        <mesh geometry={tuyau} position={[0, -0.75, 0]} castShadow><meshPhysicalMaterial color={m.u > 0 || m.marche ? '#a8161b' : '#e6eef2'} roughness={0.2} clearcoat={0.8} /></mesh>
      </group>
    </group>
  );
}
function Reserve({ m, actions }) {
  return (
    <group>
      <mesh position={[0, 0.72, -0.2]} castShadow receiveShadow><boxGeometry args={[2.02, 1.5, 0.05]} /><Metal c="#c9d5de" /></mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 1.01, 0.72, 0]} castShadow><boxGeometry args={[0.06, 1.5, 0.42]} /><Metal c="#e8eef2" /></mesh>)}
      {[1.47, 0.745, 0.0].map((y) => <mesh key={y} position={[0, y, 0]} castShadow receiveShadow><boxGeometry args={[2.02, 0.045, 0.42]} /><Metal c="#e8eef2" /></mesh>)}<mesh position={[0, 1.44, 0.12]}><boxGeometry args={[1.8, 0.02, 0.03]} /><meshBasicMaterial color="#eaf6ff" toneMapped={false} /></mesh>
      {POCHES.map((p, i) => <Interactif key={p} nom={`Prendre la poche ${direPoche(p)}`} halo={false} hauteurNom={0.12} onSelect={() => actions.poche(p)} position={[-0.72 + (i % 4) * 0.48, i < 4 ? 1.4 : 0.68, 0.02]} scale={1.02}><Poche p={p} choisi={m.poche === p} /></Interactif>)}
    </group>
  );
}
// ——— Tableau des essais : une ligne par malade, une colonne par poche
const [LB, HB] = [2.04, 1.32]; const X0 = 0.292; const DX = 0.0925; const Y0 = 0.31; const DY = 0.185;
export function dessinerEssais(g, W, H, m) {
  g.fillStyle = '#fbfdff'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#10233f'; g.font = `800 ${H * 0.082}px ${POLICE}`; g.fillText('malade', W * 0.03, H * 0.13); g.textAlign = 'center';
  POCHES.forEach((p, j) => { const X = W * (X0 + j * DX); const on = m.poche === p; g.fillStyle = COULEUR[lirePoche(p).groupe]; g.globalAlpha = on ? 1 : 0.78; g.beginPath(); g.roundRect(X - W * 0.0425, H * 0.05, W * 0.085, H * 0.15, 8); g.fill(); g.globalAlpha = 1; if (on) { g.strokeStyle = '#10233f'; g.lineWidth = 6; g.stroke(); } g.fillStyle = '#fff'; g.font = `800 ${H * 0.074}px ${POLICE}`; g.fillText(direPoche(p), X, H * 0.13, W * 0.078); });
  LISTE_MALADES.forEach((x, i) => {
    const Y = H * (Y0 + i * DY); const on = m.receveur === x; g.fillStyle = on ? '#dfeafb' : '#f2f5f9'; g.fillRect(W * 0.015, Y - H * 0.083, W * 0.97, H * 0.166); g.textAlign = 'left'; g.fillStyle = '#10233f'; g.font = `800 ${H * 0.076}px ${POLICE}`; g.fillText(`${MALADES[x].nom} ${direMalade(x)}`, W * 0.03, Y, W * 0.23); g.textAlign = 'center';
    POCHES.forEach((p, j) => { const X = W * (X0 + j * DX); const c = on && m.poche === p; if (dejaVu(m, p, x)) { const v = verdict(p, x); g.fillStyle = v === 'ok' ? '#1f9a4d' : v === 'amas' ? '#d62f1f' : '#d08a00'; g.beginPath(); g.arc(X, Y, H * 0.062, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `800 ${H * 0.082}px ${POLICE}`; g.fillText(v === 'ok' ? '✓' : v === 'amas' ? '✗' : '!', X, Y + 3); } else { g.fillStyle = '#b4c0ce'; g.beginPath(); g.arc(X, Y, H * 0.014, 0, 7); g.fill(); } if (c) { g.strokeStyle = '#1553c1'; g.lineWidth = 6; g.strokeRect(X - W * 0.036, Y - H * 0.076, W * 0.072, H * 0.152); } });
  });
}
export const viserEssai = (u, v) => ({ p: POCHES[Math.round((u - X0) / DX)] ?? null, x: LISTE_MALADES[Math.round((v - Y0) / DY)] ?? null });
export function PosteTransfusion({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const [d, q] = [lirePoche(m.poche), MALADES[m.receveur]]; const lie = r.v === 'amas' && m.u > 0.3; const coule = m.marche || m.u > 0;
  const tex = useToile((g, w, h) => dessinerEssais(g, w, h, m), JSON.stringify([m.essais, m.poche, m.receveur]), 1200, Math.round((1200 * HB) / LB));
  const viser = (e) => { e.stopPropagation(); const { p, x } = viserEssai(e.uv.x, 1 - e.uv.y); if (x && x !== m.receveur) actions.receveur(x); if (p && p !== m.poche) actions.poche(p); };
  const paroi = useMemo(() => [1, -1].map((s) => boyau([[-0.74, s * 0.7, 0], [-0.3, s * 0.66, 0], [0.35, s * 0.67, 0], [0.74, s * 0.7, 0]], () => 0.085, 40, 14)), []);
  const chair = useMemo(() => { const f = new THREE.Shape(); f.absarc(0, 0, 1.02, 0.76, Math.PI - 0.76, false); f.closePath(); return new THREE.ShapeGeometry(f, 40); }, []);
  return (
    <>
      <Chambre />
      <Interactif {...prise('mannequin-perfuse', { hauteurNom: 1.3 })} position={[-0.82, 0, 0.15]}><Lit nom={`${q.nom}, ${direMalade(m.receveur)}`} /></Interactif>
      <Interactif nom={m.marche ? 'La poche coule' : 'Ouvrir la perfusion'} halo={false} hauteurNom={3.4} onSelect={actions.ouvrir} position={[0.28, 0, -0.72]}><Perfusion m={m} r={r} /></Interactif>
      <Bulle rayon={0.8} fond="#f3dfae" position={[-1.12, 2.38, -0.7]}><Melange key={`${m.poche}${m.receveur}`} ags={GROUPES[d.groupe].antigenes} rh={d.rh === '+'} anti={GROUPES[q.groupe].anticorps} mele lie={lie} flux={coule && !lie ? 0.5 : 0} arrive={coule ? Math.min(1, 0.15 + m.u * 2.6) : 0} graine={5} />{paroi.map((g, i) => <mesh key={i} geometry={g} position={[0, 0, -0.05]}><meshPhysicalMaterial color="#c4574c" roughness={0.5} clearcoat={0.4} /></mesh>)}{[1, -1].map((s) => <mesh key={s} geometry={chair} scale={[1, s, 1]} position={[0, 0, -0.2]}><meshBasicMaterial color="#e3a392" side={2} toneMapped={false} /></mesh>)}</Bulle>
      <Ecriteau texte="Dans la veine" sous={m.u < 0.3 ? 'plasma du malade' : lie ? 'amas : danger' : r.v === 'rhesus' ? 'interdit : rhésus' : 'pas d’amas'} fond={m.u < 0.3 ? '#fdf6e3' : lie || r.v === 'rhesus' ? '#f7d5cf' : '#e1f1df'} l={1.02} h={0.36} position={[-1.12, 1.26, -0.62]} />
      <Interactif {...prise('poches-sang', { nom: undefined })} position={[1.57, 0.18, -0.1]}><Reserve m={m} actions={actions} /></Interactif>
      <Interactif nom="Tableau des essais" halo={false} hauteurNom={0.8} onSelect={() => {}} position={[1.57, 2.58, -0.2]}><mesh castShadow position={[0, 0, -0.045]}><boxGeometry args={[LB + 0.08, HB + 0.08, 0.08]} /><meshStandardMaterial color="#33506f" roughness={0.45} metalness={0.3} /></mesh><mesh position={[0, 0, 0.001]} onClick={viser}><planeGeometry args={[LB, HB]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>
    </>
  );
}

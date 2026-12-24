'use client';
// Équilibre de l'eau : ce que le corps reçoit et ce qu'il perd en un jour, bouteilles bues, rein artificiel et courbe d'urée.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { AUTRES_PERTES, EAU_ALIMENTS, SEANCES, ureeSang } from '@/lab-engine/models/rein/modele';
import { Tuyau } from '../acides/Verrerie';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { boyau } from '../svt3d/corps';
import { revolution } from '../svt3d/geometrie';
import { Habitant } from '../svt3d/habitants';
import { useVerre } from '../svt3d/verrerie';
import { couleurUrine, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const [HC, LMAX, RC] = [2.24, 8, 0.27];
/** Couches de chaque colonne : nom, litres, couleur. */
export const couches = (m, r) => ({
  recue: [['boisson', m.boisson, '#4aa8e8'], ['aliments', EAU_ALIMENTS, '#6cc08a']],
  perdue: [['souffle, selles', AUTRES_PERTES, '#b9c6d6'], ['sueur', m.sueur, '#7fd6e6'], ['urine', r.b.urine, couleurUrine(r.teinte)]],
});
function Couche({ y, h, couleur }) {
  const ref = useRef(); const v = useRef([y, h]);
  useAnime((_, dt) => { const q = Math.min(1, dt * 4); v.current[0] += (y - v.current[0]) * q; v.current[1] += (h - v.current[1]) * q; ref.current.scale.y = Math.max(0.0001, v.current[1]); ref.current.position.y = v.current[0] + v.current[1] / 2; });
  return <mesh ref={ref}><cylinderGeometry args={[RC - 0.014, RC - 0.014, 1, 44]} /><meshPhysicalMaterial color={couleur} roughness={0.08} clearcoat={1} transparent opacity={0.86} /></mesh>;
}
function Colonne({ titre, l, cote, total }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.7 });
  const tex = useToile((g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#10233f'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.034}px ${POLICE}`; for (let i = 0; i <= LMAX * 2; i++) { const y = h - (i / (LMAX * 2)) * h; g.lineWidth = i % 2 ? 2 : 5; g.beginPath(); g.moveTo(0, y); g.lineTo(w * (i % 2 ? 0.18 : 0.34), y); g.stroke(); if (i && i % 2 === 0) g.fillText(`${i / 2} L`, w * 0.42, Math.max(h * 0.02, y)); } }, 'eau', 220, 1100);
  let y = 0.06; const poses = l.map(([n, v, c]) => { const h = (v / LMAX) * HC; const q = { n, v, c, y, h }; y += h; return q; });
  const cle = poses.map((q) => `${q.n}${q.v.toFixed(2)}`).join('|');
  const noms = useToile((g, w, h) => { g.clearRect(0, 0, w, h); g.textBaseline = 'middle'; g.textAlign = cote > 0 ? 'left' : 'right'; let bas = h; poses.forEach((q) => { if (q.v < 0.05) return; const Y = Math.min(bas - h * 0.042, h - ((q.y - 0.06 + q.h / 2) / HC) * h); bas = Y - h * 0.042; g.fillStyle = 'rgba(253,251,244,.94)'; g.fillRect(0, Y - h * 0.04, w, h * 0.08); g.fillStyle = '#10233f'; g.font = `800 ${h * 0.05}px ${POLICE}`; g.fillText(`${q.n} ${fr(q.v, 1)} L`, cote > 0 ? w * 0.03 : w * 0.97, Y, w * 0.94); }); }, `${cle}${cote}`, 420, 1000);
  return (
    <group>
      <mesh position={[0, 0.03, 0]} material={plastiqueNoir()} castShadow receiveShadow><cylinderGeometry args={[RC + 0.1, RC + 0.13, 0.06, 48]} /></mesh>
      {poses.map((q) => <Couche key={q.n} y={q.y} h={q.h} couleur={q.c} />)}
      <mesh position={[0, 0.06 + HC / 2, 0]} material={verre} renderOrder={6}><cylinderGeometry args={[RC, RC, HC, 48, 1, true]} /></mesh>
      <mesh position={[0, 0.06 + HC / 2, 0]} renderOrder={7}><cylinderGeometry args={[RC + 0.004, RC + 0.004, HC, 40, 1, true, -0.4, 0.8]} /><meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} /></mesh>
      <mesh position={[0, 0.06 + HC, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[RC, 0.014, 10, 56]} /><meshPhysicalMaterial color="#eef6fa" transparent opacity={0.7} roughness={0.1} /></mesh>
      <mesh position={[cote * 0.7, 0.06 + HC / 2, 0.06]} renderOrder={8}><planeGeometry args={[0.8, HC]} /><meshBasicMaterial map={noms} transparent toneMapped={false} depthWrite={false} /></mesh>
      <Ecriteau texte={titre} sous={`${fr(total, 1)} L par jour`} l={0.68} h={0.28} position={[0, 0, 0.5]} />
    </group>
  );
}
/** Bouteilles d'un demi-litre : ce que la personne boit en une journée. */
function Bouteilles({ n }) {
  const geo = useMemo(() => revolution([[0.0001, 0], [0.07, 0], [0.078, 0.02], [0.078, 0.2], [0.07, 0.22], [0.078, 0.24], [0.078, 0.33], [0.03, 0.42], [0.03, 0.46]], 24), []);
  return Array.from({ length: n }, (_, i) => <group key={i} position={[(i % 6) * 0.2, 0, Math.floor(i / 6) * 0.22]}><mesh geometry={geo} castShadow><meshPhysicalMaterial color="#9fd4f5" roughness={0.08} clearcoat={1} transparent opacity={0.86} /></mesh><mesh position={[0, 0.475, 0]}><cylinderGeometry args={[0.034, 0.034, 0.04, 18]} /><meshStandardMaterial color="#1553c1" roughness={0.5} /></mesh><mesh position={[0, 0.13, 0]}><cylinderGeometry args={[0.0795, 0.0795, 0.11, 24, 1, true]} /><meshStandardMaterial color="#e8f2ff" roughness={0.6} /></mesh></group>);
}
/** Rein artificiel : pompe à galets, filtre plein de fibres fines, écran. */
function Dialyse({ actif, tourne, texte }) {
  const roue = useRef(); const bulle = useRef(); const verre = useVerre({ opacite: 0.16, bord: 0.7 });
  const ecran = useToile((g, w, h) => { g.fillStyle = '#0c1a2a'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = actif ? '#7ee0a4' : '#6b7f9c'; g.font = `800 ${h * 0.24}px ${POLICE}`; g.fillText('Rein artificiel', w / 2, h * 0.3, w * 0.9); g.fillStyle = '#fff'; g.font = `700 ${h * 0.2}px ${POLICE}`; g.fillText(texte, w / 2, h * 0.68, w * 0.92); }, `${actif}${texte}`, 460, 230);
  const fibres = useMemo(() => Array.from({ length: 26 }, (_, i) => { const a = i * 2.4; const r = 0.075 * Math.sqrt((i + 0.5) / 26); return [Math.cos(a) * r, Math.sin(a) * r]; }), []);
  useAnime((t, dt) => { if (tourne && dt < 1) roue.current.rotation.z -= dt * 3.4; bulle.current.position.y = tourne ? 0.62 + ((t * 0.35) % 1) * 0.34 : 0.7; });
  return (
    <group>
      <mesh position={[0, 0.92, 0]} castShadow receiveShadow><boxGeometry args={[0.72, 1.5, 0.5]} /><meshPhysicalMaterial color="#eef1f5" roughness={0.35} clearcoat={0.5} /></mesh>
      <mesh position={[0, 0.09, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.8, 0.12, 0.58]} /></mesh>
      {[-0.32, 0.32].map((x) => <mesh key={x} position={[x, 0.035, 0.2]} rotation={[0, 0, Math.PI / 2]} material={plastiqueNoir()}><cylinderGeometry args={[0.04, 0.04, 0.05, 18]} /></mesh>)}
      <mesh position={[0, 1.42, 0.253]}><planeGeometry args={[0.6, 0.3]} /><meshBasicMaterial map={ecran} toneMapped={false} /></mesh>
      <group position={[-0.12, 0.94, 0.27]}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.185, 0.185, 0.05, 40]} /><meshStandardMaterial color="#c9d2dc" roughness={0.4} /></mesh><mesh position={[0, 0, 0.05]}><torusGeometry args={[0.15, 0.022, 12, 44, 5.0]} /><meshPhysicalMaterial color={actif ? '#c4231d' : '#d5dde5'} roughness={0.3} clearcoat={0.8} /></mesh><group ref={roue} position={[0, 0, 0.05]}><mesh material={inox()}><boxGeometry args={[0.24, 0.05, 0.05]} /></mesh>{[-0.115, 0.115].map((x) => <mesh key={x} position={[x, 0, 0.01]} rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.032, 0.032, 0.07, 18]} /></mesh>)}</group></group>
      <group position={[0.25, 0.8, 0.36]}><mesh material={verre} renderOrder={6}><cylinderGeometry args={[0.095, 0.095, 0.62, 32, 1, true]} /></mesh>{fibres.map(([x, z], i) => <mesh key={i} position={[x, 0, z]}><cylinderGeometry args={[0.0075, 0.0075, 0.6, 6]} /><meshStandardMaterial color={actif ? '#cf3a32' : '#f2f2ee'} roughness={0.5} /></mesh>)}{[[0.34, '#c4231d'], [-0.34, '#2f55b8']].map(([y, c]) => <mesh key={y} position={[0, y, 0]} castShadow><cylinderGeometry args={[0.105, 0.105, 0.08, 32]} /><meshStandardMaterial color={c} roughness={0.45} /></mesh>)}</group>
      <mesh ref={bulle} visible={false} />
    </group>
  );
}
/** Fauteuil inclinable. */
function Fauteuil() {
  const tissu = <meshStandardMaterial color="#3f7f86" roughness={0.85} />;
  return (
    <group>
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow><boxGeometry args={[0.86, 0.2, 0.86]} />{tissu}</mesh>
      <mesh position={[-0.44, 0.98, 0]} rotation={[0, 0, 0.16]} castShadow><boxGeometry args={[0.2, 1.24, 0.82]} />{tissu}</mesh>
      {[-0.48, 0.48].map((z) => <mesh key={z} position={[0, 0.56, z]} castShadow><boxGeometry args={[0.84, 0.36, 0.14]} />{tissu}</mesh>)}
      <mesh position={[0, 0.16, 0]} material={plastiqueNoir()}><boxGeometry args={[0.78, 0.28, 0.78]} /></mesh>
    </group>
  );
}
/** Courbe de l'urée du sang sur sept jours. */
export function dessinerUree(g, W, H, m, r) {
  const [x0, x1, y0, y1] = [W * 0.12, W * 0.95, H * 0.2, H * 0.8]; const X = (j) => x0 + (j / 7) * (x1 - x0); const Y = (u) => y1 - (u / 6) * (y1 - y0);
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.font = `800 ${H * 0.075}px ${POLICE}`; g.fillText('Urée dans le sang (g/L)', W * 0.03, H * 0.08);
  g.fillStyle = 'rgba(126,224,164,.28)'; g.fillRect(x0, Y(0.45), x1 - x0, Y(0.15) - Y(0.45)); g.font = `600 ${H * 0.056}px ${POLICE}`; g.lineWidth = 2;
  for (const q of [0, 2, 4, 6]) { g.strokeStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(x0, Y(q)); g.lineTo(x1, Y(q)); g.stroke(); g.fillStyle = '#cfe0f5'; g.textAlign = 'right'; g.fillText(`${q}`, x0 - W * 0.02, Y(q)); }
  g.textAlign = 'center'; for (let j = 0; j <= 7; j++) { g.fillStyle = '#cfe0f5'; g.fillText(`${j}`, X(j), y1 + H * 0.055); } g.fillText('jours', (x0 + x1) / 2, H * 0.945);
  g.fillStyle = '#7ee0a4'; g.textAlign = 'left'; g.fillText('normal', x0 + W * 0.015, Y(0.45) - H * 0.035);
  if (m.reins === 'dialyse') SEANCES.forEach((s) => { g.fillStyle = '#8fc2ff'; g.textAlign = 'center'; g.fillText('séance', X(s), y0 - H * 0.02); g.strokeStyle = 'rgba(143,194,255,.5)'; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(X(s), y0 + H * 0.02); g.lineTo(X(s), y1); g.stroke(); g.setLineDash([]); });
  g.strokeStyle = m.reins === 'panne' ? '#ff8a5c' : m.reins === 'dialyse' ? '#8fc2ff' : '#7ee0a4'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); for (let j = 0; j <= m.jours + 1e-6; j += 0.02) g.lineTo(X(j), Y(ureeSang(m.reins, j))); g.stroke();
  g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(X(m.jours), Y(r.b.uree), 10, 0, 7); g.fill(); g.font = `800 ${H * 0.075}px ${POLICE}`; g.textAlign = 'right'; g.fillText(fr(r.b.uree, 1), W * 0.97, H * 0.08);
}
export function PosteEquilibre({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const c = couches(m, r); const tot = (l) => l.reduce((a, [, v]) => a + v, 0); const dial = m.reins === 'dialyse';
  const lignes = useMemo(() => [boyau([[-0.78, 0.98, 0.42], [-0.6, 0.8, 0.62], [-0.3, 0.72, 0.5], [-0.17, 0.86, 0.1]], 0.02, 50, 10), boyau([[-0.82, 0.96, 0.4], [-0.6, 0.62, 0.72], [-0.05, 0.4, 0.55], [0.18, 0.44, 0.02]], 0.02, 50, 10)], []);
  return (
    <>
      <group position={[-1.52, 0, -0.35]} rotation={[0, -1.0, 0]}><Fauteuil /><Habitant qui="femme" allure={3} teint={1} pose="assis" position={[0.06, 0.12, 0]} scale={1.32} /></group>
      <Interactif {...prise('rein-artificiel', { hauteurNom: 1.95 })}>
        <group position={[-0.62, 0, -0.75]}><Dialyse actif={dial} tourne={dial && m.marche} texte={dial ? `séances : ${SEANCES.filter((s) => s <= m.jours).length} sur 3` : 'à l’arrêt'} /></group>
        {dial && <group position={[-0.55, 0, -0.45]}><mesh geometry={lignes[0]} castShadow><meshPhysicalMaterial color="#c4231d" roughness={0.3} clearcoat={0.8} /></mesh><mesh geometry={lignes[1]} castShadow><meshPhysicalMaterial color="#8c2f56" roughness={0.3} clearcoat={0.8} /></mesh></group>}
        {!dial && <Tuyau points={[[-0.74, 0.8, -0.44], [-0.77, 0.55, -0.3], [-0.57, 0.5, -0.32], [-0.37, 0.46, -0.38]]} r={0.018} />}
      </Interactif>
      <Interactif {...prise('colonnes-eau', { hauteurNom: 2.6 })}>
        <group position={[0.76, 0, 0.3]}><Colonne titre="eau reçue" l={c.recue} cote={-1} total={tot(c.recue)} /></group>
        <group position={[1.46, 0, 0.3]}><Colonne titre="eau perdue" l={c.perdue} cote={1} total={tot(c.perdue)} /></group>
      </Interactif>
      <group position={[1.45, 0, -1.6]}><Moniteur dessiner={(g, w, h) => dessinerUree(g, w, h, m, r)} cle={`${m.reins}|${m.jours.toFixed(2)}`} l={1.85} h={1.25} pied={2.25} /></group>
      <Interactif nom="Eau bue dans la journée" halo={false} hauteurNom={0.7} onSelect={() => actions.voir('colonnes-eau')} position={[-1.75, 0, 2.05]}><Bouteilles n={Math.round(m.boisson * 2)} /></Interactif>
      <Ecriteau texte={`eau du corps : ${fr(r.b.eau, 1)} L`} sous={m.reins === 'sains' ? (r.b.reste < r.b.urine - 0.001 ? `il manque ${fr(r.b.urine - r.b.reste, 1)} L par jour` : 'stable') : `+ ${fr(Math.max(0, r.b.parJour), 1)} L par jour`} l={1.36} h={0.36} fond={m.reins === 'sains' && r.b.reste >= r.b.urine - 0.001 ? '#d6f3dd' : '#fbdfd6'} position={[-1.15, 0, 0.66]} />
    </>
  );
}

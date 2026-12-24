'use client';
// Antibiogramme : grande boîte de culture dressée, six disques à poser, étuve, règle à deux curseurs, tableau des trois patients.
import { useRef } from 'react';
import { INCUBATION, LISTE_DISQUES, LISTE_SOUCHES, PAPIER, SOUCHES, choixJuste, effet, pousse, zone } from '@/lab-engine/models/aide/modele';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { PLACE, RAYON_BOITE, TEINTE, prises } from './noms';

const POLICE = 'system-ui, sans-serif'; const R = 1.22; const U = R / RAYON_BOITE; const BOITE = [-0.62, 1.86, -0.1];
const COLONIE = { awa: ['#d9a62a', '#f0c95a'], omar: ['#a9b7a0', '#d3dccb'], bineta: ['#c9bfa6', '#efe7d2'] };
/** Gelée nutritive, tapis de bactéries et zones claires, vus de dessus. */
export function dessinerBoite(g, W, m) {
  const C = W / 2; const k = W / (2 * RAYON_BOITE); const f = g.createRadialGradient(C * 0.8, C * 0.7, W * 0.05, C, C, C); f.addColorStop(0, '#f4ddb0'); f.addColorStop(1, '#d9b77c'); g.fillStyle = f; g.fillRect(0, 0, W, W); const p = pousse(m.h); if (p <= 0) return;
  const r = alea(LISTE_SOUCHES.indexOf(m.souche) * 11 + 3); const [fonce, clair] = COLONIE[m.souche]; const zones = m.poses.filter((d) => zone(m.souche, d) > PAPIER).map((d) => [C + PLACE[d][0] * k, C - PLACE[d][1] * k, (zone(m.souche, d) / 2) * k]);
  g.save(); g.beginPath(); g.rect(0, 0, W, W); zones.forEach(([x, y, q]) => { g.moveTo(x + q, y); g.arc(x, y, q, 0, 7, true); }); g.clip('evenodd'); g.globalAlpha = 0.78 * p; g.fillStyle = fonce; g.fillRect(0, 0, W, W); g.globalAlpha = 0.85 * p;
  for (let i = 0; i < 5200; i++) { const a = r() * 6.283; const d = Math.sqrt(r()) * C; g.fillStyle = i % 3 ? clair : fonce; g.beginPath(); g.arc(C + Math.cos(a) * d, C + Math.sin(a) * d, (1.2 + 3 * r()) * (W / 900) * (0.4 + 0.6 * p), 0, 7); g.fill(); } g.restore();
  g.globalAlpha = 0.55 * p; g.strokeStyle = fonce; g.lineWidth = W * 0.004; zones.forEach(([x, y, q]) => { g.beginPath(); g.arc(x, y, q, 0, 7); g.stroke(); }); g.globalAlpha = 1;
}
const texteDisque = (d) => (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = TEINTE.disque[d]; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.7}px ${POLICE}`; g.fillText(d, w / 2, h * 0.55); };
/** Disque de papier de 6 mm : il tombe à sa place quand on le pose. */
function Papier({ d, pose, vise, actions, i }) {
  const ref = useRef(); const tex = useToile(texteDisque(d), `papier${d}`, 128, 128); const [x, y] = PLACE[d]; const etat = useRef(pose ? 1 : 0);
  useAnime((t, dt) => { etat.current += ((pose ? 1 : 0) - etat.current) * Math.min(1, dt * (4 - 0.4 * i)); const k = etat.current; ref.current.position.set(x * U, y * U, 0.03 + 0.7 * (1 - k)); ref.current.visible = k > 0.03; ref.current.scale.setScalar(Math.max(0.01, k)); });
  return <group ref={ref} onClick={(e) => { e.stopPropagation(); actions.viser(d); }}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[(PAPIER / 2) * U, (PAPIER / 2) * U, 0.03, 32]} /><meshStandardMaterial color="#fdfdfb" roughness={0.9} /></mesh><mesh position={[0, 0, 0.0165]}><circleGeometry args={[(PAPIER / 2) * U * 0.96, 28]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>{vise && <mesh position={[0, 0, 0.018]}><ringGeometry args={[(PAPIER / 2) * U * 0.98, (PAPIER / 2) * U * 1.22, 36]} /><meshBasicMaterial color="#1553c1" toneMapped={false} /></mesh>}</group>;
}
/** Règle graduée à deux curseurs, posée sur la zone du disque visé. */
function Regle({ m }) {
  const ref = useRef(); const [gau, dro] = [useRef(), useRef()]; const L = 44; const [x, y] = PLACE[m.disque]; const but = useRef(); but.current = [x * U, y * U, (m.pied / 2) * U];
  const tex = useToile((g, w, h) => { g.fillStyle = '#fff7d6'; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#10233f'; g.textAlign = 'center'; g.font = `800 ${h * 0.4}px ${POLICE}`; for (let i = -20; i <= 20; i++) { const X = w * (0.5 + i / L); g.lineWidth = i % 5 ? 3 : 6; g.beginPath(); g.moveTo(X, 0); g.lineTo(X, h * (i % 5 ? 0.24 : 0.42)); g.stroke(); if (i % 5 === 0) g.fillText(`${Math.abs(i)}`, X, h * 0.86); } }, 'regle-zones', 1100, 120);
  useAnime((t, dt) => { const k = Math.min(1, dt * 7); const o = ref.current; const [X, Y, e] = but.current; o.position.x += (X - o.position.x) * k; o.position.y += (Y - o.position.y) * k; gau.current.position.x += (-e - 0.012 - gau.current.position.x) * k; dro.current.position.x += (e + 0.012 - dro.current.position.x) * k; });
  const jambe = (r) => <group ref={r}><mesh position={[0, 0.02, 0]} material={inox()} castShadow><boxGeometry args={[0.022, 0.62, 0.02]} /></mesh><mesh position={[0, -0.33, 0.005]} castShadow><boxGeometry args={[0.09, 0.15, 0.05]} /><meshStandardMaterial color="#d2620f" roughness={0.45} /></mesh></group>;
  return <group ref={ref} position={[x * U, y * U, 0.09]}><mesh position={[0, -0.36, -0.01]} castShadow><boxGeometry args={[L * U, 0.13, 0.02]} /><meshStandardMaterial color="#e6d48e" roughness={0.6} /></mesh><mesh position={[0, -0.36, 0.0008]}><planeGeometry args={[L * U, 0.13]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>{jambe(gau)}{jambe(dro)}</group>;
}
// ——— Tableau des trois patients : diamètres mesurés, antibiotique choisi
const [LP, HP] = [1.86, 1.95]; const colonne = (i) => 0.42 + i * 0.22; const rangee = (j) => 0.285 + j * 0.118;
export function dessinerPatients(g, W, H, m) {
  g.fillStyle = '#fbfdff'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.fillStyle = '#10233f'; g.textAlign = 'left'; g.font = `800 ${H * 0.05}px ${POLICE}`; g.fillText('Diamètres mesurés (mm)', W * 0.04, H * 0.055);
  LISTE_SOUCHES.forEach((s, i) => { const x = W * colonne(i); const on = s === m.souche; g.fillStyle = on ? '#1553c1' : '#dfe7f0'; g.beginPath(); g.roundRect(x - W * 0.1, H * 0.11, W * 0.2, H * 0.095, 12); g.fill(); g.fillStyle = on ? '#fff' : '#10233f'; g.textAlign = 'center'; g.font = `800 ${H * 0.048}px ${POLICE}`; g.fillText(SOUCHES[s].nom, x, H * 0.158); });
  LISTE_DISQUES.forEach((d, j) => { const y = H * rangee(j); g.fillStyle = j % 2 ? '#f1f5f9' : '#e7edf4'; g.fillRect(W * 0.02, y - H * 0.055, W * 0.96, H * 0.11); g.fillStyle = TEINTE.disque[d]; g.beginPath(); g.arc(W * 0.1, y, H * 0.04, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `800 ${H * 0.048}px ${POLICE}`; g.fillText(d, W * 0.1, y + H * 0.003); if (d === 'T') { g.fillStyle = '#33445e'; g.textAlign = 'left'; g.font = `700 ${H * 0.033}px ${POLICE}`; g.fillText('témoin', W * 0.16, y); }
    LISTE_SOUCHES.forEach((s, i) => { const x = W * colonne(i); const vu = m.mesures[s].includes(d); const mm = zone(s, d); const e = effet(mm); const c = m.choix[s] === d; if (c) { g.fillStyle = choixJuste(m, s) ? '#1f9a4d' : '#c2341d'; g.beginPath(); g.roundRect(x - W * 0.095, y - H * 0.05, W * 0.19, H * 0.1, 12); g.fill(); } g.fillStyle = c ? '#fff' : vu ? (d === 'T' ? '#33445e' : { S: '#177a3d', I: '#9a6300', R: '#b3261e' }[e]) : '#8b98a9'; g.textAlign = 'center'; g.font = `800 ${H * 0.058}px ${POLICE}`; g.fillText(vu ? `${mm}` : '?', x, y); }); });
}
export const viserPatient = (u, v) => ({ s: LISTE_SOUCHES[Math.round((u - 0.42) / 0.22)], d: v > 0.225 ? LISTE_DISQUES[Math.round((v - 0.285) / 0.118)] : null });
function Etuve({ m, actions, sel }) {
  const tex = useToile((g, w, h) => { g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#7ff0a8'; g.font = `800 ${h * 0.6}px ${POLICE}`; g.fillText(`37 °C   ${fr(m.h, 0)} h`, w / 2, h * 0.54, w * 0.92); }, `etuve${Math.round(m.h)}`, 480, 110);
  return (
    <Interactif nom={m.marche ? 'Pause' : 'Incuber 24 heures'} halo={false} hauteurNom={0.95} onSelect={actions.incuber} actif={sel === 'etuve'} position={[1.62, 0, 0.1]}>
      <mesh position={[0, 0.4, -0.14]} castShadow receiveShadow><boxGeometry args={[1.5, 0.78, 0.6]} /><meshStandardMaterial color="#e8edf2" roughness={0.45} /></mesh><mesh position={[0, 0.3, 0.165]}><planeGeometry args={[1.28, 0.46]} /><meshStandardMaterial color={m.marche ? '#7a3b12' : '#26313d'} emissive="#ff8a2a" emissiveIntensity={m.marche ? 0.55 : 0.05} roughness={0.6} /></mesh>
      {[-0.4, 0, 0.4].map((x, i) => <group key={x} position={[x, 0.16, 0.21]}><mesh rotation={[Math.PI / 2 - 1.2, 0, 0]}><cylinderGeometry args={[0.16, 0.16, 0.03, 36]} /><meshPhysicalMaterial color={COLONIE[LISTE_SOUCHES[i]][1]} roughness={0.3} clearcoat={0.8} /></mesh></group>)}<mesh position={[0, 0.3, 0.2]} renderOrder={5}><boxGeometry args={[1.32, 0.5, 0.02]} /><meshPhysicalMaterial color="#cfe6f2" transparent opacity={0.22} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh><mesh position={[0, 0.67, 0.166]}><planeGeometry args={[0.92, 0.17]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </Interactif>
  );
}
/** Réserve : un tube de disques par antibiotique, et le témoin. */
function Reserve({ d, i, mis, actions }) {
  const tex = useToile((g, w, h) => { g.fillStyle = TEINTE.disque[d]; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.72}px ${POLICE}`; g.fillText(d, w / 2, h * 0.55); }, `reserve${d}`, 160, 160);
  return <Interactif nom={d === 'T' ? (mis ? 'Disque témoin : posé' : 'Poser le disque témoin') : `${mis ? 'Antibiotique posé' : 'Poser l’antibiotique'} ${d}`} halo={false} hauteurNom={0.55} onSelect={() => actions.poser(d)} position={[-1.0 + i * 0.2, 0, 1.12]} scale={0.85}><mesh position={[0, 0.17, 0]} castShadow><cylinderGeometry args={[0.09, 0.09, 0.3, 28]} /><meshPhysicalMaterial color={mis ? '#dfe6ec' : '#ffffff'} roughness={0.35} clearcoat={0.5} /></mesh><mesh position={[0, 0.33, 0]} castShadow><cylinderGeometry args={[0.095, 0.095, 0.03, 28]} /><meshStandardMaterial color={TEINTE.disque[d]} roughness={0.5} /></mesh><mesh position={[0, 0.17, 0.0925]}><planeGeometry args={[0.13, 0.17]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>;
}
function PetiteBoite({ s, i, m, actions }) {
  const on = m.souche === s; return <Interactif nom={`Boîte de ${SOUCHES[s].nom} : ${SOUCHES[s].signe}`} halo={false} hauteurNom={0.5} onSelect={() => actions.souche(s)} position={[-2.12 + i * 0.36, 0, 1.0]}><group position={[0, 0.2, -0.06]} rotation={[0.95, 0, 0]} scale={0.85}><mesh castShadow><cylinderGeometry args={[0.18, 0.18, 0.06, 40]} /><meshPhysicalMaterial color={COLONIE[s][1]} roughness={0.25} clearcoat={0.9} /></mesh><mesh renderOrder={4}><cylinderGeometry args={[0.2, 0.2, 0.1, 40, 1, true]} /><meshPhysicalMaterial color="#e6f2f8" transparent opacity={0.4} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh></group><Ecriteau texte={SOUCHES[s].nom} fond={on ? '#1553c1' : '#ffffff'} encre={on ? '#ffffff' : '#10233f'} l={0.34} h={0.15} position={[0, 0.0, 0.2]} /></Interactif>;
}
export function PosteAntibio({ m, r, actions, sel }) {
  const prise = prises(actions, sel); useGeste(m, 1.5); const cle = JSON.stringify([m.souche, m.poses.length === 6, Math.round(pousse(m.h) * 14)]); const tex = useToile((g, w) => dessinerBoite(g, w, m), cle, 1100, 1100);
  const tab = useToile((g, w, h) => dessinerPatients(g, w, h, m), JSON.stringify([m.mesures, m.choix, m.souche]), 1000, Math.round((1000 * HP) / LP)); const lire = m.h >= INCUBATION;
  const viser = (e) => { e.stopPropagation(); const { s, d } = viserPatient(e.uv.x, 1 - e.uv.y); if (!s) return; if (s !== m.souche) actions.souche(s); else if (d && d !== 'T' && m.mesures[s].includes(d)) actions.prescrire(d); else if (d && lire) actions.viser(d); };
  return (
    <>
      <Interactif {...prise('boite-antibiogramme', { nom: undefined })} position={BOITE} rotation={[-0.1, 0, 0]}>
        <mesh position={[0, 0, -0.06]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow><cylinderGeometry args={[R + 0.05, R + 0.05, 0.1, 96]} /><meshPhysicalMaterial color="#dbe9f0" roughness={0.15} clearcoat={1} /></mesh><mesh receiveShadow><circleGeometry args={[R, 96]} /><meshPhysicalMaterial map={tex} roughness={0.32} clearcoat={0.55} /></mesh><mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]} renderOrder={5}><cylinderGeometry args={[R + 0.05, R + 0.05, 0.16, 96, 1, true]} /><meshPhysicalMaterial color="#e6f2f8" transparent opacity={0.38} roughness={0.04} clearcoat={1} side={2} depthWrite={false} /></mesh>
        {LISTE_DISQUES.map((d, i) => <Papier key={`${m.souche}${d}`} d={d} i={i} pose={m.poses.includes(d)} vise={lire && m.disque === d} actions={actions} />)}
        {lire && <Interactif {...prise('regle-zones', { hauteurNom: 0.5, onSelect: actions.mesurer, nom: 'Mesurer la zone' })}><Regle m={m} /></Interactif>}
      </Interactif>
      <group position={[BOITE[0], 0, BOITE[2] - 0.25]}><mesh position={[0, 0.35, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.34, 0.7, 0.1]} /></mesh><mesh position={[0, 0.04, 0.1]} material={plastiqueNoir()} castShadow receiveShadow><boxGeometry args={[1.3, 0.08, 0.6]} /></mesh></group>
      {lire && <Ecriteau texte={`${m.disque === 'T' ? 'témoin' : `disque ${m.disque}`} : ${m.pied} mm`} sous={r.mesure ? 'mesuré' : 'touche la règle pour mesurer'} fond={r.mesure ? '#e1f1df' : '#fff3cf'} l={1.35} h={0.32} position={[BOITE[0], 0.22, 0.5]} />}
      {LISTE_SOUCHES.map((s, i) => <PetiteBoite key={s} s={s} i={i} m={m} actions={actions} />)}{LISTE_DISQUES.map((d, i) => <Reserve key={d} d={d} i={i} mis={m.poses.includes(d)} actions={actions} />)}
      <Interactif nom="Tableau des patients" halo={false} hauteurNom={1.2} onSelect={() => {}} position={[1.62, 2.2, -0.5]} rotation={[-0.04, -0.08, 0]}><mesh castShadow position={[0, 0, -0.045]}><boxGeometry args={[LP + 0.1, HP + 0.1, 0.08]} /><meshStandardMaterial color="#33506f" roughness={0.45} metalness={0.3} /></mesh><mesh position={[0, 0, 0.001]} onClick={viser}><planeGeometry args={[LP, HP]} /><meshBasicMaterial map={tab} toneMapped={false} /></mesh></Interactif>
      <Etuve m={m} actions={actions} sel={sel} />
    </>
  );
}

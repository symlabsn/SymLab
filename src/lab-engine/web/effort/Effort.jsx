'use client';
// Épreuve d'effort : coureur sur tapis roulant, masque relié à un boîtier, poumons et cœur dans deux loupes, écran à deux graphiques.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { ALTITUDES, LISTE_ALTITUDES, VITESSE_MAX, effort, vitesseTenue } from '@/lab-engine/models/effort/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { CoeurOuvert } from '../svt3d/coeur';
import { boyau } from '../svt3d/corps';
import { Habitant, yeuxDe } from '../svt3d/habitants';
import { Bulle } from '../svt3d/loupe';
import { Poumons } from '../svt3d/organes';
import { TEINTE, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
/** Deux graphiques sur le même axe des vitesses : dioxygène consommé, rythme du cœur. Une couleur par altitude. */
export function dessinerEpreuve(g, W, H, m, r) {
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; const p = Math.min(W * 0.05, H * 0.052); const [x0, x1] = [W * 0.13, W * 0.93]; const X = (v) => x0 + (v / VITESSE_MAX) * (x1 - x0);
  const bloc = (haut, bas, maxi, pas, titre, lire) => {
    const Y = (y) => bas - (y / maxi) * (bas - haut); g.lineWidth = 1.6; g.font = `700 ${p}px ${POLICE}`;
    for (let v = 0; v <= VITESSE_MAX; v += 2) { g.strokeStyle = '#27405f'; g.beginPath(); g.moveTo(X(v), haut); g.lineTo(X(v), bas); g.stroke(); g.fillStyle = '#c9d8ee'; g.textAlign = 'center'; if (v < VITESSE_MAX) g.fillText(`${v}`, X(v), bas + p * 0.85); }
    for (let y = 0; y <= maxi; y += pas) { g.beginPath(); g.moveTo(x0, Y(y)); g.lineTo(x1, Y(y)); g.stroke(); g.textAlign = 'right'; g.fillText(`${y}`, x0 - p * 0.35, Y(y)); }
    g.textAlign = 'right'; g.fillText('km/h', W * 0.985, bas + p * 0.85); g.textAlign = 'left'; g.fillStyle = '#8fc2ff'; g.font = `800 ${p * 1.02}px ${POLICE}`; g.fillText(titre, W * 0.03, haut - p * 0.95);
    LISTE_ALTITUDES.forEach((a) => { const q = m.releves.filter((x) => x.alt === a).map((x) => [X(x.v), Y(lire(effort(x.v, a)))]); g.strokeStyle = g.fillStyle = TEINTE.alt[a]; g.lineWidth = p * 0.13; g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); q.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, p * 0.3, 0, 7); g.fill(); }); });
    if (r.possible) { g.strokeStyle = '#fff'; g.lineWidth = p * 0.12; g.beginPath(); g.arc(X(m.v), Y(lire(r)), p * 0.46, 0, 7); g.stroke(); }
  };
  bloc(H * 0.1, H * 0.435, 3, 1, 'dioxygène consommé (L/min)', (e) => e.O2); bloc(H * 0.6, H * 0.935, 200, 50, 'cœur (battements/min)', (e) => e.coeur);
  const alts = LISTE_ALTITUDES.filter((a) => a === m.alt || m.releves.some((x) => x.alt === a)); g.textAlign = 'right'; g.font = `800 ${p * 0.86}px ${POLICE}`; let x = x1;
  if (alts.length > 1 || alts[0]) [...alts].reverse().forEach((a) => { const t = a ? ALTITUDES[a].nom : 'mer'; g.fillStyle = TEINTE.alt[a]; g.fillText(t, x, H * 0.6 - p * 0.95); x -= g.measureText(t).width + W * 0.03; });
}
function Tapis({ v }) {
  const bande = useToile((g, l, h) => { g.fillStyle = '#25282d'; g.fillRect(0, 0, l, h); for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.18)'; g.fillRect((i * 7919) % l, (i * 104729) % h, 2, 2); } g.fillStyle = '#4b535d'; for (let i = 0; i < 6; i++) g.fillRect((i * l) / 6, 0, l * 0.012, h); g.fillStyle = '#e8b923'; g.fillRect(0, h * 0.02, l, h * 0.02); g.fillRect(0, h * 0.96, l, h * 0.02); }, 'bande-course', 1024, 256);
  useMemo(() => { bande.wrapS = THREE.RepeatWrapping; }, [bande]);
  const vu = useRef(0); const but = useRef(); but.current = v;
  useAnime((_, dt) => { const d = Math.min(dt, 0.1); vu.current += (but.current / 3.6 - vu.current) * Math.min(1, d * 1.6); bande.offset.x = (bande.offset.x + (d * vu.current) / 2.44) % 1; });
  const cadre = <meshPhysicalMaterial color="#dfe5ea" roughness={0.32} clearcoat={0.6} />;
  return (
    <group>
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow><boxGeometry args={[2.5, 0.16, 1.0]} />{cadre}</mesh>
      {[-0.45, 0.45].map((z) => <mesh key={z} position={[0, 0.19, z]} castShadow><boxGeometry args={[2.52, 0.05, 0.12]} /><meshStandardMaterial color="#343b44" roughness={0.6} /></mesh>)}
      <mesh position={[-0.02, 0.178, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[2.44, 0.8]} /><meshStandardMaterial map={bande} roughness={0.85} /></mesh>
      <mesh position={[1.12, 0.24, 0]} castShadow><boxGeometry args={[0.32, 0.2, 0.98]} />{cadre}</mesh>
      {[-0.43, 0.43].map((z) => <group key={z}><mesh position={[1.16, 0.86, z]} rotation={[0, 0, 0.1]} material={inox()} castShadow><cylinderGeometry args={[0.032, 0.038, 1.3, 18]} /></mesh><mesh position={[0.88, 1.24, z]} rotation={[0, 0, Math.PI / 2]} material={plastiqueNoir()} castShadow><capsuleGeometry args={[0.032, 0.4, 8, 16]} /></mesh></group>)}
      <group position={[1.09, 1.52, 0]} rotation={[0, 0, 0.45]}><mesh castShadow><boxGeometry args={[0.08, 0.36, 0.92]} /><meshStandardMaterial color="#22282f" roughness={0.45} /></mesh><mesh position={[-0.05, 0.02, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.6, 0.26]} /><meshBasicMaterial color="#2f6fd0" toneMapped={false} /></mesh></group>
    </group>
  );
}
/** Masque souple, valve, sangle ; boîtier et tuyau sur la poitrine. Repère de repos du corps : tête vers +x. */
const [EX, EY] = yeuxDe('enfant').centre;
const NEZ = [EX + 0.008, EY - 0.062, 0];
const tuyau = () => boyau([[NEZ[0] + 0.05, NEZ[1] - 0.025, 0], [NEZ[0] + 0.1, NEZ[1] - 0.09, 0.012], [NEZ[0] + 0.1, NEZ[1] - 0.2, 0.03], [NEZ[0] + 0.045, NEZ[1] - 0.3, 0.02]], (u) => 0.011 + 0.0016 * Math.sin(u * 190), 120, 14);
function Masque() {
  const t = useMemo(tuyau, []);
  return (
    <group>
      <group position={NEZ} rotation={[0, 0, -0.12]} scale={[0.052, 0.062, 0.046]}><mesh rotation={[0, 0, -Math.PI / 2]} castShadow><sphereGeometry args={[1, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.56]} /><meshPhysicalMaterial color="#8fd0e0" transparent opacity={0.78} roughness={0.18} clearcoat={1} side={THREE.DoubleSide} /></mesh></group>
      <mesh position={[NEZ[0] + 0.05, NEZ[1] - 0.012, 0]} rotation={[0, 0, Math.PI / 2 - 0.3]} castShadow><cylinderGeometry args={[0.019, 0.019, 0.028, 24]} /><meshStandardMaterial color="#f4f7fa" roughness={0.4} /></mesh>
      <mesh position={[NEZ[0] - 0.075, NEZ[1] + 0.022, 0]} rotation={[Math.PI / 2, 0.24, 0]}><torusGeometry args={[0.088, 0.0045, 8, 48]} /><meshStandardMaterial color="#22282f" roughness={0.7} /></mesh>
      <mesh geometry={t} castShadow><meshPhysicalMaterial color="#aeb9c4" roughness={0.35} clearcoat={0.5} /></mesh>
    </group>
  );
}
const Boitier = () => (
  <group position={[NEZ[0] + 0.03, NEZ[1] - 0.345, 0.01]} rotation={[0, 0, 0.12]}>
    <mesh castShadow><boxGeometry args={[0.05, 0.11, 0.13]} /><meshPhysicalMaterial color="#26303b" roughness={0.4} clearcoat={0.5} /></mesh>
    <mesh position={[0.026, 0.012, 0]}><boxGeometry args={[0.003, 0.05, 0.09]} /><meshStandardMaterial color="#0d1b2e" emissive="#2fb7a0" emissiveIntensity={0.7} /></mesh>
  </group>
);
export function PosteEffort({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const v = Math.min(m.v, vitesseTenue(m.alt)); const A = ALTITUDES[m.alt];
  const vit = useRef(0); vit.current = v / 3.6; const surOs = useMemo(() => ({ tete: <Masque />, torse: <Boitier /> }), []);
  return (
    <>
      <Interactif {...prise('tapis-roulant', { nom: m.v ? `Tapis roulant, ${m.v} km/h` : 'Tapis roulant, arrêté', hauteurNom: 0.5 })} position={[-0.6, 0, 0.25]}><Tapis v={v} /></Interactif>
      <Interactif {...prise('masque-mesure', { hauteurNom: 2.75 })} position={[-0.8, 0.18, 0.25]}><Habitant qui="enfant" allure="sport" teint={0} pose={m.v ? 'marche' : 'debout'} detail="proche" suivre={() => vit.current} surOs={surOs} scale={1.92} /></Interactif>
      <Bulle rayon={0.56} fond="#f3dfd3" position={[-1.72, 2.72, -0.7]}><Poumons parMinute={r.frequence} ample={0.02 + 0.055 * (r.volume / 2.4)} scale={0.66} position={[0, -0.12, 0.2]} rotation={[0, 0.15, 0]} /></Bulle>
      <Ecriteau texte={`${r.frequence} respirations`} sous={`de ${fr(r.volume, 1)} L par minute`} l={0.98} h={0.36} position={[-1.84, 1.92, -0.6]} />
      <Bulle rayon={0.52} fond="#f3d3cd" position={[0.2, 2.85, -0.8]}><group scale={0.092} position={[0, -0.02, 0.14]} rotation={[0, 0.2, 0]}><CoeurOuvert bpm={r.coeur} /></group></Bulle>
      <Ecriteau texte={`${r.coeur} battements`} sous="du cœur par minute" l={1.0} h={0.34} fond={r.coeur > 180 ? '#f7d5cf' : '#fdfbf4'} position={[0.2, 2.06, -0.75]} />
      <Ecriteau texte={A.nom} sous={`dans l’air : ${m.alt ? `${fr((1 - A.air) * 100, 0)} % de dioxygène en moins` : 'tout le dioxygène habituel'}`} l={1.5} h={0.4} fond={m.alt ? '#fdf0c8' : '#e1eefc'} position={[1.74, 2.92, -0.6]} />
      <Interactif {...prise('ecran-effort', { hauteurNom: 2.75 })} position={[1.74, 0, -0.4]}><Moniteur dessiner={(c, w, h) => dessinerEpreuve(c, w, h, m, r)} cle={JSON.stringify([m.releves, m.v, m.alt])} l={1.62} h={1.86} pied={0.42} /></Interactif>
    </>
  );
}

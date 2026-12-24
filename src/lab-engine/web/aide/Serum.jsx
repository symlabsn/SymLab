'use client';
// Le sérum contre le tétanos : cheval donneur, préparation en quatre étapes, enfant blessé, loupe sur le sang, écran, tableau des quatre soins.
import { useRef } from 'react';
import * as THREE from 'three';
import { BLESSURE2, DUREE_SERUM, ETAPES_SERUM, FENETRE, LISTE_SOINS, SEUIL, SOINS, actif, passif, protege } from '@/lab-engine/models/aide/modele';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { geoAnticorps } from '../svt3d/anticorps';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Cheval } from '../svt3d/locomotion';
import { Bulle, globule } from '../svt3d/loupe';
import { Banc } from '../svt3d/objets';
import { FlaconMedical, Flottants, Seringue } from '../svt3d/soins';
import { TEINTE, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const jours = (fin) => { const n = Math.max(2, Math.round(fin * 2)); return Array.from({ length: n + 1 }, (_, i) => (fin * i) / n); };
/** Écran : anticorps reçus et fabriqués, seuil, blessures et période où la toxine agit. */
export function dessinerSerum(g, W, H, m) {
  const pts = jours(m.j); const X = (t) => W * 0.115 + (t / DUREE_SERUM) * W * 0.855; const a = m.soin === 'vaccin' || m.soin === 'deux'; const p = m.soin === 'serum' || m.soin === 'deux';
  dessinerGraphe(g, W, H, { axeX: { min: 0, max: DUREE_SERUM, pas: 10 }, axeY: { min: 0, max: 120, pas: 20 }, titreX: 'jours', titreY: 'anticorps (UA)', reperes: [{ y: SEUIL, texte: 'seuil' }], series: [...(p ? [{ couleur: TEINTE.passif, points: pts.map((t) => [t, passif(m.soin, t)]) }] : []), ...(a ? [{ couleur: '#6fb6ff', points: pts.map((t) => [t, actif(m.soin, t)]) }] : [])] });
  g.textBaseline = 'middle'; g.textAlign = 'center'; [[0, 'blessure 1'], [BLESSURE2, 'blessure 2']].forEach(([j, t]) => { g.fillStyle = 'rgba(255,110,80,.24)'; g.fillRect(X(j + FENETRE[0]), H * 0.11, X(FENETRE[1]) - X(FENETRE[0]), H * 0.76); g.fillStyle = '#ff8f73'; g.font = `800 ${H * 0.052}px ${POLICE}`; g.fillText(t, X(j + 6.5), H * 0.155); });
  g.textAlign = 'left'; g.font = `800 ${H * 0.055}px ${POLICE}`; if (p) { g.fillStyle = TEINTE.passif; g.fillText('reçus', X(17), H * 0.3); } if (a) { g.fillStyle = '#6fb6ff'; g.fillText('fabriqués', X(17), H * 0.38); }
}
const [LT, HT] = [1.72, 1.12];
export function dessinerSoins(g, W, H, m) {
  g.fillStyle = '#fbfdff'; g.fillRect(0, 0, W, H); g.fillStyle = '#33506f'; g.fillRect(0, 0, W, H * 0.17); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = `800 ${H * 0.085}px ${POLICE}`; g.fillText('Soin', W * 0.05, H * 0.09); g.textAlign = 'center'; g.font = `700 ${H * 0.07}px ${POLICE}`; g.fillText('blessure 1', W * 0.6, H * 0.09); g.fillText('blessure 2', W * 0.85, H * 0.09);
  LISTE_SOINS.forEach((s, i) => {
    const y = H * (0.285 + i * 0.2); const on = m.soin === s; g.fillStyle = on ? '#d9e7fb' : '#f1f5f9'; g.beginPath(); g.roundRect(W * 0.025, y - H * 0.088, W * 0.95, H * 0.176, 14); g.fill(); if (on) { g.strokeStyle = '#1553c1'; g.lineWidth = 7; g.stroke(); }
    g.fillStyle = '#10233f'; g.textAlign = 'left'; g.font = `800 ${H * 0.078}px ${POLICE}`; g.fillText(SOINS[s], W * 0.05, y, W * 0.4); [1, 2].forEach((b, k) => { const x = W * (k ? 0.85 : 0.6); const vu = m.soins.includes(s); const ok = protege(s, b); g.fillStyle = vu ? (ok ? '#1f9a4d' : '#c2341d') : '#dbe2ea'; g.beginPath(); g.roundRect(x - W * 0.105, y - H * 0.06, W * 0.21, H * 0.12, 12); g.fill(); g.fillStyle = vu ? '#fff' : '#53627a'; g.textAlign = 'center'; g.font = `800 ${H * 0.066}px ${POLICE}`; g.fillText(vu ? (ok ? 'protégé' : 'malade') : '?', x, y); });
  });
}
const BOIS = () => <meshStandardMaterial color="#8d6236" roughness={0.85} />;
function Enclos() {
  return <group position={[-1.1, 0, -2.75]}>{[-2.6, -1.3, 0, 1.3, 2.6].map((x) => <mesh key={x} position={[x, 0.62, 0]} castShadow><cylinderGeometry args={[0.055, 0.065, 1.24, 12]} /><BOIS /></mesh>)}{[0.45, 0.95].map((y) => <mesh key={y} position={[0, y, 0.05]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.04, 0.04, 5.4, 10]} /><BOIS /></mesh>)}</group>;
}
/** Poche de sang ou de sérum posée debout sur la table. */
const Bocal = ({ bas, haut, part = 1, ...props }) => (
  <group {...props}><mesh position={[0, 0.02 + 0.13 * part, 0]}><cylinderGeometry args={[0.088, 0.088, 0.26 * part, 28]} /><meshPhysicalMaterial color={bas} roughness={0.2} clearcoat={0.8} /></mesh>{haut && <mesh position={[0, 0.02 + 0.26 * part + 0.08, 0]}><cylinderGeometry args={[0.088, 0.088, 0.16, 28]} /><meshPhysicalMaterial color={haut} roughness={0.15} clearcoat={0.8} transparent opacity={0.9} /></mesh>}<mesh position={[0, 0.2, 0]} renderOrder={4} castShadow><cylinderGeometry args={[0.1, 0.1, 0.4, 32, 1, true]} /><meshPhysicalMaterial color="#e6f2f8" transparent opacity={0.3} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh><mesh position={[0, 0.42, 0]} castShadow><cylinderGeometry args={[0.104, 0.104, 0.05, 28]} /><meshStandardMaterial color="#e9eef2" roughness={0.5} /></mesh></group>
);
const TOXINE = (() => { let geo = null; return () => (geo ??= new THREE.OctahedronGeometry(1, 0)); })();
export function PosteSerum({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.4); const ser = useRef(); const main = useRef(); const pret = r.serumPret;
  const tex = useToile((c, w, h) => dessinerSoins(c, w, h, m), JSON.stringify([m.soin, m.soins]), 1000, Math.round((1000 * HT) / LT));
  useAnime(() => {
    const k = ['prep0', 'prep1'].includes(g.current.nom) && g.current.u < 1 ? plateau(g.current.u, 0.3, 0.75) : 0; ser.current.position.set(-1.5 + 0.6 * k, 0.72 + 0.6 * k, 0.86 - 1.96 * k); ser.current.rotation.set(0.9 * k, 0, Math.PI / 2 * (1 - k)); ser.current.visible = m.prep < 2;
    const q = g.current.nom === 'soin' && m.soin !== 'rien' && g.current.u < 1 ? plateau(g.current.u, 0.3, 0.75) : 0; main.current.visible = q > 0.02; main.current.position.set(-0.6 + 0.66 * q, 0.9 + 0.1 * q, 0.95 - 0.45 * q); main.current.rotation.set(0, 0, -0.9 * q);
  });
  const teinte = m.soin === 'vaccin' ? '#d8eef4' : TEINTE.passif; const mal = r.toxine > 0.25;
  const viser = (e) => { e.stopPropagation(); const i = Math.round((1 - e.uv.y - 0.285) / 0.2); if (LISTE_SOINS[i]) actions.soin(LISTE_SOINS[i]); };
  return (
    <>
      <Enclos /><Neem position={[4.2, 0, -8]} scale={1.2} /><Neem position={[-5.6, 0, -9]} scale={1.05} />
      <Interactif {...prise('cheval-serum', { nom: pret ? NOM_PRET : ETAPES_SERUM[m.prep], hauteurNom: 2.0, onSelect: actions.preparer })} position={[-1.85, 0, -1.6]} rotation={[0, -0.12, 0]}><Cheval /></Interactif>
      <Interactif {...prise('flacon-serum', { nom: pret ? NOM_PRET : ETAPES_SERUM[m.prep], hauteurNom: 1.25, onSelect: actions.preparer })}>
        <group position={[-1.14, 0, 0.85]}><mesh position={[0, 0.54, 0]} castShadow receiveShadow><boxGeometry args={[1.42, 0.05, 0.6]} /><meshStandardMaterial color="#e9eef2" roughness={0.5} /></mesh>{[[-0.64, -0.24], [0.64, -0.24], [-0.64, 0.24], [0.64, 0.24]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 0.26, z]} castShadow><cylinderGeometry args={[0.02, 0.02, 0.52, 12]} /><meshStandardMaterial color="#9fb0bf" metalness={0.6} roughness={0.35} /></mesh>)}
          <FlaconMedical texte="anatoxine" rotation={[0, 0.3, 0]} position={[-0.52, 0.565, 0.1]} h={0.4} r={0.13} liquide="#e7eee9" capsule="#7a4bb0" bande="#7a4bb0" />{m.prep >= 3 && <Bocal bas="#8d1115" haut={pret ? '#f0d27a' : null} part={pret ? 0.75 : 1.2} position={[-0.02, 0.565, 0]} />}{pret && <FlaconMedical texte="sérum" rotation={[0, 0.2, 0]} position={[0.42, 0.565, 0.08]} h={0.46} r={0.14} liquide="#efcf6c" capsule={TEINTE.passif} bande="#b57d00" />}
          <Ecriteau texte={pret ? 'Sérum prêt' : `Étape ${m.prep + 1} sur 4`} sous={pret ? 'à garder au froid' : ETAPES_SERUM[m.prep]} fond={pret ? '#e1f1df' : '#fff3cf'} l={1.36} h={0.34} position={[0, 0.14, 0.32]} /></group>
        <group ref={ser}><Seringue plein={0.8} couleur="#e7eee9" scale={0.62} /></group>
      </Interactif>
      <group ref={main}><Seringue plein={0.8} couleur={teinte} scale={0.6} /></group>
      <Interactif nom="Malick, blessé au pied" halo={false} hauteurNom={1.25} onSelect={actions.suivre} position={[0.16, 0, 0.3]}>
        <group rotation={[0, -Math.PI / 2 + 0.3, 0]}><Habitant qui="enfant" allure={4} teint={2} pose={mal ? 'las' : 'assis'} detail="proche" phase={3} /></group><Banc longueur={0.95} position={[0, -0.13, -0.05]} />
        <group position={[0.42, 0.03, 0.52]} rotation={[0, 0.5, 0]}><mesh castShadow receiveShadow><boxGeometry args={[0.46, 0.05, 0.13]} /><BOIS /></mesh><mesh position={[0.08, 0.1, 0]} castShadow><cylinderGeometry args={[0.008, 0.004, 0.16, 10]} /><meshStandardMaterial color="#8a4a26" roughness={0.9} /></mesh></group>
      </Interactif>
      <Bulle rayon={0.68} fond="#f3dc9d" position={[-0.02, 2.56, -0.75]}>
        <Flottants geo={globule()} nombre={9} max={9} taille={0.13} couleur="#cf2f28" graine={5} z={-0.12} /><Flottants geo={TOXINE()} nombre={Math.round(18 * r.toxine)} max={18} taille={0.055} couleur={TEINTE.toxine} graine={33} z={0.2} vitesse={1.6} />
        <Flottants geo={geoAnticorps('X', '#c98a00', '#f3cf62')} nombre={Math.round(26 * Math.min(1, r.passif / 100) ** 0.7)} max={26} taille={0.105} graine={21} z={0.12} /><Flottants geo={geoAnticorps('X', '#2f7fd8', '#8cc4f7')} nombre={Math.round(24 * Math.min(1, r.actif / 90) ** 0.7)} max={24} taille={0.105} graine={27} z={0.16} />
      </Bulle>
      <Ecriteau texte={`jour ${fr(m.j, 0)}`} sous={mal ? 'toxine active : danger' : m.j === 0 ? `soin : ${SOINS[m.soin]}` : r.somme >= SEUIL ? 'toxine neutralisée' : 'peu d’anticorps'} fond={mal ? '#f7d5cf' : r.somme >= SEUIL ? '#e1f1df' : '#fdf6e3'} l={1.12} h={0.42} position={[-0.02, 1.36, -0.6]} />
      <Interactif nom="Écran des anticorps" halo={false} hauteurNom={3.4} onSelect={() => actions.voir('ecran-anticorps')} position={[1.76, 0, -0.75]}><Moniteur dessiner={(c, w, h) => dessinerSerum(c, w, h, m)} cle={JSON.stringify([m.soin, Math.round(m.j * 2)])} l={2.0} h={1.5} pied={1.78} /></Interactif>
      <Interactif nom="Choisir un soin" halo={false} hauteurNom={0.85} onSelect={() => {}} position={[1.86, 0.98, 0.2]} rotation={[-0.16, -0.12, 0]}><mesh castShadow position={[0, 0, -0.03]}><boxGeometry args={[LT + 0.08, HT + 0.08, 0.05]} /><meshStandardMaterial color="#33506f" roughness={0.6} /></mesh><mesh onClick={viser}><planeGeometry args={[LT, HT]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>
    </>
  );
}
const NOM_PRET = 'Sérum de cheval : prêt';

'use client';
// Journée de vaccination devant un poste de santé : infirmier, enfant, glacière, carnet à remplir, écran des anticorps, loupe sur le sang.
import { useRef } from 'react';
import { DUREE_VACCIN, SEUIL, tauxContact } from '@/lab-engine/models/aide/modele';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { geoAnticorps } from '../svt3d/anticorps';
import { noyau } from '../svt3d/cellules-sang';
import { Habitant } from '../svt3d/habitants';
import { Bulle, globule } from '../svt3d/loupe';
import { Banc } from '../svt3d/objets';
import { FlaconMedical, Flottants, Glaciere, Seringue, geoVirus } from '../svt3d/soins';
import { PosteSante } from '../svt3d/village';
import { Baobab, Neem } from '../svt3d/flore';
import { TEINTE, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const pas = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
/** Écran : anticorps de l'enfant, jumeau non vacciné après l'arrivée du microbe, seuil, doses. */
export function dessinerVaccin(g, W, H, m) {
  const fin = m.t; const l = [...pas(0, fin, Math.max(2, Math.round(fin * 5))), ...m.doses.flatMap((d) => [d + 0.02, d + 0.3, d + 0.6]).filter((x) => x <= fin)].sort((a, b) => a - b);
  const Y = (y) => Math.min(200, y); const c = m.contact;
  dessinerGraphe(g, W, H, { axeX: { min: 0, max: DUREE_VACCIN, pas: 6 }, axeY: { min: 0, max: 200, pas: 40 }, titreX: 'mois', titreY: 'anticorps (UA)', reperes: [{ y: SEUIL, texte: 'seuil de protection' }], series: [...(c !== null && m.doses.length ? [{ couleur: TEINTE.temoin, l: 4, points: pas(c, Math.max(c, fin), 60).map((t) => [t, tauxContact([], c, t)]) }] : []), { couleur: '#6fb6ff', points: l.map((t) => [t, Y(tauxContact(m.doses, c, t))]) }] });
  const X = (t) => W * 0.115 + (t / DUREE_VACCIN) * (W - W * 0.145); g.textBaseline = 'middle'; g.textAlign = 'center';
  m.doses.forEach((d, i) => { g.fillStyle = '#39c07a'; g.beginPath(); g.moveTo(X(d), H * 0.86); g.lineTo(X(d) - W * 0.014, H * 0.8); g.lineTo(X(d) + W * 0.014, H * 0.8); g.fill(); g.font = `800 ${H * 0.055}px ${POLICE}`; g.fillText(`${i + 1}`, X(d), H * 0.765); });
  if (c !== null) { g.strokeStyle = '#ff7a5c'; g.setLineDash([10, 8]); g.lineWidth = 3; g.beginPath(); g.moveTo(X(c), H * 0.12); g.lineTo(X(c), H * 0.87); g.stroke(); g.setLineDash([]); g.fillStyle = '#ff7a5c'; g.textAlign = c > 40 ? 'right' : 'left'; g.font = `800 ${H * 0.055}px ${POLICE}`; g.fillText('microbe', X(c) + (c > 40 ? -1 : 1) * W * 0.012, H * 0.155); }
}
const [LK, HK] = [1.72, 1.12];
export function dessinerCarnet(g, W, H, m) {
  g.fillStyle = '#fffdf4'; g.fillRect(0, 0, W, H); g.fillStyle = '#2f8f5a'; g.fillRect(0, 0, W, H * 0.17); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = `800 ${H * 0.095}px ${POLICE}`; g.fillText('Carnet de vaccination', W * 0.04, H * 0.09);
  for (let i = 0; i < 3; i++) { const y = H * (0.31 + i * 0.235); const d = m.doses[i]; const ici = m.doses.length === i && m.contact === null; g.fillStyle = d !== undefined ? '#dff3e5' : ici ? '#fff3cf' : '#f1f0e8'; g.beginPath(); g.roundRect(W * 0.04, y - H * 0.1, W * 0.92, H * 0.2, 14); g.fill(); g.strokeStyle = ici ? '#e0a100' : '#c9d3c4'; g.lineWidth = ici ? 7 : 3; g.stroke(); g.fillStyle = '#10233f'; g.textAlign = 'left'; g.font = `800 ${H * 0.085}px ${POLICE}`; g.fillText(['1re dose', '2e dose', 'rappel'][i], W * 0.08, y); g.textAlign = 'right'; g.font = `700 ${H * 0.082}px ${POLICE}`; g.fillText(d !== undefined ? `mois ${fr(d, 1)}` : ici ? 'à faire' : '…', W * 0.92, y); }
}
export function PosteVaccin({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.6); const ser = useRef(); const plein = useRef(1);
  const tex = useToile((c, w, h) => dessinerCarnet(c, w, h, m), JSON.stringify([m.doses, m.contact]), 900, Math.round((900 * HK) / LK));
  useAnime(() => { const on = g.current.nom === 'vacciner' && g.current.u < 1; const k = on ? plateau(g.current.u, 0.3, 0.75) : 0; plein.current = on ? 1 - Math.min(1, Math.max(0, (g.current.u - 0.36) / 0.3)) : 1; ser.current.position.set(0.72 + (-0.36 - 0.72) * k, 0.79 + (0.92 - 0.79) * k + 0.4 * Math.sin(Math.PI * k), 0.62 + (0.36 - 0.62) * k); ser.current.rotation.set(0, 0, Math.PI / 2 - (Math.PI / 2 + 0.95) * k); });
  const microbes = m.contact === null ? 0 : Math.max(0, Math.round(16 * (1 - Math.min(1, (m.t - m.contact) / (0.15 + r.jours * 0.12))) * (r.jours ? 1 : 0.4)));
  return (
    <>
      <PosteSante ouvert position={[-1.6, 0, -4.6]} /><Baobab graine={4} position={[5.6, 0, -13]} scale={1.1} /><Neem position={[5.4, 0, -8.5]} scale={1.1} />
      <group position={[-1.62, 0, -0.35]} rotation={[0, -0.35, 0]}><Habitant qui="homme" allure={0} teint={1} pose="montrer" detail="proche" taille={0.98} phase={2} /></group>
      <Interactif nom={m.contact === null ? 'Faire une dose de vaccin' : 'L’enfant suivi'} halo={false} hauteurNom={1.25} onSelect={actions.vacciner} position={[-0.62, 0, 0.15]}><group rotation={[0, -Math.PI / 2 + 0.25, 0]}><Habitant qui="enfant" allure={2} teint={3} pose={r.jours && m.contact !== null && m.t - m.contact < 1 ? 'las' : 'assis'} detail="proche" phase={1} /></group><Banc longueur={1.0} position={[0, -0.13, -0.05]} /></Interactif>
      <Interactif {...prise('glaciere-vaccins', { nom: 'Faire une dose de vaccin', hauteurNom: 1.35, onSelect: actions.vacciner })}>
        <group position={[0.5, 0, 0.35]}><mesh position={[0, 0.54, 0]} castShadow receiveShadow><boxGeometry args={[1.0, 0.05, 0.78]} /><meshStandardMaterial color="#e9eef2" roughness={0.5} /></mesh>{[[-0.44, -0.32], [0.44, -0.32], [-0.44, 0.32], [0.44, 0.32]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 0.26, z]} castShadow><cylinderGeometry args={[0.02, 0.02, 0.52, 12]} /><meshStandardMaterial color="#9fb0bf" metalness={0.6} roughness={0.35} /></mesh>)}
          <Glaciere position={[-0.02, 0.565, -0.08]} scale={0.92}><FlaconMedical texte="vaccin" position={[-0.07, 0, 0.03]} h={0.3} r={0.055} /><FlaconMedical texte="vaccin" position={[0.07, 0, 0.03]} h={0.3} r={0.055} /></Glaciere><FlaconMedical texte="vaccin" position={[-0.38, 0.565, 0.28]} h={0.26} r={0.07} /></group>
        <group ref={ser}><Seringue plein={plein} couleur="#d8eef4" scale={0.62} /></group>
      </Interactif>
      <Bulle rayon={0.68} fond="#f3dc9d" position={[-0.12, 2.56, -0.75]}>
        <Flottants geo={globule()} nombre={9} max={9} taille={0.13} couleur="#cf2f28" graine={5} z={-0.12} /><Flottants geo={noyau('lymphocyte')} nombre={2 + 2 * r.memoires} max={8} taille={0.2} couleur="#6a37a8" graine={12} z={0} vitesse={0.6} R={0.72} />
        <Flottants geo={geoAnticorps('X', '#2f7fd8', '#8cc4f7')} nombre={Math.round(34 * Math.min(1, r.taux / 130) ** 0.7)} max={34} taille={0.105} graine={21} z={0.14} /><Flottants geo={geoVirus()} nombre={microbes} max={16} taille={0.075} couleur="#c2560c" graine={31} z={0.2} vitesse={1.6} />
      </Bulle>
      <Ecriteau texte={`mois ${fr(m.t, 0)}`} sous={`${fr(r.taux, 0)} UA${m.contact === null ? '' : `, malade ${r.jours} j`}`} fond={r.taux >= SEUIL ? '#e1f1df' : '#f7e2d5'} l={1.05} h={0.42} position={[-0.12, 1.36, -0.6]} />
      <Interactif {...prise('ecran-anticorps', { hauteurNom: 3.4 })} position={[1.74, 0, -0.75]}><Moniteur dessiner={(c, w, h) => dessinerVaccin(c, w, h, m)} cle={JSON.stringify([m.doses, m.contact, Math.round(m.t * 5)])} l={2.05} h={1.5} pied={1.78} /></Interactif>
      <Interactif {...prise('carnet-vaccins', { hauteurNom: 0.85 })} position={[1.86, 0.98, 0.2]} rotation={[-0.16, -0.12, 0]}><mesh castShadow position={[0, 0, -0.03]}><boxGeometry args={[LK + 0.08, HK + 0.08, 0.05]} /><meshStandardMaterial color="#1f6b42" roughness={0.6} /></mesh><mesh><planeGeometry args={[LK, HK]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>
    </>
  );
}

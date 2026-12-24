'use client';
// Suivi d'une personne pendant douze ans : salle de consultation, loupe sur le sang, écran à trois courbes, boîte de traitement.
import { DUREE, INDETECTABLE, PHASES, SEUIL_SIDA, etat, traite } from '@/lab-engine/models/vih/modele';
import { fr } from '@/lab-engine/core/atelier';
import { quand } from '@/lab-engine/models/vih/moteur';
import { Chambre } from '../groupes/Transfusion';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { geoAnticorps } from '../svt3d/anticorps';
import { noyau } from '../svt3d/cellules-sang';
import { Habitant } from '../svt3d/habitants';
import { Bulle, globule } from '../svt3d/loupe';
import { Flottants } from '../svt3d/soins';
import { geoVih } from '../svt3d/vih';
import { TEINTE, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
export const log = (V) => (V >= 1 ? Math.log10(V) : 0);
/** Écran : T4 par mm³ (axe de gauche), virus par mL en puissances de dix (axe de droite), anticorps en part du maximum. */
export function dessinerSuivi(g, W, H, m) {
  const n = Math.max(2, Math.round(m.t * 24)); const pts = Array.from({ length: n + 1 }, (_, i) => (m.t * i) / n); const e = pts.map((t) => etat(m.debut, m.arret, t)); const X = (t) => W * 0.115 + (t / DUREE) * W * 0.855; const YY = (y) => H * 0.87 - (y / 1200) * H * 0.76;
  dessinerGraphe(g, W, H, { axeX: { min: 0, max: DUREE, pas: 2 }, axeY: { min: 0, max: 1200, pas: 200, dire: (y) => fr(y, 0) }, titreX: 'années', titreY: '', reperes: [{ y: SEUIL_SIDA, texte: '' }], series: [{ couleur: TEINTE.anticorps, l: 4, points: pts.map((t, i) => [t, e[i].A * 10]) }, { couleur: TEINTE.virus, points: pts.map((t, i) => [t, log(e[i].V) * 160]) }, { couleur: TEINTE.T4, points: pts.map((t, i) => [t, e[i].T]) }] });
  g.textBaseline = 'middle'; g.font = `800 ${H * 0.05}px ${POLICE}`; g.textAlign = 'left'; [['T4 (par mm³)', TEINTE.T4, 0.02], ['virus (par mL)', TEINTE.virus, 0.33], ['anticorps (%)', TEINTE.anticorps, 0.62]].forEach(([t, c, x]) => { g.fillStyle = c; g.fillText(t, W * x, H * 0.055); });
  g.fillStyle = TEINTE.virus; g.textAlign = 'right'; g.font = `700 ${H * 0.046}px ${POLICE}`; [2, 4, 6].forEach((k) => g.fillText({ 2: '10²', 4: '10⁴', 6: '10⁶' }[k], W * 0.965, YY(k * 160) - H * 0.025)); g.fillStyle = '#f5b942'; g.textAlign = 'left'; g.fillText('200 T4', W * 0.13, YY(SEUIL_SIDA) + H * 0.032);
  if (m.debut !== null) { const [a, b] = [X(m.debut), X(m.arret ?? Math.max(m.t, m.debut))]; g.fillStyle = 'rgba(95,208,140,.9)'; g.fillRect(a, H * 0.835, Math.max(4, b - a), H * 0.035); g.strokeStyle = '#5fd08c'; g.setLineDash([8, 7]); g.lineWidth = 3; g.beginPath(); g.moveTo(a, H * 0.12); g.lineTo(a, H * 0.87); g.stroke(); g.setLineDash([]); g.font = `800 ${H * 0.046}px ${POLICE}`; g.textAlign = m.debut > 8 ? 'right' : 'left'; g.fillText('traitement', a + (m.debut > 8 ? -1 : 1) * W * 0.012, H * 0.145); }
}
function BoiteTraitement({ on }) {
  const tex = useToile((g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f8f52'; g.fillRect(0, 0, w, h * 0.3); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.17}px ${POLICE}`; g.fillText('Traitement VIH', w / 2, h * 0.16, w * 0.46); g.fillStyle = '#10233f'; g.font = `700 ${h * 0.15}px ${POLICE}`; g.fillText('1 comprimé', w / 2, h * 0.5, w * 0.42); g.fillText('chaque jour', w / 2, h * 0.7, w * 0.42); g.fillStyle = '#1f8f52'; g.fillRect(0, h * 0.88, w, h * 0.12); }, 'boite-arv', 900, 380);
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.27, 0.27, 0.6, 44]} /><meshPhysicalMaterial color="#f7fafc" roughness={0.4} clearcoat={0.5} /></mesh><mesh position={[0, 0.3, 0]} rotation={[0, Math.PI, 0]}><cylinderGeometry args={[0.273, 0.273, 0.44, 44, 1, true, Math.PI * 0.28, Math.PI * 1.44]} /><meshStandardMaterial map={tex} roughness={0.6} side={2} /></mesh>
      <group position={on ? [0.4, 0.24, 0.06] : [0, 0.67, 0]} rotation={[0, 0, on ? -1.1 : 0]}><mesh castShadow><cylinderGeometry args={[0.24, 0.25, 0.13, 44]} /><meshStandardMaterial color="#1f8f52" roughness={0.5} /></mesh></group>
      {on && [[-0.42, 0.045, 0.2, 0.4], [-0.52, 0.045, 0.02, 1.3]].map(([x, y, z, a]) => <mesh key={x} position={[x, y, z]} rotation={[Math.PI / 2, 0, a]} castShadow><capsuleGeometry args={[0.045, 0.1, 8, 20]} /><meshPhysicalMaterial color="#3d7de0" roughness={0.25} clearcoat={1} /></mesh>)}
    </group>
  );
}
export function PosteEvolution({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const on = traite(m.t, m.debut, m.arret); const sida = r.phase === 'sida' && m.t > 0; const nT = Math.max(0, Math.round((11 * r.T) / 1000)); const nV = r.V < INDETECTABLE ? 0 : Math.round(6 + 34 * Math.max(0, Math.min(1, (log(r.V) - 2) / 4.2)));
  return (
    <>
      <Chambre />
      <group position={[-1.58, 0, 0.45]} scale={1.2}><Chaise /><group position={[0, 0.06, 0.1]} rotation={[0, -Math.PI / 2 + 0.42, 0]}><Habitant qui="homme" allure={3} teint={1} pose={sida ? 'las' : 'assis'} detail="proche" phase={1} /></group></group>
      <group position={[-0.5, 0, 0]} rotation={[0, Math.PI + 0.35, 0]} scale={1.2}><Habitant qui="femme" allure={2} teint={2} pose="debout" detail="proche" manches phase={3} /></group>
      <Bulle rayon={0.7} fond="#f3dc9d" position={[-1.28, 2.72, -0.75]}>
        <Flottants geo={globule()} nombre={8} max={8} taille={0.13} couleur="#cf2f28" graine={5} z={-0.14} /><Flottants geo={noyau('lymphocyte')} nombre={nT} max={11} taille={0.135} couleur="#4d6fd6" graine={12} z={-0.02} vitesse={0.6} R={0.78} />
        <Flottants geo={geoVih()} nombre={nV} max={40} taille={0.052} graine={31} z={0.17} vitesse={1.3} /><Flottants geo={geoAnticorps('Y', '#1f8f52', '#8fdcae')} nombre={Math.round((16 * r.A) / 100)} max={16} taille={0.075} graine={21} z={0.1} />
      </Bulle>
      <Ecriteau texte={m.t ? quand(m.t) : 'début'} sous={m.t === 0 ? 'jour de la contamination' : on ? (r.V < INDETECTABLE ? 'virus indétectable' : 'traitement commencé') : PHASES[r.phase]} fond={m.t === 0 ? '#fdf6e3' : sida ? '#f7d5cf' : on ? '#e1f1df' : '#fdf0c8'} l={1.3} h={0.42} position={[0.42, 2.6, -0.7]} />
      <Interactif {...prise('ecran-suivi', { hauteurNom: 3.5 })} position={[1.68, 0, -0.55]}><Moniteur dessiner={(c, w, h) => dessinerSuivi(c, w, h, m)} cle={JSON.stringify([m.debut, m.arret, Math.round(m.t * 12)])} l={2.12} h={1.5} pied={0.86} /></Interactif>
      <Interactif {...prise('boite-traitement', { nom: m.debut === null ? 'Commencer le traitement' : 'Traitement antirétroviral', hauteurNom: 0.95, onSelect: m.debut === null ? actions.commencer : () => actions.voir('boite-traitement') })} position={[0.3, 0, 0.85]}><mesh position={[0, 0.5, 0]} castShadow receiveShadow><cylinderGeometry args={[0.56, 0.56, 0.05, 44]} /><meshStandardMaterial color="#e9eef2" roughness={0.5} /></mesh><mesh position={[0, 0.25, 0]} castShadow><cylinderGeometry args={[0.05, 0.05, 0.48, 18]} /><meshStandardMaterial color="#9fb0bf" metalness={0.6} roughness={0.35} /></mesh><mesh position={[0, 0.02, 0]} castShadow><cylinderGeometry args={[0.32, 0.36, 0.04, 36]} /><meshStandardMaterial color="#9fb0bf" metalness={0.6} roughness={0.35} /></mesh><group position={[0, 0.525, 0]}><BoiteTraitement on={on} /></group></Interactif>
    </>
  );
}
export function Chaise() {
  const bois = <meshStandardMaterial color="#3f93a8" roughness={0.5} />; const fer = <meshStandardMaterial color="#aeb9c4" metalness={0.7} roughness={0.3} />;
  return <group rotation={[0, 0.42, 0]}><mesh position={[0, 0.42, 0]} castShadow receiveShadow><boxGeometry args={[0.5, 0.05, 0.46]} />{bois}</mesh><mesh position={[0, 0.78, -0.24]} rotation={[-0.1, 0, 0]} castShadow><boxGeometry args={[0.48, 0.4, 0.035]} />{bois}</mesh>{[[-0.21, 0.19], [0.21, 0.19], [-0.21, -0.2], [0.21, -0.2]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, z < 0 ? 0.4 : 0.21, z]} castShadow><cylinderGeometry args={[0.016, 0.016, z < 0 ? 0.8 : 0.42, 12]} />{fer}</mesh>)}</group>;
}

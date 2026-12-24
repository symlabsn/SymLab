'use client';
// Traitement antibiotique jour par jour : malade au lit, loupe sur les microbes, courbe, pilulier à sept cases, thermomètre.
import { useRef } from 'react';
import { DUREE_CURE, etat, temperature, total } from '@/lab-engine/models/aide/modele';
import { fr } from '@/lab-engine/core/atelier';
import { foule } from '@/lab-engine/models/aide/moteur';
import { useAnime } from '../figures/Objets3D';
import { Chambre, Lit } from '../groupes/Transfusion';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { Bulle, globule } from '../svt3d/loupe';
import { Flottants, geoChaine, geoVirus } from '../svt3d/soins';
import { TEINTE, dessines, prises } from './noms';

const POLICE = 'system-ui, sans-serif'; const EXPO = { 0: '1', 2: '100', 4: '10⁴', 6: '10⁶', 8: '10⁸' };
const log = (n) => (n >= 1 ? Math.log10(n) : 0);
/** Écran : microbes par millilitre, une graduation toutes les deux puissances de dix ; jours de prise en vert. */
export function dessinerCure(g, W, H, m) {
  const n = Math.max(2, Math.round(m.d * 5)); const l = Array.from({ length: n + 1 }, (_, i) => (m.d * i) / n).map((t) => [t, etat(m.germe, m.prises, t)]); const X = (t) => W * 0.115 + (t / DUREE_CURE) * W * 0.855; const v = m.germe === 'virus';
  dessinerGraphe(g, W, H, { axeX: { min: 0, max: DUREE_CURE, pas: 2 }, axeY: { min: 0, max: 8, pas: 2, dire: (y) => EXPO[y] }, titreX: 'jours', titreY: `${v ? 'virus' : 'bactéries'} par mL`, series: v ? [{ couleur: '#ff8aa6', points: l.map(([t, e]) => [t, log(e.V)]) }] : [{ couleur: '#c79bff', points: l.map(([t, e]) => [t, log(total(e))]) }, { couleur: '#ff9a55', l: 4, points: l.map(([t, e]) => [t, log(e.R)]) }] });
  m.prises.forEach((p, i) => { g.fillStyle = p ? 'rgba(57,192,122,.85)' : 'rgba(150,165,185,.28)'; g.fillRect(X(i) + 2, H * 0.835, X(1) - X(0) - 4, H * 0.035); }); g.textBaseline = 'middle'; g.textAlign = 'right'; g.font = `800 ${H * 0.055}px ${POLICE}`; if (!v) { g.fillStyle = '#c79bff'; g.fillText('toutes', W * 0.68, H * 0.055); g.fillStyle = '#ff9a55'; g.fillText('peu sensibles', W * 0.965, H * 0.055); }
}
/** Pilulier : sept cases ; toucher une case ajoute ou retire la prise du jour. */
function Pilulier({ m, actions }) {
  return (
    <group>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow><boxGeometry args={[1.96, 0.12, 0.5]} /><meshStandardMaterial color="#2f76c8" roughness={0.45} /></mesh>
      {m.prises.map((p, i) => <Case key={i} i={i} pris={p} avale={p && m.d > i + 0.02} jour={Math.floor(m.d) === i && m.d > 0} actions={actions} />)}
    </group>
  );
}
function Case({ i, pris, avale, jour, actions }) {
  const ref = useRef(); const etiq = useToile((g, w, h) => { g.fillStyle = pris ? '#1f8f52' : '#8b98a9'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.72}px ${POLICE}`; g.fillText(`J${i + 1}`, w / 2, h * 0.55); }, `case${i}${pris}`, 150, 100);
  useAnime((t, dt) => { const o = ref.current; o.userData.k = (o.userData.k ?? 0) + ((avale ? 1 : 0) - (o.userData.k ?? 0)) * Math.min(1, dt * 5); o.position.y = 0.17 + 0.55 * o.userData.k; o.scale.setScalar(Math.max(0.001, 1 - o.userData.k)); });
  return (
    <Interactif nom={pris ? `Jour ${i + 1} : retirer la prise` : `Jour ${i + 1} : ajouter la prise`} halo={false} hauteurNom={0.6} onSelect={() => actions.prise(i)} position={[-0.84 + i * 0.28, 0, 0]}>
      <mesh position={[0, 0.125, 0]} receiveShadow><boxGeometry args={[0.24, 0.02, 0.4]} /><meshStandardMaterial color={jour ? '#ffe08a' : '#eef4fa'} roughness={0.6} /></mesh><mesh position={[0, 0.2, 0]} renderOrder={5}><boxGeometry args={[0.25, 0.16, 0.42]} /><meshPhysicalMaterial color="#dcebf6" transparent opacity={0.22} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh>
      <group ref={ref}>{pris && [['#d6392b', -0.042], ['#f6f1e4', 0.042]].map(([c, z]) => <mesh key={c} position={[0, 0.0, z]} rotation={[Math.PI / 2, 0, 0]} castShadow><capsuleGeometry args={[0.048, 0.09, 8, 18]} /><meshPhysicalMaterial color={c} roughness={0.25} clearcoat={1} /></mesh>)}</group>
      <mesh position={[0, 0.06, 0.252]}><planeGeometry args={[0.2, 0.1]} /><meshBasicMaterial map={etiq} toneMapped={false} /></mesh>
    </Interactif>
  );
}
function Thermometre({ T }) {
  const tex = useToile((g, w, h) => { g.fillStyle = T >= 38 ? '#ffd9cf' : '#d9f2dd'; g.fillRect(0, 0, w, h); g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.68}px ${POLICE}`; g.fillText(`${fr(T, 1)} °C`, w / 2, h * 0.54, w * 0.94); }, `thermo${fr(T, 1)}`, 420, 150);
  return (
    <group rotation={[0, 0, 0.0]}><mesh rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.17, 0.72, 10, 28]} /><meshPhysicalMaterial color="#f4f7fa" roughness={0.35} clearcoat={0.7} /></mesh><mesh position={[0.02, 0, 0.172]}><planeGeometry args={[0.66, 0.235]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh><mesh position={[-0.68, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.045, 0.1, 0.34, 22]} /><meshStandardMaterial color="#2f76c8" roughness={0.5} /></mesh><mesh position={[-0.9, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.035, 0.12, 8, 18]} /><meshStandardMaterial color="#d6dde4" metalness={0.8} roughness={0.25} /></mesh></group>
  );
}
export function PosteTraitement({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const v = m.germe === 'virus'; const { S, R, V } = r.e;
  return (
    <>
      <Chambre />
      <Interactif nom="Le malade" halo={false} hauteurNom={1.3} onSelect={actions.suivre} position={[-0.82, 0, 0.15]}><Lit nom={v ? 'Rhume (virus)' : 'Angine (bactérie)'} sous={m.d === 0 ? 'avant le traitement' : r.n === 0 ? 'guéri' : r.T >= 37.8 ? 'fièvre' : 'plus de fièvre'} allure={1} /></Interactif>
      <Bulle rayon={0.84} fond={v ? '#f7e3d2' : '#f3dfae'} position={[-1.18, 2.38, -0.7]}>
        <Flottants geo={globule()} nombre={7} max={7} taille={0.15} couleur="#cf2f28" graine={5} z={-0.14} />
        {v ? <Flottants key="v" geo={geoVirus()} nombre={dessines(V, 34)} max={34} taille={0.07} couleur={TEINTE.virus} graine={31} z={0.14} vitesse={1.4} /> : <><Flottants key="s" geo={geoChaine()} nombre={dessines(S)} max={40} taille={0.1} couleur={TEINTE.S} graine={13} z={0.1} /><Flottants key="r" geo={geoChaine()} nombre={dessines(R)} max={40} taille={0.1} couleur={TEINTE.R} graine={29} z={0.18} /></>}
      </Bulle>
      <Ecriteau texte={r.n === 0 ? 'aucun microbe' : `${foule(r.n)} par mL`} sous={v ? 'virus du rhume' : S < 1 && R >= 1 ? 'il reste les moins sensibles' : r.n === 0 ? 'guéri' : 'bactéries dans la gorge'} fond={r.n === 0 ? '#e1f1df' : r.T >= 37.8 ? '#f7d5cf' : '#fdf6e3'} l={1.3} h={0.38} position={[-1.18, 1.24, -0.62]} />
      <Interactif {...prise('thermometre-malade', { hauteurNom: 0.5 })} position={[0.24, 1.32, -0.15]}><Thermometre T={temperature(r.n)} /></Interactif><mesh position={[0.24, 0.6, -0.3]} castShadow><cylinderGeometry args={[0.03, 0.03, 1.2, 14]} /><meshStandardMaterial color="#c3cbd4" metalness={0.8} roughness={0.25} /></mesh>
      <Interactif nom="Écran des microbes" halo={false} hauteurNom={3.4} onSelect={actions.suivre} position={[1.62, 0, -0.85]}><Moniteur dessiner={(c, w, h) => dessinerCure(c, w, h, m)} cle={JSON.stringify([m.germe, m.prises, Math.round(m.d * 5)])} l={2.25} h={1.6} pied={1.55} /></Interactif>
      <Interactif {...prise('pilulier-semaine', { nom: undefined })} position={[1.52, 0, 0.55]}><mesh position={[0, 0.27, 0]} castShadow receiveShadow><boxGeometry args={[2.0, 0.06, 0.6]} /><meshStandardMaterial color="#e9eef2" roughness={0.5} /></mesh>{[-0.95, 0.95].map((x) => <mesh key={x} position={[x, 0.13, 0]} castShadow><boxGeometry args={[0.06, 0.26, 0.5]} /><meshStandardMaterial color="#9fb0bf" metalness={0.5} roughness={0.4} /></mesh>)}<group position={[0, 0.5, 0.02]} rotation={[0.72, 0, 0]}><Pilulier m={m} actions={actions} /></group></Interactif>
    </>
  );
}

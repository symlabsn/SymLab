'use client';
// Rôle de la moelle rouge et du thymus : souris, loupe sur l'os, loupe sur le sang, trois traitements, écran de suivi.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { DUREE_GREFFE, moelleVive, sang } from '@/lab-engine/models/defense/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { Flacon, inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Cage } from '../svt3d/cage';
import { matHematie, noyau } from '../svt3d/cellules-sang';
import { boyau } from '../svt3d/corps';
import { Bulle, globule } from '../svt3d/loupe';
import { Souris } from '../svt3d/savane';
import { prises } from './noms';

const POLICE = 'system-ui, sans-serif';
export const SERIES = [['phagocytes', '#c99bff', 'phagocytes'], ['B', '#6fb6ff', 'lymphocytes B'], ['T', '#ff9a4d', 'lymphocytes T']];
export function dessinerSuivi(g, W, H, m) {
  const jours = []; for (let j = 0; j < m.j; j += 0.5) jours.push(j); jours.push(m.j); const v = jours.map((j) => [j, sang(m.lot, j)]);
  dessinerGraphe(g, W, H, { axeX: { min: 0, max: DUREE_GREFFE, pas: 10 }, axeY: { min: 0, max: 120, pas: 20 }, titreX: 'jours', titreY: '% du normal', series: SERIES.map(([k, couleur], i) => ({ couleur, l: 11 - i * 3, points: v.map(([j, s]) => [j, s[k]]) })) });
  g.textBaseline = 'middle'; g.textAlign = 'right'; g.font = `800 ${H * 0.056}px ${POLICE}`; let x = W * 0.97; for (const [, c, t] of [...SERIES].reverse()) { g.fillStyle = c; const s = t.replace('lymphocytes ', ''); g.fillText(s, x, H * 0.052); x -= g.measureText(s).width + W * 0.045; }
}
const BILLE = new THREE.SphereGeometry(1, 20, 14);
const NB = 26;
/** Dans l'os : travées et cellules de la moelle rouge ; leur nombre suit la part de cellules vivantes. */
function Moelle({ m }) {
  const travees = useMemo(() => [[[-1, 0.55, 0], [-0.4, 0.42, 0], [0.1, 0.62, 0], [1, 0.4, 0]], [[-1, -0.35, 0], [-0.5, -0.5, 0], [0.2, -0.32, 0], [1, -0.55, 0]], [[-0.45, 0.45, 0], [-0.3, 0, 0], [-0.42, -0.48, 0]], [[0.42, 0.55, 0], [0.5, 0.05, 0], [0.32, -0.36, 0]], [[-0.3, 0, 0], [0.1, 0.12, 0], [0.5, 0.05, 0]]].map((p) => boyau(p.map(([x, y]) => [x * 0.96, y, -0.18]), (u) => 0.055 + 0.03 * Math.abs(Math.cos(u * 6)), 40, 10)), []);
  const l = useMemo(() => { const r = alea(31); return Array.from({ length: NB }, (_, i) => { const a = i * 2.39996; const R = 0.88 * Math.sqrt((i + 0.5) / NB); return [Math.cos(a) * R, Math.sin(a) * R, r(), r()]; }); }, []);
  const corps = useRef(); const nu = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const v = useRef(moelleVive(m.lot, m.j)); const but = useRef(0); but.current = moelleVive(m.lot, m.j); const c = useMemo(() => new THREE.Color(), []);
  useAnime((t, dt) => {
    v.current += (but.current - v.current) * Math.min(1, dt * 5);
    for (let i = 0; i < NB; i++) { const [x, y, a, b] = l[i]; const k = Math.min(1, Math.max(0, v.current * NB - i)); const e = (0.105 + 0.045 * a) * k; o.position.set(x + 0.015 * Math.sin(t + b * 9), y + 0.015 * Math.cos(t * 0.8 + a * 9), 0.03 + 0.1 * a); o.rotation.set(0, 0, b * 6); o.scale.setScalar(Math.max(1e-4, e)); o.updateMatrix(); corps.current.setMatrixAt(i, o.matrix); corps.current.setColorAt(i, c.set(i % 3 === 0 ? '#e4543f' : i % 3 === 1 ? '#d9c6f2' : '#f0c9d6')); o.scale.setScalar(Math.max(1e-4, e * (i % 3 === 0 ? 0.01 : 0.92))); o.position.z += 0.012; o.updateMatrix(); nu.current.setMatrixAt(i, o.matrix); }
    corps.current.instanceMatrix.needsUpdate = nu.current.instanceMatrix.needsUpdate = corps.current.instanceColor.needsUpdate = true;
  });
  return (
    <>
      {travees.map((g, i) => <mesh key={i} geometry={g}><meshPhysicalMaterial color="#f3e6c6" roughness={0.6} /></mesh>)}
      <instancedMesh ref={nu} args={[noyau('blaste'), undefined, NB]} frustumCulled={false}><meshPhysicalMaterial color="#6a37a8" roughness={0.5} /></instancedMesh>
      <instancedMesh ref={corps} args={[BILLE, undefined, NB]} frustumCulled={false}><meshPhysicalMaterial roughness={0.3} clearcoat={0.6} transparent opacity={0.55} depthWrite={false} /></instancedMesh>
    </>
  );
}
const NS = 5;
/** Une goutte de son sang : globules rouges, et cinq globules blancs de chaque sorte quand tout est normal. */
function Goutte({ r }) {
  const refs = [useRef(), useRef(), useRef()]; const noy = [useRef(), useRef(), useRef()]; const but = useRef(r.sang); but.current = r.sang; const v = useRef([r.sang.phagocytes, r.sang.B, r.sang.T]); const o = useMemo(() => new THREE.Object3D(), []); const hem = useRef();
  const l = useMemo(() => Array.from({ length: 3 * NS }, (_, i) => { const a = i * 2.39996 + 0.4; const R = 0.84 * Math.sqrt((i + 0.5) / (3 * NS)); return [Math.cos(a) * R, Math.sin(a) * R]; }), []);
  useAnime((t, dt) => {
    const k = Math.min(1, dt * 5); hem.current.children.forEach((h, i) => { h.rotation.x = 1 + 0.3 * Math.sin(t * 0.5 + i); h.rotation.y = t * 0.2 + i; });
    SERIES.forEach(([q], s) => { v.current[s] += (but.current[q] - v.current[s]) * k; for (let i = 0; i < NS; i++) { const [x, y] = l[i * 3 + s]; const e = Math.min(1, Math.max(0, (v.current[s] / 100) * NS - i)); o.position.set(x + 0.02 * Math.sin(t * 0.8 + i * 3 + s), y + 0.02 * Math.cos(t * 0.7 + i * 2), 0.1); o.rotation.set(0, 0.4 * Math.sin(t * 0.4 + i), i); o.scale.setScalar(Math.max(1e-4, 0.145 * e)); o.updateMatrix(); refs[s].current.setMatrixAt(i, o.matrix); noy[s].current.setMatrixAt(i, o.matrix); } refs[s].current.instanceMatrix.needsUpdate = noy[s].current.instanceMatrix.needsUpdate = true; });
  });
  return (
    <>
      <group ref={hem}>{Array.from({ length: 13 }, (_, i) => { const a = i * 2.39996; const R = 0.86 * Math.sqrt((i + 0.4) / 13); return <mesh key={i} geometry={globule()} material={matHematie('#d5362c')} position={[Math.cos(a) * R, Math.sin(a) * R, -0.16]} scale={0.15} />; })}</group>
      {SERIES.map(([q], s) => <group key={q}><instancedMesh ref={noy[s]} args={[noyau(s ? 'lymphocyte' : 'polynucleaire'), undefined, NS]} frustumCulled={false}><meshPhysicalMaterial color="#5b2f9a" roughness={0.5} /></instancedMesh><instancedMesh ref={refs[s]} args={[BILLE, undefined, NS]} frustumCulled={false} renderOrder={4}><meshPhysicalMaterial color={['#e7ccff', '#57a5ff', '#ff9138'][s]} roughness={0.3} clearcoat={0.7} transparent opacity={0.5} depthWrite={false} /></instancedMesh></group>)}
    </>
  );
}
function Carte({ titre, etat, on, onClick, ...props }) {
  const tex = useToile((g, w, h) => { g.fillStyle = on ? '#fff3d6' : '#fdfbf4'; g.fillRect(0, 0, w, h); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#10233f'; g.font = `800 ${h * 0.4}px ${POLICE}`; g.fillText(titre, w * 0.035, h * 0.54, w * 0.46); const [x, l] = [w * 0.53, w * 0.45]; g.fillStyle = on ? '#c9481f' : '#5b6b82'; g.beginPath(); g.roundRect(x, h * 0.14, l, h * 0.72, h * 0.3); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `800 ${h * 0.38}px ${POLICE}`; g.fillText(etat, x + l / 2, h * 0.54, l * 0.92); }, `${titre}${etat}`, 860, 104);
  return <Interactif nom="Changer ce traitement" halo={false} hauteurNom={0.32} onSelect={onClick} {...props}><mesh castShadow><boxGeometry args={[1.86, 0.24, 0.035]} /><meshStandardMaterial color="#e9e2d0" roughness={0.6} /></mesh><mesh position={[0, 0, 0.019]}><planeGeometry args={[1.83, 0.222]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>;
}
function Seringue({ g, vide }) {
  const ref = useRef(); const piston = useRef(); const liq = useRef();
  useAnime(() => { const on = g.current.nom === 'greffer' && g.current.u < 1; const u = on ? plateau(g.current.u, 0.3, 0.75) : 0; const v = on ? 1 - Math.min(1, Math.max(0, (g.current.u - 0.36) / 0.3)) : vide ? 0 : 1; ref.current.position.set(0.34 - 0.62 * u, 0.1 + 1.0 * u, -0.8 * u); ref.current.rotation.set(0, 0, Math.PI / 2 - (Math.PI / 2 - 0.25) * u); piston.current.position.y = 0.1 + 0.26 * v; liq.current.scale.y = Math.max(0.001, v); liq.current.position.y = -0.15 + 0.125 * v; });
  return (
    <group ref={ref}>
      <mesh renderOrder={6}><cylinderGeometry args={[0.065, 0.065, 0.36, 28, 1, true]} /><meshPhysicalMaterial color="#e8f4fa" transparent opacity={0.35} roughness={0.08} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <mesh ref={liq}><cylinderGeometry args={[0.056, 0.056, 0.25, 24]} /><meshPhysicalMaterial color="#c22b34" roughness={0.2} clearcoat={0.6} /></mesh>
      <group ref={piston}><mesh position={[0, -0.1, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.056, 0.056, 0.045, 22]} /></mesh><mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.018, 0.018, 0.3, 12]} /><meshStandardMaterial color="#f4f6f8" /></mesh><mesh position={[0, 0.21, 0]}><cylinderGeometry args={[0.065, 0.065, 0.02, 22]} /><meshStandardMaterial color="#f4f6f8" /></mesh></group>
      <mesh position={[0, 0.185, 0]}><boxGeometry args={[0.24, 0.016, 0.06]} /><meshStandardMaterial color="#f4f6f8" /></mesh><mesh position={[0, -0.205, 0]}><cylinderGeometry args={[0.026, 0.016, 0.06, 16]} /><meshStandardMaterial color="#c22b34" /></mesh><mesh position={[0, -0.3, 0]} material={inox()}><cylinderGeometry args={[0.005, 0.003, 0.14, 8]} /></mesh>
    </group>
  );
}
const Pied = ({ x, y }) => <><mesh position={[x, y / 2, -1.12]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, y, 16]} /></mesh><mesh position={[x, 0.04, -1.12]} material={plastiqueNoir()}><cylinderGeometry args={[0.28, 0.32, 0.08, 34]} /></mesh></>;
export function PosteGreffe({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.6); const souris = useRef(); const flacon = useRef(); const vif = useRef(1); const l = m.lot;
  useAnime((t, dt) => {
    // Une souris qui manque de globules blancs bouge moins.
    const but = r.sang.phagocytes > 40 ? 1 : 0.25; vif.current += (but - vif.current) * Math.min(1, dt * 2); const k = vif.current; souris.current.position.x = 0.34 + 0.07 * k * Math.sin(t * 0.23); souris.current.rotation.y = -0.18 + 0.14 * k * Math.sin(t * 0.17);
    const on = g.current.nom === 'tester' && g.current.u < 1 ? plateau(g.current.u, 0.3, 0.7) : 0; flacon.current.position.set(0.55 * on, 1.3 * on, -0.75 * on); flacon.current.rotation.z = -2.0 * Math.max(0, on - 0.4) / 0.6;
  });
  const signe = m.teste ? { bonne: ['défenses : bonnes', '#1f7a3f'], partielle: ['défenses : partielles', '#a85f00'], nulle: ['défenses : aucune', '#b3261e'] }[r.reponse.defense] : [`jour ${Math.round(m.j)}`, '#10233f'];
  return (
    <>
      <Interactif {...prise('souris-greffe', { hauteurNom: 1.3 })} position={[-0.62, 0, 0.02]} scale={0.88}><Cage /><group ref={souris} position={[0.1, 0.1, 0.12]}><Souris robe="blanche" scale={11} /></group></Interactif>
      <Interactif nom="Dans la moelle de ses os" halo={false} hauteurNom={3.25} onSelect={() => actions.voir('souris-greffe')}><group position={[-0.98, 2.42, -0.8]}><Bulle rayon={0.6} fond="#a34a48"><Moelle m={m} /></Bulle></group><Pied x={-0.98} y={1.85} /></Interactif>
      <Ecriteau texte="dans ses os" l={0.94} h={0.21} position={[-0.98, 1.52, -0.62]} />
      <Interactif nom="Dans son sang" halo={false} hauteurNom={3.25} onSelect={() => actions.voir('souris-greffe')}><group position={[0.38, 2.42, -0.8]}><Bulle rayon={0.6} fond="#f0c9a0"><Goutte r={r} /></Bulle></group><Pied x={0.38} y={1.85} /></Interactif>
      <Ecriteau texte="dans son sang" l={0.94} h={0.21} position={[0.38, 1.52, -0.62]} />
      <Interactif {...prise('moelle-greffe', { hauteurNom: 0.6, onSelect: () => actions.lot({ moelle: !l.moelle }) })} position={[-0.85, 0, 1.12]}><mesh position={[0.3, 0.02, 0]} castShadow receiveShadow material={inox()}><boxGeometry args={[1.05, 0.04, 0.34]} /></mesh><Seringue g={g} vide={l.moelle} /></Interactif>
      <Interactif {...prise('microbe-affaibli', { hauteurNom: 0.95, onSelect: () => actions.tester() })} position={[-1.56, 0, 1.0]}><group ref={flacon}><Flacon etiquette="microbe" sous="affaibli" couleur="#e6d8a0" bouchon="#8a5a24" r={0.17} h={0.44} niveau={0.7} /></group></Interactif>
      <Ecriteau texte={signe[0]} fond={signe[1]} encre="#ffffff" l={m.teste ? 1.5 : 0.8} h={0.28} position={[-0.62, 0.02, 0.78]} />
      <Interactif nom="Globules blancs du sang" halo={false} hauteurNom={3.7} onSelect={() => actions.voir('souris-greffe')} position={[1.86, 0, -0.75]} rotation={[0, -0.08, 0]}><Moniteur dessiner={(c, w, h) => dessinerSuivi(c, w, h, m)} cle={`${JSON.stringify(l)}${Math.round(m.j * 2)}`} l={1.58} h={1.25} pied={1.85} /></Interactif>
      <group position={[1.55, 0.98, 0.25]} rotation={[-0.06, -0.08, 0]}>
        <mesh position={[0, 0, -0.03]} castShadow receiveShadow><boxGeometry args={[1.98, 0.92, 0.05]} /><meshStandardMaterial color="#27476f" roughness={0.6} /></mesh>
        <Carte titre="Moelle rouge" etat={l.rayons ? 'détruite' : 'intacte'} on={l.rayons} onClick={() => actions.lot({ rayons: !l.rayons })} position={[0, 0.29, 0.02]} />
        <Carte titre="Greffe de moelle" etat={l.moelle ? 'faite' : 'non'} on={l.moelle} onClick={() => actions.lot({ moelle: !l.moelle })} position={[0, 0, 0.02]} />
        <Carte titre="Thymus" etat={l.thymus ? 'présent' : 'enlevé'} on={!l.thymus} onClick={() => actions.lot({ thymus: !l.thymus })} position={[0, -0.29, 0.02]} />
        {[-0.8, 0.8].map((x) => <mesh key={x} position={[x, -0.72, -0.06]} castShadow><boxGeometry args={[0.06, 0.55, 0.05]} /><meshStandardMaterial color="#8a97a5" metalness={0.6} roughness={0.35} /></mesh>)}
      </group>
    </>
  );
}

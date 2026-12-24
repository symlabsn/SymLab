'use client';
// Phagocytose, vue de l'intérieur du derme : fibres, globule blanc géant, microbes, quatre plaques à toucher pour nommer l'étape.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { NOM_PHASE } from '@/lab-engine/models/immunite/modele';
import { useAnime } from '../figures/Objets3D';
import { useToile } from '../paillasse/verres';
import { EnvironnementCalcule, Interactif, Soleil } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { matHematie, Leucocyte } from '../svt3d/cellules-sang';
import { boyau } from '../svt3d/corps';
import { globule } from '../svt3d/loupe';
import { Microbe, Phagocyte } from '../svt3d/phagocyte';
import { ORDRE_PHASES, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
let decor = null;
/** Fond flou du tissu : fibres et cellules lointaines. */
function toileTissu() {
  if (decor) return decor;
  const [W, H] = [1600, 700]; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const r = alea(77);
  const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#f4c4b8'); f.addColorStop(0.55, '#dd8f86'); f.addColorStop(1, '#a9565c'); g.fillStyle = f; g.fillRect(0, 0, W, H);
  g.filter = 'blur(7px)';
  for (let i = 0; i < 150; i++) { const y = r() * H; const x = r() * W; const a = fbm2(x / 400, y / 400) * 1.6; g.strokeStyle = ['rgba(255,232,224,.4)', 'rgba(168,78,84,.3)', 'rgba(255,212,200,.45)'][i % 3]; g.lineWidth = 6 + r() * 20; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 160, y + a * 90, x + 320, y - a * 90, x + 520, y + a * 130); g.stroke(); }
  for (let i = 0; i < 16; i++) { const [x, y, e] = [r() * W, r() * H, 26 + r() * 40]; g.fillStyle = 'rgba(214,190,235,.55)'; g.beginPath(); g.ellipse(x, y, e * 1.5, e, r() * 3, 0, 7); g.fill(); g.fillStyle = 'rgba(112,62,132,.6)'; g.beginPath(); g.ellipse(x, y, e * 0.5, e * 0.4, 0, 0, 7); g.fill(); }
  g.filter = 'none'; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.set(2, 1);
  return (decor = t);
}
export function Tissu({ devant = true }) {
  const t = toileTissu();
  const fibres = useMemo(() => { const r = alea(6); return Array.from({ length: 30 }, (_, i) => { const z = -1.4 - r() * 3.2; const y = i < 11 ? -0.35 - r() * 0.55 : -0.2 + r() * 4.4; const e = i < 11 ? 0.06 + r() * 0.1 : 0.03 + r() * 0.07; const zz = i < 11 ? -2.2 + r() * 4.4 : z; const p = Array.from({ length: 7 }, (_, k) => [-7 + k * 2.33, y + (r() - 0.5) * 0.55, zz + (r() - 0.5) * 0.5]); return [boyau(p, (u) => e * (0.85 + 0.3 * Math.sin(u * 9 + i)), 90, 10), i % 3]; }); }, []);
  const hem = useRef();
  useAnime((T) => hem.current.children.forEach((h, i) => { h.position.y = [3.1, 0.35, 3.3, 0.5][i] + 0.06 * Math.sin(T * 0.5 + i); h.rotation.set(0.9 + 0.2 * Math.sin(T * 0.3 + i), T * 0.1 + i, 0.4); }));
  return (
    <>
      <EnvironnementCalcule type="salle" intensite={0.5} /><color attach="background" args={['#dd8f86']} />
      <Soleil direction={[-0.4, 0.75, 0.6]} intensite={2} etendue={4} couleur="#fff3ea" /><hemisphereLight args={['#ffe9e0', '#a9565c', 0.6]} />
      <mesh position={[0, 2, 0]} rotation={[0, Math.PI, 0]}><cylinderGeometry args={[9, 9, 11, 48, 1, true]} /><meshBasicMaterial map={t} toneMapped={false} side={THREE.BackSide} /></mesh>
      {fibres.map(([g, k], i) => <mesh key={i} geometry={g} castShadow receiveShadow raycast={() => null}><meshPhysicalMaterial color={['#f6cabb', '#e39d8f', '#efb5a5'][k]} roughness={0.55} clearcoat={0.3} /></mesh>)}
      <group ref={hem}>{[[-3.2, -1.6], [-2.7, -1.2], [3.3, -2], [0.9, 0.7]].slice(0, devant ? 4 : 3).map(([x, z], i) => <mesh key={i} geometry={globule()} material={matHematie('#cf2f27')} position={[x, 0, z]} scale={0.42} castShadow raycast={() => null} />)}</group>
      <Leucocyte type="polynucleaire" position={[-3.4, 3.4, -3.4]} scale={0.8} />
    </>
  );
}
function Plaque({ p, choisi, actuel, onClick, ...props }) {
  const etat = choisi ? (choisi === p ? 1 : 2) : 0;
  const tex = useToile((g, w, h) => { g.fillStyle = etat === 1 ? '#d6f3dd' : actuel ? '#dfeafc' : '#fdfbf4'; g.fillRect(0, 0, w, h); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#10233f'; g.font = `800 ${h * 0.4}px ${POLICE}`; g.fillText(NOM_PHASE[p].nom, w * 0.06, h * 0.54, w * 0.76); if (etat === 1) { g.strokeStyle = '#1f8f45'; g.lineWidth = h * 0.1; g.beginPath(); g.moveTo(w * 0.85, h * 0.52); g.lineTo(w * 0.89, h * 0.7); g.lineTo(w * 0.96, h * 0.32); g.stroke(); } }, `${p}${etat}${actuel}`, 620, 130);
  return <Interactif nom={etat === 1 ? 'Étape trouvée' : 'Donner ce nom à l’étape'} halo={false} hauteurNom={0.36} onSelect={onClick} {...props}><mesh castShadow><boxGeometry args={[1.52, 0.35, 0.04]} /><meshStandardMaterial color="#e9e2d0" roughness={0.6} /></mesh><mesh position={[0, 0, 0.022]}><planeGeometry args={[1.5, 0.32]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>;
}
export function PostePhago({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const f = useRef(m.s); const cible = useRef(m.s); cible.current = m.s;
  useAnime((_, dt) => { f.current += (cible.current - f.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 6)); });
  const film = useMemo(() => () => f.current, []);
  const titre = useToile((c, w, h) => { c.fillStyle = '#27476f'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${h * 0.52}px ${POLICE}`; c.fillText('Nomme cette étape', w / 2, h * 0.54); }, 'titre-phases', 720, 110);
  return (
    <>
      <Tissu />
      <group position={[-0.72, 1.68, 0]} scale={1.05}>
        <Interactif {...prise('polynucleaire-geant', { hauteurNom: 1.25 })}><Phagocyte film={film} /></Interactif>
        <Interactif {...prise('staphylocoque-geant', { hauteurNom: 0.9 })}><Microbe film={film} /></Interactif>
      </group>
      <group position={[1.88, 1.42, 0.1]} rotation={[0, -0.14, 0]} scale={0.84}>
        <mesh position={[0, 0, -0.03]} castShadow><boxGeometry args={[1.68, 2.0, 0.05]} /><meshStandardMaterial color="#27476f" roughness={0.6} /></mesh>
        <mesh position={[0, 0.84, 0.0]}><planeGeometry args={[1.6, 0.24]} /><meshBasicMaterial map={titre} toneMapped={false} /></mesh>
        {ORDRE_PHASES.map((p, i) => <Plaque key={p} p={p} choisi={m.noms[p] === p ? p : ''} actuel={r.phase !== 'approche' && m.noms[r.phase] === p && r.phase !== p} onClick={() => actions.nommer(p)} position={[0, 0.5 - i * 0.4, 0.03]} />)}
      </group>
    </>
  );
}

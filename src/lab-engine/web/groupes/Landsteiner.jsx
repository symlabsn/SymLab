'use client';
// Vienne, 1901 : microscope en laiton, plaque de porcelaine à vingt-cinq godets, sang de cinq savants, goutte agrandie.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { GROUPES, NUMEROS, croise, estFait, groupeDe } from '@/lab-engine/models/groupes/modele';
import { CompteGouttes } from '../acides/Verrerie';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { Melange } from '../svt3d/agglutination';
import { alea } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { Bulle } from '../svt3d/loupe';
import { COULEUR, peindreGoutte, prises, suivant } from './noms';

const POLICE = 'system-ui, sans-serif';
const laiton = (c = '#c8963a') => ({ color: c, metalness: 0.85, roughness: 0.28 });
const Laiton = ({ c }) => <meshStandardMaterial {...laiton(c)} />;
const Fonte = () => <meshStandardMaterial color="#23282a" metalness={0.5} roughness={0.45} />;

/** Mur du laboratoire ancien : boiseries, fenêtre à petits carreaux, étagères de flacons (flou de fond). */
function peindreSalle(g, W, H) {
  const r = alea(8); const f = g.createLinearGradient(0, 0, W, 0); f.addColorStop(0, '#6f7d68'); f.addColorStop(0.5, '#8b957b'); f.addColorStop(1, '#5f6c5a'); g.fillStyle = f; g.fillRect(0, 0, W, H);
  g.filter = 'blur(3px)'; g.fillStyle = '#5a3a22'; g.fillRect(0, H * 0.66, W, H * 0.34); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#6b4729' : '#4d311c'; g.fillRect((i * W) / 16 + 6, H * 0.7, W / 16 - 12, H * 0.26); }
  for (const x of [0.1, 0.82]) { const [X, L] = [W * x, W * 0.13]; const c = g.createLinearGradient(0, H * 0.05, 0, H * 0.62); c.addColorStop(0, '#f8f4e2'); c.addColorStop(1, '#dfe9ee'); g.fillStyle = '#4d311c'; g.fillRect(X - 14, H * 0.03, L + 28, H * 0.61); g.fillStyle = c; g.fillRect(X, H * 0.055, L, H * 0.56); g.strokeStyle = '#5d3d24'; g.lineWidth = 9; for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo(X + (L * i) / 3, H * 0.055); g.lineTo(X + (L * i) / 3, H * 0.615); g.stroke(); } for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(X, H * (0.055 + 0.14 * i)); g.lineTo(X + L, H * (0.055 + 0.14 * i)); g.stroke(); } }
  for (let e = 0; e < 3; e++) { const y = H * (0.2 + e * 0.17); g.fillStyle = '#553720'; g.fillRect(W * 0.3, y, W * 0.44, 12); let x = W * 0.31; while (x < W * 0.72) { const l = 16 + r() * 26; const h = 34 + r() * 44; g.fillStyle = ['#7c4a1c', '#3f6d5a', '#d9d4c0', '#8a2f22', '#c49a3a', '#566f8d', '#e9e2cb'][Math.floor(r() * 7)]; g.globalAlpha = 0.85; g.beginPath(); g.roundRect(x, y - h, l, h, 6); g.fill(); g.fillRect(x + l * 0.3, y - h - 10, l * 0.4, 12); g.globalAlpha = 0.9; g.fillStyle = '#f3ead2'; g.fillRect(x + 3, y - h * 0.62, l - 6, h * 0.28); g.globalAlpha = 1; x += l + 7 + r() * 12; } }
  g.filter = 'none';
}
export function Salle() {
  const tex = useToile((g, w, h) => peindreSalle(g, w, h), 'vienne-1901', 1800, 900);
  return <mesh position={[0, 3.6, -7]} raycast={() => null}><planeGeometry args={[24, 12]} /><meshBasicMaterial map={tex} toneMapped={false} color="#dcd6c8" /></mesh>;
}
function MicroscopeLaiton({ prep }) {
  const bras = useMemo(() => boyau([[0, 0, -0.16], [0, 0.2, -0.3], [0, 0.55, -0.31], [0, 0.78, -0.2], [0, 0.82, -0.02]], () => 0.055, 40, 16), []);
  return (
    <group>
      {/* Pied en fer à cheval, pilier */}
      <mesh position={[0, 0.045, 0.04]} rotation={[Math.PI / 2, 0, Math.PI]} castShadow receiveShadow scale={[1, 1.15, 1]}><torusGeometry args={[0.36, 0.085, 14, 40, Math.PI * 1.25]} /><Fonte /></mesh>
      <mesh position={[0, 0.06, -0.3]} castShadow><boxGeometry args={[0.36, 0.12, 0.3]} /><Fonte /></mesh><mesh position={[0, 0.33, -0.3]} castShadow><cylinderGeometry args={[0.06, 0.09, 0.5, 26]} /><Laiton /></mesh>
      <mesh position={[0, 0.58, -0.3]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.085, 0.085, 0.26, 26]} /><Laiton c="#b98630" /></mesh>
      <group position={[0, 0.58, -0.3]} rotation={[-0.3, 0, 0]}>
        <mesh geometry={bras} position={[0, 0, 0.3]} castShadow><Laiton /></mesh>
        {/* Platine et lame, miroir */}
        <mesh position={[0, 0.03, 0.24]} castShadow receiveShadow><boxGeometry args={[0.56, 0.035, 0.46]} /><Fonte /></mesh><mesh position={[0, 0.052, 0.26]}><boxGeometry args={[0.44, 0.01, 0.15]} /><meshPhysicalMaterial color="#d4ebee" transparent opacity={0.7} roughness={0.08} /></mesh>{prep && <mesh position={[0, 0.06, 0.26]}><cylinderGeometry args={[0.045, 0.045, 0.006, 20]} /><meshPhysicalMaterial color="#b3161c" roughness={0.2} /></mesh>}
        <mesh position={[0, -0.32, 0.26]} rotation={[0.75, 0, 0]} castShadow><cylinderGeometry args={[0.13, 0.13, 0.025, 34]} /><meshStandardMaterial color="#e9f2f6" metalness={0.95} roughness={0.06} /></mesh><mesh position={[0, -0.32, 0.26]} rotation={[Math.PI / 2 + 0.75, 0, 0]}><torusGeometry args={[0.135, 0.016, 10, 40]} /><Laiton /></mesh>
        {/* Tube, objectif, oculaire, vis de réglage */}
        <group position={[0, 0, 0.26]}>
          <mesh position={[0, 0.16, 0]} castShadow><cylinderGeometry args={[0.06, 0.03, 0.16, 26]} /><Laiton c="#a87a2a" /></mesh><mesh position={[0, 0.28, 0]} castShadow><cylinderGeometry args={[0.085, 0.085, 0.1, 28]} /><Laiton c="#b98630" /></mesh><mesh position={[0, 0.75, 0]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.86, 34]} /><Laiton /></mesh><mesh position={[0, 1.24, 0]} castShadow><cylinderGeometry args={[0.078, 0.078, 0.16, 30]} /><Laiton c="#d8ab52" /></mesh><mesh position={[0, 1.34, 0]} castShadow><cylinderGeometry args={[0.105, 0.09, 0.05, 30]} /><Fonte /></mesh>
          {[0.5, 1.0].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.104, 0.012, 10, 40]} /><Laiton c="#e0b661" /></mesh>)}
        </group>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.13, 0.62, -0.02]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.085, 0.085, 0.05, 30]} /><Laiton c="#b98630" /></mesh>)}
      </group>
    </group>
  );
}
// ——— Plaque : une ligne par sérum, une colonne par globules ; groupes proposés en bas
const [LP, HP] = [2.18, 2.6]; const X0 = 0.25; const DX = 0.158; const Y0 = 0.235; const DY = 0.137; const YG = 0.94;
const place = (s, h) => [X0 + (h - 1) * DX, Y0 + (s - 1) * DY];
export function dessinerPlaque(g, W, H, m) {
  g.fillStyle = '#fcfcfa'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const f = H * 0.034;
  g.fillStyle = '#a3171b'; g.font = `800 ${f}px ${POLICE}`; g.fillText('globules rouges de…', W * 0.565, H * 0.042); g.fillStyle = '#9a6a00'; g.fillText('sérum', W * 0.095, H * 0.105, W * 0.18); g.fillText('de…', W * 0.095, H * 0.145);
  NUMEROS.forEach((n) => { g.fillStyle = '#a3171b'; g.font = `800 ${f * 1.4}px ${POLICE}`; g.fillText(n, W * place(1, n)[0], H * 0.112); g.fillStyle = m.serum === n ? '#1553c1' : '#9a6a00'; g.fillText(n, W * 0.095, H * place(n, 1)[1]); });
  for (const s of NUMEROS) for (const h of NUMEROS) {
    const [u, v] = place(s, h); const [X, Y, R] = [W * u, H * v, W * 0.066]; const on = m.serum === s && m.hematies === h; const fait = estFait(m, s, h);
    const c = g.createRadialGradient(X - R * 0.2, Y - R * 0.3, R * 0.1, X, Y, R); c.addColorStop(0, '#ffffff'); c.addColorStop(0.75, '#eceff1'); c.addColorStop(1, '#c9d0d6'); g.fillStyle = c; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill();
    if (fait) peindreGoutte(g, X, Y, R * 0.84, croise(s, h) ? 1 : 0, s * 7 + h * 3); if (on) { g.strokeStyle = '#1553c1'; g.lineWidth = W * 0.011; g.beginPath(); g.arc(X, Y, R * 1.12, 0, 7); g.stroke(); }
  }
  g.fillStyle = '#10233f'; g.font = `800 ${f * 0.95}px ${POLICE}`; g.fillText('groupe', W * 0.095, H * YG, W * 0.18);
  NUMEROS.forEach((n) => { const x = m.noms[n]; const X = W * place(1, n)[0]; const [l, h] = [W * 0.136, H * 0.066]; const juste = x === groupeDe(n); g.fillStyle = x ? COULEUR[x] : '#dbe2ea'; g.beginPath(); g.roundRect(X - l / 2, H * YG - h / 2, l, h, h * 0.35); g.fill(); g.fillStyle = x ? '#fff' : '#53627a'; g.font = `800 ${f * 1.35}px ${POLICE}`; g.fillText(x ?? '?', X, H * YG + 2); if (m.nomsVus) { g.strokeStyle = juste ? '#1f9a4d' : '#d62f1f'; g.lineWidth = W * 0.013; g.beginPath(); g.roundRect(X - l / 2, H * YG - h / 2, l, h, h * 0.35); g.stroke(); } });
}
function Plaque({ m, g, actions }) {
  const tex = useToile((c, w, h) => dessinerPlaque(c, w, h, m), JSON.stringify([m.serum, m.hematies, m.puits, m.noms, m.nomsVus]), 1000, Math.round((1000 * HP) / LP)); const goutte = useRef(); const [u, v] = place(m.serum, m.hematies);
  useAnime(() => { const on = ['melanger', 'ligne'].includes(g.current.nom) && g.current.u < 1; const k = on ? plateau(g.current.u, 0.25, 0.75) : 0; const x = g.current.nom === 'ligne' ? X0 + 4 * DX * Math.min(1, Math.max(0, (g.current.u - 0.25) / 0.5)) : u; goutte.current.position.set((x - 0.5) * LP * k + 1.5 * (1 - k), (0.5 - v) * HP * k - 1.2 * (1 - k), 0.12 + 0.5 * (1 - k)); goutte.current.visible = k > 0.01; });
  const toucher = (e) => {
    const [a, b] = [e.uv.x, 1 - e.uv.y]; const h = Math.round((a - X0) / DX) + 1; if (b > YG - 0.045) { if (h >= 1 && h <= 5) actions.nommer(h, suivant(m.noms[h])); return; }
    const s = Math.round((b - Y0) / DY) + 1; if (s < 1 || s > 5) return; if (h < 1) actions.ligne(s); else if (h <= 5) actions.puits(s, h);
  };
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0, -0.03]}><boxGeometry args={[LP + 0.08, HP + 0.08, 0.06]} /><meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={0.9} /></mesh>
      <mesh position={[0, 0, 0.002]} onClick={(e) => { e.stopPropagation(); toucher(e); }}><planeGeometry args={[LP, HP]} /><meshPhysicalMaterial map={tex} roughness={0.3} clearcoat={0.6} /></mesh>
      {NUMEROS.flatMap((s) => NUMEROS.map((h) => { const [a, b] = place(s, h); return <mesh key={`${s}${h}`} position={[(a - 0.5) * LP, (0.5 - b) * HP, 0.006]} raycast={() => null}><torusGeometry args={[LP * 0.068, 0.011, 8, 36]} /><meshPhysicalMaterial color="#ffffff" roughness={0.15} clearcoat={1} /></mesh>; }))}
      <group ref={goutte} rotation={[Math.PI / 2 - 0.5, 0, 0]}><CompteGouttes scale={0.9} /></group>
    </group>
  );
}
function TubeSavant({ n, choisi }) {
  const tex = useToile((g, w, h) => { g.fillStyle = choisi ? '#1553c1' : '#f6efdc'; g.fillRect(0, 0, w, h); g.fillStyle = choisi ? '#fff' : '#3a2a16'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.75}px ${POLICE}`; g.fillText(n, w / 2, h * 0.54); }, `savant${n}${choisi}`, 100, 100);
  return (
    <group position={[0, choisi ? 0.1 : 0, 0]}>
      <mesh position={[0, 0.27, 0]}><cylinderGeometry args={[0.072, 0.06, 0.3, 24]} /><meshPhysicalMaterial color="#7d0f12" roughness={0.25} clearcoat={0.8} /></mesh><mesh position={[0, 0.52, 0]}><cylinderGeometry args={[0.072, 0.072, 0.2, 24]} /><meshPhysicalMaterial color="#efc54f" roughness={0.12} transparent opacity={0.85} clearcoat={0.8} /></mesh>
      <mesh position={[0, 0.46, 0]} renderOrder={4}><cylinderGeometry args={[0.084, 0.07, 0.72, 26, 1, true]} /><meshPhysicalMaterial color="#e9f4f8" transparent opacity={0.28} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh><mesh position={[0, 0.85, 0]} castShadow><cylinderGeometry args={[0.08, 0.066, 0.13, 22]} /><meshStandardMaterial color="#b98a55" roughness={0.9} /></mesh>
      <mesh position={[0, 0.12, 0.165]} rotation={[-0.2, 0, 0]}><planeGeometry args={[0.17, 0.17]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </group>
  );
}
export function PosteLandsteiner({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.2); const [s, h] = [GROUPES[groupeDe(m.serum)], GROUPES[groupeDe(m.hematies)]];
  return (
    <>
      <Interactif nom="Goutte agrandie" halo={false} hauteurNom={3.75} onSelect={() => actions.voir('microscope-laiton')}>
        <group position={[-0.54, 2.62, -0.7]}><Bulle rayon={0.86} fond="#f3e6c8"><Melange key={`${m.serum}${m.hematies}`} ags={h.antigenes} anti={s.anticorps} mele={r.fait} lie={!!r.amas} graine={m.serum * 5 + m.hematies} /></Bulle></group>
        <mesh position={[-0.54, 0.9, -0.85]} castShadow><cylinderGeometry args={[0.035, 0.035, 1.75, 18]} /><Laiton /></mesh><mesh position={[-0.54, 0.04, -0.85]} castShadow><cylinderGeometry args={[0.34, 0.4, 0.08, 40]} /><Fonte /></mesh>
      </Interactif>
      <Ecriteau texte={`sérum ${m.serum}, globules ${m.hematies}`} sous={r.fait ? (r.amas ? 'des amas' : 'pas d’amas') : 'pas encore mélangés'} fond={r.fait ? (r.amas ? '#f7d5cf' : '#e1f1df') : '#fdf6e3'} l={1.36} h={0.38} position={[-0.42, 1.34, -0.35]} />
      <Interactif {...prise('microscope-laiton', { hauteurNom: 2.15 })} position={[-1.52, 0, -0.35]} rotation={[0, 0.55, 0]} scale={1.05}><MicroscopeLaiton prep={r.fait} /></Interactif>
      <Interactif {...prise('sangs-savants', { hauteurNom: 1.15, nom: undefined })} position={[-0.66, 0, 1.1]}>
        <mesh position={[0, 0.09, 0]} castShadow receiveShadow><boxGeometry args={[1.5, 0.18, 0.28]} /><meshStandardMaterial color="#6b4526" roughness={0.6} /></mesh>
        {NUMEROS.map((n) => <Interactif key={n} nom={`Verser le sérum ${n} sur sa ligne`} halo={false} hauteurNom={1.1} onSelect={() => actions.ligne(n)} position={[-0.58 + (n - 1) * 0.29, 0, 0]}><TubeSavant n={n} choisi={m.serum === n} /></Interactif>)}
      </Interactif>
      <Interactif {...prise('plaque-porcelaine', { nom: undefined })} position={[1.52, 1.72, 0.0]} rotation={[-0.12, -0.05, 0]} scale={0.94}><Plaque m={m} g={g} actions={actions} /></Interactif>
      {[-0.7, 0.7].map((x) => <mesh key={x} position={[1.5 + x, 0.22, 0.12]} rotation={[-0.12, 0, 0]} castShadow><boxGeometry args={[0.08, 0.5, 0.2]} /><meshStandardMaterial color="#6b4526" roughness={0.6} /></mesh>)}
    </>
  );
}

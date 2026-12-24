'use client';
// Dans le sang, à l'échelle du virus : cellule géante, virus ouvert qui arrive, quatre cellules à choisir, tableau des six étapes.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CELLULES, ETAPES, LISTE_CELLULES, recepteur } from '@/lab-engine/models/vih/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { EnvironnementCalcule, Interactif, Soleil } from '../svt3d/Ambiance';
import { geoAnticorps } from '../svt3d/anticorps';
import { alea } from '../svt3d/bruit';
import { matHematie } from '../svt3d/cellules-sang';
import { globule } from '../svt3d/loupe';
import { CelluleTemoin, LymphocyteT4, VirusEnRoute, VirusVih } from '../svt3d/vih';
import { prises } from './noms';

const POLICE = 'system-ui, sans-serif';
let decor = null;
/** Fond flou : plasma doré, globules rouges et blancs lointains. */
function toilePlasma() {
  if (decor) return decor;
  const [W, H] = [1600, 700]; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const r = alea(41);
  const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#fbe7b8'); f.addColorStop(0.5, '#efc98a'); f.addColorStop(1, '#b87a55'); g.fillStyle = f; g.fillRect(0, 0, W, H);
  for (const [n, flou, t, a] of [[60, 14, 60, 0.35], [46, 7, 40, 0.5]]) { g.filter = `blur(${flou}px)`; for (let i = 0; i < n; i++) { const [x, y, e] = [r() * W, r() * H, t * (0.6 + r() * 0.8)]; const w = r() * 3; g.fillStyle = `rgba(196,52,40,${a})`; g.beginPath(); g.ellipse(x, y, e, e * (0.45 + 0.5 * r()), w, 0, 7); g.fill(); g.fillStyle = `rgba(236,138,120,${a * 0.9})`; g.beginPath(); g.ellipse(x, y, e * 0.45, e * 0.25, w, 0, 7); g.fill(); } }
  g.filter = 'none'; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.set(2, 1);
  return (decor = t);
}
function Plasma() {
  const t = toilePlasma(); const hem = useRef(); const N = 16; const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const r = alea(9); return Array.from({ length: N }, (_, i) => [(i / N) * 11 - 5.5, (i % 2 ? 3.5 + r() * 1.2 : -1.7 + r() * 0.9), -3.6 - r() * 2.2, r() * 6, 0.42 + r() * 0.16]); }, []);
  useAnime((T) => { l.forEach(([x, y, z, a, s], i) => { o.position.set(((x + T * 0.09 + 5.5) % 11) - 5.5, y + 0.1 * Math.sin(T * 0.3 + a), z); o.rotation.set(1 + 0.6 * Math.sin(T * 0.12 + a), a + T * 0.08, 0.5 * Math.cos(T * 0.1 + a)); o.scale.setScalar(s); o.updateMatrix(); hem.current.setMatrixAt(i, o.matrix); }); hem.current.instanceMatrix.needsUpdate = true; });
  return (
    <>
      <EnvironnementCalcule type="salle" intensite={0.5} /><color attach="background" args={['#efc98a']} />
      <Soleil direction={[-0.4, 0.75, 0.6]} intensite={2.1} etendue={4} couleur="#fff6e6" /><hemisphereLight args={['#fff3d9', '#b87a55', 0.65]} />
      <mesh position={[0, 2, 0]} rotation={[0, Math.PI, 0]}><cylinderGeometry args={[9, 9, 17, 48, 1, true]} /><meshBasicMaterial map={t} toneMapped={false} side={THREE.BackSide} /></mesh>
      <instancedMesh ref={hem} args={[globule(), matHematie('#cf2f27'), N]} frustumCulled={false} raycast={() => null} />
    </>
  );
}
/** Anticorps : ils restent dehors, le virus caché dans la cellule leur échappe. */
function AnticorpsDehors() {
  const N = 7; const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const l = useMemo(() => [[-2.15, 2.75, 0.2], [-1.2, 3.2, -0.3], [0.05, 3.15, -0.2], [0.62, 0.95, 0.2], [-0.2, 0.42, 0.4], [-1.55, 0.45, 0.3], [-2.2, 1.35, 0]], []);
  useAnime((t) => { l.forEach(([x, y, z], i) => { o.position.set(x + 0.09 * Math.sin(t * 0.4 + i * 2), y + 0.09 * Math.cos(t * 0.35 + i), z); o.rotation.set(0.3 * Math.sin(t * 0.3 + i), 0.5 * Math.sin(t * 0.22 + i * 3), i * 1.7 + 0.2 * Math.sin(t * 0.3)); o.scale.setScalar(0.13); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[geoAnticorps('Y', '#1f8f52', '#8fdcae'), undefined, N]} frustumCulled={false} raycast={() => null} castShadow><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.6} /></instancedMesh>;
}
const [LE, HE] = [1.5, 1.6];
export function dessinerEtapes(g, W, H, m, r) {
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, W, H); g.fillStyle = '#27476f'; g.fillRect(0, 0, W, H * 0.135); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.font = `800 ${H * 0.072}px ${POLICE}`; g.fillText('Le cycle du virus', W / 2, H * 0.072);
  ETAPES.forEach((e, i) => {
    const y = H * (0.215 + i * 0.137); const permis = r.fixe || i === 0; const fait = permis && r.etape > i; const ici = r.etape === i && permis; g.fillStyle = ici ? '#fff0c2' : fait ? '#e0f3e6' : '#f1f1ec'; g.beginPath(); g.roundRect(W * 0.04, y - H * 0.058, W * 0.92, H * 0.116, 12); g.fill(); if (ici) { g.strokeStyle = '#e0a100'; g.lineWidth = 6; g.stroke(); }
    g.fillStyle = fait ? '#1f8f52' : ici ? '#c27d00' : '#8a97a8'; g.beginPath(); g.arc(W * 0.115, y, H * 0.042, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `800 ${H * 0.056}px ${POLICE}`; g.fillText(fait ? '✓' : `${i + 1}`, W * 0.115, y + 2); g.fillStyle = permis ? '#10233f' : '#9aa5b3'; g.textAlign = 'left'; g.font = `${ici ? 800 : 700} ${H * 0.068}px ${POLICE}`; g.fillText(e, W * 0.2, y + 1); g.textAlign = 'center';
  });
}
export function PosteCellule({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const f = useRef(m.x); const cible = useRef(m.x); cible.current = m.x;
  useAnime((_, dt) => { const d = cible.current - f.current; f.current = Math.abs(d) > 1.6 || d < -0.01 ? cible.current : f.current + d * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 9)); });
  const film = useMemo(() => () => f.current, []); const fixe = recepteur(m.cellule);
  const tex = useToile((g, w, h) => dessinerEtapes(g, w, h, m, r), JSON.stringify([m.cellule, r.etape]), 760, Math.round((760 * HE) / LE));
  return (
    <>
      <Plasma /><AnticorpsDehors />
      <group position={[-0.8, 1.76, 0]} scale={1.02}>
        <Interactif {...prise(fixe ? 'lymphocyte-t4' : 'cellules-temoins', { nom: CELLULES[m.cellule][0].toUpperCase() + CELLULES[m.cellule].slice(1), hauteurNom: 1.3 })}>{fixe ? <LymphocyteT4 film={film} /> : <CelluleTemoin key={m.cellule} type={m.cellule} />}</Interactif>
        <Interactif nom={m.marche ? 'Le virus avance' : 'Faire avancer le virus'} halo={false} hauteurNom={2.2} onSelect={actions.avancer}><VirusEnRoute film={film} fixe={fixe} /></Interactif>
      </group>
      <Interactif {...prise('maquette-vih', { hauteurNom: 0.62 })} position={[-0.36, 0.27, 0.85]}><Tourne><VirusVih scale={0.28} /></Tourne></Interactif>
      <Interactif nom="Les six étapes du cycle" halo={false} hauteurNom={1.05} onSelect={actions.avancer} position={[1.84, 2.62, -0.1]} rotation={[0, -0.12, 0]}><mesh castShadow position={[0, 0, -0.035]}><boxGeometry args={[LE + 0.08, HE + 0.08, 0.06]} /><meshStandardMaterial color="#27476f" roughness={0.6} /></mesh><mesh><planeGeometry args={[LE, HE]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>
      {LISTE_CELLULES.map((c, i) => { const x = 1.34 + (i % 2) * 0.78; const y = i < 2 ? 1.5 : 0.8; const on = m.cellule === c; return (
        <Interactif key={c} nom={`Choisir : ${CELLULES[c]}`} halo={false} hauteurNom={0.36} actif={on} onSelect={() => actions.cellule(c)} position={[x, y, 0.35]}>
          {on && <mesh position={[0, 0, -0.12]}><ringGeometry args={[0.255, 0.29, 44]} /><meshBasicMaterial color="#1553c1" toneMapped={false} side={2} /></mesh>}<CelluleTemoin type={c} scale={0.2} /><Ecriteau texte={{ rouge: 'globule rouge', peau: 'cellule de peau', B: 'lymphocyte B', T4: 'lymphocyte T4' }[c]} l={0.76} h={0.2} fond={m.essais.includes(c) ? (recepteur(c) ? '#f7d5cf' : '#e1f1df') : '#fdfbf4'} position={[0, -0.45, 0.12]} />
        </Interactif>); })}
    </>
  );
}
function Tourne({ children }) { const g = useRef(); useAnime((t) => g.current.rotation.set(0.12, 0.45 * Math.sin(t * 0.4), 0)); return <group ref={g}>{children}</group>; }

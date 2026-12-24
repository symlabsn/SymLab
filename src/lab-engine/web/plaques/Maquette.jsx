'use client';
// Boîte transparente à bord mobile : couches de pâte qui se plissent, couches de sable qui cassent.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { LONGUEUR } from '@/lab-engine/models/plaques/modele';
import { useAnime } from '../figures/Objets3D';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { fbm2 } from '../svt3d/bruit';
import { Corps } from '../svt3d/coupe';
import { materiauVerre } from '../svt3d/verrerie';
import { prises } from './noms';

/** 1 unité = 10 cm. */
const CM = 0.1;
const [L0, E, Z] = [LONGUEUR * CM, 0.66, 0.62];
const Y0 = 0.16;
const TEINTES = { pate: ['#d94a3d', '#f2c23e', '#3f7fc9'], sable: ['#c8793a', '#f0dfb2', '#5d7f86'] };
const fabrique = new Map();
function matiere(mat, i) {
  const k = `${mat}${i}`;
  if (!fabrique.has(k)) {
    if (mat === 'pate') fabrique.set(k, new THREE.MeshPhysicalMaterial({ color: TEINTES.pate[i], roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5, side: THREE.DoubleSide }));
    else {
      const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = TEINTES.sable[i]; g.fillRect(0, 0, 256, 256);
      let a = 7 + i; const h = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
      for (let n = 0; n < 9000; n++) { g.fillStyle = h() > 0.5 ? 'rgba(255,255,255,.22)' : 'rgba(30,20,10,.2)'; g.fillRect(h() * 256, h() * 256, 1.6, 1.6); }
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 0.6); t.colorSpace = THREE.SRGBColorSpace;
      fabrique.set(k, new THREE.MeshStandardMaterial({ map: t, roughness: 1, side: THREE.DoubleSide }));
    }
  }
  return fabrique.get(k);
}
/** Pâte : la longueur des couches se conserve, donc l'amplitude des plis croît avec le raccourcissement. */
function Pate({ d }) {
  const cle = () => d.current;
  const pli = (x, L) => { const s = Math.max(0, -d.current) / LONGUEUR; const n = 3; const k = (2 * Math.PI * n) / L; const A = Math.min(0.34, (2 / k) * Math.sqrt(s / (1 - s))); const env = Math.sin(Math.PI * Math.min(1, Math.max(0, x / L))) ** 0.6; const u = x + 0.55 * A * Math.sin(k * x) * Math.min(1, s * 5) * 0.4; return A * env * (1 - Math.cos(k * u)) * 0.95; };
  const couche = (i) => (u, p) => { const L = L0 + d.current * CM; const ep = E * (d.current > 0 ? L0 / L * (1 - 0.35 * (d.current / 10) * Math.exp(-(((u - 0.5) / 0.16) ** 2))) : 1 + 0.25 * Math.max(0, -d.current) / LONGUEUR); const x = u * L; const y = pli(x, L); const h = (j) => (j === 0 ? 0 : ep * (j / 3)) + y * (0.25 + 0.75 * (j / 3)); p[0] = p[2] = x - L0 / 2; p[1] = Y0 + h(3 - i); p[3] = Y0 + (i === 2 ? 0 : h(2 - i)); p[4] = u * 4; };
  return [0, 1, 2].map((i) => <Corps key={i} profil={couche(i)} cle={cle} face={matiere('pate', i)} dessus={i ? false : matiere('pate', 0)} relief={i ? null : (s, z) => 0.008 * fbm2(s * 3, z * 5, { octaves: 2 })} nu={180} nz={14} z={[-Z, Z]} />);
}
/** Sable : un coin central en V glisse entre deux failles ; il monte si on pousse, descend si on tire. */
function Sable({ d }) {
  const cle = () => d.current;
  const geo = () => { const e = d.current; const dip = e < 0 ? 0.6 : 0.85; const dx = (e * CM) / 2; const dy = -dx * Math.tan(dip); return { dx, dy, t: 1 / Math.tan(dip), L: L0 + e * CM }; };
  const demi = 0.38;
  const bloc = (b, i) => (u, p) => {
    const { dy, t, L } = geo();
    const c = -L0 / 2 + L / 2;
    const [h, l] = [E * (1 - i / 3), E * (1 - (i + 1) / 3)];
    const faille = (y) => demi + y * t;
    // Bas du coin : jamais sous le fond. Les deux failles suivent les blocs latéraux.
    const [yh, yb] = b ? [h, l] : dy < 0 ? [h, l].map((y) => (y * (E + dy)) / E) : [h + dy, i === 2 ? 0 : l + dy];
    const [wh, wb] = [yh, yb].map((y) => Math.max(0.02, faille(y - dy)));
    if (b === 0) { p[0] = c - wh + 2 * wh * u; p[2] = c - wb + 2 * wb * u; }
    else if (b === 1) { p[0] = c + wh + (L / 2 - wh) * u; p[2] = c + wb + (L / 2 - wb) * u; }
    else { p[0] = c - wh - (L / 2 - wh) * (1 - u); p[2] = c - wb - (L / 2 - wb) * (1 - u); }
    p[1] = Y0 + yh; p[3] = Y0 + yb; p[4] = (b === 0 ? 0 : b) + u * 2;
  };
  return [0, 1, -1].flatMap((b) => [0, 1, 2].map((i) => <Corps key={`${b}${i}`} profil={bloc(b, i)} cle={cle} face={matiere('sable', i)} dessus={matiere('sable', i)} relief={i ? null : (s, z) => 0.014 * fbm2(s * 9, z * 9, { octaves: 3 })} nu={40} nz={14} z={[-Z, Z]} />));
}
export function PosteMaquette({ m, r, actions, sel }) {
  const prise = prises(actions, sel);
  const verre = useMemo(() => materiauVerre(), []);
  const d = useRef(m.deplacement);
  const mur = useRef();
  useAnime((_, dt) => { d.current += (m.deplacement - d.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 4)); if (Math.abs(d.current - m.deplacement) < 0.01) d.current = m.deplacement; mur.current.position.x = L0 / 2 + d.current * CM + 0.045; });
  const regle = useToile((g, l, h) => { g.fillStyle = '#f7e9b0'; g.fillRect(0, 0, l, h); g.fillStyle = '#16203a'; g.font = `700 ${h * 0.4}px system-ui, sans-serif`; g.textAlign = 'center'; for (let i = 0; i <= 50; i++) { const x = (l * (i + 0.5)) / 51; g.fillRect(x - 1.5, 0, 3, i % 5 ? h * 0.22 : h * 0.4); if (i % 10 === 0) g.fillText(i, x, h * 0.86); } }, 'regle-boite', 1530, 80);
  const b = r.boite;
  const c = -L0 / 2 + (L0 + m.deplacement * CM) / 2;
  const noms = { plis: [['anticlinal', c + 0.02, 1.32], ['synclinal', c + 0.62, 0.98]], 'plis-serres': [['anticlinal', c + 0.02, 1.62], ['synclinal', c + 0.5, 1.12]], 'failles-inverses': [['faille inverse', c - 1.0, 0.98], ['bloc soulevé', c, 1.42]], 'failles-normales': [['faille normale', c - 1.0, 0.98], ['fossé', c, 0.86]], amincie: [['couches amincies', c, 1.0]], aucune: [] }[b.structure];
  return (
    <group position={[-0.1, 0, 0]}>
      <Interactif {...prise('boite-couches', { hauteurNom: 1.7 })}>
        <mesh position={[0.5, 0.06, 0]} material={plastiqueNoir()} castShadow receiveShadow><boxGeometry args={[L0 + 1.75, 0.12, 2 * Z + 0.3]} /></mesh>
        {m.matiere === 'pate' ? <Pate d={d} /> : <Sable d={d} />}
        <mesh position={[-L0 / 2 - 0.045, 0.75, 0]} castShadow><boxGeometry args={[0.08, 1.25, 2 * Z + 0.06]} /><meshStandardMaterial color="#c89b62" roughness={0.7} /></mesh>
        <group ref={mur}>
          <mesh position={[0, 0.75, 0]} castShadow><boxGeometry args={[0.08, 1.25, 2 * Z + 0.02]} /><meshStandardMaterial color="#c89b62" roughness={0.7} /></mesh>
          <mesh position={[0.55, 0.62, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow><cylinderGeometry args={[0.045, 0.045, 1.05, 20]} /></mesh>
          <mesh position={[1.08, 0.62, 0]} castShadow><sphereGeometry args={[0.13, 28, 20]} /><meshStandardMaterial color="#c0392b" roughness={0.4} /></mesh>
        </group>
        {[-1, 1].map((s) => <mesh key={s} position={[0.5, 0.78, s * (Z + 0.035)]} material={verre} renderOrder={5}><boxGeometry args={[L0 + 1.1, 1.3, 0.03]} /></mesh>)}
      </Interactif>
      <mesh position={[-L0 / 2 + 2.5, 0.075, Z + 0.156]}><planeGeometry args={[5.1, 0.13]} /><meshStandardMaterial map={regle} roughness={0.6} /></mesh>
      {noms.map(([t, x, y]) => <Etiquette key={t} position={[x, y, Z * 0.4]}>{t}</Etiquette>)}
      <Etiquette position={[L0 / 2 + m.deplacement * CM + 0.95, 0.98, 0]}>{m.deplacement === 0 ? 'bord mobile' : `${m.deplacement < 0 ? 'pousser' : 'tirer'} : ${fr(Math.abs(m.deplacement), 0)} cm`}</Etiquette>
    </group>
  );
}

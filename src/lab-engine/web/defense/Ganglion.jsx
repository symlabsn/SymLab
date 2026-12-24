'use client';
// Un ganglion coupé en deux pendant une angine : lymphe qui arrive avec des microbes, macrophages, lymphocytes qui se multiplient,
// anticorps qui sortent ; écran de suivi et pied à coulisse.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { DUREE_GANGLION, PARTIES, ganglion } from '@/lab-engine/models/defense/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { geoAnticorps } from '../svt3d/anticorps';
import { alea, fbm2, fbm3 } from '../svt3d/bruit';
import { noyau } from '../svt3d/cellules-sang';
import { boyau } from '../svt3d/corps';
import { ARRIVEES, FOLLICULES, partieEn, prises, surCoupe } from './noms';

const POLICE = 'system-ui, sans-serif';
const TAU = Math.PI * 2;
export const COURBES = [['microbes', '#ffd166', 'microbes'], ['lymphocytes', '#a9a0ff', 'lymphocytes'], ['anticorps', '#6fd3ff', 'anticorps']];
export function dessinerGanglion(g, W, H, m) {
  const t = []; for (let x = 0; x < m.t; x += 0.2) t.push(x); t.push(m.t); const v = t.map((x) => [x, ganglion(m.malade, x)]);
  dessinerGraphe(g, W, H, { axeX: { min: 0, max: DUREE_GANGLION, pas: 2 }, axeY: { min: 0, max: 100, pas: 20 }, titreX: 'jours', titreY: '%', series: COURBES.map(([k, couleur], i) => ({ couleur, l: 9 - i, points: v.map(([x, q]) => [x, 100 * q[k]]) })) });
  g.textBaseline = 'middle'; g.textAlign = 'right'; g.font = `800 ${H * 0.056}px ${POLICE}`; let x = W * 0.97; for (const [, c, s] of [...COURBES].reverse()) { g.fillStyle = c; g.fillText(s, x, H * 0.052); x -= g.measureText(s).width + W * 0.035; }
}
const contour = (k, n = 120) => Array.from({ length: n + 1 }, (_, i) => surCoupe((i / n) * TAU, k));
const R0 = 1.25;
/** Tissu de la coupe : capsule, sinus clair, zones B, zone T, cordons vers le hile. */
function peindreCoupe(g, W) {
  const X = (x) => W / 2 + (x / (2 * R0)) * W; const Y = (y) => W / 2 - (y / (2 * R0)) * W; const S = W / (2 * R0); const r = alea(12);
  const tracer = (k) => { g.beginPath(); contour(k).forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.closePath(); };
  g.fillStyle = '#d8b48a'; g.fillRect(0, 0, W, W); tracer(0.965); g.fillStyle = '#f3ddd6'; g.fill(); tracer(0.9); g.fillStyle = '#c9b2dc'; g.fill(); g.save(); g.clip();
  tracer(0.56); const f = g.createRadialGradient(X(0.1), Y(0), 0, X(0), Y(0), S * 0.62); f.addColorStop(0, '#edc9cf'); f.addColorStop(1, '#d3a9c9'); g.fillStyle = f; g.fill();
  for (let i = 0; i < 26; i++) { const a = (r() - 0.5) * 1.5; g.strokeStyle = i % 2 ? 'rgba(246,226,222,.85)' : 'rgba(178,120,160,.5)'; g.lineWidth = S * (0.018 + 0.022 * r()); g.lineCap = 'round'; const [x0, y0] = surCoupe(0, 0.98); const [x1, y1] = surCoupe(a * 1.5, 0.1 + 0.55 * r()); g.beginPath(); g.moveTo(X(x0 - 0.05), Y(y0 + a * 0.12)); g.quadraticCurveTo(X((x0 + x1) / 2), Y((y0 + y1) / 2 + a * 0.25), X(x1 - 0.12), Y(y1)); g.stroke(); }
  for (const [x, y, q] of FOLLICULES) { const h = g.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), S * q * 1.12); h.addColorStop(0, '#f0e6fb'); h.addColorStop(0.55, '#c4b0ea'); h.addColorStop(0.8, '#8f76cc'); h.addColorStop(1, 'rgba(143,118,204,0)'); g.fillStyle = h; g.beginPath(); g.arc(X(x), Y(y), S * q * 1.12, 0, TAU); g.fill(); }
  // Cloisons qui partent de la capsule
  for (let i = 0; i < 8; i++) { const a = 1.05 + ((i + 0.0) / 7) * (TAU - 2.1); const [u, v] = [surCoupe(a, 0.98), surCoupe(a, 0.62)]; g.strokeStyle = '#e4c49e'; g.lineWidth = S * 0.022; g.beginPath(); g.moveTo(X(u[0]), Y(u[1])); g.lineTo(X(v[0]), Y(v[1])); g.stroke(); }
  for (let i = 0; i < 5200; i++) { const [x, y] = [r() * W, r() * W]; g.fillStyle = fbm2(x / 60, y / 60) > 0 ? 'rgba(80,46,130,.17)' : 'rgba(255,240,250,.2)'; g.beginPath(); g.arc(x, y, S * 0.008, 0, 7); g.fill(); } g.restore();
}
const N = { b: 270, t: 210, mac: 22, mic: 60, ac: 34, sort: 26 };
function Cellules({ m, r }) {
  const refs = { b: useRef(), t: useRef(), mac: useRef(), macn: useRef(), mic: useRef(), ac: useRef(), sort: useRef() }; const o = useMemo(() => new THREE.Object3D(), []); const v = useRef({ ...r.g }); const but = useRef(r.g); but.current = r.g;
  const c = useMemo(() => {
    const q = alea(41); const b = Array.from({ length: N.b }, (_, i) => { const [x, y, R] = FOLLICULES[i % 9]; const a = i * 2.39996; const k = Math.sqrt((Math.floor(i / 9) + 0.5) / (N.b / 9)); return [x + Math.cos(a) * R * 1.02 * k, y + Math.sin(a) * R * 1.02 * k, q()]; });
    const t = []; while (t.length < N.t) { const [a, k] = [q() * TAU, 0.16 + 0.5 * Math.sqrt(q())]; const [x, y] = surCoupe(a, k); if (partieEn(x, y) === 'zoneT') t.push([x, y, q()]); }
    const mac = Array.from({ length: N.mac }, (_, i) => { const cote = i % 3 === 2; const a = cote ? (q() - 0.5) * 0.9 : 0.75 + ((i + q() * 0.6) / N.mac) * (TAU - 1.5); return [...surCoupe(a, cote ? 0.35 + 0.4 * q() : 0.925), q()]; });
    const mic = Array.from({ length: N.mic }, (_, i) => [ARRIVEES[i % 5], q(), q(), q()]); return { b, t, mac, mic };
  }, []);
  useAnime((t, dt) => {
    const w = v.current; for (const k of ['microbes', 'macrophages', 'lymphocytes', 'anticorps']) w[k] += (but.current[k] - w[k]) * Math.min(1, dt * 4);
    const poser = (ref, i, x, y, z, e, a = 0) => { o.position.set(x, y, z); o.rotation.set(0, 0, a); o.scale.setScalar(Math.max(1e-4, e)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }; const fini = (...l) => l.forEach((x) => { x.current.instanceMatrix.needsUpdate = true; });
    const part = 0.3 + 0.7 * w.lymphocytes; const plein = (i, n) => Math.min(1, Math.max(0, part * n - i));
    c.b.forEach(([x, y, a], i) => poser(refs.b, i, x + 0.005 * Math.sin(t * 1.1 + i), y + 0.005 * Math.cos(t + i), 0.012 + 0.02 * a, (0.021 + 0.006 * w.lymphocytes) * plein(i, N.b)));
    c.t.forEach(([x, y, a], i) => poser(refs.t, i, x + 0.008 * Math.sin(t * 0.8 + i * 2), y + 0.008 * Math.cos(t * 0.9 + i), 0.012 + 0.02 * a, 0.023 * plein(i, N.t)));
    c.mac.forEach(([x, y, a], i) => { const e = (0.036 + 0.02 * a) * (i / N.mac < 0.3 + 0.7 * w.macrophages ? 1 : 0); poser(refs.mac, i, x, y, 0.035, e * (1 + 0.08 * Math.sin(t * 2 + i))); poser(refs.macn, i, x, y, 0.045, e * 0.75, i); });
    c.mic.forEach(([a, q, k, h], i) => { const u = (q + t * 0.07) % 1; const [x0, y0] = surCoupe(a, 1.62 - 0.7 * Math.min(1, u * 1.7)); const s = Math.max(0, u * 1.7 - 1) / 0.7; const b = a + (h - 0.5) * 0.9 * s; const [x1, y1] = surCoupe(b, 0.925); const [x, y] = s > 0 ? [x1, y1] : [x0, y0]; poser(refs.mic, i, x + (k - 0.5) * 0.06, y + (h - 0.5) * 0.06, 0.05, i < w.microbes * N.mic ? 0.0155 * (1 - Math.max(0, s - 0.8) * 5) : 0); });
    for (let i = 0; i < N.ac; i++) { const u = (i / N.ac + t * 0.06) % 1; const y = 0.055 * Math.sin(i * 5.1); poser(refs.ac, i, 0.1 + u * 1.55, y * (0.4 + 0.6 * Math.min(1, u * 2)) + 0.05 * Math.sin(u * 5 + i), 0.06, i < w.anticorps * N.ac ? 0.026 : 0, i + t * 0.3); }
    for (let i = 0; i < N.sort; i++) { const u = (i / N.sort + t * 0.045) % 1; poser(refs.sort, i, 0.62 + u * 1.05, 0.06 * Math.sin(i * 3.7), 0.03, i < (0.25 + 0.75 * w.lymphocytes) * N.sort ? 0.023 : 0); }
    fini(...Object.values(refs));
  });
  const lym = (color) => <meshPhysicalMaterial color={color} roughness={0.4} clearcoat={0.5} />;
  const inst = (k, n, geo, mat) => <instancedMesh ref={refs[k]} args={[geo, undefined, n]} frustumCulled={false} raycast={() => null} castShadow={k === 'mac'}>{mat}</instancedMesh>;
  return (
    <>
      {inst('b', N.b, BILLE, lym('#4a79dc'))}{inst('t', N.t, BILLE, lym('#e98a3c'))}{inst('mac', N.mac, MACRO, <meshPhysicalMaterial color="#e9b9e6" roughness={0.4} clearcoat={0.5} transparent opacity={0.85} />)}{inst('macn', N.mac, noyau('monocyte'), lym('#6a37a8'))}
      {inst('mic', N.mic, BILLE, <meshPhysicalMaterial color="#f7c02a" emissive="#a06a00" emissiveIntensity={0.35} roughness={0.3} clearcoat={0.7} />)}{inst('ac', N.ac, geoAnticorps('X', '#1f7fd8', '#8cd0ff'), <meshPhysicalMaterial vertexColors roughness={0.4} />)}{inst('sort', N.sort, BILLE, lym('#7d8fe0'))}
    </>
  );
}
const BILLE = new THREE.SphereGeometry(1, 14, 10);
const MACRO = (() => { const g = new THREE.SphereGeometry(1, 24, 18); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const k = 1 + 0.5 * fbm3(x * 2.4, y * 2.4, z * 2.4, 3) + 0.22 * Math.max(0, Math.sin(Math.atan2(y, x) * 6)) ** 3; p.setXYZ(i, x * k, y * k, z * k * 0.6); } g.computeVertexNormals(); return g; })();
/** Vaisseau de la lymphe : tube clair et noueux, comme un collier. */
const noueux = (pts, r) => boyau(pts, (u) => r * (1 + 0.24 * Math.abs(Math.sin(u * Math.PI * 3.5))), 80, 18);
let formes = null;
function FORMES() {
  if (formes) return formes;
  // Moitié arrière du ganglion : le contour gonfle vers l'arrière.
  const coque = new THREE.PlaneGeometry(1, 1, 110, 34); const p = coque.attributes.position;
  for (let i = 0; i < p.count; i++) { const a = (p.getX(i) + 0.5) * TAU; const b = (p.getY(i) + 0.5) * (Math.PI / 2); const [x, y] = surCoupe(a, 1); const q = Math.cos(b); const k = 1 + 0.02 * fbm3(x * 5, y * 5, b * 3, 3); p.setXYZ(i, x * q * k, y * q * k, -Math.sin(b) * 0.68 * k); } coque.computeVertexNormals();
  const entier = new THREE.SphereGeometry(1, 56, 40); const w = entier.attributes.position;
  for (let i = 0; i < w.count; i++) { const [x, y, z] = [w.getX(i), w.getY(i), w.getZ(i)]; const q = Math.hypot(x, y); const [u, v] = surCoupe(Math.atan2(y, x), q); const k = 1 + 0.03 * fbm3(x * 3, y * 3, z * 3, 3); w.setXYZ(i, u * k, v * k, z * 0.68 * k); } entier.computeVertexNormals();
  const s = new THREE.Shape(); contour(1, 140).forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const face = new THREE.ShapeGeometry(s, 1); const u = face.attributes.uv; const f = face.attributes.position; for (let i = 0; i < f.count; i++) u.setXY(i, 0.5 + f.getX(i) / (2 * R0), 0.5 + f.getY(i) / (2 * R0));
  const arr = ARRIVEES.map((a) => { const l = [1.72, 1.5, 1.25, 0.95].map((k, i) => { const [x, y] = surCoupe(a + 0.07 * Math.sin(i * 2 + a), k); return [x, y, 0.005]; }); return noueux(l, 0.062); });
  const sor = noueux([[0.52, 0, 0], [0.85, 0.01, 0.01], [1.2, -0.02, 0.01], [1.72, 0.02, 0]], 0.095);
  const art = boyau([[0.45, 0.16, -0.06], [0.8, 0.2, -0.04], [1.2, 0.24, -0.05], [1.7, 0.3, -0.06]], 0.042, 40, 14); const vei = boyau([[0.45, -0.17, -0.06], [0.8, -0.2, -0.04], [1.2, -0.25, -0.05], [1.7, -0.3, -0.06]], 0.055, 40, 14);
  return (formes = { coque, entier, face, arr, sor, art, vei });
}
function Geant({ m, r, actions }) {
  const f = FORMES(); const tex = useToile((g, w) => peindreCoupe(g, w), 'coupe-ganglion', 1024, 1024); const ref = useRef(); const e = useRef(0.8); const but = useRef(0); but.current = 0.8 + 0.2 * r.g.lymphocytes;
  useAnime((t, dt) => { e.current += (but.current - e.current) * Math.min(1, dt * 3); ref.current.scale.setScalar(e.current); });
  const lymphe = <meshPhysicalMaterial color="#bfe3a4" roughness={0.25} clearcoat={0.8} transparent opacity={0.45} depthWrite={false} side={THREE.DoubleSide} />;
  const partie = (id) => ({ nom: PARTIES[id].nom, halo: false, onSelect: () => actions.partie(id) });
  const rep = m.partie && REPERES[m.partie];
  return (
    <group ref={ref}>
      <Interactif {...partie('capsule')} hauteurNom={1.3}><mesh geometry={f.coque} castShadow receiveShadow><meshPhysicalMaterial color="#dcb78d" roughness={0.45} clearcoat={0.35} side={THREE.DoubleSide} /></mesh></Interactif>
      <Interactif nom="Coupe du ganglion" halo={false} hauteurNom={1.3} onSelect={(ev) => { const p = ev.object.worldToLocal(ev.point.clone()); actions.partie(partieEn(p.x, p.y)); }}><mesh geometry={f.face} receiveShadow><meshStandardMaterial map={tex} roughness={0.55} /></mesh></Interactif>
      <Interactif {...partie('arrivee')} hauteurNom={1.55}>{f.arr.map((g, i) => <mesh key={i} geometry={g} renderOrder={6}>{lymphe}</mesh>)}</Interactif>
      <Interactif {...partie('sortie')} hauteurNom={0.35}><mesh geometry={f.sor} renderOrder={6}>{lymphe}</mesh></Interactif>
      <mesh geometry={f.art} castShadow raycast={() => null}><meshPhysicalMaterial color="#cf2a22" roughness={0.35} clearcoat={0.6} /></mesh><mesh geometry={f.vei} castShadow raycast={() => null}><meshPhysicalMaterial color="#4a5fae" roughness={0.35} clearcoat={0.6} /></mesh>
      <Cellules m={m} r={r} />
      {rep && <mesh position={[rep[0], rep[1], 0.07]} raycast={() => null}><torusGeometry args={[rep[2], 0.014, 10, 60]} /><meshBasicMaterial color="#ffd23c" toneMapped={false} /></mesh>}
    </group>
  );
}
const REPERES = { capsule: [...surCoupe(2.55, 0.985), 0.1], macrophages: [...surCoupe(3.35, 0.93), 0.11], follicules: [FOLLICULES[3][0], FOLLICULES[3][1], 0.19], zoneT: [-0.12, -0.05, 0.34], arrivee: [...surCoupe(ARRIVEES[1], 1.36), 0.14], sortie: [1.25, 0, 0.16] };
const K = 0.42; // unités de scène pour 1 cm
/** Pied à coulisse : le vrai ganglion est entre les mâchoires, la règle est graduée en centimètres. */
function PiedCoulisse({ m, r, g }) {
  const coul = useRef(); const gan = useRef(); const d = useRef(r.g.diametre); const but = useRef(r.g.diametre); but.current = r.g.diametre;
  const regle = useToile((c, w, h) => { c.fillStyle = '#dfe5ea'; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = '#1c2d44'; c.textAlign = 'center'; c.textBaseline = 'middle'; const u = w / 4.2; for (let i = 0; i <= 40; i++) { const x = u * 0.1 + (i * u) / 10; c.lineWidth = i % 10 ? 2 : 4; c.beginPath(); c.moveTo(x, h); c.lineTo(x, h * (i % 10 ? (i % 5 ? 0.72 : 0.58) : 0.45)); c.stroke(); if (i % 10 === 0) { c.font = `800 ${h * 0.34}px ${POLICE}`; c.fillText(i / 10, Math.max(h * 0.2, x), h * 0.24); } } }, 'regle-coulisse', 1050, 90);
  useAnime((t, dt) => { d.current += (but.current - d.current) * Math.min(1, dt * 4); const ouvert = g.current.nom === 'mesurer' && g.current.u < 1 ? 0.25 * Math.max(0, 1 - g.current.u * 2.2) : 0; coul.current.position.x = (d.current + ouvert) * K; const L = d.current * K; gan.current.scale.setScalar(L / 2.3); gan.current.position.set(L / 2, -0.03 - 0.42 * L, 0.03); });
  const f = FORMES(); const acier = inox(); const bec = (s) => { const x = new THREE.Shape(); x.moveTo(0, 0); x.lineTo(0, -0.78); x.lineTo(s * 0.06, -0.8); x.lineTo(s * 0.24, -0.2); x.lineTo(s * 0.24, 0); return x; };
  const [fixe, mobile] = useMemo(() => [-1, 1].map((s) => new THREE.ExtrudeGeometry(bec(s), { depth: 0.05, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 })), []);
  return (
    <group>
      <mesh position={[0.72, 0.09, 0.025]} material={acier} castShadow><boxGeometry args={[2.0, 0.19, 0.05]} /></mesh><mesh position={[2.1 * K - 0.1 * K, 0.09, 0.052]}><planeGeometry args={[4.2 * K, 0.16]} /><meshBasicMaterial map={regle} toneMapped={false} /></mesh>
      <mesh geometry={fixe} material={acier} castShadow />
      <group ref={coul}><mesh geometry={mobile} material={acier} castShadow /><mesh position={[0.16, 0.09, -0.02]} material={acier} castShadow><boxGeometry args={[0.32, 0.25, 0.06]} /></mesh><mesh position={[0, 0.02, 0.06]} rotation={[0, 0, Math.PI]}><coneGeometry args={[0.022, 0.07, 3]} /><meshBasicMaterial color="#c9281c" toneMapped={false} /></mesh><mesh position={[0.2, 0.25, 0]} material={plastiqueNoir()} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.045, 0.045, 0.06, 20]} /></mesh></group>
      <group ref={gan}><mesh geometry={f.entier} rotation={[0, 0, -Math.PI / 2]} castShadow><meshPhysicalMaterial color="#cf9f7e" roughness={0.42} clearcoat={0.6} /></mesh></group>
    </group>
  );
}
export function PosteGanglion({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 1.8);
  const legende = useToile((c, w, h) => { c.fillStyle = '#fdfbf4'; c.fillRect(0, 0, w, h); c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = `700 ${h * 0.24}px ${POLICE}`; [['lymphocytes B', '#4a79dc'], ['lymphocytes T', '#e98a3c'], ['macrophages', '#b56ab8'], ['microbes', '#f0b41e']].forEach(([t, q], i) => { const [x, y] = [w * (0.05 + (i % 2) * 0.5), h * (0.28 + Math.floor(i / 2) * 0.45)]; c.fillStyle = q; c.beginPath(); c.arc(x, y, h * 0.1, 0, 7); c.fill(); c.fillStyle = '#10233f'; c.fillText(t, x + h * 0.18, y + h * 0.01); }); }, 'legende-ganglion', 760, 170);
  return (
    <>
      <Interactif {...prise('ganglion-geant', { nom: undefined })} position={[-0.56, 1.98, 0]} rotation={[0, 0.08, 0]}><Geant m={m} r={r} actions={actions} /></Interactif>
      <mesh position={[-0.58, 0.5, -0.35]} material={inox()} castShadow><cylinderGeometry args={[0.045, 0.045, 1.0, 20]} /></mesh><mesh position={[-0.58, 0.05, -0.35]} castShadow receiveShadow><cylinderGeometry args={[0.6, 0.66, 0.1, 48]} /><meshPhysicalMaterial color="#3b2a20" roughness={0.45} clearcoat={0.5} /></mesh>
      <group position={[-0.98, 0.02, 1.0]} rotation={[-0.2, 0, 0]}><mesh position={[0, 0.2, -0.02]} castShadow><boxGeometry args={[1.7, 0.4, 0.03]} /><meshStandardMaterial color="#d8d2c2" /></mesh><mesh position={[0, 0.2, 0]}><planeGeometry args={[1.66, 0.37]} /><meshBasicMaterial map={legende} toneMapped={false} /></mesh></group>
      <Interactif nom="Suivi du ganglion" halo={false} hauteurNom={3.7} onSelect={() => actions.voir('ganglion-geant')} position={[2.04, 0, -0.9]} rotation={[0, -0.1, 0]}><Moniteur dessiner={(c, w, h) => dessinerGanglion(c, w, h, m)} cle={`${m.malade}${Math.round(m.t * 10)}`} l={1.6} h={1.24} pied={2.05} /></Interactif>
      <Interactif {...prise('pied-coulisse', { hauteurNom: 0.45, onSelect: () => actions.mesurer() })} position={[1.17, 1.5, 0.3]} rotation={[0, -0.05, 0]} scale={0.8}><PiedCoulisse m={m} r={r} g={g} /><mesh position={[1.5, -0.9, -0.12]} material={inox()}><cylinderGeometry args={[0.03, 0.03, 1.95, 14]} /></mesh></Interactif>
      <Ecriteau texte={`jour ${fr(m.t, 0)} : ${fr(r.g.diametre, 1)} cm`} sous={m.malade ? 'angine' : 'gorge saine'} fond="#10233f" encre="#ffffff" l={1.3} h={0.36} position={[1.68, 0.24, 0.42]} />
    </>
  );
}


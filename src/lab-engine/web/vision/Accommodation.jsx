'use client';
// Mise au point : objet sur un rail, œil ouvert, rayons, œil vivant vu de face et image reçue.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LOIN } from '@/lab-engine/models/vision/modele';
import { useSuivi } from '../cadre/pieces';
import { une } from '../commun/mesures';
import { Tablette } from '../lentilles/Banc';
import { CRISTALLIN, OeilCoupe, RETINE } from '../optique/OeilCoupe';
import { toile } from '../optique/Projection';
import { Pied, Rayon } from '../optique/Rail';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { Etiquette, Interactif, Laboratoire, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { VueNette, vueDe } from './images';
import { prises } from './noms';

const nb = (x, d = 1) => Number(x.toFixed(d)).toLocaleString('fr-FR').replace('-', '−');
export const exagere = (e) => Math.max(-0.55, Math.min(0.55, e * 0.16));
/** Rayons d'un point : de l'objet à la rétine, en passant par le verre et le cristallin. `haut` : écartement. */
export function Rayons({ C, R, xo, parallele, ecart, haut = 0.26, verre = null, dv = 0, couleur = '#ffd23a', plan = 0 }) {
  const [cx, cy, z] = [C[0], C[1], C[2] + 0.02];
  const [xc, xr] = [cx + CRISTALLIN * R, cx + RETINE * R];
  const xf = xr + exagere(ecart) * R;
  // `plan` = 1 : faisceau couché (horizontal), dessiné dans la profondeur.
  const P = (x, h) => (plan ? [x, cy, z + h * 0.9] : [x, cy + h, z]);
  return [haut, 0, -haut].map((h, i) => {
    const hs = parallele ? h : 0;
    const hv = verre === null ? 0 : hs + ((h - hs) * (verre - xo)) / (xc - xo);
    const hc = h * (1 + dv);
    const fin = hc * (1 - (xr - xc) / (xf - xc));
    return (
      <group key={i}>
        {verre === null ? <Rayon de={P(xo, hs)} vers={P(xc, h)} taille={0.5} couleur={couleur} /> : <><Rayon de={P(xo, hs)} vers={P(verre, hv)} taille={0.5} couleur={couleur} /><Rayon de={P(verre, hv)} vers={P(xc, hc)} taille={0.5} couleur={couleur} /></>}
        <Rayon de={P(xc, hc)} vers={P(xr, fin)} taille={0.4} couleur={couleur} />
        {ecart > 0.3 && <Rayon de={P(xr, fin)} vers={P(xf, 0)} r={0.006} fleches={false} opacite={0.4} couleur={couleur} />}
      </group>
    );
  });
}
export function Foyer({ C, R, ecart, dx = 0 }) {
  const net = Math.abs(ecart) <= 0.3;
  const x = C[0] + (RETINE + exagere(net ? 0 : ecart)) * R + dx;
  return (
    <>
      <mesh position={[x, C[1], C[2] + 0.04]} renderOrder={12}><sphereGeometry args={[0.042, 18, 14]} /><meshBasicMaterial color={net ? '#38e07b' : '#ff4d36'} toneMapped={false} depthTest={false} transparent /></mesh>
      <Etiquette position={[Math.min(C[0] + 0.62 * R, x + (ecart < -0.3 ? -0.3 : -0.18)), C[1] - 0.42, C[2] + 0.1]} variante={net ? 'fg-aire' : 'fg-mesure'}>{net ? 'image sur la rétine' : ecart < 0 ? 'image avant la rétine' : 'image derrière la rétine'}</Etiquette>
    </>
  );
}

/* ---------- Œil vivant ---------- */
const irisFace = () =>
  toile('vi-iris', 1024, 256, (g, l, h) => {
    const r = alea(9);
    const d = g.createLinearGradient(0, 0, 0, h);
    for (const [k, c] of [[0, '#120804'], [0.1, '#2b150a'], [0.45, '#6e3f1c'], [0.62, '#8a5426'], [0.9, '#2f190c'], [1, '#0d0603']]) d.addColorStop(k, c);
    g.fillStyle = d;
    g.fillRect(0, 0, l, h);
    for (let i = 0; i < 900; i++) {
      const x = r() * l;
      g.strokeStyle = r() > 0.55 ? `rgba(214,150,84,${0.05 + r() * 0.3})` : `rgba(20,8,3,${0.1 + r() * 0.32})`;
      g.lineWidth = 0.8 + r() * 2.4;
      g.beginPath();
      g.moveTo(x, h * (0.25 + 0.7 * r()));
      g.bezierCurveTo(x + (r() - 0.5) * 16, h * 0.4, x + (r() - 0.5) * 16, h * 0.7, x + (r() - 0.5) * 8, 4);
      g.stroke();
    }
  });
const blancTex = () =>
  toile('vi-blanc', 512, 512, (g, l) => {
    g.fillStyle = '#f1eee9';
    g.fillRect(0, 0, l, l);
    const r = alea(14);
    const v = (x, y, a, w) => { while (w > 0.4) { const [p, q] = [x + Math.cos(a) * 6, y + Math.sin(a) * 6]; g.strokeStyle = `rgba(190,60,52,${0.1 + 0.12 * w})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(p, q); g.stroke(); a += (r() - 0.5) * 0.8; if (r() > 0.92) v(p, q, a + 0.8, w * 0.6); [x, y, w] = [p, q, w * 0.95]; } };
    for (let i = 0; i < 26; i++) { const a = r() * 6.28; v(l / 2 + Math.cos(a) * l * 0.5, l / 2 + Math.sin(a) * l * 0.5, a + Math.PI + (r() - 0.5), 1.9); }
  });
const peauTex = () => toile('vi-peau', 512, 512, (g, l) => { g.fillStyle = '#7d4f35'; g.fillRect(0, 0, l, l); const r = alea(2); for (let i = 0; i < 4200; i++) { g.fillStyle = r() > 0.5 ? `rgba(168,112,78,${r() * 0.16})` : `rgba(62,34,20,${r() * 0.2})`; g.beginPath(); g.arc(r() * l, r() * l, 0.6 + r() * 3.4, 0, 7); g.fill(); } });
/** Forme de la fente : amande de demi-largeur 1,02 ; `o` : ouverture. */
const amande = (o, k = 1) => (x) => o * k * Math.pow(Math.max(0, 1 - (x / 1.02) ** 2), 0.62);
/** Peau autour de l'œil : plaque ronde bombée, percée par la fente. Reconstruite pendant le clignement. */
function Paupieres({ ouvert }) {
  const N = 64;
  const [haut, bas] = useMemo(() => [1, -1].map(() => new THREE.PlaneGeometry(1, 1, N, 14)), []);
  const cils = useRef();
  const dernier = useRef(-1);
  useFrame(() => {
    const o = ouvert.current;
    if (Math.abs(o - dernier.current) < 0.002) return;
    dernier.current = o;
    for (const [g, s] of [[haut, 1], [bas, -1]]) {
      const p = g.attributes.position;
      const f = amande(s > 0 ? 0.66 : 0.44, s > 0 ? o : 0.55 + 0.45 * o);
      for (let j = 0; j <= 14; j++)
        for (let i = 0; i <= N; i++) {
          const x = -1.62 + (3.24 * i) / N;
          const t = j / 14;
          const y0 = Math.abs(x) < 1.02 ? f(x) : 0;
          const y1 = Math.sqrt(Math.max(0, 1.62 ** 2 - x * x));
          const y = y0 + (y1 - y0) * t;
          const rr = Math.hypot(x, y);
          // Bord de paupière épais, pli au-dessus, puis arrondi.
          const dome = Math.sqrt(Math.max(0, 1.14 ** 2 - Math.min(1.12, Math.hypot(x * 0.92, y * 0.95)) ** 2));
          const pli = s > 0 ? -0.05 * Math.exp(-(((t - 0.3) / 0.05) ** 2)) * Math.max(0, 1 - Math.abs(x) / 1.3) : -0.025 * Math.exp(-(((t - 0.36) / 0.06) ** 2)) * Math.max(0, 1 - Math.abs(x) / 1.1);
          const z = Math.max(0.52 * (1 - Math.max(0, rr - 1.05) * 0.4), dome) + pli - (j === 0 ? 0.1 : 0);
          p.setXYZ(j * (N + 1) + i, x, s * y, z);
        }
      p.needsUpdate = true;
      g.computeVertexNormals();
    }
    if (cils.current) {
      const f = amande(0.66, o);
      cils.current.children.forEach((c, i) => { const x = -0.94 + (1.88 * i) / 33; c.position.set(x, f(x) + 0.01, Math.sqrt(Math.max(0.12, 1.16 ** 2 - x * x - f(x) ** 2))); c.rotation.set(-1.15 + 0.5 * (1 - o), 0, -x * 0.6); });
    }
  });
  const m = une('vi-peau', () => new THREE.MeshPhysicalMaterial({ map: peauTex(), roughness: 0.6, sheen: 0.3, side: THREE.DoubleSide }));
  const cil = une('vi-cil', () => { const g = new THREE.ConeGeometry(0.014, 0.3, 6); g.translate(0, 0.15, 0); return g; });
  return (
    <>
      <mesh geometry={haut} material={m} castShadow frustumCulled={false} />
      <mesh geometry={bas} material={m} castShadow frustumCulled={false} />
      <group ref={cils}>{Array.from({ length: 34 }, (_, i) => <mesh key={i} geometry={cil} material={plastiqueNoir()} />)}</group>
      <group position={[0, 1.18, 0.66]}>{Array.from({ length: 60 }, (_, i) => { const x = -1 + (2 * (i % 30)) / 29; return <mesh key={i} geometry={cil} material={plastiqueNoir()} position={[x, 0.2 * (1 - x * x) + (i > 29 ? 0.06 : 0) - 0.05, -0.16 * x * x]} rotation={[0.3, 0, -1.15 - 0.3 * x]} scale={[1.2, 0.75, 1.2]} />; })}</group>
    </>
  );
}
/** `p` : diamètre de la pupille en mm (l'iris entier mesure 12 mm). `lum` : éclairage de 0 à 1. */
export function OeilVivant({ p, lum = 1, ...props }) {
  const ouvert = useRef(1);
  const globe = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const g = useMemo(() => new THREE.RingGeometry(0.1, 0.46, 72, 10), []);
  const pose = useRef(null);
  useSuivi(p, (d) => {
    // La pupille est le bord intérieur de l'anneau : les fibres se tassent ou s'étirent.
    const q = g.attributes.position;
    const uv = g.attributes.uv;
    const r0 = (d / 12) * 0.46;
    for (let j = 0; j <= 10; j++)
      for (let i = 0; i <= 72; i++) {
        const k = j * 73 + i;
        const a = (i / 72) * Math.PI * 2;
        const r = r0 + ((0.46 - r0) * j) / 10;
        q.setXYZ(k, r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - r * r) + 0.012 - 0.02 * (1 - r / 0.46));
        uv.setXY(k, (i / 72) * 2, 1 - j / 10);
      }
    q.needsUpdate = true;
    uv.needsUpdate = true;
    g.computeVertexNormals();
    pose.current = d;
  }, 3);
  useFrame(() => {
    if (!anime) return;
    const t = TEMPS.value % 4.6;
    ouvert.current = (t < 0.22 ? Math.abs(Math.cos((t / 0.22) * Math.PI)) : 1) * (1 - 0.16 * Math.max(0, lum - 0.6));
    if (globe.current) globe.current.rotation.set(0.03 * Math.sin(TEMPS.value * 0.7), 0.05 * Math.sin(TEMPS.value * 0.43), 0);
    invalidate();
  });
  const iris = irisFace();
  iris.wrapS = THREE.RepeatWrapping;
  return (
    <group {...props}>
      <group ref={globe}>
        <mesh castShadow><sphereGeometry args={[1, 56, 40]} /><meshPhysicalMaterial map={blancTex()} roughness={0.25} clearcoat={0.8} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><sphereGeometry args={[1.003, 48, 12, 0, Math.PI * 2, 0, 0.475]} /><meshBasicMaterial color="#050406" /></mesh>
        <mesh geometry={g}><meshStandardMaterial map={iris} roughness={0.5} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0, 0.42]} rotation={[Math.PI / 2, 0, 0]} renderOrder={4}><sphereGeometry args={[0.7, 48, 32, 0, Math.PI * 2, 0, 0.8]} /><meshPhysicalMaterial transparent opacity={0.13} roughness={0.02} clearcoat={1} envMapIntensity={3} depthWrite={false} /></mesh>
      </group>
      <Paupieres ouvert={ouvert} />
    </group>
  );
}
/** Loupe ronde qui montre l'œil vivant, sous une lampe. */
function VueDeFace({ m, r }) {
  const lum = m.lumiere / 10;
  return (
    <group>
      <mesh position={[0, 0, 0.1]} material={plastiqueNoir()} castShadow><torusGeometry args={[0.62, 0.05, 16, 72]} /></mesh>
      <group scale={0.375}><OeilVivant p={r.pupille} lum={lum} /></group>
      <pointLight position={[0.25, 0.9, 1.1]} intensity={0.15 + 2.6 * lum * lum} distance={2.4} color="#fff3d6" />
      <mesh position={[0, 0.84, 0.42]} rotation={[0.9, 0, 0]} castShadow><coneGeometry args={[0.2, 0.26, 32, 1, true]} /><meshStandardMaterial color="#27507a" side={THREE.DoubleSide} roughness={0.4} /></mesh>
      <mesh position={[0, 0.78, 0.47]}><sphereGeometry args={[0.075, 20, 14]} /><meshBasicMaterial color={new THREE.Color('#fff0c0').multiplyScalar(0.15 + 0.85 * lum)} toneMapped={false} /></mesh>
      <mesh position={[0, -0.92, 0]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, 0.66, 14]} /></mesh>
    </group>
  );
}
const C = [0.86, 1.32, 0.25];
const R = 1.02;
/** Place de l'objet sur le rail (échelle resserrée au loin). */
const xObjet = (d) => -0.42 - 1.4 * (Math.log(d / 5) / Math.log(20));
export function PosteAccommodation({ m, r, actions, sel }) {
  const I = prises(actions, sel);
  const loin = m.distance >= LOIN;
  const tel = useRef();
  useSuivi(loin ? -2.1 : Math.max(-2.1, xObjet(m.distance)), (x) => tel.current?.position.setX(x), 6);
  const xo = Math.max(-2.1, xObjet(m.distance));
  const lum = 0.1 + 0.9 * (m.lumiere / 10) ** 0.7;
  return (
    <>
      <Laboratoire table={[16, 7]} soleil={[-0.4, 0.85, 0.45]} etendueOmbres={4.5} />
      <Interactif {...I('oeil-coupe', { rayon: R, hauteurNom: 2.62, position: [C[0], 0, C[2]] })}>
        <group position={[0, C[1], 0]}><OeilCoupe scale={R} effort={Math.min(1, m.effort / 10)} pupille={0.05 + ((r.pupille - 2) / 6) * 0.25} /></group>
        <Pied z={-0.3} h={C[1] - R + 0.1} r={0.45} />
      </Interactif>
      <Interactif {...I('livre-rail', { rayon: 0.4, hauteurNom: 2.15, position: [0, 0, C[2]] })}>
        <mesh position={[-1.25, 0.06, 0]} material={inox()} castShadow receiveShadow><boxGeometry args={[2.0, 0.08, 0.16]} /></mesh>
        {[-2.2, -0.3].map((x) => <mesh key={x} position={[x, 0.05, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.12, 0.1, 0.4]} /></mesh>)}
        <group ref={tel} visible={!loin}>
          <mesh position={[0, 0.16, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.2, 0.14, 0.26]} /></mesh>
          <mesh position={[0, 0.55, 0]} material={inox()} castShadow><cylinderGeometry args={[0.025, 0.025, 0.7, 14]} /></mesh>
          <group position={[0, C[1], 0]} rotation={[0, Math.PI / 2 - 0.5, 0]}>
            <mesh castShadow><boxGeometry args={[0.44, 0.8, 0.045]} /><meshStandardMaterial color="#14181f" roughness={0.3} /></mesh>
            <mesh position={[0, 0, 0.0235]}><planeGeometry args={[0.4, 0.74]} /><meshBasicMaterial map={ecranTel()} toneMapped={false} /></mesh>
          </group>
        </group>
      </Interactif>
      {loin && <Etiquette position={[-1.55, C[1] + 0.52, C[2]]}>lumière venue du baobab, loin</Etiquette>}
      {!loin && <Etiquette position={[xo, C[1] - 0.6, C[2]]} variante="fg-mesure">{`${nb(m.distance, 0)} cm`}</Etiquette>}
      <Rayons C={C} R={R} xo={loin ? -2.75 : xo} parallele={loin} ecart={r.net ? 0 : r.ecart} haut={0.1 + ((r.pupille - 2) / 6) * 0.16} />
      <Foyer C={C} R={R} ecart={r.ecart} />
      <Etiquette position={[C[0] + CRISTALLIN * R, C[1] + 0.66, C[2] + 0.1]}>{m.effort < 0.3 ? 'cristallin aplati' : m.effort >= r.max - 0.05 ? 'bombé au maximum' : 'cristallin bombé'}</Etiquette>
      <Tablette l={2.35} h={1.47} titre={`Ce que voit l’œil, ${m.age} ans`} position={[-1.0, 2.98, -1.35]} rotation={[0, 0.12, 0]}>
        <VueNette l={2.35} h={1.47} quoi={loin ? 'paysage' : 'message'} ex={r.ecart} lum={lum} />
      </Tablette>
      <Interactif {...I('oeil-vivant', { rayon: 0.6, hauteurNom: 1.15, position: [1.5, 2.98, -0.7] })}><VueDeFace m={m} r={r} /></Interactif>
      <mesh position={[1.5, 1.05, -0.95]} material={inox()} castShadow><cylinderGeometry args={[0.035, 0.035, 2.1, 14]} /></mesh>
      <Etiquette position={[1.5, 2.2, -0.6]} variante="fg-mesure">{`pupille ${nb(r.pupille)} mm`}</Etiquette>
    </>
  );
}
/** Écran du téléphone : le milieu de la vue « message ». */
const ecranTel = () => une('vi-tel', () => { const t = vueDe('message').clone(); t.repeat.set(552 / 1024, 1); t.offset.set(236 / 1024, 0); t.needsUpdate = true; return t; });

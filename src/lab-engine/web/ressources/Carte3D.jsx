'use client';
// Carte du Sénégal en relief : terre découpée dans la mer, fleuves peints, douze ressources posées à leur place.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RESSOURCES, juste } from '@/lab-engine/models/ressources/modele';
import { TEMPS, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { fbm2, lisse } from '../svt3d/bruit';
import { Bosquets } from '../svt3d/diorama';
import { rocher } from '../svt3d/geometrie';
import { fondre } from '../svt3d/village';
import { Eau } from '../commun/eau';
import { GAMBIE, SENEGAL, VOISINS } from '../commun/senegal';
import { Poisson } from './Poisson';

const K = 1.42;
const C = Math.cos((14.5 * Math.PI) / 180);
const BORDS = { o: -18.6, e: -10.9, s: 11.75, n: 17.2 };
export const lieu = (lon, lat) => [(lon + 14.75) * C * K, -(lat - 14.45) * K];
const [X0, Z1] = lieu(BORDS.o, BORDS.s);
const [X1, Z0] = lieu(BORDS.e, BORDS.n);
export const L = X1 - X0;
export const P = Z1 - Z0;
const FLEUVES = {
  senegal: [-12.24, 14.78, -12.5, 14.95, -13.0, 15.35, -13.4, 16.0, -14.0, 16.4, -14.6, 16.64, -15.1, 16.66, -15.6, 16.55, -16.05, 16.5, -16.35, 16.2, -16.48, 15.95],
  faleme: [-12.24, 14.78, -12.1, 14.3, -11.98, 13.9, -12.0, 13.55, -11.6, 13.35, -11.45, 13.0, -11.4, 12.5],
  gambie: [-16.6, 13.47, -16.0, 13.42, -15.4, 13.5, -14.8, 13.55, -14.2, 13.45, -13.8, 13.42, -13.5, 13.1, -12.9, 13.02, -12.2, 12.58, -12.1, 12.35],
  casamance: [-16.78, 12.56, -16.2, 12.62, -15.7, 12.7, -15.3, 12.9, -14.9, 12.95, -14.5, 12.9],
  saloum: [-16.75, 13.85, -16.4, 13.95, -16.1, 14.12, -15.7, 14.2],
};
const VILLES = [['Dakar', -17.44, 14.72, 1], ['Saint-Louis', -16.49, 16.02], ['Kaolack', -16.07, 14.15], ['Matam', -13.25, 15.65], ['Tambacounda', -13.67, 13.77], ['Kédougou', -12.18, 12.56], ['Ziguinchor', -16.27, 12.58]];
const paires = (l) => Array.from({ length: l.length / 2 }, (_, i) => [l[2 * i], l[2 * i + 1]]);

let carte = null;
/** Peint la carte et garde le masque des terres. */
function peindre() {
  if (carte) return carte;
  const W = 1280;
  const H = Math.round((W * P) / L);
  const X = (lon) => ((lon - BORDS.o) / (BORDS.e - BORDS.o)) * W;
  const Y = (lat) => ((BORDS.n - lat) / (BORDS.n - BORDS.s)) * H;
  const toile = () => Object.assign(document.createElement('canvas'), { width: W, height: H });
  const trace = (g, l) => {
    g.beginPath();
    paires(l).forEach(([a, b], i) => (i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b))));
  };
  const cm = toile();
  const gm = cm.getContext('2d', { willReadFrequently: true });
  gm.fillStyle = '#000';
  gm.fillRect(0, 0, W, H);
  for (const [l, c] of [...VOISINS.map((v) => [v, '#00f']), [GAMBIE, '#0f0'], [SENEGAL, '#f00']]) {
    trace(gm, l);
    gm.closePath();
    gm.fillStyle = c;
    gm.fill();
    gm.strokeStyle = c;
    gm.lineWidth = c === '#f00' ? 1 : 3;
    gm.stroke();
  }
  const masque = gm.getImageData(0, 0, W, H).data;
  const c = toile();
  const g = c.getContext('2d');
  const im = g.createImageData(W, H);
  const V = (r, v, b) => [r, v, b];
  const NORD = V(214, 184, 132);
  const MIL = V(178, 163, 92);
  const SUD = V(76, 118, 52);
  const HAUT = V(150, 112, 74);
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const k = (j * W + i) * 4;
      const lon = BORDS.o + (i / W) * (BORDS.e - BORDS.o);
      const lat = BORDS.n - (j / H) * (BORDS.n - BORDS.s);
      const terre = masque[k] + masque[k + 1] + masque[k + 2] > 128;
      const b = fbm2(lon * 3.1 + 40, lat * 3.1 + 7, { octaves: 5 });
      const f = fbm2(lon * 22 + 9, lat * 22, { octaves: 2 });
      let q;
      if (!terre) q = V(176, 205, 196);
      else {
        const t = lat + b * 0.45;
        const u = lisse(12.9, 14.0, t);
        const v = lisse(14.0, 15.6, t);
        const m = lisse(-13.0, -11.9, lon) * lisse(13.6, 12.7, lat) * 0.65;
        q = SUD.map((s, n) => { const a = s + (MIL[n] - s) * u; const z = a + (NORD[n] - a) * v; return z + (HAUT[n] - z) * m; });
        const e = 1 + b * 0.22 + f * 0.16;
        q = q.map((x) => x * e);
        if (masque[k] < 100) q = q.map((x) => x * 0.62 + 78);
      }
      im.data.set([q[0], q[1], q[2], 255], k);
    }
  g.putImageData(im, 0, 0);
  g.lineCap = g.lineJoin = 'round';
  // frontière, puis fleuves
  trace(g, SENEGAL);
  g.strokeStyle = 'rgba(96,58,24,0.85)';
  g.lineWidth = 4;
  g.stroke();
  for (const [n, l] of Object.entries(FLEUVES)) {
    trace(g, l);
    g.strokeStyle = '#6f9b4e';
    g.lineWidth = n === 'senegal' ? 13 : 9;
    g.stroke();
    g.strokeStyle = '#2f78a8';
    g.lineWidth = n === 'senegal' || n === 'gambie' ? 6 : 4;
    g.stroke();
  }
  g.fillStyle = '#2f78a8';
  g.beginPath();
  g.ellipse(X(-15.85), Y(16.2), 8, 22, 0.25, 0, 7);
  g.fill();
  g.font = '700 25px system-ui, sans-serif';
  g.textBaseline = 'middle';
  for (const [n, a, b, gauche] of VILLES) {
    g.fillStyle = '#1b1b1b';
    g.beginPath();
    g.arc(X(a), Y(b), 6, 0, 7);
    g.fill();
    g.textAlign = gauche ? 'right' : 'left';
    g.lineWidth = 6;
    g.strokeStyle = 'rgba(255,250,236,0.9)';
    const x = X(a) + (gauche ? -12 : 12);
    g.strokeText(n, x, Y(b));
    g.fillText(n, x, Y(b));
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const surTerre = (u, v) => {
    const k = (Math.min(H - 1, Math.max(0, Math.round(v * H))) * W + Math.min(W - 1, Math.max(0, Math.round(u * W)))) * 4;
    return masque[k] + masque[k + 1] + masque[k + 2] > 128;
  };
  carte = { t, surTerre };
  return carte;
}
/** Relief très exagéré : la plaine reste basse, le sud-est se lève. */
export function relief(x, z) {
  const lon = x / (C * K) - 14.75;
  const lat = 14.45 - z / K;
  const m = lisse(-13.0, -11.9, lon) * lisse(13.7, 12.6, lat);
  const t = Math.exp(-(((lon + 17.05) / 0.22) ** 2 + ((lat - 14.8) / 0.22) ** 2));
  return 0.1 + 0.02 * fbm2(lon * 3, lat * 3, { octaves: 4 }) + m * (0.24 + 0.2 * fbm2(lon * 5, lat * 5, { octaves: 4 })) + t * 0.03;
}
function Pays() {
  const { qualite } = useAmbiance();
  const geo = useMemo(() => {
    const { surTerre } = peindre();
    const nx = qualite === 'haute' ? 260 : 150;
    const g = new THREE.PlaneGeometry(L, P, nx, Math.round((nx * P) / L)).rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const uv = g.attributes.uv;
    const d = 1 / nx;
    for (let i = 0; i < p.count; i++) {
      const [u, v] = [uv.getX(i), 1 - uv.getY(i)];
      let n = 0;
      for (const [a, b] of [[0, 0], [d, 0], [-d, 0], [0, d], [0, -d]]) n += surTerre(u + a, v + b) ? 1 : 0;
      p.setY(i, n === 0 ? -0.16 : -0.05 + (relief(p.getX(i) + (X0 + X1) / 2, p.getZ(i) + (Z0 + Z1) / 2) + 0.05) * (n / 5));
    }
    g.computeVertexNormals();
    return g;
  }, [qualite]);
  return (
    <mesh geometry={geo} position={[(X0 + X1) / 2, 0, (Z0 + Z1) / 2]} receiveShadow castShadow>
      <meshStandardMaterial map={peindre().t} roughness={0.92} />
    </mesh>
  );
}

// ——— Objets miniatures ——————————————————————————————————————————————————————————————————————————
const bx = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cy = (a, b, h, n = 18) => new THREE.CylinderGeometry(a, b, h, n);
const mat = (() => { let m; return () => (m ??= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.05 })); })();
const PIECES = {
  soleil: () => [[bx(0.5, 0.02, 0.32), '#17325f', [0, 0.22, 0], [0.55, 0, 0]], [bx(0.53, 0.015, 0.35), '#c9d2da', [0, 0.208, 0.005], [0.55, 0, 0]], ...[-0.12, 0, 0.12].map((x) => [bx(0.008, 0.025, 0.32), '#8fb0de', [x, 0.222, 0], [0.55, 0, 0]]), [cy(0.02, 0.02, 0.2), '#8d949b', [0, 0.1, 0]]],
  petrole: () => [[bx(0.46, 0.05, 0.36), '#d8a21e', [0, 0.26, 0]], ...[[-0.18, -0.13], [0.18, -0.13], [-0.18, 0.13], [0.18, 0.13]].map(([x, z]) => [cy(0.025, 0.03, 0.42), '#c9552e', [x, 0.05, z]]), [cy(0.02, 0.1, 0.42, 4), '#50565c', [-0.08, 0.49, 0]], [bx(0.16, 0.12, 0.2), '#e8ebee', [0.12, 0.34, 0]], [bx(0.22, 0.02, 0.02), '#d23b2e', [0.18, 0.5, 0], [0, 0, 0.5]]],
  gaz: () => [[bx(0.62, 0.12, 0.2), '#b8382c', [0, 0.02, 0]], [cy(0.0, 0.1, 0.16, 4), '#b8382c', [0.38, 0.02, 0], [0, Math.PI / 4, -Math.PI / 2]], [bx(0.6, 0.02, 0.21), '#e8ebee', [0, 0.09, 0]], ...[-0.08, 0.1, 0.26].map((x) => [new THREE.SphereGeometry(0.095, 20, 14), '#f3efe2', [x, 0.13, 0]]), [bx(0.1, 0.2, 0.16), '#f6f8fa', [-0.25, 0.18, 0]]],
  sel: () => [[cy(0.0, 0.2, 0.2, 22), '#fbfbf8', [-0.12, 0.1, 0.03]], [cy(0.0, 0.16, 0.16, 22), '#f3f6f8', [0.15, 0.08, 0.1]], [cy(0.0, 0.14, 0.14, 22), '#ffffff', [0.07, 0.07, -0.14]]],
  phosphates: () => [[cy(0.02, 0.27, 0.22, 26), '#cdbb98', [0, 0.11, 0]], [cy(0.02, 0.16, 0.13, 22), '#d8c9a8', [0.22, 0.065, 0.1]]],
};
const Fondu = ({ id }) => {
  const g = useMemo(() => fondre(PIECES[id]()), [id]);
  return <mesh geometry={g} material={mat()} castShadow receiveShadow />;
};
const Roc = ({ g, r, a = 0.8, c, metal = 0, rug = 0.8, ...p }) => {
  const geo = useMemo(() => rocher(r, g, { aplati: a, detail: 3 }), [r, g, a]);
  return <mesh geometry={geo} castShadow {...p}><meshStandardMaterial color={c} metalness={metal} roughness={rug} /></mesh>;
};
function Eolienne() {
  const ref = useRef();
  const pale = useMemo(() => fondre([0, 1, 2].map((i) => [bx(0.022, 0.26, 0.008), '#ffffff', [Math.sin(i * 2.094) * 0.14, Math.cos(i * 2.094) * 0.14, 0], [0, 0, -i * 2.094]])), []);
  const { anime } = useAmbiance();
  useFrame(() => { ref.current.rotation.z = anime ? -TEMPS.value * 2.4 : 0.3; });
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.012, 0.024, 0.6, 14]} /><meshStandardMaterial color="#f4f6f8" /></mesh>
      <mesh position={[0, 0.6, 0.015]}><boxGeometry args={[0.04, 0.04, 0.09]} /><meshStandardMaterial color="#dfe5ea" /></mesh>
      <group ref={ref} position={[0, 0.6, 0.07]}><mesh geometry={pale} material={mat()} castShadow /></group>
    </group>
  );
}
const ARBRES = [[-0.14, 0.05, 0.62], [0.12, -0.08, 0.7], [0.05, 0.15, 0.5], [-0.05, -0.17, 0.55]].map(([x, z, e], i) => ({ type: i % 2 ? 'palmier' : 'feuillu', x, y: 0, z, e, a: i, avant: 1, apres: 1 }));
function Goutte() {
  const g = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 26 }, (_, i) => { const t = i / 25; return new THREE.Vector2(0.17 * Math.sin(Math.PI * t) * Math.pow(Math.sin((Math.PI * (1 - t)) / 2), 1.25), t * 0.46); }), 34), []);
  return <mesh geometry={g} position={[0, 0.03, 0]} castShadow><meshPhysicalMaterial color="#3a9ee6" roughness={0.08} clearcoat={1} transparent opacity={0.86} /></mesh>;
}
const OBJETS = {
  eau: () => <Goutte />,
  poissons: () => <><group position={[0, 0.2, 0]} rotation={[0, 0.5, 0.08]} scale={0.42}><Poisson /></group><group position={[0.18, 0.34, -0.2]} rotation={[0, 0.7, 0]} scale={0.3}><Poisson phase={2} /></group></>,
  foret: () => <Bosquets arbres={ARBRES} />,
  soleil: () => <Fondu id="soleil" />,
  vent: () => <Eolienne />,
  or: () => <><Roc g={4} r={0.13} c="#f0b51f" metal={0.85} rug={0.28} position={[-0.06, 0.09, 0]} /><Roc g={7} r={0.09} c="#f5c53a" metal={0.85} rug={0.25} position={[0.14, 0.06, 0.07]} /><Roc g={9} r={0.06} c="#e8a917" metal={0.85} rug={0.3} position={[0.06, 0.05, -0.12]} /></>,
  fer: () => <><Roc g={12} r={0.17} c="#7a2f22" metal={0.35} rug={0.55} position={[-0.05, 0.11, 0]} /><Roc g={14} r={0.1} c="#4d3a38" metal={0.5} rug={0.45} position={[0.17, 0.07, 0.06]} /></>,
  phosphates: () => <Fondu id="phosphates" />,
  petrole: () => <Fondu id="petrole" />,
  gaz: () => <Fondu id="gaz" />,
  sel: () => <Fondu id="sel" />,
  marbre: () => <mesh position={[0, 0.12, 0]} rotation={[0, 0.5, 0]} castShadow><boxGeometry args={[0.34, 0.22, 0.24]} /><meshPhysicalMaterial color="#efe9e4" roughness={0.22} clearcoat={0.7} /></mesh>,
};
const VERT = '#2fae5d';
const ROUGE = '#e0572c';
/** Pion : pastille de couleur sous l'objet, blanche tant que la ressource n'est pas classée. */
function Site({ x, m, actions }) {
  const [px, pz] = lieu(x.lon, x.lat);
  const enMer = x.lon < -17.2;
  const y = enMer ? 0.03 : relief(px, pz) + 0.012;
  const c = m.classees[x.id];
  const choisi = m.choisie === x.id;
  return (
    <Interactif nom={x.nom} position={[px, y, pz]} rayon={0.42} hauteurNom={1.1} actif={choisi} onSelect={() => actions.choisir(x.id)}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} receiveShadow>
        <ringGeometry args={[0.36, 0.43, 48]} />
        <meshStandardMaterial color={!c ? '#ffffff' : juste(x.id, c) ? VERT : ROUGE} roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} receiveShadow>
        <circleGeometry args={[0.36, 48]} />
        <meshStandardMaterial color={!c ? '#2c4a63' : juste(x.id, c) ? '#1f6d3c' : '#8a3216'} transparent opacity={0.55} roughness={0.9} />
      </mesh>
      <group scale={choisi ? 1.7 : 1.4}>{OBJETS[x.id]()}</group>
    </Interactif>
  );
}
export function Carte3D({ m, actions }) {
  return (
    <group>
      <mesh position={[(X0 + X1) / 2, -0.2, (Z0 + Z1) / 2]} receiveShadow castShadow><boxGeometry args={[L + 0.34, 0.24, P + 0.34]} /><meshStandardMaterial color="#6d4726" roughness={0.6} /></mesh>
      <Pays />
      <Eau taille={[L, P]} couleur="#2f8fae" opacite={0.72} maille={1.4} relief={0.35} vitesse={0.4} position={[(X0 + X1) / 2, 0, (Z0 + Z1) / 2]} />
      {RESSOURCES.map((x) => <Site key={x.id} x={x} m={m} actions={actions} />)}
    </group>
  );
}

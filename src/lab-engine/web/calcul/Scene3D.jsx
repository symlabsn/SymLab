'use client';
// Arbre de calcul au tableau noir de la classe : l'expression en plaquettes aimantées (on touche
// le signe de l'opération à faire), et l'arbre tracé à la craie qui descend étape par étape.
import { useCursor } from '@react-three/drei';
import { useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { calculFini, disposition, texteNb } from '@/lab-engine/models/calcul/modele';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { fbm2, perlin2 } from '../svt3d/bruit';
import { bois, fabriquer, repeter } from '../svt3d/textures';
import { useAnime } from '../figures/Objets3D';

const L = 8.2;
const H = 4.5;
const CENTRE = 2.2;
/** Le tableau de la classe mesure ici environ 5 m sur 2,7 m. */
const ECHELLE = 0.61;

const ardoise = () =>
  fabriquer(
    'tableau-noir',
    (u, v, o) => {
      // Traces d'éponge et poussière de craie.
      const p = fbm2(u * 5, v * 3, { octaves: 4 }) * 0.5 + perlin2(u * 3, v * 40, 3, 40) * 0.18;
      const k = 0.02 + Math.max(0, p) * 0.07;
      o.c = [0.055 + k, 0.17 + k, 0.13 + k];
      o.h = 0.5 + p * 0.1;
      o.r = 0.92;
    },
    { largeur: 1024, hauteur: 512, relief: 0.4 },
  );

const cache = new Map();
/** Plaquette peinte : texte centré sur un fond uni (texture gardée en mémoire). */
function plaquette(texte, fond, encre) {
  const cle = `${texte}|${fond}|${encre}`;
  if (!cache.has(cle)) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 144;
    const x = c.getContext('2d');
    x.fillStyle = fond;
    x.fillRect(0, 0, 256, 144);
    x.fillStyle = encre;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    let s = 92;
    x.font = `800 ${s}px system-ui, sans-serif`;
    s = Math.min(s, (s * 226) / Math.max(1, x.measureText(texte).width));
    x.font = `800 ${s}px system-ui, sans-serif`;
    x.fillText(texte, 128, 78);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    if (cache.size > 160) cache.clear();
    cache.set(cle, t);
  }
  return cache.get(cle);
}

function Plaque({ position, l = 1, h = 0.56, texte, fond = '#f7f0dc', encre = '#1b2a44', onClick, entree = false, refus = false }) {
  const [survol, setSurvol] = useState(false);
  useCursor(survol && !!onClick);
  const g = useRef();
  const k = useRef(entree ? 0 : 1);
  const secousse = useRef(0);
  const dernier = useRef(false);
  useAnime((t, dt) => {
    if (refus && !dernier.current) secousse.current = 1;
    dernier.current = refus;
    k.current = Math.min(1, k.current + dt * 2.6);
    secousse.current = Math.max(0, secousse.current - dt * 1.8);
    const e = 1 - (1 - k.current) ** 3;
    if (g.current) {
      g.current.scale.setScalar(Math.max(0.01, e) * (survol && onClick ? 1.08 : 1));
      g.current.position.set(position[0] + Math.sin(t * 45) * 0.05 * secousse.current, position[1] + (1 - e) * 0.7, position[2]);
    }
  });
  const tex = plaquette(texte, fond, encre);
  return (
    <group ref={g} position={position}>
      <mesh
        castShadow
        receiveShadow
        onClick={
          onClick &&
          ((e) => {
            e.stopPropagation();
            onClick();
          })
        }
        onPointerOver={onClick && (() => setSurvol(true))}
        onPointerOut={onClick && (() => setSurvol(false))}
      >
        <boxGeometry args={[l, h, 0.07]} />
        <meshPhysicalMaterial color={refus ? '#d2432f' : fond} roughness={0.45} clearcoat={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.0365]}>
        <planeGeometry args={[Math.min(l, h * 1.78) * 0.94, Math.min(h, l / 1.78) * 0.94]} />
        <meshStandardMaterial map={tex} roughness={0.5} />
      </mesh>
    </group>
  );
}

/** Trait de craie entre deux points du tableau. */
function Craie({ a, b, r = 0.022 }) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return (
    <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.012]} rotation={[0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])]}>
      <planeGeometry args={[d, r * 2]} />
      <meshBasicMaterial color="#eef3ea" transparent opacity={0.82} />
    </mesh>
  );
}

const signe = (o) => (o === '^' ? 'puiss.' : o);

function Tableau({ store, actions }) {
  const c = useStore(store, (s) => s.montage);
  const { pos, feuilles } = disposition(c);
  const prof = useMemo(() => disposition(calculFini(c)).profondeur, [c.depart]); // eslint-disable-line react-hooks/exhaustive-deps
  const cadreBois = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 3, 0.3), roughness: 0.7 }), []);
  const fond = ardoise();
  // Arbre : ramené dans la zone sous l'expression.
  const DX = Math.min(1.7, (L - 1.4) / Math.max(1, feuilles - 1 + 0.6));
  const DY = Math.min(0.92, (H - 1.75) / Math.max(1, prof));
  const t = Math.min(1, DX / 1.25, DY / 0.8);
  const haut = H / 2 - 1.42;
  const p3 = (id) => {
    const p = pos.get(id);
    return [(p.x - (feuilles - 1) / 2) * DX, haut - p.y * DY];
  };
  // Expression en ligne.
  const larg = c.ligne.map((x, i) => (x.k === 'n' ? (c.ligne[i - 1]?.k === 'op' && c.ligne[i - 1].o === '^' ? 0.46 : 0.94) : x.k === 'op' ? (x.o === '^' ? 0.78 : 0.56) : 0.36));
  const total = larg.reduce((s, x) => s + x + 0.08, 0);
  const e = Math.min(1, (L - 0.8) / total);
  let x = -total / 2;
  const dernier = c.noeuds[c.noeuds.length - 1];
  return (
    <group position={[0, CENTRE, -1.2]} scale={ECHELLE}>
      <mesh receiveShadow>
        <planeGeometry args={[L, H]} />
        <meshStandardMaterial map={fond.map} normalMap={fond.normalMap} roughness={0.95} />
      </mesh>
      {[[0, H / 2 + 0.09, L + 0.36, 0.18], [0, -H / 2 - 0.09, L + 0.36, 0.18], [-L / 2 - 0.09, 0, 0.18, H], [L / 2 + 0.09, 0, 0.18, H]].map(([px, py, l, h], i) => (
        <mesh key={i} position={[px, py, 0.02]} material={cadreBois} castShadow receiveShadow>
          <boxGeometry args={[l, h, 0.14]} />
        </mesh>
      ))}
      <mesh position={[0, -H / 2 - 0.16, 0.2]} material={cadreBois} castShadow receiveShadow>
        <boxGeometry args={[L * 0.7, 0.05, 0.3]} />
      </mesh>
      {[[-1.4, '#ffffff'], [-1, '#f2d06b'], [1.6, '#8fc4ea']].map(([px, coul]) => (
        <mesh key={px} position={[px, -H / 2 - 0.11, 0.22]} rotation={[0, 0.2 * px, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.028, 0.032, 0.3, 14]} />
          <meshStandardMaterial color={coul} roughness={1} />
        </mesh>
      ))}
      <mesh position={[2.3, -H / 2 - 0.08, 0.22]} castShadow>
        <boxGeometry args={[0.46, 0.12, 0.2]} />
        <meshStandardMaterial color="#4a5a78" roughness={1} />
      </mesh>
      <group position={[0, H / 2 - 0.55, 0.05]} scale={e}>
        {c.ligne.map((j, i) => {
          const cx = x + larg[i] / 2;
          x += larg[i] + 0.08;
          const expo = j.k === 'n' && c.ligne[i - 1]?.k === 'op' && c.ligne[i - 1].o === '^';
          if (j.k === 'op') return <Plaque key={`${c.etapes.length}-${i}`} position={[cx, j.o === '^' ? 0.05 : 0, 0]} l={larg[i]} h={j.o === '^' ? 0.44 : 0.56} texte={signe(j.o)} fond="#1553c1" encre="#ffffff" refus={c.refus?.i === i} onClick={() => actions.effectuer(i)} />;
          return <Plaque key={`${c.etapes.length}-${i}`} position={[cx, expo ? 0.17 : 0, 0]} l={larg[i]} h={expo ? 0.38 : 0.56} texte={j.k === 'n' ? texteNb(j.v) : j.k} fond={j.k === 'n' ? '#f7f0dc' : '#e6d6b0'} />;
        })}
      </group>
      <Craie a={[-L / 2 + 0.4, H / 2 - 1]} b={[L / 2 - 0.4, H / 2 - 1]} r={0.012} />
      {c.noeuds.map((n) => {
        const p = p3(n.id);
        const final = c.ligne.length === 1 && n === dernier && !!n.op;
        return (
          <group key={n.id}>
            {n.enfants.map((f) => {
              const q = p3(f);
              return <Craie key={f} a={[q[0], q[1] - 0.24 * t]} b={[p[0], p[1] + 0.24 * t]} />;
            })}
            <Plaque position={[p[0], p[1], 0.05]} l={1.02 * t} h={0.5 * t} texte={texteNb(n.v)} fond={!n.op ? '#f7f0dc' : final ? '#2fa84f' : '#f6c75a'} encre={final ? '#ffffff' : '#1b2a44'} entree={!!n.op} />
            {n.op && <Plaque position={[p[0] + 0.62 * t, p[1] + 0.3 * t, 0.09]} l={(n.op === '^' ? 0.52 : 0.32) * t} h={0.3 * t} texte={signe(n.op)} fond="#0a2257" encre="#ffffff" entree />}
          </group>
        );
      })}
    </group>
  );
}

const cadrage = (aspect) => {
  const d = Math.max(8.2, 7.9 / Math.min(1, aspect));
  return { position: [0, CENTRE + 0.15, d - 1.2], cible: [-0.12, CENTRE - 0.02, -1.2] };
};

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Tableau noir : expression en plaquettes et arbre de calcul à la craie" controles={{ min: 2.5, max: 20, polaire: 1.62 }} exposition={1}>
      <Laboratoire table={[8.6, 1.6]} etendueOmbres={6} soleil={[-0.45, 0.62, 0.7]} />
      <Tableau store={store} actions={actions} />
    </SceneSVT>
  );
}

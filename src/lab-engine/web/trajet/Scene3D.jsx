'use client';
// Quatre lieux : la maquette du quartier avec sa règle et sa moto, l'étal du marché avec une balance
// à cadran, la route bornée des deux livreurs, la table des carafes de bissap. Une ardoise dessinée
// à partir des mesures de l'élève suit chaque situation.
import { useCursor } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import * as T from '@/lab-engine/models/trajet/modele';
import { Etiquette, Exterieur, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, fbm2, perlin2 } from '../svt3d/bruit';
import { useAfficheur } from '../svt3d/ferme';
import { Baobab, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse, MurEnceinte } from '../svt3d/objets';
import { bois, fabriquer, repeter, sol } from '../svt3d/textures';
import { Chaussee, Moto } from '../svt3d/vehicules';
import { useEcran, useVerre } from '../svt3d/verrerie';
import { Maison, PosteSante, Puits, fondre } from '../svt3d/village';
import { Balance } from '../figures/cuisine';
import { useAnime } from '../figures/Objets3D';
import { Plaque } from '../figures/tableau';
import { HA, LA, formesArdoise, peindreArdoise } from './ardoise';
import { teinteBissap, useTableau } from './Vue2D';

const fr = (x) => String(x).replace('.', ',');
const boisBrun = () => new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 2, 0.4), roughness: 0.7 });
const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const UN = new THREE.Vector3(1, 1, 1);

/** Rend un groupe touchable. */
function Touche({ onTouche, children, ...props }) {
  const [s, setS] = useState(false);
  useCursor(s);
  return (
    <group
      {...props}
      onClick={(e) => {
        e.stopPropagation();
        onTouche();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setS(true);
      }}
      onPointerOut={() => setS(false)}
    >
      {children}
    </group>
  );
}

/** Ardoise encadrée sur chevalet : tableau de valeurs et graphique de la situation. */
function Ardoise({ store, l = 5, pieds = 0, ...props }) {
  const t = useTableau(store);
  const h = (l * HA) / LA;
  const cle = JSON.stringify(t);
  const tex = useEcran((x, w, ht) => peindreArdoise(x, w, ht, formesArdoise(t)), cle, { largeur: 1800, hauteur: 900 });
  const mat = useMemo(boisBrun, []);
  const e = l * 0.022;
  return (
    <group {...props}>
      <mesh receiveShadow>
        <planeGeometry args={[l, h]} />
        <meshStandardMaterial map={tex} roughness={0.95} />
      </mesh>
      {[[0, h / 2 + e, l + 4 * e, 2 * e], [0, -h / 2 - e, l + 4 * e, 2 * e], [-l / 2 - e, 0, 2 * e, h], [l / 2 + e, 0, 2 * e, h]].map(([x, y, a, b], i) => (
        <mesh key={i} position={[x, y, 0]} material={mat} castShadow receiveShadow>
          <boxGeometry args={[a, b, e * 1.6]} />
        </mesh>
      ))}
      {pieds > 0 &&
        [-1, 1].map((s) => (
          <mesh key={s} position={[s * l * 0.36, -h / 2 - pieds / 2, -e * 1.4]} material={mat} castShadow>
            <boxGeometry args={[2.2 * e, pieds + h * 0.6, 1.6 * e]} />
          </mesh>
        ))}
    </group>
  );
}

// ——— Maquette du quartier —————————————————————————————————————————————————————————————————————

const K = 0.3; // unités par cm de plan
const pos = (x, y, h = 0) => [(x - T.PLAN.largeur / 2) * K, h, (T.PLAN.hauteur / 2 - y) * K];
const NOMS = Object.keys(T.LIEUX);
const PISTES = NOMS.flatMap((a, k) => NOMS.slice(k + 1).map((b) => [a, b]));

function Piste({ a, b, choisie, terre, peinte }) {
  const [x1, , z1] = pos(T.LIEUX[a].x, T.LIEUX[a].y);
  const [x2, , z2] = pos(T.LIEUX[b].x, T.LIEUX[b].y);
  const L = Math.hypot(x2 - x1, z2 - z1);
  return (
    <group position={[(x1 + x2) / 2, 0, (z1 + z2) / 2]} rotation={[0, -Math.atan2(z2 - z1, x2 - x1), 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} material={terre} receiveShadow>
        <planeGeometry args={[L + 0.2, 0.3]} />
      </mesh>
      {choisie && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, 0]} material={peinte} receiveShadow>
          <planeGeometry args={[L, 0.075]} />
        </mesh>
      )}
    </group>
  );
}

const LR = 26; // longueur utile de la règle, en cm
/** Règle de bois jaune posée le long du trajet : le zéro est au départ. */
function ReglePlan({ p }) {
  const a = T.LIEUX[p.depart];
  const b = T.LIEUX[p.arrivee];
  const inverse = b.x < a.x;
  const [o, f] = inverse ? [b, a] : [a, b];
  const t = Math.atan2(f.y - o.y, f.x - o.x);
  const tex = useMemo(() => {
    const u = 80;
    const [w, h] = [(LR + 1) * u, 1.5 * u];
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = '#f0cf62';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#1b2a44';
    x.textAlign = 'center';
    x.font = '800 40px system-ui, sans-serif';
    for (let i = 0; i <= LR * 10; i++) {
      const X = u / 2 + (i * u) / 10;
      const l = i % 10 === 0 ? 42 : i % 5 === 0 ? 30 : 18;
      x.fillRect(X - (i % 10 ? 1 : 2), 0, i % 10 ? 2 : 4, l);
      if (i % 10 === 0) x.fillText(String(inverse ? Math.round(T.longueurPlan(p)) - i / 10 >= 0 ? Math.round(T.longueurPlan(p)) - i / 10 : '' : i / 10), X, 82);
    }
    const r = new THREE.CanvasTexture(c);
    r.colorSpace = THREE.SRGBColorSpace;
    r.anisotropy = 8;
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inverse, inverse && T.longueurPlan(p)]);
  useEffect(() => () => tex.dispose(), [tex]);
  const ref = useRef();
  const y = useRef(1.2);
  useAnime((_, dt) => {
    y.current += (0.035 - y.current) * Math.min(1, dt * 6);
    if (ref.current) ref.current.position.y = y.current;
  });
  const l = (LR + 1) * K;
  const h = 1.5 * K;
  const [x0, , z0] = pos(o.x, o.y);
  return (
    <group position={[x0, 0, z0]} rotation={[0, t, 0]}>
      <group ref={ref} position={[0, 1.2, 0]}>
        <mesh position={[(LR / 2) * K, 0, h / 2 + 0.17]} castShadow receiveShadow>
          <boxGeometry args={[l, 0.03, h]} />
          <meshPhysicalMaterial color="#e2bd4d" roughness={0.45} clearcoat={0.4} />
        </mesh>
        <mesh position={[(LR / 2) * K, 0.0155, h / 2 + 0.17]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[l, h]} />
          <meshPhysicalMaterial map={tex} roughness={0.45} clearcoat={0.4} />
        </mesh>
        {/* Deux butées rouges : départ et arrivée. */}
        {[0, T.longueurPlan(p) * K].map((x) => (
          <mesh key={x} position={[x, 0.06, 0.1]} castShadow>
            <boxGeometry args={[0.025, 0.12, 0.24]} />
            <meshPhysicalMaterial color="#d8262a" roughness={0.3} clearcoat={0.6} />
          </mesh>
        ))}
      </group>
      <Etiquette position={[(T.longueurPlan(p) * K) / 2, 0.3, 0.75]} variante="fg-mesure">{`${fr(T.longueurPlan(p))} cm sur le plan`}</Etiquette>
    </group>
  );
}

/** Étal du marché, à l'échelle 1 : poteaux, toile rayée, table et bassines. */
let geoEtal;
const etal = (n) => {
  geoEtal ??= [0, 1, 2].map((k) => {
    const c = [['#d8412f', '#f5f0e0'], ['#2f7fb8', '#f5f0e0'], ['#2f8a4f', '#f3d568']][k];
    const p = [[new THREE.BoxGeometry(2.6, 0.08, 1.2), '#9a6a3c', [0, 0.8, 0]]];
    for (const x of [-1.25, 1.25]) for (const z of [-0.9, 0.9]) p.push([new THREE.CylinderGeometry(0.035, 0.04, 2.3, 8), '#7a5230', [x, 1.15, z]]);
    for (let i = 0; i < 8; i++) p.push([new THREE.BoxGeometry(0.36, 0.03, 2.3), c[i % 2], [-1.26 + i * 0.36, 2.28 + 0.1 * Math.sin((i / 7) * Math.PI), 0], [0.12, 0, 0]]);
    [['#e8862a', -0.8], ['#c8261e', 0], ['#7aa83c', 0.8]].forEach(([d, x]) => p.push([new THREE.CylinderGeometry(0.32, 0.24, 0.14, 20), '#dfe3e6', [x, 0.9, 0]], [new THREE.SphereGeometry(0.29, 18, 10), d, [x, 0.95, 0], [0, 0, 0], [1, 0.55, 1]]));
    return fondre(p);
  });
  return geoEtal[n % 3];
};

function Epingle({ lieu, genre, actions, onTouche }) {
  const l = T.LIEUX[lieu];
  const c = genre === 'depart' ? '#1553c1' : genre === 'arrivee' ? '#2fa24f' : '#8794a8';
  const ref = useRef();
  useAnime((t) => {
    if (ref.current) ref.current.position.y = genre ? 0.03 * Math.sin(t * 2.6) : 0;
  });
  return (
    <Touche position={pos(l.x, l.y)} onTouche={onTouche ?? (() => actions.lieu(lieu))}>
      <group ref={ref}>
        <mesh position={[0, 0.46, 0]} castShadow>
          <sphereGeometry args={[0.13, 24, 18]} />
          <meshPhysicalMaterial color={c} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.2, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.09, 0.42, 20]} />
          <meshPhysicalMaterial color={c} roughness={0.2} clearcoat={1} />
        </mesh>
      </group>
      <Etiquette position={[0, 0.86, 0]} variante={genre === 'arrivee' ? 'fg-aire' : 'fg-mesure'}>
        {l.nom}
      </Etiquette>
    </Touche>
  );
}

function Compteur({ texte, titre, couleur, ...props }) {
  const ecran = useAfficheur(texte, { couleur });
  return (
    <group {...props}>
      <mesh position={[0, 0.3, 0]} rotation={[-0.35, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.72, 0.22]} />
        <meshPhysicalMaterial color="#2a2e35" roughness={0.45} clearcoat={0.4} />
      </mesh>
      <group position={[0, 0.3, 0]} rotation={[-0.35, 0, 0]}>
        <mesh position={[0, 0.05, 0.112]}>
          <planeGeometry args={[1.32, 0.5]} />
          <meshBasicMaterial map={ecran} toneMapped={false} />
        </mesh>
      </group>
      <Etiquette position={[0, 0.98, 0]}>{titre}</Etiquette>
    </group>
  );
}

function Quartier({ p, r, store, actions }) {
  const moto = useRef();
  const avance = useRef(0);
  const place = useRef(null);
  const mats = useMemo(
    () => ({
      cadre: boisBrun(),
      sable: new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 3.4, 2.2), color: '#f0dfb8', roughness: 0.96 }),
      terre: new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 6, 0.4), color: '#c39a69', roughness: 0.98 }),
      peinte: new THREE.MeshStandardMaterial({ color: '#f08a12', roughness: 0.6 }),
    }),
    [],
  );
  const a = T.LIEUX[p.depart];
  const b = T.LIEUX[p.arrivee];
  useAnime((_, dt) => {
    const but = T.positionMoto(p);
    const v = new THREE.Vector3(...pos(but.x, but.y));
    const neuf = !place.current || p.t === 0;
    if (neuf) place.current = v.clone();
    const d = place.current.distanceTo(v);
    // Vitesse constante à l'image : la moto file sans ralentir.
    const pas = Math.min(d, dt * 1.1);
    if (d > 1e-4) place.current.lerp(v, pas / d);
    avance.current += pas / 0.3;
    if (moto.current) {
      moto.current.position.copy(place.current);
      if (p.depart !== p.arrivee) moto.current.rotation.y = Math.atan2(b.y - a.y, b.x - a.x);
    }
  });
  const [W, P] = [T.PLAN.largeur * K, T.PLAN.hauteur * K];
  return (
    <>
      <Laboratoire table={[24, 16]} etendueOmbres={7} soleil={[-0.55, 0.7, 0.45]} />
      <mesh position={[0, 0.07, 0]} material={mats.cadre} castShadow receiveShadow>
        <boxGeometry args={[W + 0.3, 0.14, P + 0.3]} />
      </mesh>
      <group position={[0, 0.15, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} material={mats.sable} receiveShadow>
          <planeGeometry args={[W, P]} />
        </mesh>
        {PISTES.map(([i, j]) => (
          <Piste key={i + j} a={i} b={j} choisie={(i === p.depart && j === p.arrivee) || (j === p.depart && i === p.arrivee)} terre={mats.terre} peinte={mats.peinte} />
        ))}
        {/* Bâtiments en modèle réduit, plus grands que l'échelle pour être vus. */}
        <BatimentClasse position={[-3.55, 0, 0.72]} scale={0.15} />
        <BatimentClasse position={[-3.98, 0, -0.35]} rotation={[0, Math.PI / 2, 0]} scale={0.13} />
        {[[0.98, 0.98, 0], [1.62, 0.98, 1], [0.98, 0.5, 2]].map(([x, z, n]) => (
          <mesh key={n} geometry={etal(n)} position={[x, 0, z]} scale={0.2} castShadow receiveShadow>
            <meshStandardMaterial vertexColors roughness={0.75} />
          </mesh>
        ))}
        <PosteSante position={[0.3, 0, -2.0]} scale={0.24} />
        <Puits position={[3.86, 0, 1.28]} scale={0.3} />
        {[[-2.5, -1.7, 0.4, 0], [-1.35, -2.0, 0, 1], [-2.0, -0.75, 0.9, 2], [-0.75, 0.75, -0.2, 3], [-1.7, 0.98, 0.1, 1], [1.9, -1.9, -0.3, 2], [3.1, -1.4, -0.6, 0], [3.75, -0.2, -1.2, 3], [2.2, -0.75, 0.3, 1]].map(([x, z, r0, n]) => (
          <Maison key={`${x}${z}`} n={n} position={[x, 0, z]} rotation={[0, r0, 0]} scale={0.21} />
        ))}
        <Neem position={[-2.95, 0, 0.3]} scale={0.16} />
        <Neem position={[1.35, 0, -1.55]} scale={0.17} />
        <Neem position={[3.2, 0, 0.55]} scale={0.14} />
        <Baobab position={[-3.75, 0, -1.95]} scale={0.17} />
        <Neem position={[-0.45, 0, -0.95]} scale={0.13} />
        {NOMS.map((k) => (
          <Epingle key={k} lieu={k} genre={k === p.depart ? 'depart' : k === p.arrivee ? 'arrivee' : null} actions={actions} />
        ))}
        {p.regle && p.depart !== p.arrivee && <ReglePlan key={`${p.depart}${p.arrivee}`} p={p} />}
        <group ref={moto}>
          <group position={[0, 0.012, 0]} scale={0.34}>
            <Moto couleur="#c0392b" avance={avance} />
            <Habitant qui="homme" allure={3} pose="conduire" position={[-0.3, 0.27, 0]} />
          </group>
        </group>
      </group>
      {/* Échelle : 5 cm du plan. */}
      <group position={[W / 2 - 1.9, 0.16, P / 2 - 0.18]}>
        {Array.from({ length: 5 }, (_, i) => (
          <mesh key={i} position={[(i + 0.5) * K, 0, 0]}>
            <boxGeometry args={[K, 0.02, 0.09]} />
            <meshStandardMaterial color={i % 2 ? '#ffffff' : '#1b2a44'} roughness={0.6} />
          </mesh>
        ))}
        <Etiquette position={[2.5 * K, 0.12, 0.42]} variante="fg-mesure">{`1 cm pour ${p.echelle / 100} m`}</Etiquette>
      </group>
      <Compteur texte={`${fr(r.parcourue)} m`} titre="Compteur" couleur="#7dff9a" position={[-3.3, 0, P / 2 + 0.8]} />
      <Compteur texte={`${p.t} min`} titre="Chronomètre" couleur="#ffd27a" position={[-1.55, 0, P / 2 + 0.8]} />
      <Ardoise store={store} l={6.4} position={[0.5, 1.72, -P / 2 - 0.75]} rotation={[-0.3, 0, 0]} />
    </>
  );
}

// ——— Étal du marché ———————————————————————————————————————————————————————————————————————————

// 1 m = 5 unités.
const FRUITS = {
  oignon: { r: 0.185, e: [1, 0.9, 1], c: ['#b5536b', '#a8455e', '#c46a7e'] },
  mangue: { r: 0.27, e: [1.35, 0.9, 1], c: ['#e8a126', '#dd8a2a', '#c9b13a'] },
  tomate: { r: 0.17, e: [1, 0.86, 1], c: ['#d1281e', '#dc3a22', '#c2261d'] },
};
const peauOignon = () =>
  fabriquer(
    'peau-oignon',
    (u, v, o) => {
      const s = perlin2(u * 26, v * 2, 26, 2) * 0.5 + 0.5;
      const t = fbm2(u * 4, v * 3, { periode: 4, octaves: 3 }) * 0.1;
      const k = 0.78 + s * 0.28 + t;
      o.c = [Math.min(1, k), Math.min(1, k), Math.min(1, k)];
      o.h = s;
      o.r = 0.35;
    },
    { taille: 256, relief: 0.8 },
  );
/** Places de `n` pièces en couches serrées dans un plateau de rayon R. */
function empiler(n, r, R, graine = 3) {
  const h = alea(graine);
  const l = [];
  for (let e = 0; l.length < n && e < 7; e++) {
    const Re = R - r - e * r * 1.05;
    const couche = [];
    const m = Math.ceil(R / r) + 1;
    for (let i = -m; i <= m; i++) for (let j = -m; j <= m; j++) {
      const x = (i + j / 2 + (e % 2) * 0.5) * 2 * r;
      const z = (j * 0.866 + (e % 2) * 0.29) * 2 * r;
      const d = Math.hypot(x, z);
      if (d <= Re) couche.push([d, x + (h() - 0.5) * r * 0.15, r + e * r * 1.55, z + (h() - 0.5) * r * 0.15]);
    }
    couche.sort((a, b) => a[0] - b[0]);
    // Le tas se remplit du centre vers le bord, couche après couche.
    for (const [, x, y, z] of couche) if (l.length < n) l.push(new THREE.Vector3(x, y, z));
  }
  return l;
}
function Pile({ genre, n, R, graine, chute = true }) {
  const ref = useRef();
  const but = useMemo(() => empiler(n, FRUITS[genre].r, R, graine), [genre, n, R, graine]);
  const etat = useRef([]);
  const f = FRUITS[genre];
  const { geo, mat, tours } = useMemo(() => {
    const g = new THREE.SphereGeometry(f.r, 24, 18).scale(...f.e);
    if (genre === 'oignon') {
      // Col pincé et racines de l'oignon.
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i) / f.r;
        const k = y > 0.55 ? 1 - (y - 0.55) * 0.9 : 1;
        p.setXYZ(i, p.getX(i) * k, p.getY(i) * (y > 0.7 ? 1.28 : 1), p.getZ(i) * k);
      }
      g.computeVertexNormals();
    }
    const h = alea(graine + 9);
    return {
      geo: g,
      mat: new THREE.MeshPhysicalMaterial({ ...(genre === 'oignon' ? { map: peauOignon().map } : {}), roughness: genre === 'tomate' ? 0.16 : 0.36, clearcoat: genre === 'tomate' ? 1 : 0.35, clearcoatRoughness: 0.2 }),
      tours: Array.from({ length: 90 }, () => new THREE.Quaternion().setFromEuler(new THREE.Euler((h() - 0.5) * 1.6, h() * 6.3, (h() - 0.5) * 1.6))),
    };
  }, [genre, graine, f]);
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);
  useEffect(() => {
    const h = alea(graine + 4);
    const c = new THREE.Color();
    for (let i = 0; i < but.length; i++) ref.current.setColorAt(i, c.set(f.c[Math.floor(h() * 3)]));
    if (ref.current?.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [but, f, graine]);
  useAnime((t, dt) => {
    const l = etat.current;
    let bouge = l.length !== but.length || !l.fait;
    but.forEach((v, i) => {
      l[i] ??= chute && l.fait ? v.clone().add(new THREE.Vector3(0, 1.4 + (i % 9) * 0.22, 0)) : v.clone();
      if (l[i].distanceToSquared(v) > 1e-6) {
        bouge = true;
        l[i].lerp(v, t ? 1 - Math.exp(-dt * 7) : 1);
      }
      ref.current?.setMatrixAt(i, M.compose(l[i], tours[i % 90], UN));
    });
    l.length = but.length;
    l.fait = true;
    if (bouge && ref.current) ref.current.instanceMatrix.needsUpdate = true;
  });
  if (!but.length) return null;
  return <instancedMesh key={`${genre}${but.length}`} ref={ref} args={[geo, mat, but.length]} castShadow receiveShadow frustumCulled={false} />;
}

let texCadran;
function cadran() {
  if (texCadran) return texCadran;
  const c = document.createElement('canvas');
  c.width = c.height = 768;
  const x = c.getContext('2d');
  x.fillStyle = '#fbfbf7';
  x.fillRect(0, 0, 768, 768);
  x.translate(384, 384);
  x.fillStyle = '#1b2a44';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  for (let g = 0; g <= 50; g++) {
    x.save();
    x.rotate((g * 6 * Math.PI) / 180);
    const [l, e] = g % 10 === 0 ? [54, 9] : g % 5 === 0 ? [38, 6] : [22, 3];
    x.fillRect(-e / 2, -356, e, l);
    x.restore();
    if (g % 10 === 0) {
      const a = (g * 6 * Math.PI) / 180;
      x.font = '900 76px system-ui, sans-serif';
      x.fillText(String(g / 10), Math.sin(a) * 252, -Math.cos(a) * 252);
    }
  }
  x.font = '800 58px system-ui, sans-serif';
  x.fillText('kg', 0, 120);
  texCadran = new THREE.CanvasTexture(c);
  texCadran.colorSpace = THREE.SRGBColorSpace;
  texCadran.anisotropy = 8;
  return texCadran;
}
let geoBalance;
/** Balance de commerçant : grand cadran de 0 à 5 kg, plateau au-dessus. */
function BalanceCadran({ masse, children, ...props }) {
  const aiguille = useRef();
  const v = useRef({ a: masse, d: 0 });
  const plateau = useRef();
  geoBalance ??= {
    corps: new THREE.LatheGeometry([[0, 0], [1.02, 0], [1.02, 0.1], [0.62, 0.34], [0.55, 0.5]].map(([a, b]) => new THREE.Vector2(a, b)), 48),
    plat: new THREE.LatheGeometry([[0, 0], [0.9, 0], [1.2, 0.1], [1.32, 0.26], [1.35, 0.26], [1.23, 0.07], [0.92, -0.03], [0, -0.03]].map(([a, b]) => new THREE.Vector2(a, b)), 64),
  };
  useAnime((t, dt) => {
    // L'aiguille oscille un peu avant de se fixer.
    const s = v.current;
    if (!t) s.a = masse;
    else {
      s.d += ((masse - s.a) * 90 - s.d * 9) * dt;
      s.a += s.d * dt;
    }
    if (aiguille.current) aiguille.current.rotation.z = -(s.a * 60 * Math.PI) / 180;
    if (plateau.current) plateau.current.position.y = 2.46 - s.a * 0.025;
  });
  const email = { color: '#d23a2c', roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.15 };
  return (
    <group {...props}>
      <mesh geometry={geoBalance.corps} scale={[1, 1, 0.62]} castShadow receiveShadow>
        <meshPhysicalMaterial {...email} />
      </mesh>
      <mesh position={[0, 1.3, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.02, 1.02, 0.56, 64]} />
        <meshPhysicalMaterial {...email} />
      </mesh>
      <mesh position={[0, 1.3, 0.281]}>
        <circleGeometry args={[0.93, 64]} />
        <meshStandardMaterial map={cadran()} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.3, 0.29]}>
        <torusGeometry args={[0.95, 0.045, 14, 64]} />
        <meshStandardMaterial color="#d5dade" metalness={0.9} roughness={0.2} />
      </mesh>
      <group ref={aiguille} position={[0, 1.3, 0.315]}>
        <mesh position={[0, 0.32, 0]}>
          <boxGeometry args={[0.045, 0.9, 0.014]} />
          <meshStandardMaterial color="#c81e1e" roughness={0.4} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.05, 24]} />
          <meshStandardMaterial color="#1b2a44" roughness={0.4} />
        </mesh>
      </group>
      <group ref={plateau} position={[0, 2.46, 0]}>
        <mesh position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.22, 20]} />
          <meshStandardMaterial color="#aeb4b9" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh geometry={geoBalance.plat} castShadow receiveShadow>
          <meshStandardMaterial color="#dfe4e8" metalness={0.92} roughness={0.24} side={THREE.DoubleSide} />
        </mesh>
        {children}
      </group>
    </group>
  );
}

/** Pièces de 100 F en piles de cinq. */
function Pieces({ n, ...props }) {
  const ref = useRef();
  const [geo, mat] = useMemo(() => [new THREE.CylinderGeometry(0.17, 0.17, 0.052, 40), new THREE.MeshStandardMaterial({ color: '#cfd3d6', metalness: 0.95, roughness: 0.28 })], []);
  useEffect(() => {
    if (!ref.current) return;
    const h = alea(6);
    for (let i = 0; i < n; i++) {
      const c = Math.floor(i / 5);
      M.makeTranslation((c % 8) * 0.42 + (h() - 0.5) * 0.02, 0.03 + (i % 5) * 0.056, (h() - 0.5) * 0.02);
      ref.current.setMatrixAt(i, M);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [n]);
  return <group {...props}>{n > 0 && <instancedMesh key={n} ref={ref} args={[geo, mat, n]} castShadow receiveShadow frustumCulled={false} />}</group>;
}

let geoPanier;
const panier = () => (geoPanier ??= new THREE.LatheGeometry([[0, 0], [0.72, 0], [0.86, 0.1], [1.02, 0.5], [1.06, 0.55], [1.0, 0.55], [0.82, 0.14], [0.7, 0.05], [0, 0.05]].map(([a, b]) => new THREE.Vector2(a, b)), 48));
const TABLE = 4;
function Marche({ p, store, actions }) {
  const mat = useMemo(boisBrun, []);
  const osier = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 10, 1.2), color: '#d9b376', roughness: 0.85, side: THREE.DoubleSide }), []);
  const pr = T.PRODUITS[p.produit];
  return (
    <>
      <Exterieur etendueOmbres={9} soleil={[-0.42, 0.72, 0.6]} cible={[0, 3, 0]} />
      <MurEnceinte longueur={90} hauteur={8} position={[0, 0, -12]} />
      <Neem position={[-9, 0, -8]} scale={3} />
      <Neem position={[12, 0, -9]} scale={2.6} />
      {/* Comptoir et étagère basse. */}
      <mesh position={[0, TABLE - 0.12, -0.2]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[9.6, 0.24, 3.4]} />
      </mesh>
      <mesh position={[0, TABLE - 1.1, 2.55]} rotation={[0.16, 0, 0]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[9.6, 0.16, 2.4]} />
      </mesh>
      {[-4.5, 4.5].flatMap((x) => [-1.6, 1.1, 3.4].map((z) => (
        <mesh key={`${x}${z}`} position={[x, z > 2 ? 1.4 : TABLE / 2 - 0.1, z]} material={mat} castShadow>
          <boxGeometry args={[0.24, z > 2 ? 2.8 : TABLE - 0.2, 0.24]} />
        </mesh>
      )))}
      <BalanceCadran masse={p.masse} position={[-2.7, TABLE, -0.35]}>
        <Pile key={p.produit} genre={p.produit} n={Math.round(p.masse * pr.parKg)} R={1.2} graine={3} />
      </BalanceCadran>
      <Etiquette position={[-2.7, TABLE + 4.1, -0.35]} variante="fg-mesure">{`${fr(p.masse)} kg`}</Etiquette>
      <Pieces n={T.prix(p) / 100} position={[-4.2, TABLE, 1.15]} />
      <Etiquette position={[-2.7, TABLE + 0.75, 1.45]} variante="fg-aire">{`${T.prix(p)} F, soit ${T.prix(p) / 100} pièce${T.prix(p) > 100 ? 's' : ''} de 100 F`}</Etiquette>
      <Habitant qui="femme" allure={4} pose="debout" taille={5} position={[-0.35, 0, -2.6]} rotation={[0, -Math.PI / 2 + 0.25, 0]} />
      <Ardoise store={store} l={5.4} pieds={0.25} position={[2.05, TABLE + 1.72, -0.9]} rotation={[-0.12, 0, 0]} />
      {Object.entries(T.PRODUITS).map(([k, v], i) => (
        <Touche key={k} position={[-3 + i * 3, TABLE - 1.02, 2.5]} rotation={[0.16, 0, 0]} onTouche={() => actions.produit(k)}>
          <mesh geometry={panier()} material={osier} castShadow receiveShadow />
          <group position={[0, 0.16, 0]}>
            <Pile genre={k} n={k === 'mangue' ? 26 : 54} R={1.02} graine={i + 20} chute={false} />
          </group>
          <Plaque position={[0, 0.35, 1.2]} l={1.7} h={0.42} texte={`${v.nom} ${v.prix} F/kg`} fond={k === p.produit ? '#ffd257' : '#f7f0dc'} />
        </Touche>
      ))}
    </>
  );
}

// ——— Deux livreurs ————————————————————————————————————————————————————————————————————————————

const PK = 1.22; // unités par km représenté
const XK = (k) => (k - 5) * PK;
const COULEUR = { A: '#d99a00', B: '#2a86c4' };
let geoBorne;
const borne = () =>
  (geoBorne ??= (() => {
    const s = new THREE.Shape();
    s.moveTo(-0.28, 0);
    s.lineTo(0.28, 0);
    s.lineTo(0.28, 0.5);
    s.absarc(0, 0.5, 0.28, 0, Math.PI, false);
    s.lineTo(-0.28, 0);
    return new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 16 }).translate(0, 0, -0.1);
  })());

function Livreur({ nom, km, z }) {
  const ref = useRef();
  const avance = useRef(0);
  const x = useRef(XK(km));
  useAnime((t, dt) => {
    const d = XK(km) - x.current;
    const pas = t ? Math.sign(d) * Math.min(Math.abs(d), dt * (2.2 + Math.abs(d) * 0.8)) : d;
    x.current += pas;
    avance.current += pas;
    if (ref.current) ref.current.position.x = x.current - 0.6;
  });
  const prix = T.prixCourse(nom, km);
  return (
    <group ref={ref} position={[x.current - 0.6, 0, z]}>
      <Moto couleur={COULEUR[nom]} caisse={nom} avance={avance} />
      <Habitant qui="homme" allure={nom === 'A' ? 2 : 1} teint={nom === 'A' ? 1 : 3} pose="conduire" position={[-0.3, 0.27, 0]} />
      <Etiquette position={[1.45, 1.15, 0]} variante={nom === 'A' ? 'fg-diagonale' : 'fg-mesure'}>{`${nom} : ${prix} F`}</Etiquette>
    </group>
  );
}

function Livraison({ p, store, actions }) {
  const blanc = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f3f1e8', roughness: 0.8 }), []);
  return (
    <>
      <Exterieur etendueOmbres={13} soleil={[-0.45, 0.68, 0.58]} />
      <Chaussee longueur={90} largeur={5.2} />
      <MurEnceinte longueur={90} hauteur={2.2} position={[0, 0, -9.5]} />
      <Maison n={1} position={[-6.4, 0, -5.2]} rotation={[0, 0.15, 0]} />
      <Maison n={2} position={[6.5, 0, -5.4]} rotation={[0, -0.2, 0]} />
      <Neem position={[-4.6, 0, -8]} scale={1.1} />
      <Neem position={[5.2, 0, -8.2]} scale={1} />
      <Ardoise store={store} l={7} pieds={0.6} position={[0, 2.75, -4.4]} rotation={[-0.06, 0, 0]} />
      {Array.from({ length: 11 }, (_, k) => (
        <Touche key={k} position={[XK(k), 0, 3.05]} onTouche={() => actions.doser('km', k)}>
          <mesh geometry={borne()} material={blanc} castShadow receiveShadow />
          <Plaque position={[0, 0.34, 0.09]} l={0.46} h={0.44} texte={String(k)} fond={k === p.km ? '#f08a12' : '#f3f1e8'} encre={k === p.km ? '#ffffff' : '#1b2a44'} />
        </Touche>
      ))}
      <Livreur nom="A" km={p.km} z={-1.35} />
      <Livreur nom="B" km={p.km} z={1.3} />
      <Habitant qui="femme" allure={0} pose="montrer" position={[XK(10) + 1.1, 0, -3]} rotation={[0, Math.PI, 0]} />
      <Etiquette position={[XK(5), 0.1, 4.2]} variante="fg-mesure">{`course de ${p.km} km (bornes tous les kilomètres)`}</Etiquette>
    </>
  );
}

/** Teinte du liquide éclairé : assombrie pour garder la couleur calculée sous la lumière de la salle. */
const teinte3D = (c) => new THREE.Color(teinteBissap(c)).multiplyScalar(0.42);

// ——— Bissap ———————————————————————————————————————————————————————————————————————————————————

const VMAX = 4;
const HC = 3; // hauteur utile de la carafe de 4 L
let geosCarafe;
const carafes = () =>
  (geosCarafe ??= {
    verre: new THREE.LatheGeometry([[0, 0], [0.78, 0], [0.84, 0.06], [0.84, HC + 0.12], [0.88, HC + 0.3], [0.84, HC + 0.3], [0.8, HC + 0.12], [0.8, 0.1], [0, 0.08]].map(([a, b]) => new THREE.Vector2(a, b)), 64),
    liquide: new THREE.CylinderGeometry(0.79, 0.79, 1, 64).translate(0, 0.5, 0),
    anse: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.82, 2.8, 0], [1.3, 2.75, 0], [1.42, 2.1, 0], [1.25, 1.2, 0], [0.82, 1.0, 0]].map((q) => new THREE.Vector3(...q))), 40, 0.075, 14),
  });
let texGrad;
const graduations = () => {
  if (texGrad) return texGrad;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 1024;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.font = '800 64px system-ui, sans-serif';
  x.textBaseline = 'middle';
  for (let i = 1; i <= 8; i++) {
    const y = 1024 - (i / 8) * 1000;
    x.fillRect(10, y - 4, i % 2 ? 60 : 100, 8);
    if (i % 2 === 0) x.fillText(`${i / 2} L`, 122, y);
  }
  texGrad = new THREE.CanvasTexture(c);
  texGrad.colorSpace = THREE.SRGBColorSpace;
  return texGrad;
};
function Carafe({ eau, c, nom, variante, ...props }) {
  const g = carafes();
  const liq = useRef();
  const niveau = useRef(eau);
  const verre = useVerre({ opacite: 0.07, bord: 0.6 });
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: teinte3D(c), roughness: 0.12, envMapIntensity: 0.5, transparent: true, opacity: 0.96 }), []); // eslint-disable-line react-hooks/exhaustive-deps
  const cible = useMemo(() => teinte3D(c), [c]);
  useAnime((t, dt) => {
    const k = t ? 1 - Math.exp(-dt * 3.5) : 1;
    niveau.current += (eau - niveau.current) * k;
    mat.color.lerp(cible, k);
    if (liq.current) liq.current.scale.y = Math.max(0.02, (niveau.current / VMAX) * HC);
  });
  return (
    <group {...props}>
      <mesh ref={liq} geometry={g.liquide} material={mat} position={[0, 0.09, 0]} renderOrder={2} />
      <mesh geometry={g.verre} material={verre} renderOrder={4} />
      <mesh geometry={g.anse} renderOrder={4}>
        <meshPhysicalMaterial color="#e4f1f7" transparent opacity={0.45} roughness={0.05} clearcoat={1} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.09 + HC / 2, 0]} renderOrder={6}>
        <cylinderGeometry args={[0.85, 0.85, HC, 40, 1, true, -0.42, 0.95]} />
        <meshBasicMaterial map={graduations()} transparent depthWrite={false} />
      </mesh>
      <Etiquette position={[0, HC + 0.95, 0]} variante={variante}>
        {nom}
      </Etiquette>
    </group>
  );
}

/** Calice séché d'hibiscus : cinq sépales pointus et recourbés. */
let geoCalice;
const calice = () => {
  if (geoCalice) return geoCalice;
  const p = [];
  const idx = [];
  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2;
    const o = p.length / 3;
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      const w = 0.045 * Math.sin(Math.PI * Math.min(1, 0.25 + t * 0.75));
      const [ra, y] = [0.02 + 0.06 * Math.sin(t * 2.4), t * 0.13];
      for (const j of [-1, 0, 1]) p.push(Math.cos(a) * (ra + (j ? 0 : 0.012)) - Math.sin(a) * j * w, y, Math.sin(a) * (ra + (j ? 0 : 0.012)) + Math.cos(a) * j * w);
      if (i < 5) for (const j of [0, 1]) idx.push(o + i * 3 + j, o + i * 3 + j + 1, o + i * 3 + j + 3, o + i * 3 + j + 1, o + i * 3 + j + 4, o + i * 3 + j + 3);
    }
  }
  geoCalice = new THREE.BufferGeometry();
  geoCalice.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geoCalice.setIndex(idx);
  geoCalice.computeVertexNormals();
  return geoCalice;
};
/** Fleurs séchées : une dizaine de calices pour 10 g, en tas dans le bol. */
function Fleurs({ g, R = 0.72, max = 400 }) {
  const ref = useRef();
  const n = Math.round(g * 2);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.7, side: THREE.DoubleSide }), []);
  useEffect(() => {
    const h = alea(12);
    const c = new THREE.Color();
    const e = new THREE.Euler();
    const pl = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      // Le tas s'élève et s'élargit au fur et à mesure.
      const k = i / max;
      const haut = 0.08 + 0.75 * k ** 0.75;
      const r = Math.sqrt(h()) * Math.min(R, 0.34 + 0.9 * k ** 0.5) * (1 - 0.35 * k);
      const a = h() * Math.PI * 2;
      pl.set(Math.cos(a) * r, haut * (1 - (r / R) ** 2 * 0.35) + h() * 0.05, Math.sin(a) * r);
      M.compose(pl, Q.setFromEuler(e.set(h() * 6.3, h() * 6.3, h() * 6.3)), UN);
      ref.current.setMatrixAt(i, M);
      ref.current.setColorAt(i, c.set(['#5c0f22', '#7a1630', '#46101c', '#8d1c3a'][Math.floor(h() * 4)]));
    }
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
  }, [n, R, max]);
  return <instancedMesh key={n} ref={ref} args={[calice(), mat, n]} castShadow receiveShadow frustumCulled={false} />;
}

/** Verres de 20 cL servis avec la carafe de l'élève. */
function Verres({ n, c, ...props }) {
  const vr = useRef();
  const lq = useRef();
  const geos = useMemo(() => [new THREE.LatheGeometry([[0, 0], [0.17, 0], [0.225, 0.56], [0.21, 0.56], [0.155, 0.05], [0, 0.05]].map(([a, b]) => new THREE.Vector2(a, b)), 28), new THREE.CylinderGeometry(0.2, 0.155, 0.4, 28).translate(0, 0.25, 0)], []);
  const couleur = useMemo(() => teinte3D(c), [c]);
  const verre = useVerre({ opacite: 0.07, bord: 0.6 });
  useEffect(() => {
    for (let i = 0; i < n; i++) {
      M.makeTranslation((i % 5) * 0.55, 0, Math.floor(i / 5) * 0.55);
      vr.current.setMatrixAt(i, M);
      lq.current.setMatrixAt(i, M);
    }
    vr.current.instanceMatrix.needsUpdate = true;
    lq.current.instanceMatrix.needsUpdate = true;
  }, [n]);
  return (
    <group {...props}>
      <instancedMesh key={`l${n}`} ref={lq} args={[geos[1], undefined, n]} frustumCulled={false} renderOrder={2} castShadow>
        <meshPhysicalMaterial color={couleur} roughness={0.12} envMapIntensity={0.5} transparent opacity={0.95} />
      </instancedMesh>
      <instancedMesh key={`v${n}`} ref={vr} args={[geos[0], verre, n]} frustumCulled={false} renderOrder={4} />
    </group>
  );
}

function Bissap({ p, r, store }) {
  const bon = r.gout === 'même goût';
  return (
    <>
      <Laboratoire table={[24, 16]} etendueOmbres={7} soleil={[-0.5, 0.75, 0.4]} />
      <Ardoise store={store} l={5.4} pieds={0.3} position={[2.15, 1.85, -1.9]} rotation={[-0.12, 0, 0]} />
      <Balance nom="modèle" texte={`${T.DOSAGE} g`} couleur="#f1f3f5" k={0} position={[-3.2, 0, 1.45]} scale={0.82}>
        <group position={[0, 0.05, 0]}>
          <Fleurs g={T.DOSAGE} />
        </group>
      </Balance>
      <Carafe eau={1} c={T.DOSAGE} nom="modèle : 1 L" variante="fg-mesure" position={[-3.2, 0, -0.75]} />
      <Balance nom="ma carafe" texte={`${p.fleurs} g`} couleur="#2f7fb8" k={0} position={[-1.2, 0, 1.45]} scale={0.82}>
        <group position={[0, 0.05, 0]}>
          <Fleurs g={p.fleurs} />
        </group>
      </Balance>
      <Carafe eau={p.eau} c={r.concentration} nom={`${fr(p.eau)} L : ${r.gout}`} variante={bon ? 'fg-aire' : 'fg-diagonale'} position={[-1.2, 0, -0.75]} />
      <Verres n={Math.round(p.eau * 5)} c={r.concentration} position={[0.75, 0, 0.25]} scale={0.9} />
      <Etiquette position={[1.75, 0.1, 2.55]} variante="fg-mesure">{`${p.eau * 5} verres de 20 cL`}</Etiquette>
    </>
  );
}

// ——— Cadrages —————————————————————————————————————————————————————————————————————————————————

const TAN = Math.tan((19 * Math.PI) / 180);
const plongee = (w, p, cible, angle) => (aspect) => {
  const d = Math.max(w / 2 / TAN / aspect, (p * Math.sin(angle) + 1) / 2 / TAN) * 1.04 + p * 0.2;
  return { position: [cible[0], cible[1] + d * Math.sin(angle), cible[2] + d * Math.cos(angle)], cible };
};
const CADRAGE = {
  quartier: plongee(9.4, 8.6, [0, 0.9, -0.75], 0.72),
  marche: plongee(9.7, 5, [0, TABLE + 0.72, 0.6], 0.4),
  livraison: plongee(13.8, 6, [0, 1.75, -0.4], 0.4),
  bissap: plongee(8.6, 6, [0.2, 1.25, 0], 0.5),
};
const LABEL = { quartier: 'Maquette d’un quartier avec une règle et une moto', marche: 'Étal de marché avec une balance à cadran', livraison: 'Deux motos de livraison sur une route bornée', bissap: 'Deux carafes de bissap et une balance' };

export default function Scene3D({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <SceneSVT api={api} cadrage={CADRAGE[p.scene]} label={LABEL[p.scene]} controles={{ min: 1.6, max: 34 }} exposition={1}>
      {p.scene === 'quartier' && <Quartier p={p} r={r} store={store} actions={actions} />}
      {p.scene === 'marche' && <Marche p={p} store={store} actions={actions} />}
      {p.scene === 'livraison' && <Livraison p={p} store={store} actions={actions} />}
      {p.scene === 'bissap' && <Bissap p={p} r={r} store={store} />}
    </SceneSVT>
  );
}

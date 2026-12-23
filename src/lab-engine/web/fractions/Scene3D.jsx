'use client';
// Trois tables : les tartines (une demi-baguette = une unité) que l'on coupe et met bout à bout,
// les gâteaux ronds que l'on superpose, et la cuisine où la balance et le verre gradué affichent
// les quantités de la recette.
import { useEffect, useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import * as F from '@/lab-engine/models/fractions/modele';
import { Etiquette, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, fbm2, perlin2 } from '../svt3d/bruit';
import { useAfficheur } from '../svt3d/ferme';
import { bois, fabriquer, repeter, sol } from '../svt3d/textures';
import { Becher } from '../svt3d/verrerie';
import { useAnime } from '../figures/Objets3D';

// ——— Matières ————————————————————————————————————————————————————————————————————————————————

const mie = () =>
  fabriquer(
    'mie-de-pain',
    (u, v, o) => {
      const trous = perlin2(u * 26, v * 26, 26, 26) * 0.6 + perlin2(u * 60, v * 60, 60, 60) * 0.4;
      const k = trous > 0.22 ? 0.84 : 1;
      const t = fbm2(u * 6, v * 6, { periode: 6, octaves: 3 }) * 0.05;
      o.c = [(0.97 + t) * k, (0.88 + t) * k, (0.68 + t) * k];
      o.h = trous > 0.22 ? 0.25 : 0.7;
      o.r = 0.95;
    },
    { taille: 512, relief: 2 },
  );
const croute = () =>
  fabriquer(
    'croute-doree',
    (u, v, o) => {
      const t = fbm2(u * 6, v * 6, { periode: 6, octaves: 5 });
      const farine = perlin2(u * 30, v * 12, 30, 12) > 0.35 ? 0.12 : 0;
      o.c = [0.72 + t * 0.2 + farine, 0.42 + t * 0.2 + farine, 0.16 + t * 0.12 + farine];
      o.h = 0.5 + t * 0.4;
      o.r = 0.6;
    },
    { taille: 512, relief: 1.6 },
  );
let mats;
const matieres = () =>
  (mats ??= {
    mie: new THREE.MeshStandardMaterial({ ...repeter(mie(), 1), roughness: 0.95 }),
    croute: new THREE.MeshStandardMaterial({ ...repeter(croute(), 1), roughness: 0.65 }),
    a: new THREE.MeshPhysicalMaterial({ color: '#4a2412', roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
    b: new THREE.MeshPhysicalMaterial({ color: '#a01438', roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.1 }),
    planche: new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 2, 0.6), roughness: 0.75 }),
    genoise: new THREE.MeshStandardMaterial({ ...repeter(mie(), 1.5), color: '#f2cf86', roughness: 0.95 }),
    creme: new THREE.MeshPhysicalMaterial({ color: '#fff6e6', roughness: 0.5, clearcoat: 0.2 }),
    porcelaine: new THREE.MeshPhysicalMaterial({ color: '#f7f8fa', roughness: 0.15, clearcoat: 1 }),
    acier: new THREE.MeshStandardMaterial({ color: '#dfe5ea', metalness: 0.9, roughness: 0.22 }),
    manche: new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 1, 0.3), roughness: 0.6 }),
  });

// ——— Tartines ————————————————————————————————————————————————————————————————————————————————

/** Longueur d'une unité (une demi-baguette). */
const LU = 3.6;
const LARGE = 0.44;
const JEU = 0.06;
/** Demi-largeur de la demi-baguette à la fraction t de sa longueur : bouts arrondis. */
const demi = (t) => LARGE * Math.min(1, 0.62 + 0.38 * Math.sqrt(Math.min(1, Math.min(t, 1 - t) / 0.07)));

/** Tranches [i/d ; (i+1)/d] d'une demi-baguette : croûte en berceau et tranches de mie sur les côtés. */
function geoTranche(d, i) {
  const [t0, t1] = [i / d, (i + 1) / d];
  const nx = Math.max(2, Math.ceil(24 / d));
  const na = 14;
  const pos = [];
  const uv = [];
  const idx = [];
  for (let k = 0; k <= nx; k++) {
    const t = t0 + ((t1 - t0) * k) / nx;
    const r = demi(t);
    for (let a = 0; a <= na; a++) {
      const w = (a / na) * Math.PI;
      const g = 1 + 0.02 * Math.sin(t * 40 + a);
      pos.push(t * LU, -Math.sin(w) * r * 0.8 * g, Math.cos(w) * r * g);
      uv.push(t * 3, a / na);
      if (k < nx && a < na) {
        const o = k * (na + 1) + a;
        idx.push(o, o + na + 1, o + 1, o + 1, o + na + 1, o + na + 2);
      }
    }
  }
  const coque = new THREE.BufferGeometry();
  coque.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  coque.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  coque.setIndex(idx);
  coque.computeVertexNormals();
  // Dessus et deux coupes : mie.
  const p2 = [];
  const u2 = [];
  const tri = (a, b, c) => [a, b, c].forEach((v) => (p2.push(...v), u2.push(v[0] * 0.8 + v[1] * 0.8, v[2] * 0.8 + v[1] * 0.3)));
  for (let k = 0; k < nx; k++) {
    const [ta, tb] = [t0 + ((t1 - t0) * k) / nx, t0 + ((t1 - t0) * (k + 1)) / nx];
    const [ra, rb] = [demi(ta), demi(tb)];
    tri([ta * LU, 0, ra], [tb * LU, 0, rb], [ta * LU, 0, -ra]);
    tri([tb * LU, 0, rb], [tb * LU, 0, -rb], [ta * LU, 0, -ra]);
  }
  for (const [t, s] of [[t0, -1], [t1, 1]]) {
    const r = demi(t);
    for (let a = 0; a < na; a++) {
      const [w0, w1] = [(a / na) * Math.PI, ((a + 1) / na) * Math.PI];
      const v0 = [t * LU, -Math.sin(w0) * r * 0.8, Math.cos(w0) * r];
      const v1 = [t * LU, -Math.sin(w1) * r * 0.8, Math.cos(w1) * r];
      if (s > 0) tri([t * LU, 0, 0], v0, v1);
      else tri([t * LU, 0, 0], v1, v0);
    }
  }
  const chair = new THREE.BufferGeometry();
  chair.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3));
  chair.setAttribute('uv', new THREE.Float32BufferAttribute(u2, 2));
  chair.computeVertexNormals();
  // Garniture : couche un peu bombée, en retrait des bords.
  const q = [];
  const j = [];
  const nz = 8;
  const m = Math.min(0.05, (LU / d) * 0.12);
  for (let k = 0; k <= nx; k++) {
    const x = t0 * LU + m + (LU / d - 2 * m) * (k / nx);
    const r = demi(x / LU) * 0.88;
    for (let z = 0; z <= nz; z++) {
      const v = (z / nz) * 2 - 1;
      const bord = Math.min(1, (1 - Math.abs(v)) * 5) * Math.min(1, Math.min(k, nx - k) * 2);
      q.push(x, 0.004 + 0.045 * Math.sqrt(bord) + 0.012 * Math.sin(x * 9 + v * 3) * bord, v * r);
      if (k < nx && z < nz) {
        const o = k * (nz + 1) + z;
        j.push(o, o + 1, o + nz + 1, o + 1, o + nz + 2, o + nz + 1);
      }
    }
  }
  const garni = new THREE.BufferGeometry();
  garni.setAttribute('position', new THREE.Float32BufferAttribute(q, 3));
  garni.setIndex(j);
  garni.computeVertexNormals();
  return { coque, chair, garni };
}
const cacheTranches = new Map();
function tranche(d, i) {
  const cle = `${d}-${i}`;
  if (!cacheTranches.has(cle)) {
    if (cacheTranches.size > 400) {
      cacheTranches.forEach((g) => Object.values(g).forEach((x) => x.dispose()));
      cacheTranches.clear();
    }
    cacheTranches.set(cle, geoTranche(d, i));
  }
  return cacheTranches.get(cle);
}

/** Une fraction en tartines : parts garnies (n) et parts de pain nu ; `garnir(i)` donne la matière. */
function Tartine({ f, garnir, vides = true, x = 0, z = 0, jeu = JEU }) {
  const M = matieres();
  const u = Math.max(1, Math.ceil(f.n / f.d));
  const e = Math.min(jeu, (LU / f.d) * 0.25);
  const groupes = useRef([]);
  const ouvre = useRef(1);
  const cle = `${f.n}/${f.d}`;
  useEffect(() => {
    ouvre.current = 0;
  }, [cle]);
  useAnime((t, dt) => {
    // Les parts s'écartent quand le couteau vient de passer.
    ouvre.current = t ? Math.min(1, ouvre.current + dt * 1.6) : 1;
    const k = 1 - (1 - ouvre.current) ** 3;
    groupes.current.forEach((g, i) => {
      if (!g) return;
      // Chaque part se resserre autour de son milieu : la longueur totale de l'unité ne change pas.
      const s = 1 - (e * k) / (LU / f.d);
      g.scale.x = s;
      g.position.set(Math.floor(i / f.d) * (LU + 0.12) + (((i % f.d) + 0.5) / f.d) * LU * (1 - s), Math.sin(Math.min(1, ouvre.current * 1.5) * Math.PI) * 0.05, 0);
    });
  });
  const total = vides ? u * f.d : f.n;
  groupes.current.length = total;
  return (
    <group position={[x, 0.36, z]}>
      {Array.from({ length: total }, (_, i) => {
        const g = tranche(f.d, i % f.d);
        const m = garnir(i);
        return (
          <group key={`${f.d}-${i}`} ref={(r) => (groupes.current[i] = r)}>
            <mesh geometry={g.coque} material={M.croute} castShadow receiveShadow />
            <mesh geometry={g.chair} material={M.mie} castShadow receiveShadow />
            {m && <mesh geometry={g.garni} material={m} receiveShadow />}
          </group>
        );
      })}
    </group>
  );
}

function Planche({ l, p, ...props }) {
  const geo = useMemo(() => {
    const [a, b, r] = [l / 2, p / 2, 0.18];
    const s = new THREE.Shape();
    s.moveTo(-a + r, -b);
    s.lineTo(a - r, -b);
    s.quadraticCurveTo(a, -b, a, -b + r);
    s.lineTo(a, b - r);
    s.quadraticCurveTo(a, b, a - r, b);
    s.lineTo(-a + r, b);
    s.quadraticCurveTo(-a, b, -a, b - r);
    s.lineTo(-a, -b + r);
    s.quadraticCurveTo(-a, -b, -a + r, -b);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    return g.rotateX(-Math.PI / 2);
  }, [l, p]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 0.45, 0.45), roughness: 0.72 }), []);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow {...props} />;
}

/** Couteau à pain : il hache le long de la tartine quand le nombre de parts change. */
function Couteau({ cible, d, unites, repos }) {
  const ref = useRef();
  const t0 = useRef(-1);
  const avant = useRef(d);
  const lame = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    for (let i = 0; i < 24; i++) s.lineTo((i + 0.5) * 0.075, -0.012 + (i % 2) * 0.024);
    s.quadraticCurveTo(1.98, 0.03, 2.02, 0.16);
    s.lineTo(0, 0.24);
    return new THREE.ExtrudeGeometry(s, { depth: 0.014, bevelEnabled: false }).translate(0, 0, -0.007);
  }, []);
  useEffect(() => {
    if (avant.current !== d) t0.current = 0;
    avant.current = d;
  }, [d]);
  useAnime((t, dt) => {
    const g = ref.current;
    if (!g) return;
    if (t0.current >= 0 && t) t0.current += dt / 1.5;
    if (t0.current > 1 || !t) t0.current = -1;
    const k = t0.current;
    if (k < 0) {
      g.position.lerp(new THREE.Vector3(LU * 0.32, 0.12, repos), t ? 0.08 : 1);
      g.rotation.set(-Math.PI / 2, 0, 0.06);
      return;
    }
    const coups = Math.min(8, Math.max(1, d - 1));
    const c = k * coups;
    g.rotation.set(0, Math.PI / 2, 0.12);
    g.position.set((LU * unites * (Math.floor(c) + 1)) / (coups + 1), 0.5 + Math.abs(Math.cos((c % 1) * Math.PI)) * 0.55, cible + 1.1);
  });
  return (
    <group ref={ref} position={[LU * 0.32, 0.12, repos]} rotation={[-Math.PI / 2, 0, 0.06]}>
      <mesh geometry={lame} material={matieres().acier} castShadow />
      <mesh position={[-0.42, 0.13, 0]} rotation={[0, 0, Math.PI / 2]} material={matieres().manche} castShadow>
        <capsuleGeometry args={[0.095, 0.7, 8, 16]} />
      </mesh>
    </group>
  );
}

function Pot({ mat, ...props }) {
  const g = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.34, 0], [0.4, 0.05], [0.4, 0.52], [0.35, 0.6], [0.35, 0.68]].map(([x, y]) => new THREE.Vector2(x, y)), 40), []);
  return (
    <group {...props}>
      <mesh geometry={g} renderOrder={4}>
        <meshPhysicalMaterial color="#dfeef5" transparent opacity={0.28} roughness={0.05} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.26, 0]} material={mat} castShadow>
        <cylinderGeometry args={[0.375, 0.375, 0.46, 36]} />
      </mesh>
    </group>
  );
}

const uni = (f) => Math.max(1, Math.ceil(f.n / f.d));
const largeurPain = (f) => Math.max(uni(f.a), uni(f.b), f.resultat ? uni(f.resultat) : 1);
function Pain({ f, actions }) {
  const M = matieres();
  const u = largeurPain(f);
  const l = u * (LU + 0.12);
  const rangs = [
    ['a', f.a, -0.95, M.a],
    ['b', f.b, 0.35, M.b],
  ];
  const g = f.resultat;
  return (
    <>
      <Laboratoire table={[24, 16]} etendueOmbres={6} soleil={[-0.5, 0.75, 0.4]} />
      <Planche l={l + 0.9} p={g ? 4.3 : 3} position={[0, 0.02, g ? 0.35 : -0.3]} />
      <group position={[-l / 2, 0, 0]}>
        {rangs.map(([nom, x, z, m]) => (
          <group
            key={nom}
            onClick={(e) => {
              e.stopPropagation();
              actions.activer(nom);
            }}
          >
            <Tartine f={x} z={z} garnir={(i) => i < x.n && m} />
            <Etiquette position={[-0.62, 0.45, z]} variante={f.active === nom ? 'fg-diagonale' : 'fg-mesure'}>
              {`${nom.toUpperCase()} = ${F.texteFrac(x)}`}
            </Etiquette>
          </group>
        ))}
        {g && (
          <>
            <Tartine f={g} z={1.65} garnir={(i) => (i >= g.n ? null : g.op === '−' || i < f.a.n ? M.a : M.b)} />
            <Etiquette position={[-0.75, 0.45, 1.65]} variante="fg-aire">{`A ${g.op} B = ${F.texteFrac(g)}`}</Etiquette>
          </>
        )}
        <Couteau cible={f.active === 'a' ? -0.95 : 0.35} d={f[f.active].d} unites={uni(f[f.active])} repos={g ? 3.05 : 1.85} />
      </group>
      {/* Trait de longueur : fin de A et de B. */}
      <Pot mat={M.a} position={[l / 2 + 1.05, 0.02, -1.6]} />
      <Pot mat={M.b} position={[l / 2 + 1.1, 0.02, -0.5]} />
    </>
  );
}

// ——— Gâteaux ——————————————————————————————————————————————————————————————————————————————————

const RG = 1.25;
const HG = 0.62;
/** Part de gâteau d'ouverture `da` commençant à l'angle `a0` : [couche, y0, y1]. */
const COUCHES = [['genoise', 0, 0.2], ['creme', 0.2, 0.25], ['genoise', 0.25, 0.46], ['creme', 0.46, 0.5]];
function geoPart(a0, da, y0, y1, r = RG, bombe = 0) {
  const n = Math.max(3, Math.ceil(da * 14));
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  for (let i = 0; i <= n; i++) s.lineTo(Math.cos(a0 + (da * i) / n) * r, Math.sin(a0 + (da * i) / n) * r);
  s.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: bombe > 0, bevelThickness: bombe, bevelSize: bombe, bevelOffset: -bombe, bevelSegments: 3, curveSegments: 1 });
  return g.rotateX(-Math.PI / 2).translate(0, y0, 0);
}
const cacheParts = new Map();
function partGateau(d, i) {
  const cle = `${d}-${i}`;
  if (!cacheParts.has(cle)) {
    if (cacheParts.size > 260) {
      cacheParts.forEach((l) => l.forEach(([, g]) => g.dispose()));
      cacheParts.clear();
    }
    const da = (Math.PI * 2) / d;
    const a0 = Math.PI / 2 - (i + 1) * da;
    const j = Math.min(0.016, da * 0.08);
    const bombe = Math.min(0.03, da * 0.1);
    cacheParts.set(cle, [...COUCHES.map(([m, y0, y1]) => [m, geoPart(a0 + j, da - 2 * j, y0, y1)]), ['glace', geoPart(a0 + j, da - 2 * j, 0.5 + bombe, HG - bombe, RG + 0.02, bombe)]]);
  }
  return cacheParts.get(cle);
}
/** Gâteau : parts présentes seulement ; `fantome` : B posé en transparence. */
function Gateau({ f, unite, glace, fantome = false, ...props }) {
  const M = matieres();
  const n = Math.min(f.d, f.n - unite * f.d);
  const cerises = useMemo(() => {
    if (fantome || f.d > 24) return [];
    return Array.from({ length: Math.max(0, n) }, (_, i) => Math.PI / 2 - ((i + 0.5) * Math.PI * 2) / f.d);
  }, [n, f.d, fantome]);
  return (
    <group {...props}>
      {Array.from({ length: Math.max(0, n) }, (_, i) =>
        partGateau(f.d, i).map(([m, g], k) =>
          fantome && m !== 'glace' ? null : <mesh key={`${i}-${k}`} geometry={g} material={m === 'glace' ? glace : M[m]} castShadow={!fantome} receiveShadow={!fantome} />,
        ),
      )}
      {cerises.map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * RG * 0.72, HG + 0.06, -Math.sin(a) * RG * 0.72]} castShadow>
          <sphereGeometry args={[Math.min(0.09, (0.9 * RG) / f.d), 18, 12]} />
          <meshPhysicalMaterial color="#c4142a" roughness={0.12} clearcoat={1} />
        </mesh>
      ))}
    </group>
  );
}
function Plat({ d, ...props }) {
  const g = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.9, 0], [1.0, 0.03], [1.5, 0.07], [1.56, 0.11], [1.52, 0.115], [1.0, 0.07], [0, 0.07]].map(([x, y]) => new THREE.Vector2(x, y)), 72), []);
  return (
    <group {...props}>
      <mesh geometry={g} material={matieres().porcelaine} castShadow receiveShadow />
      {/* Rayons gravés : les d parts de l'unité entière. */}
      {d > 1 &&
        Array.from({ length: d }, (_, i) => (
          <mesh key={i} position={[(Math.cos(Math.PI / 2 - (i * Math.PI * 2) / d) * RG) / 2, 0.078, (-Math.sin(Math.PI / 2 - (i * Math.PI * 2) / d) * RG) / 2]} rotation={[0, Math.PI / 2 - (i * Math.PI * 2) / d, 0]}>
            <boxGeometry args={[RG, 0.004, 0.012]} />
            <meshBasicMaterial color="#7f8fa8" />
          </mesh>
        ))}
    </group>
  );
}
function placesGateaux(f) {
  // Rangée de disques : ceux de A, puis ceux de B, puis ceux du résultat au second rang.
  const l = [];
  const [ua, ub] = [uni(f.a), uni(f.b)];
  const pas = 3.35;
  if (f.superposer) {
    const u = Math.max(ua, ub);
    for (let k = 0; k < u; k++) l.push(['s', k, (k - (u - 1) / 2) * pas, 0]);
    return { l, w: u * pas, p: 1 };
  }
  const n = ua + ub;
  for (let k = 0; k < ua; k++) l.push(['a', k, (k - (n - 1) / 2) * pas - 0.15, f.resultat ? -1.7 : 0]);
  for (let k = 0; k < ub; k++) l.push(['b', k, (ua + k - (n - 1) / 2) * pas + 0.15, f.resultat ? -1.7 : 0]);
  let m = 0;
  if (f.resultat) {
    m = uni(f.resultat);
    for (let k = 0; k < m; k++) l.push(['r', k, (k - (m - 1) / 2) * pas, 1.75]);
  }
  return { l, w: Math.max(n, m) * pas, p: f.resultat ? 2 : 1 };
}
function Gateaux({ f, actions }) {
  const M = matieres();
  const voile = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e0245a', transparent: true, opacity: 0.5, roughness: 0.2, clearcoat: 0.6, depthWrite: false }), []);
  const ref = useRef();
  const { l } = placesGateaux(f);
  useAnime((t, dt) => {
    if (ref.current) ref.current.position.y += (0 - ref.current.position.y) * (t ? Math.min(1, dt * 4) : 1);
  });
  useEffect(() => {
    if (ref.current && f.superposer) ref.current.position.y = 1.8;
  }, [f.superposer]);
  const g = f.resultat;
  return (
    <>
      <Laboratoire table={[26, 18]} etendueOmbres={7} soleil={[-0.5, 0.75, 0.4]} />
      {l.map(([nom, k, x, z]) => {
        const h = nom === 's' ? 'a' : nom;
        const fr = h === 'r' ? g : f[h];
        return (
          <group key={`${nom}${k}`} position={[x, 0, z]} onClick={nom === 'a' || nom === 'b' ? (e) => (e.stopPropagation(), actions.activer(nom)) : undefined}>
            <Plat d={fr.d} />
            {/* Somme : les parts de A puis celles de B, chacune avec son glaçage. */}
            {h === 'r' && g.op === '+' ? <Somme f={f} unite={k} /> : <Gateau f={fr} unite={k} glace={h === 'b' ? M.b : M.a} position={[0, 0.075, 0]} />}
          </group>
        );
      })}
      {f.superposer && (
        <group ref={ref}>
          {l.map(([, k, x, z]) => (
            <Gateau key={k} f={f.b} unite={k} glace={voile} fantome position={[x, 0.18, z]} />
          ))}
        </group>
      )}
      {f.superposer ? (
        <>
          <Etiquette position={[-0.9, 0.3, 1.75]} variante="fg-mesure">{`A = ${F.texteFrac(f.a)} (chocolat)`}</Etiquette>
          <Etiquette position={[0.9, 0.9, -1.35]} variante="fg-diagonale">{`B = ${F.texteFrac(f.b)} (voile rose)`}</Etiquette>
        </>
      ) : (
        l.filter(([, k]) => k === 0).map(([nom, , x, z]) => (
          <Etiquette key={nom} position={[x, 0.2, z + 1.72]} variante={nom === 'r' ? 'fg-aire' : f.active === nom ? 'fg-diagonale' : 'fg-mesure'}>
            {nom === 'r' ? `A ${g.op} B = ${F.texteFrac(g)}` : `${nom.toUpperCase()} = ${F.texteFrac(f[nom])}`}
          </Etiquette>
        ))
      )}
    </>
  );
}
function Somme({ f, unite }) {
  const M = matieres();
  const g = f.resultat;
  const n = Math.min(g.d, g.n - unite * g.d);
  return (
    <group position={[0, 0.075, 0]}>
      {Array.from({ length: Math.max(0, n) }, (_, i) => partGateau(g.d, i).map(([m, geo], k) => <mesh key={`${i}-${k}`} geometry={geo} material={m === 'glace' ? (unite * g.d + i < f.a.n ? M.a : M.b) : M[m]} castShadow receiveShadow />))}
    </group>
  );
}

// ——— Recette ——————————————————————————————————————————————————————————————————————————————————

function Balance({ texte, k, couleur, coulTas, nom, ...props }) {
  const ecran = useAfficheur(texte, { couleur: '#7dff9a' });
  const tas = useRef();
  const v = useRef(k);
  const bol = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.4, 0], [0.5, 0.04], [0.82, 0.5], [0.86, 0.52], [0.8, 0.5], [0.46, 0.07], [0, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)), 48), []);
  const dome = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (1 + 0.12 * fbm2(p.getX(i) * 3, p.getZ(i) * 3, { octaves: 3 })));
    g.computeVertexNormals();
    return g;
  }, []);
  useAnime((t, dt) => {
    v.current += (k - v.current) * (t ? Math.min(1, dt * 3) : 1);
    // Le tas monte dans le bol : son volume suit la quantité.
    const r = Math.min(1, 0.55 + 0.45 * Math.sqrt(v.current));
    tas.current?.scale.set(0.76 * r, 0.1 + 0.3 * Math.min(1.2, v.current), 0.76 * r);
    if (tas.current) tas.current.position.y = 0.1 + 0.36 * Math.min(1, v.current);
  });
  return (
    <group {...props}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.24, 1.25]} />
        <meshPhysicalMaterial color="#f2f4f6" roughness={0.35} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, 0.265, -0.06]} material={matieres().acier} castShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.04, 40]} />
      </mesh>
      <mesh position={[0, 0.125, 0.627]}>
        <planeGeometry args={[0.7, 0.2]} />
        <meshBasicMaterial map={ecran} toneMapped={false} />
      </mesh>
      <group position={[0, 0.285, -0.06]}>
        <mesh geometry={bol} castShadow receiveShadow>
          <meshPhysicalMaterial color={couleur} roughness={0.2} clearcoat={0.9} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={tas} geometry={dome} receiveShadow castShadow>
          <meshStandardMaterial normalMap={sol('sable').normalMap} normalScale={[0.35, 0.35]} color={coulTas} roughness={0.95} />
        </mesh>
      </group>
      <Etiquette position={[0, 1.35, -0.06]} variante="fg-mesure">{`${nom} : ${texte}`}</Etiquette>
    </group>
  );
}

function PaquetFarine(props) {
  const mat = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 384;
    const x = c.getContext('2d');
    x.fillStyle = '#f3ead6';
    x.fillRect(0, 0, 256, 384);
    x.fillStyle = '#1f5fae';
    x.fillRect(0, 60, 256, 120);
    x.fillStyle = '#fff';
    x.font = '900 52px system-ui, sans-serif';
    x.textAlign = 'center';
    x.fillText('FARINE', 128, 125);
    x.font = '700 28px system-ui, sans-serif';
    x.fillText('de blé', 128, 162);
    x.fillStyle = '#c8962f';
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) {
      x.beginPath();
      x.ellipse(128 + s * 15, 226 + i * 13, 6, 12, s * 0.6, 0, 7);
      x.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
  }, []);
  return (
    <group {...props}>
      <mesh position={[0, 0.85, 0]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[1, 1.7, 0.62]} />
      </mesh>
      <mesh position={[0, 1.78, 0]} rotation={[0.5, 0, 0]} castShadow>
        <boxGeometry args={[0.98, 0.3, 0.05]} />
        <meshStandardMaterial color="#efe5cf" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Beignets : deux par personne, en pyramide dans un plat. */
function Beignets({ n, ...props }) {
  const ref = useRef();
  const l = useMemo(() => {
    const h = alea(8);
    const places = [];
    let reste = n;
    for (let etage = 0; reste > 0; etage++) {
      const anneaux = 3 - etage;
      for (let a = 0; a < Math.max(1, anneaux) && reste > 0; a++) {
        const k = a === 0 ? 1 : a * 6;
        for (let i = 0; i < k && reste > 0; i++, reste--) {
          const t = (i / k) * Math.PI * 2 + etage * 0.5 + a;
          places.push([Math.cos(t) * a * 0.42, 0.2 + etage * 0.3, Math.sin(t) * a * 0.42, h() * 6]);
        }
      }
    }
    return places;
  }, [n]);
  useEffect(() => {
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    l.forEach(([x, y, z, r], i) => {
      o.position.set(x, y, z);
      o.rotation.set(r, r * 2, 0);
      o.scale.set(1, 0.85, 0.95);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
      ref.current.setColorAt(i, c.set(['#b8702a', '#c98136', '#a9632a'][i % 3]));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
  }, [l]);
  return (
    <group {...props}>
      <Plat d={1} scale={1} />
      <instancedMesh key={l.length} ref={ref} args={[undefined, undefined, l.length]} castShadow receiveShadow frustumCulled={false}>
        <sphereGeometry args={[0.215, 24, 18]} />
        <meshStandardMaterial normalMap={croute().normalMap} roughness={0.7} />
      </instancedMesh>
    </group>
  );
}

function Recette({ f }) {
  const q = Object.fromEntries(F.quantites(f).map((x) => [x.id, x.v]));
  const max = F.PERSONNES[1] / 12;
  return (
    <>
      <Laboratoire table={[20, 14]} etendueOmbres={6} soleil={[-0.5, 0.75, 0.4]} />
      <PaquetFarine position={[-2.75, 0, -1.3]} rotation={[0, 0.25, 0]} />
      <Balance nom="farine" texte={`${q.farine} g`} k={q.farine / (600 * max)} couleur="#2f7fb8" coulTas="#fffaf0" position={[-1.5, 0, 0.1]} />
      <Balance nom="sucre" texte={`${q.sucre} g`} k={q.sucre / (600 * max)} couleur="#d9482f" coulTas="#ffffff" position={[0.35, 0, 0.1]} />
      <group position={[2.0, 0, 0.1]}>
        <Becher rayon={0.55} hauteur={1.35} remplissage={0.0463 + (q.lait / 720) * (200 / 256) * 0.9 * (720 / 720)} couleur="#fdfcf7" opaciteLiquide={0.96} volume={720} />
        <Etiquette position={[0, 1.65, 0]} variante="fg-mesure">{`lait : ${q.lait} mL`}</Etiquette>
      </group>
      {/* Beurre : la plaquette de 240 g, dont on coupe la part utile. */}
      <group position={[-0.9, 0, 1.75]}>
        <Planche l={2.3} p={0.95} position={[0, 0.02, 0]} />
        {[[q.beurre / 240, '#f3d25a', 1], [1 - q.beurre / 240, '#fbeeb8', 0]].map(([k, c, pris]) =>
          k > 0.001 ? (
            <mesh key={pris} position={[pris ? -0.85 + (1.7 * k) / 2 : 0.85 - (1.7 * k) / 2 + 0.05, 0.31, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.7 * k - 0.02, 0.4, 0.6]} />
              <meshPhysicalMaterial color={c} roughness={0.45} clearcoat={0.2} transparent={!pris} opacity={pris ? 1 : 0.55} />
            </mesh>
          ) : null,
        )}
        <Etiquette position={[-0.2, 0.75, 0.3]} variante="fg-mesure">{`beurre : ${q.beurre} g`}</Etiquette>
      </group>
      <Beignets n={f.personnes * 2} position={[1.9, 0, 2.05]} scale={0.8} />
      <Etiquette position={[1.9, 0.2, 3.25]} variante="fg-aire">
        {`${f.personnes} personne${f.personnes > 1 ? 's' : ''} : ${F.texteFrac(F.part(f))} de la recette`}
      </Etiquette>
    </>
  );
}

// ——— Cadrages —————————————————————————————————————————————————————————————————————————————————

const TAN = Math.tan((19 * Math.PI) / 180);
const plongee = (w, p, cible, angle) => (aspect) => {
  const d = Math.max(w / 2 / TAN / aspect, (p * Math.sin(angle) + 1) / 2 / TAN) * 1.04 + p * 0.2;
  return { position: [cible[0], cible[1] + d * Math.sin(angle), cible[2] + d * Math.cos(angle)], cible };
};
function cadrer(f) {
  if (f.scene === 'pain') return plongee(largeurPain(f) * (LU + 0.12) + 3.1, f.resultat ? 4.4 : 3.6, [0.2, 0.1, f.resultat ? 0.6 : 0.15], 0.72);
  if (f.scene === 'gateau') {
    const { w, p } = placesGateaux(f);
    return plongee(w + 0.8, p * 3.6, [0, 0.2, 0.2], f.superposer ? 0.95 : 0.85);
  }
  return plongee(7, 5, [-0.25, 0.4, 0.45], 0.72);
}
const LABEL = { pain: 'Deux tartines coupées en parts égales sur une planche', gateau: 'Gâteaux ronds coupés en parts égales', recette: 'Ingrédients de la recette sur des balances et dans un verre gradué' };

export default function Scene3D({ store, actions, api }) {
  const f = useStore(store, (s) => s.montage);
  const cle = `${f.scene}-${uni(f.a)}-${uni(f.b)}-${f.resultat ? uni(f.resultat) : 0}-${f.superposer}`;
  const cadrage = useMemo(() => cadrer(f), [cle]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <SceneSVT api={api} cadrage={cadrage} label={LABEL[f.scene]} controles={{ min: 1.6, max: 26 }} exposition={1}>
      {f.scene === 'pain' && <Pain f={f} actions={actions} />}
      {f.scene === 'gateau' && <Gateaux f={f} actions={actions} />}
      {f.scene === 'recette' && <Recette f={f} />}
    </SceneSVT>
  );
}

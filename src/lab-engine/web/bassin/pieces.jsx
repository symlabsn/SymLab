'use client';
// Pièces animées du bassin versant : rivière qui coule et change de couleur, traceurs, poissons,
// atelier de batteries, station d'épuration, bassin et filtre, sacs d'engrais, tuyaux de rejet.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { APPORT, INFO_SOURCE, SOURCES, VITESSE, impact, rejetA, rejetPresent, valeurs } from '@/lab-engine/models/bassin/modele';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, clamp, lisse } from '../svt3d/bruit';
import { matBati } from '../svt3d/diorama';
import { vaguelettes } from '../svt3d/textures';
import { fondre } from '../svt3d/village';
import { TRACEUR, couleurEau } from './affichage';
import { LAGUNE, REJETS, demiLargeur, hauteur, kmDe, niveauEau, pointKm, riviere } from './terrains';

const cache = new Map();
const unique = (cle, f) => {
  if (!cache.has(cle)) cache.set(cle, f());
  return cache.get(cle);
};
const bx = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cy = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
const sp = (r, a = 10, b = 7) => new THREE.SphereGeometry(r, a, b);

/** Horloge de la rivière : rejoint l'heure du montage en douceur ; `ref.current` est l'état à montrer. */
export function useBassinVu(b) {
  const ref = useRef(b);
  const but = useRef(b);
  but.current = b;
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    const h = ref.current.heure;
    ref.current = { ...b, heure: anime && b.heure > h && b.temps === ref.current.temps ? h : b.heure };
    invalidate();
  }, [b, anime, invalidate]);
  useFrame((_, dt) => {
    const v = ref.current;
    if (v.heure >= but.current.heure) return;
    ref.current = { ...v, heure: Math.min(but.current.heure, v.heure + Math.min(dt, 0.05) * 2.4) };
    invalidate();
  });
  return ref;
}

/** Surface de la rivière : ruban qui descend, dont la couleur suit l'état de l'eau kilomètre par kilomètre. */
const NS = 150;
const NT = 5;
export function Riviere({ vu }) {
  const { anime } = useAmbiance();
  const { geo, kms } = useMemo(() => {
    const pos = [];
    const uv = [];
    const idx = [];
    const k = [];
    let s = 0;
    for (let i = 0; i <= NS; i++) {
      const x = -6 + (i / NS) * 9.4;
      const z = riviere(x);
      if (i) s += Math.hypot(9.4 / NS, z - riviere(x - 9.4 / NS));
      const p = (riviere(x + 0.04) - riviere(x - 0.04)) / 0.08;
      const n = Math.hypot(1, p);
      const w = demiLargeur(x) * 1.5;
      k.push(kmDe(x));
      for (let j = 0; j <= NT; j++) {
        const v = (j / NT) * 2 - 1;
        // Au bord du bloc, la section reste dans le plan de la tranche.
        const q = i === 0 ? 0 : p / n;
        pos.push(x - q * w * v, niveauEau(x), z + (w * v) / (i === 0 ? 1 : n));
        uv.push(s * 1.1, v * 0.35);
        if (i < NS && j < NT) {
          const o = i * (NT + 1) + j;
          idx.push(o, o + 1, o + NT + 1, o + NT + 1, o + 1, o + NT + 2);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return { geo: g, kms: k };
  }, []);
  const mat = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.wrapS = n.wrapT = THREE.RepeatWrapping;
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ vertexColors: true, transparent: true, opacity: 0.9, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08, normalMap: n, normalScale: new THREE.Vector2(0.55, 0.55), side: THREE.DoubleSide });
  }, []);
  const dernier = useRef(null);
  useFrame(() => {
    const b = vu.current;
    if (anime) mat.normalMap.offset.x = -TEMPS.value * 0.16 * VITESSE[b.temps];
    if (dernier.current === b) return;
    dernier.current = b;
    const a = geo.attributes.color;
    const c = new THREE.Color();
    kms.forEach((km, i) => {
      const q = couleurEau(b, Math.max(0, km));
      c.setRGB(q[0] / 255, q[1] / 255, q[2] / 255, THREE.SRGBColorSpace);
      for (let j = 0; j <= NT; j++) a.setXYZ(i * (NT + 1) + j, c.r, c.g, c.b);
    });
    a.needsUpdate = true;
  });
  return <mesh geometry={geo} material={mat} receiveShadow renderOrder={2} />;
}

/** Traceurs colorés : ils suivent l'eau depuis chaque rejet ; leur nombre suit la quantité rejetée. */
const N = 84;
const APPORT_MAX = { champ: ['nitrates', 66], quartier: ['microbes', 40000], usine: ['plomb', 60], decharge: ['plastiques', 26] };
const geoSachet = () => unique('sachet-mini', () => fondre([[sp(0.03, 9, 7), '#ffffff', [0, 0, 0], [0, 0, 0], [1, 0.6, 0.85]], [new THREE.ConeGeometry(0.012, 0.026, 6), '#ffffff', [0.022, 0.016, 0], [0, 0, -0.8]]]));
function Trace({ s, vu, taille }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const grains = useMemo(() => {
    const r = alea(SOURCES.indexOf(s) * 7 + 3);
    return Array.from({ length: N }, () => ({ p: r(), v: r() * 2 - 1, q: r(), e: 0.75 + r() * 0.5, a: r() * 6 }));
  }, [s]);
  const M = useMemo(() => new THREE.Matrix4(), []);
  const o = useMemo(() => ({ p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3(), e: new THREE.Euler() }), []);
  useFrame(() => {
    const b = vu.current;
    const k0 = INFO_SOURCE[s].km;
    const [a, max] = APPORT_MAX[s];
    const part = (APPORT[s][a][b.temps] ?? 0) / max;
    const [sx, sz] = REJETS[s];
    const d = pointKm(k0);
    const portee = 22.5 - (k0 - 1.4);
    const t = (anime ? TEMPS.value * 0.55 * VITESSE[b.temps] : 0) / portee;
    grains.forEach((g, i) => {
      const km = k0 - 1.4 + ((g.p + t) % 1) * portee;
      const rejet = km < k0 ? rejetA(b, s, b.heure) : rejetPresent(b, s, km);
      const vis = g.q < Math.max(rejet * part, rejet > 0.2 ? 0.14 : 0);
      if (!vis) o.p.set(0, -5, 0);
      else if (km < k0) {
        const u = (km - k0 + 1.4) / 1.4;
        const large = s === 'champ' ? 0.85 * (1 - u) : 0.05;
        const x = sx + (d.x - sx) * u + g.v * large;
        const z = sz + (d.z - sz) * u;
        o.p.set(x, Math.max(hauteur(x, z), niveauEau(x)) + 0.03, z);
      } else {
        const q = pointKm(Math.min(km, 20.8));
        const e = lisse(17.6, 21.5, km);
        const w = demiLargeur(q.x) * 0.85 + e * 0.95;
        o.p.set(q.x - q.dz * w * g.v + Math.max(0, km - 20.8) * 0.3, q.y + 0.022, q.z + q.dx * w * g.v + e * 0.35);
      }
      const k = vis ? g.e * taille * (s === 'decharge' ? 1 : 0.8) : 0.0001;
      o.e.set(0, g.a + (anime ? TEMPS.value * 0.4 : 0), 0);
      ref.current.setMatrixAt(i, M.compose(o.p, o.q.setFromEuler(o.e), o.s.setScalar(k)));
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[s === 'decharge' ? geoSachet() : unique('grain', () => sp(0.03, 10, 8)), undefined, N]} frustumCulled={false} renderOrder={4}>
      {s === 'decharge' ? <meshStandardMaterial color="#f4f6f8" roughness={0.4} /> : <meshStandardMaterial color={TRACEUR[s].couleur} emissive={TRACEUR[s].couleur} emissiveIntensity={0.55} roughness={0.4} />}
    </instancedMesh>
  );
}
/** `taille` : plus petits quand on les regarde depuis la berge. */
export const Traceurs = ({ vu, taille = 1 }) => SOURCES.map((s) => <Trace key={s} s={s} vu={vu} taille={taille} />);

/** Poissons agrandis à chaque station : ils nagent, se raréfient ou flottent, selon l'eau. */
const geoPoisson = () =>
  unique('poisson', () =>
    fondre([[sp(0.05, 14, 10), '#6f8a86', [0, 0, 0], [0, 0, 0], [1.5, 0.72, 0.42]], [sp(0.046, 12, 8), '#dfe5dc', [0.002, -0.009, 0], [0, 0, 0], [1.4, 0.6, 0.4]], [new THREE.ConeGeometry(0.034, 0.05, 4), '#5d7672', [-0.086, 0, 0], [0, 0, -Math.PI / 2], [1, 1, 0.22]], [new THREE.ConeGeometry(0.02, 0.05, 4), '#5d7672', [0, 0.034, 0], [0, 0, 0.5], [1.4, 1, 0.2]], [sp(0.006, 6, 5), '#11181b', [0.052, 0.008, 0.017]], [sp(0.006, 6, 5), '#11181b', [0.052, 0.008, -0.017]]]),
  );
const LIEUX_POISSONS = [1.6, 5.4, 11.3, 15.4, 19.4, 20.4];
export function Poissons({ vu }) {
  const refs = useRef([]);
  const { anime } = useAmbiance();
  const l = useMemo(() => {
    const r = alea(31);
    return LIEUX_POISSONS.flatMap((km, i) => Array.from({ length: i > 3 ? 6 : 5 }, (_, k) => ({ km, k, a: r() * 6.28, r: 0.35 + r() * 0.65, v: 0.5 + r() * 0.5 })));
  }, []);
  useFrame(() => {
    const t = anime ? TEMPS.value : 2;
    const etats = LIEUX_POISSONS.map((km) => impact(valeurs(vu.current, Math.min(20, km))).poissons);
    l.forEach((f, i) => {
      const g = refs.current[i];
      if (!g) return;
      const e = etats[LIEUX_POISSONS.indexOf(f.km)];
      const p = pointKm(f.km);
      const lag = f.km > 19;
      g.visible = e !== 'rares' || f.k < 2;
      const mort = e === 'morts';
      const a = f.a + (mort ? 0 : t * f.v * 0.5);
      const w = lag ? 0.55 : demiLargeur(p.x) * 0.7;
      const u = Math.cos(a) * (lag ? 0.6 : 0.34) * f.r;
      const v = Math.sin(a) * w * f.r + (lag ? 0.35 : 0);
      g.position.set(p.x + p.dx * u - p.dz * v, p.y + (mort ? 0.012 : 0.006) + Math.sin(t * 2 + i) * 0.004, p.z + p.dz * u + p.dx * v);
      g.rotation.set(mort ? Math.PI / 2 : 0, mort ? f.a : -a - Math.PI / 2 + Math.sin(t * 7 + i) * 0.15, 0);
    });
  });
  return l.map((_, i) => <mesh key={i} ref={(g) => (refs.current[i] = g)} geometry={geoPoisson()} material={matBati()} castShadow />);
}

/** Atelier de batteries : hangar à toit en dents de scie, cheminée, palettes de vieilles batteries. */
export function Usine(props) {
  const geo = unique('usine', () => {
    const p = [[bx(1.05, 0.36, 0.66), '#c9cdd0', [0, 0.18, 0]], [bx(1.052, 0.09, 0.664), '#6a4a5e', [0, 0.05, 0]]];
    for (let k = 0; k < 4; k++) {
      const x = -0.394 + k * 0.2625;
      const f = new THREE.Shape([new THREE.Vector2(-0.131, 0), new THREE.Vector2(0.131, 0), new THREE.Vector2(-0.131, 0.15)]);
      p.push([new THREE.ExtrudeGeometry(f, { depth: 0.66, bevelEnabled: false }), '#8d959b', [x, 0.36, -0.33]], [bx(0.006, 0.1, 0.6), '#9fc3d3', [x - 0.133, 0.43, 0]]);
    }
    p.push([bx(0.24, 0.24, 0.012), '#46525c', [0.28, 0.12, 0.332]], [bx(0.1, 0.18, 0.012), '#46525c', [-0.33, 0.09, 0.332]]);
    for (const x of [-0.12, 0.04]) p.push([bx(0.1, 0.08, 0.012), '#31465c', [x, 0.22, 0.332]]);
    p.push([cy(0.045, 0.065, 0.95, 18), '#b8694a', [-0.42, 0.47, -0.46]], [cy(0.05, 0.05, 0.05, 18), '#e8e2d6', [-0.42, 0.8, -0.46]], [cy(0.05, 0.047, 0.03, 18), '#3a3433', [-0.42, 0.95, -0.46]]);
    for (let k = 0; k < 9; k++) p.push([bx(0.06, 0.045, 0.04), ['#26282d', '#3d3f46', '#1c2f4a'][k % 3], [0.62 + (k % 3) * 0.066, 0.035 + Math.floor(k / 6) * 0.047, 0.1 + (Math.floor(k / 3) % 2) * 0.05]]);
    p.push([bx(0.22, 0.012, 0.14), '#9c7244', [0.686, 0.006, 0.12]]);
    return fondre(p);
  });
  return <mesh geometry={geo} material={matBati()} castShadow receiveShadow {...props} />;
}
const matEau = (c) => unique(`eau-${c}`, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.12, clearcoat: 1 }));
/** Station d'épuration : deux bassins ronds, bras qui tourne, local technique. */
export function Epuration(props) {
  const bras = useRef([]);
  const { anime } = useAmbiance();
  useFrame(() => anime && bras.current.forEach((g, i) => g && (g.rotation.y = TEMPS.value * (i ? -0.5 : 0.5))));
  const geo = unique('epuration', () => {
    const p = [[bx(0.2, 0.16, 0.16), '#e6d8bd', [0.0, 0.08, -0.27]], [bx(0.23, 0.02, 0.19), '#9aa2a8', [0, 0.17, -0.27]], [cy(0.018, 0.018, 0.2, 10), '#6f8794', [0, 0.05, 0], [0, 0, Math.PI / 2]]];
    for (const x of [-0.24, 0.24]) p.push([new THREE.TorusGeometry(0.2, 0.022, 8, 40), '#c9c5ba', [x, 0.07, 0], [Math.PI / 2, 0, 0], [1, 1, 3]], [cy(0.2, 0.2, 0.02, 32), '#8f8a7c', [x, 0.01, 0]], [cy(0.018, 0.018, 0.13, 10), '#8f979d', [x, 0.07, 0]]);
    return fondre(p);
  });
  return (
    <group {...props}>
      <mesh geometry={geo} material={matBati()} castShadow receiveShadow />
      {[['#7a6a4a', -0.24], ['#6aa7bb', 0.24]].map(([c, x], i) => (
        <group key={x} position={[x, 0.1, 0]}>
          <mesh material={matEau(c)} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.195, 36]} />
          </mesh>
          <group ref={(g) => (bras.current[i] = g)}>
            <mesh position={[0, 0.035, 0]} castShadow>
              <boxGeometry args={[0.38, 0.012, 0.03]} />
              <meshStandardMaterial color="#d9dde0" roughness={0.6} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
/** Bassin de décantation et colonne filtrante de l'atelier. */
export function BassinFiltre(props) {
  const geo = unique('bassin-filtre', () => {
    const p = [[bx(0.44, 0.09, 0.03), '#c9c5ba', [0, 0.045, 0.13]], [bx(0.44, 0.09, 0.03), '#c9c5ba', [0, 0.045, -0.13]], [bx(0.03, 0.09, 0.26), '#c9c5ba', [0.22, 0.045, 0]], [bx(0.03, 0.09, 0.26), '#c9c5ba', [-0.22, 0.045, 0]], [bx(0.02, 0.085, 0.24), '#b3aea1', [0, 0.042, 0]]];
    p.push([cy(0.075, 0.075, 0.26, 20), '#3f7f9c', [0.36, 0.17, 0]], [sp(0.075, 18, 8), '#3f7f9c', [0.36, 0.3, 0], [0, 0, 0], [1, 0.45, 1]], [cy(0.012, 0.012, 0.16, 8), '#8f979d', [0.27, 0.12, 0], [0, 0, Math.PI / 2]], [bx(0.05, 0.06, 0.004), '#f7f7f4', [0.36, 0.2, 0.077]]);
    for (const s of [-1, 1]) p.push([cy(0.007, 0.007, 0.06, 6), '#8f979d', [0.36 + s * 0.05, 0.02, 0.04]]);
    return fondre(p);
  });
  return (
    <group {...props}>
      <mesh geometry={geo} material={matBati()} castShadow receiveShadow />
      {[['#8a8071', -0.11], ['#6f9fae', 0.115]].map(([c, x]) => (
        <mesh key={x} material={matEau(c)} position={[x, 0.066, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.2, 0.23]} />
        </mesh>
      ))}
    </group>
  );
}
/** Sacs d'engrais empilés au bord du champ. */
export function Engrais(props) {
  const geo = unique('engrais', () => {
    const p = [[bx(0.36, 0.014, 0.24), '#9c7244', [0, 0.007, 0]]];
    const c = new THREE.CapsuleGeometry(0.036, 0.08, 4, 10);
    for (let k = 0; k < 7; k++) p.push([c.clone(), k % 2 ? '#f4f1e6' : '#e9e4d2', [-0.1 + (k % 3) * 0.1, 0.04 + Math.floor(k / 3) * 0.05, 0], [Math.PI / 2, 0, 0], [1.2, 1.3, 0.75]], [bx(0.05, 0.004, 0.05), '#3f9b4a', [-0.1 + (k % 3) * 0.1, 0.068 + Math.floor(k / 3) * 0.05, 0]]);
    return fondre(p);
  });
  return <mesh geometry={geo} material={matBati()} castShadow receiveShadow {...props} />;
}
/** Tuyau de rejet et filet d'eau qui rejoint la rivière. */
export function Rejet({ s, on, couleur }) {
  const { tuyau, filet } = useMemo(() => {
    const [x0, z0] = REJETS[s];
    const p = pointKm(INFO_SOURCE[s].km);
    const sens = Math.sign(z0 - p.z);
    const w = demiLargeur(p.x) * 1.25;
    const x1 = p.x + (x0 - p.x) * 0.12;
    const z1 = p.z + sens * (w + 0.16);
    const y = (x, z) => hauteur(x, z);
    const t = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x0, y(x0, z0) + 0.03, z0), new THREE.Vector3((x0 + x1) / 2, y((x0 + x1) / 2, (z0 + z1) / 2) + 0.035, (z0 + z1) / 2), new THREE.Vector3(x1, y(x1, z1) + 0.05, z1)]), 20, 0.034, 10);
    const e = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x1, y(x1, z1) + 0.05, z1), new THREE.Vector3(x1, y(x1, z1) + 0.045, z1 - sens * 0.12), new THREE.Vector3(x1, p.y + 0.004, z1 - sens * 0.2)), 12, 0.026, 8);
    return { tuyau: t, filet: e };
  }, [s]);
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame(() => ref.current && anime && (ref.current.material.opacity = 0.85 + 0.12 * Math.sin(TEMPS.value * 9)));
  return (
    <group>
      <mesh geometry={tuyau} castShadow>
        <meshStandardMaterial color="#8b8f92" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      {on && (
        <mesh ref={ref} geometry={filet} renderOrder={3}>
          <meshPhysicalMaterial color={couleur} transparent opacity={0.9} roughness={0.15} clearcoat={1} />
        </mesh>
      )}
    </group>
  );
}
/** Nappe d'algues vertes de la lagune : elle s'étend avec les nitrates. */
export function Algues({ vu }) {
  const ref = useRef();
  const l = useMemo(() => {
    const r = alea(44);
    return Array.from({ length: 150 }, () => {
      const a = r() * 6.28;
      const d = Math.sqrt(r()) * 0.8;
      return { x: Math.min(5.9, LAGUNE.x + Math.cos(a) * LAGUNE.rx * d), z: Math.min(3.9, LAGUNE.z + Math.sin(a) * LAGUNE.rz * d), q: r(), e: 0.5 + r() * 0.9, a: r() * 6 };
    });
  }, []);
  const M = useMemo(() => new THREE.Matrix4(), []);
  const der = useRef(null);
  useFrame(() => {
    if (der.current === vu.current) return;
    der.current = vu.current;
    const v = valeurs(vu.current, 20).nitrates;
    const part = clamp((v - 20) / 30);
    l.forEach((p, i) => ref.current.setMatrixAt(i, M.compose(new THREE.Vector3(p.x, 0.008, p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, p.a, 0)), new THREE.Vector3(1, 1, 1).multiplyScalar(p.q < part ? p.e : 0.0001))));
    ref.current.instanceMatrix.needsUpdate = true;
  });
  const geo = unique('algue', () => {
    const g = new THREE.CircleGeometry(0.13, 13);
    const q = g.attributes.position;
    const r = alea(8);
    for (let i = 1; i < q.count - 1; i++) {
      const k = 0.65 + r() * 0.5;
      q.setXY(i, q.getX(i) * k, q.getY(i) * k);
    }
    q.setXY(q.count - 1, q.getX(1), q.getY(1));
    g.rotateX(-Math.PI / 2);
    return g;
  });
  return (
    <instancedMesh ref={ref} args={[geo, undefined, 150]} frustumCulled={false} renderOrder={3}>
      <meshStandardMaterial color="#6f9a2e" roughness={0.85} transparent opacity={0.9} />
    </instancedMesh>
  );
}

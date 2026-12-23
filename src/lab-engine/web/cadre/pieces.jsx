'use client';
// Pièces animées des maquettes du cadre de vie : tas d'ordures, bacs, charrette, borne-fontaine,
// puits, route goudronnée, lampadaires, eau qui monte, pluie, oiseaux, jeunes arbres, souches.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { rythme } from '../svt3d/commandes';
import { matBati } from '../svt3d/diorama';
import { Cheval } from '../svt3d/locomotion';
import { vaguelettes } from '../svt3d/textures';
import { fondre } from '../svt3d/village';

const cache = new Map();
const unique = (cle, f) => {
  if (!cache.has(cle)) cache.set(cle, f());
  return cache.get(cle);
};
const bx = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cy = (a, b, h, n = 14) => new THREE.CylinderGeometry(a, b, h, n);
const sp = (r, a = 10, b = 7) => new THREE.SphereGeometry(r, a, b);

/** Suit une valeur en douceur : appelle `f(v)` tant qu'elle change. */
export function useSuivi(cible, f, vitesse = 3) {
  const v = useRef(null);
  const g = useRef(f);
  g.current = f;
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    if (v.current === null || !anime) {
      v.current = cible;
      g.current(cible);
    }
    invalidate();
  }, [cible, anime, invalidate]);
  useFrame((_, dt) => {
    if (v.current === null || v.current === cible) return;
    v.current += (cible - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * vitesse));
    if (Math.abs(v.current - cible) < 0.002) v.current = cible;
    g.current(v.current);
  });
}
/** Grandit quand `on`, s'efface sinon. */
export function Apparait({ on, children, ...props }) {
  const ref = useRef();
  useSuivi(on ? 1 : 0, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.01;
    ref.current.scale.setScalar(Math.max(0.001, v));
  }, 4);
  return (
    <group {...props}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

/** Tas d'ordures : sachets noués, bouteilles, cartons, boîtes, épluchures. */
const geoTas = (n) =>
  unique(`tas-${n}`, () => {
    const r = alea(20 + n);
    const p = [[sp(0.2, 14, 9), '#6d5a43', [0, 0, 0], [0, 0, 0], [1.15, 0.45, 0.95]], [sp(0.12, 12, 8), '#4f4334', [0.12, 0.02, 0.06], [0, 0, 0], [1.2, 0.55, 1]]];
    const TEINTES = ['#2b2d33', '#3a6fb0', '#e9ebee', '#1f2126', '#c8443a', '#e6c54a', '#3f9b6b', '#dfe3e6', '#4d86c4'];
    for (let i = 0; i < 46; i++) {
      const a = r() * 6.28;
      const d = Math.sqrt(r()) * 0.27;
      const y = Math.max(0.004, 0.09 * (1 - (d / 0.24) ** 2)) + r() * 0.012;
      const pos = [Math.cos(a) * d * 1.1, y, Math.sin(a) * d * 0.95];
      const rot = [r() * 3, r() * 6, r() * 3];
      const k = i % 5;
      const c = TEINTES[Math.floor(r() * TEINTES.length)];
      if (k === 0 || k === 3) p.push([sp(0.026 + r() * 0.016, 8, 6), c, pos, rot, [1, 0.72, 0.85]], [new THREE.ConeGeometry(0.012, 0.024, 6), c, [pos[0], pos[1] + 0.026, pos[2]]]);
      else if (k === 1) p.push([cy(0.009, 0.009, 0.036, 8), ['#bcdcec', '#cfe6d2', '#d9b26a'][i % 3], pos, rot]);
      else if (k === 2) p.push([bx(0.055 + r() * 0.03, 0.03, 0.042), '#b08a58', pos, rot]);
      else p.push([cy(0.011, 0.011, 0.018, 8), '#aeb4b9', pos, rot]);
    }
    return fondre(p);
  });
export function TasOrdures({ n, on, brule = false, ...props }) {
  return (
    <Apparait on={on} {...props}>
      <mesh geometry={geoTas(n % 4)} material={matBati()} rotation={[0, n * 1.7, 0]} castShadow receiveShadow />
      {brule && on && <Feu graine={n} />}
    </Apparait>
  );
}
const texFumee = () =>
  unique('fumee', () => {
    const c = document.createElement('canvas');
    c.width = c.height = 96;
    const x = c.getContext('2d');
    const r = alea(9);
    for (let i = 0; i < 26; i++) {
      const a = r() * 6.28;
      const d = r() * 24;
      const g = x.createRadialGradient(48 + Math.cos(a) * d, 48 + Math.sin(a) * d, 0, 48 + Math.cos(a) * d, 48 + Math.sin(a) * d, 20);
      g.addColorStop(0, 'rgba(255,255,255,0.16)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, 96, 96);
    }
    return new THREE.CanvasTexture(c);
  });
/** Panache de fumée poussé par le vent (vers +x) : `long`, `haut` et `gros` règlent sa forme. */
export function Panache({ graine = 0, long = 0.75, haut = 1.15, gros = 1, depart = 0.1, teintes = ['#8b8784', '#6c6967'], force = 1, nombre = 9 }) {
  const refs = useRef([]);
  const { anime } = useAmbiance();
  const N = nombre;
  useFrame(() => {
    refs.current.forEach((s, i) => {
      if (!s) return;
      const t = ((anime ? TEMPS.value * 0.16 : 0.35) + i / N + graine * 0.13) % 1;
      s.position.set(t * long + Math.sin(t * 9 + i) * 0.03, depart + t * haut, Math.sin(i * 2.4) * 0.06 * (1 + t));
      s.scale.setScalar((0.16 + t * 0.62) * gros);
      s.material.opacity = 0.75 * force * Math.sin(Math.PI * Math.min(1, t * 1.05)) ** 0.8;
      s.material.rotation = i + t;
    });
  });
  return (
    <group>
      {Array.from({ length: N }, (_, i) => (
        <sprite key={i} ref={(s) => (refs.current[i] = s)} renderOrder={6}>
          <spriteMaterial map={texFumee()} color={i % 3 ? teintes[0] : teintes[1]} transparent depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}
/** Ordures que l'on brûle : braises et panache gris. */
function Feu({ graine = 0 }) {
  return (
    <group>
      <Panache graine={graine} />
      <mesh position={[0.02, 0.09, 0.02]}>
        <sphereGeometry args={[0.05, 10, 8]} />
        <meshBasicMaterial color="#ff8a2a" toneMapped={false} />
      </mesh>
    </group>
  );
}

const geoBac = () =>
  unique('bac', () => {
    const p = [];
    for (const [x, c] of [[-0.09, '#2f7d4a'], [0.09, '#2f6aa8']]) {
      p.push([cy(0.075, 0.058, 0.17, 4), c, [x, 0.1, 0], [0, Math.PI / 4, 0]], [bx(0.125, 0.016, 0.125), c, [x, 0.193, 0.0], [0.06, 0, 0]], [bx(0.07, 0.008, 0.02), '#e9ece8', [x, 0.13, 0.058]]);
      for (const s of [-1, 1]) p.push([cy(0.014, 0.014, 0.012, 10), '#1d1f22', [x + s * 0.045, 0.014, -0.045], [0, 0, Math.PI / 2]]);
    }
    return fondre(p);
  });
export const Bacs = (props) => <mesh geometry={geoBac()} material={matBati()} castShadow receiveShadow {...props} />;

const geoCharrette = () =>
  unique('charrette', () => {
    const p = [[bx(0.24, 0.012, 0.15), '#8a6238', [0, 0.095, 0]]];
    for (const s of [-1, 1]) p.push([bx(0.24, 0.045, 0.008), '#9c7244', [0, 0.12, s * 0.073]], [bx(0.24, 0.007, 0.008), '#6d4d2c', [0.21, 0.1, s * 0.05]], [new THREE.TorusGeometry(0.055, 0.01, 8, 20), '#1f2023', [-0.02, 0.06, s * 0.092]], [cy(0.012, 0.012, 0.016, 8), '#a9b0b5', [-0.02, 0.06, s * 0.092], [Math.PI / 2, 0, 0]]);
    p.push([bx(0.008, 0.045, 0.15), '#9c7244', [-0.118, 0.12, 0]]);
    const r = alea(4);
    for (let i = 0; i < 12; i++) p.push([sp(0.032, 8, 6), ['#26282d', '#3a6fb0', '#e3e6e8'][i % 3], [-0.08 + (i % 4) * 0.05, 0.125 + Math.floor(i / 8) * 0.03, -0.045 + (i % 3) * 0.045], [r() * 3, r() * 3, 0], [1, 0.8, 1]]);
    return fondre(p);
  });
/** Charrette de collecte tirée par un cheval : elle passe et repasse sur la route. */
export function Charrette({ route, sol, de = -5.3, a = 5.3 }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame(() => {
    if (!ref.current) return;
    const l = a - de;
    const t = (anime ? TEMPS.value * 0.16 : 3.1) % (l * 2);
    const sens = t < l ? 1 : -1;
    const x = sens > 0 ? de + t : a - (t - l);
    const z = route(x) + 0.1 * sens;
    ref.current.position.set(x, sol(x, z), z);
    ref.current.rotation.y = sens > 0 ? 0 : Math.PI;
  });
  return (
    <group ref={ref}>
      <group scale={0.118} position={[0.3, 0, 0]}>
        <Cheval allure="pas" vitesse={1.4} />
      </group>
      <mesh geometry={geoCharrette()} material={matBati()} castShadow />
    </group>
  );
}

const geoBorne = () =>
  unique('borne', () =>
    fondre([[bx(0.5, 0.03, 0.34), '#b9b4a8', [0, 0.015, 0]], [bx(0.13, 0.2, 0.1), '#4f93bd', [0, 0.12, 0]], [bx(0.17, 0.02, 0.14), '#d9d4c6', [0, 0.225, 0]], ...[-0.075, 0.075].flatMap((x) => [[cy(0.006, 0.006, 0.04, 6), '#c9a13a', [x, 0.17, 0], [0, 0, Math.PI / 2]], [cy(0.005, 0.005, 0.02, 6), '#c9a13a', [x + Math.sign(x) * 0.02, 0.16, 0]], [cy(0.034, 0.026, 0.03, 16), x > 0 ? '#c8443a' : '#3a8f62', [x + Math.sign(x) * 0.02, 0.046, 0]]])]),
  );
export function Borne(props) {
  const refs = useRef([]);
  const { anime } = useAmbiance();
  useFrame(() => refs.current.forEach((m, i) => m && (m.scale.x = m.scale.z = anime ? 0.85 + 0.2 * Math.sin(TEMPS.value * 14 + i * 2) : 1)));
  return (
    <group {...props}>
      <mesh geometry={geoBorne()} material={matBati()} castShadow receiveShadow />
      {[-0.095, 0.095].map((x, i) => (
        <mesh key={x} ref={(m) => (refs.current[i] = m)} position={[x, 0.105, 0]}>
          <cylinderGeometry args={[0.0035, 0.005, 0.1, 6]} />
          <meshPhysicalMaterial color="#bfe4f3" transparent opacity={0.8} roughness={0.05} />
        </mesh>
      ))}
    </group>
  );
}
const geoPuits = () => unique('puits-mini', () => fondre([[new THREE.TorusGeometry(0.1, 0.026, 8, 24), '#b8b0a0', [0, 0.05, 0], [Math.PI / 2, 0, 0], [1, 1, 2.2]], [cy(0.085, 0.085, 0.01, 20), '#1d2a30', [0, 0.02, 0]], [cy(0.008, 0.008, 0.26, 6), '#6d4d2c', [-0.12, 0.13, 0]], [cy(0.008, 0.008, 0.26, 6), '#6d4d2c', [0.12, 0.13, 0]], [cy(0.007, 0.007, 0.26, 6), '#6d4d2c', [0, 0.26, 0], [0, 0, Math.PI / 2]], [cy(0.002, 0.002, 0.2, 5), '#d8cba6', [0, 0.16, 0]]]));
export const PuitsMini = (props) => <mesh geometry={geoPuits()} material={matBati()} castShadow {...props} />;

/** Ruban de goudron posé sur la piste, bordures, bandes blanches et lampadaires. */
export function RouteGoudron({ l, route, sol, demi, on }) {
  const { bande, lignes, poteaux } = useMemo(() => {
    const n = 120;
    const ruban = (z0, z1, dy, de = -l / 2 + 0.002, a = l / 2 - 0.002) => {
      const pos = [];
      const idx = [];
      for (let i = 0; i <= n; i++) {
        const x = de + ((a - de) * i) / n;
        const y = Math.max(sol(x, route(x)), sol(x, route(x) + z0), sol(x, route(x) + z1)) + dy;
        pos.push(x, y, route(x) + z0, x, y, route(x) + z1);
        if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };
    const t = [];
    for (let x = -l / 2 + 0.2; x < l / 2 - 0.3; x += 0.42) {
      const pente = -Math.atan((route(x + 0.05) - route(x - 0.05)) / 0.1);
      t.push([bx(0.18, 0.003, 0.012), '#f2f0e6', [x, sol(x, route(x)) + 0.016, route(x)], [0, pente, 0]]);
    }
    const q = [];
    for (let x = -4.9; x < 5.6; x += 1.95) {
      const z = route(x) - demi - 0.07;
      const y = sol(x, z);
      q.push([cy(0.008, 0.012, 0.85, 8), '#c3c9cd', [x, y + 0.42, z]], [cy(0.006, 0.006, 0.16, 6), '#c3c9cd', [x, y + 0.84, z + 0.07], [Math.PI / 2 - 0.15, 0, 0]], [bx(0.03, 0.012, 0.07), '#f4e9b8', [x, y + 0.845, z + 0.15]]);
    }
    return { bande: ruban(-demi, demi, 0.012), lignes: fondre(t), poteaux: fondre(q) };
  }, [l, route, sol, demi]);
  const ref = useRef();
  const mats = useRef([]);
  useSuivi(on ? 1 : 0, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.01;
    mats.current.forEach((m) => m && (m.opacity = v));
    ref.current.children[2].scale.y = Math.max(0.01, v);
  });
  return (
    <group ref={ref}>
      <mesh geometry={bande} receiveShadow>
        <meshStandardMaterial ref={(m) => (mats.current[0] = m)} color="#4a4c51" roughness={0.93} transparent />
      </mesh>
      <mesh geometry={lignes}>
        <meshStandardMaterial ref={(m) => (mats.current[1] = m)} vertexColors roughness={0.8} transparent />
      </mesh>
      <mesh geometry={poteaux} material={matBati()} castShadow />
    </group>
  );
}

/** Eau stagnante de la zone basse : monte avec la part inondée, s'efface quand tout est sec. */
export function EauStagnante({ creux, plein, niveaux, teinte = '#7d7a55' }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const mat = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(3, 2);
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ color: teinte, transparent: true, opacity: 0.82, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, normalMap: n, normalScale: new THREE.Vector2(0.12, 0.12) });
  }, [teinte]);
  useSuivi(plein, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.015;
    ref.current.position.y = niveaux[0] + (niveaux[1] - niveaux[0]) * v;
  }, 1.6);
  useFrame(() => anime && mat.normalMap.offset.set(TEMPS.value * 0.006, TEMPS.value * 0.004));
  return (
    <mesh ref={ref} material={mat} position={[creux.x, niveaux[0], creux.z]} rotation={[-Math.PI / 2, 0, 0]} scale={[creux.rx * 1.22, creux.rz * 1.22, 1]} receiveShadow renderOrder={2}>
      <circleGeometry args={[1, 48]} />
    </mesh>
  );
}
/** Eau qui coule dans le canal, plus basse que le sol ; brune et immobile quand il est bouché. */
export function EauCanal({ de, l, z, y, coule, bouche }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const mat = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(9, 0.4);
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.9, roughness: 0.1, clearcoat: 1, normalMap: n, normalScale: new THREE.Vector2(0.4, 0.4) });
  }, []);
  useEffect(() => {
    mat.color.set(bouche ? '#5a4c33' : '#6f8f8c');
  }, [mat, bouche]);
  useSuivi(coule ? 1 : 0, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.02;
    ref.current.position.y = y + v * (bouche ? 0.11 : 0.06);
  });
  useFrame(() => anime && !bouche && (mat.normalMap.offset.x = -TEMPS.value * 0.35));
  return (
    <mesh ref={ref} material={mat} position={[(de + l / 2) / 2, y, z]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
      <planeGeometry args={[l / 2 - de - 0.004, 0.2]} />
    </mesh>
  );
}
/** Dalles de béton de part et d'autre du canal. */
export function BordsCanal({ de, l, z, sol }) {
  const geo = useMemo(() => {
    const p = [];
    for (let x = de + 0.35; x < l / 2 - 0.1; x += 0.3) for (const s of [-1, 1]) p.push([bx(0.29, 0.05, 0.03), '#bdb8ac', [x, sol(x, z + s * 0.2) + 0.008, z + s * 0.125]]);
    return fondre(p);
  }, [de, l, z, sol]);
  return <mesh geometry={geo} material={matBati()} castShadow receiveShadow />;
}

/** Pluie en traits fins au-dessus de la maquette. */
export function Pluie({ l, p, haut = 5, force = 1 }) {
  const n = Math.round(700 * force);
  const { anime } = useAmbiance();
  const geo = useRef();
  const { gouttes, pos } = useMemo(() => {
    const r = alea(6);
    return { gouttes: Array.from({ length: n }, () => [(r() - 0.5) * l, r() * haut, (r() - 0.5) * p]), pos: new Float32Array(n * 6) };
  }, [n, l, p, haut]);
  useFrame((_, dt) => {
    if (!geo.current) return;
    const d = anime ? Math.min(dt, 0.05) * rythme() * 7 : 0;
    gouttes.forEach((g, i) => {
      g[1] -= d;
      if (g[1] < 0.2) g[1] += haut;
      pos.set([g[0], g[1], g[2], g[0] + 0.02, g[1] + 0.17, g[2]], i * 6);
    });
    geo.current.attributes.position.needsUpdate = true;
  });
  return (
    <lineSegments frustumCulled={false} renderOrder={8}>
      <bufferGeometry ref={geo}>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#dbe9f2" transparent opacity={0.5} depthWrite={false} />
    </lineSegments>
  );
}

/** Petits groupes d'oiseaux qui tournent au-dessus des arbres : leurs ailes battent. */
const geoOiseau = () =>
  unique('oiseau', () => {
    const aile = (s) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([0.02, 0, 0, -0.028, 0, 0, -0.012, 0, s * 0.05, 0.02, 0, 0, -0.012, 0, s * 0.05, 0.012, 0, s * 0.05, 0.012, 0, s * 0.05, -0.012, 0, s * 0.05, -0.02, 0, s * 0.1], 3));
      g.computeVertexNormals();
      return g;
    };
    return { corps: fondre([[sp(0.014, 10, 7), '#ffffff', [0, 0, 0], [0, 0, 0], [2.3, 0.85, 0.85]], [sp(0.009, 8, 6), '#ffffff', [0.036, 0.004, 0]], [new THREE.ConeGeometry(0.004, 0.016, 6), '#e0a63a', [0.05, 0.003, 0], [0, 0, -Math.PI / 2]], [new THREE.ConeGeometry(0.012, 0.03, 4), '#ffffff', [-0.036, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1.4]]]), g: aile(1), d: aile(-1) };
  });
const PLUMAGES = ['#f6f5ef', '#3d4048', '#d99a33', '#4f7fb5', '#a6563a'];
const MAT_AILE = PLUMAGES.map((c) => () => unique(`aile-${c}`, () => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, side: THREE.DoubleSide })));
export function Oiseaux({ nombre, centre = [0, 0], rayon = 2.4, haut = 1.9 }) {
  const refs = useRef([]);
  const { anime } = useAmbiance();
  const vols = useMemo(() => {
    const r = alea(17);
    return Array.from({ length: 24 }, (_, i) => ({ c: [centre[0] + (r() - 0.5) * 7, centre[1] + (r() - 0.5) * 3.6], r: rayon * (0.35 + r() * 0.5), h: haut + r() * 0.9, v: (i % 2 ? 1 : -1) * (0.25 + r() * 0.2), a: r() * 6.28 }));
  }, [centre, rayon, haut]);
  useFrame(() => {
    const t = anime ? TEMPS.value : 1.2;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const o = vols[i];
      const a = o.a + t * o.v;
      g.position.set(o.c[0] + Math.cos(a) * o.r, o.h + Math.sin(t * 0.7 + i) * 0.12, o.c[1] + Math.sin(a) * o.r * 0.7);
      g.rotation.y = -a - (Math.PI / 2) * Math.sign(o.v);
      // Quelques battements, puis un vol plané.
      const b = Math.sin(t * 13 + i * 2) * (Math.sin(t * 0.9 + i) > -0.3 ? 0.75 : 0.08);
      g.children[1].rotation.x = -b;
      g.children[2].rotation.x = b;
    });
  });
  const { corps, g, d } = geoOiseau();
  return vols.slice(0, Math.min(24, nombre)).map((_, i) => (
    <group key={i} ref={(x) => (refs.current[i] = x)}>
      <mesh geometry={corps} material={MAT_AILE[i % 5]()} />
      <mesh geometry={g} material={MAT_AILE[i % 5]()} />
      <mesh geometry={d} material={MAT_AILE[i % 5]()} />
    </group>
  ));
}
/** Souche laissée par un arbre abattu, avec ses rondins. */
const geoSouche = () => unique('souche', () => fondre([[cy(0.045, 0.06, 0.07, 14), '#5f4a38', [0, 0.03, 0]], [cy(0.043, 0.043, 0.006, 14), '#d9b27c', [0, 0.067, 0]], [cy(0.024, 0.026, 0.24, 9), '#6b523d', [0.15, 0.022, 0.03], [Math.PI / 2, 0.5, 0]], [cy(0.022, 0.024, 0.22, 9), '#6b523d', [0.19, 0.022, 0.07], [Math.PI / 2, 0.35, 0]]]));
export const Souche = (props) => <mesh geometry={geoSouche()} material={matBati()} castShadow {...props} />;

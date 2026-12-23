'use client';
// Ce que la loupe montre quand un nutriment manque ou dépasse : huit petites scènes en volume,
// dans une fenêtre ronde de rayon 1. `k` va de 0 (apports suffisants) à 1 (stade avancé).
import { useFrame, useThree } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2, fbm3 } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { Baobab } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Sang, globule, materiauxSang } from '../svt3d/loupe';

/** Rejoint `cible` en douceur, par pas de 1/36 (les formes sont recalculées à chaque pas). */
export function useDouce(cible) {
  const [v, setV] = useState(cible);
  const reel = useRef(cible);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    if (Math.abs(reel.current - cible) < 1e-3) return;
    reel.current = anime ? reel.current + (cible - reel.current) * (1 - Math.exp(-Math.min(dt, 0.1) * 3)) : cible;
    if (Math.abs(reel.current - cible) < 0.01) reel.current = cible;
    const q = reel.current === cible ? cible : Math.round(reel.current * 36) / 36;
    if (q !== v) setV(q);
    invalidate();
  });
  return v;
}
/** Coupe au bord rond de la loupe (rayon 1) ce qui dépasse : à n'employer qu'avec des matériaux propres à la scène. */
function Detoure({ children }) {
  const ref = useRef();
  const u = useMemo(() => ({ value: new THREE.Matrix4() }), []);
  useFrame(({ camera }) => {
    const g = ref.current;
    if (!g) return;
    u.value.copy(g.matrixWorld).invert().multiply(camera.matrixWorld);
    g.traverse((o) => {
      const m = o.isMesh && o.material;
      if (!m || m.userData.rond === u) return;
      m.userData.rond = u;
      m.onBeforeCompile = (s) => {
        s.uniforms.uRond = u;
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uRond;\nvarying vec3 vRond;').replace('#include <project_vertex>', '#include <project_vertex>\nvRond = (uRond * mvPosition).xyz;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRond;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (length(vRond.xy) > 1.0 || vRond.z > 0.3) discard;');
      };
      m.customProgramCacheKey = () => 'rond';
      m.needsUpdate = true;
    });
  });
  return <group ref={ref}>{children}</group>;
}
const mel = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);

// ——— Os : travées ——————————————————————————————————————————————————————————————————————————————

function Os({ k }) {
  const { barres, noeuds } = useMemo(() => {
    const r = alea(8);
    const G = {};
    const id = (i, j, m) => `${i},${j},${m}`;
    const N = 5;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) for (let m = 0; m < 2; m++) G[id(i, j, m)] = new THREE.Vector3((i / N - 0.5) * 2.1 + (r() - 0.5) * 0.24 + (j % 2) * 0.16, (j / N - 0.5) * 2.1 + (r() - 0.5) * 0.24, -0.22 + m * 0.24 + (r() - 0.5) * 0.08);
    const b = [];
    const lier = (a, c) => G[a] && G[c] && b.push({ a: G[a], b: G[c], rang: r(), e: 0.8 + r() * 0.5 });
    for (let i = 0; i <= N; i++)
      for (let j = 0; j <= N; j++)
        for (let m = 0; m < 2; m++) {
          lier(id(i, j, m), id(i + 1, j, m));
          lier(id(i, j, m), id(i, j + 1, m));
          if (r() < 0.45) lier(id(i, j, m), id(i + 1, j + 1, m));
          if (m === 0) lier(id(i, j, 0), id(i, j, 1));
        }
    const dedans = (p) => Math.hypot(p.x, p.y) < 0.98;
    return { barres: b.filter((x) => dedans(x.a) && dedans(x.b)), noeuds: Object.values(G).filter(dedans) };
  }, []);
  const geo = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 13 }, (_, i) => new THREE.Vector2(0.86 + 0.16 * Math.abs(i / 6 - 1) ** 2, i / 12 - 0.5)), 12), []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.55, clearcoat: 0.25 }), []);
  mat.color.copy(mel('#efe2c4', '#d9c7a4', k));
  const rb = useRef();
  const rn = useRef();
  useLayoutEffect(() => {
    const M = new THREE.Matrix4();
    const Q = new THREE.Quaternion();
    const Y = new THREE.Vector3(0, 1, 0);
    const D = new THREE.Vector3();
    const P = new THREE.Vector3();
    const S = new THREE.Vector3();
    let q = 0;
    for (const x of barres) {
      D.subVectors(x.b, x.a);
      const L = D.length();
      Q.setFromUnitVectors(Y, D.normalize());
      const e = (0.07 - 0.045 * k) * x.e;
      // Une travée trop fine casse : il reste deux moignons.
      const casse = Math.max(0, Math.min(1, (k - 0.35 - x.rang * 1.5) * 4));
      for (const s of [0, 1]) {
        const l = L * (0.5 - 0.26 * casse);
        P.copy(s ? x.b : x.a).addScaledVector(D, (s ? -1 : 1) * l * 0.5);
        rb.current.setMatrixAt(q++, M.compose(P, Q, S.set(e, l * 1.02, e)));
      }
    }
    noeuds.forEach((p, i) => rn.current.setMatrixAt(i, M.compose(p, Q.identity(), S.setScalar(0.092 - 0.058 * k))));
    for (const r of [rb, rn]) r.current.instanceMatrix.needsUpdate = true;
  }, [k, barres, noeuds]);
  return (
    <group>
      <instancedMesh ref={rb} args={[geo, mat, barres.length * 2]} castShadow receiveShadow frustumCulled={false} />
      <instancedMesh ref={rn} args={[undefined, mat, noeuds.length]} castShadow receiveShadow frustumCulled={false}>
        <sphereGeometry args={[1, 16, 12]} />
      </instancedMesh>
    </group>
  );
}

// ——— Thyroïde ——————————————————————————————————————————————————————————————————————————————————

function Thyroide({ k }) {
  const g = useMemo(() => {
    const lobe = (s) => {
      const x = new THREE.SphereGeometry(1, 44, 32);
      const p = x.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const b = 1 + (0.06 + 0.2 * k) * fbm3(v.x * (1.6 + k) + s * 4, v.y * 1.8, v.z * 1.8) * 1.6;
        p.setXYZ(i, v.x * 0.17 * b * (1 + 0.95 * k), v.y * 0.34 * b * (1 + 0.42 * k) * (1 - 0.12 * v.y), v.z * 0.13 * b * (1 + 0.6 * k));
      }
      x.computeVertexNormals();
      return x;
    };
    return { g: lobe(1), d: lobe(-1), cou: new THREE.LatheGeometry(Array.from({ length: 30 }, (_, i) => new THREE.Vector2(0.66 + 0.3 * k * Math.exp(-(((i / 29 - 0.4) / 0.17) ** 2)) + 0.12 * Math.abs(i / 29 - 0.5) ** 2 * 4, (i / 29 - 0.5) * 1.9)), 48, Math.PI * 1.5, Math.PI) };
  }, [k]);
  const anneaux = useMemo(() => Array.from({ length: 11 }, (_, i) => -0.86 + i * 0.165), []);
  const glande = <meshPhysicalMaterial color="#a23c2b" roughness={0.42} clearcoat={0.5} />;
  return (
    <group position={[0, 0.02, -0.12]}>
      <mesh>
        <cylinderGeometry args={[0.155, 0.155, 1.9, 28]} />
        <meshStandardMaterial color="#d9a79a" roughness={0.6} />
      </mesh>
      {anneaux.map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.16, 0.042, 12, 36]} />
          <meshPhysicalMaterial color="#efe6d6" roughness={0.4} clearcoat={0.4} />
        </mesh>
      ))}
      <mesh geometry={g.g} position={[0.27 + 0.1 * k, -0.12, 0.1]} rotation={[0, 0, -0.16]} castShadow receiveShadow>
        {glande}
      </mesh>
      <mesh geometry={g.d} position={[-0.27 - 0.1 * k, -0.12, 0.1]} rotation={[0, 0, 0.16]} castShadow receiveShadow>
        {glande}
      </mesh>
      <mesh position={[0, -0.27, 0.2]} scale={[0.24, 0.1 + 0.1 * k, 0.07 + 0.05 * k]} castShadow receiveShadow>
        <sphereGeometry args={[1, 28, 18]} />
        {glande}
      </mesh>
      {/* Peau du cou, transparente : elle se bombe quand la glande grossit. */}
      <mesh geometry={g.cou} scale={[1, 1, 0.62]} renderOrder={6}>
        <meshPhysicalMaterial color="#b98463" transparent opacity={0.24} roughness={0.4} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// ——— Vision au crépuscule ——————————————————————————————————————————————————————————————————————

function Crepuscule({ k }) {
  const ciel = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 8;
    c.height = 256;
    const g = c.getContext('2d');
    const d = g.createLinearGradient(0, 0, 0, 256);
    [[0, '#2b3b6d'], [0.35, '#6d6f9d'], [0.52, '#e08d62'], [0.6, '#f2b878'], [0.72, '#c79a5c'], [0.74, '#a88752'], [1, '#a88752']].forEach(([s, x]) => d.addColorStop(s, x));
    g.fillStyle = d;
    g.fillRect(0, 0, 8, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  const chemin = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.5, -1.1);
    s.bezierCurveTo(-0.16, -0.4, 0.28, -0.05, 0.1, 0.36);
    s.lineTo(0.17, 0.36);
    s.bezierCurveTo(0.44, -0.05, 0.24, -0.4, 0.3, -1.1);
    return new THREE.ShapeGeometry(s, 24);
  }, []);
  return (
    <group>
      <mesh position={[0, 0, -0.3]}>
        <circleGeometry args={[1.02, 64]} />
        <meshBasicMaterial map={ciel} toneMapped={false} />
      </mesh>
      <Detoure>
        <group position={[0, -0.36, -0.02]} rotation={[-0.95, 0, 0]}>
          <mesh position={[0, -0.35, 0]}>
            <planeGeometry args={[2.1, 1.65]} />
            <meshStandardMaterial color="#8a7146" roughness={1} />
          </mesh>
          <mesh geometry={chemin} position={[0, 0.02, 0.004]}>
            <meshStandardMaterial color="#d9bd88" roughness={1} />
          </mesh>
        </group>
      </Detoure>
      <Baobab graine={4} position={[-0.52, -0.24, -0.16]} scale={0.105} />
      <Baobab graine={7} position={[0.66, -0.2, -0.2]} scale={0.07} />
      <Habitant qui="enfant" allure={3} detail="loin" position={[0.06, -0.52, 0.06]} rotation={[0, 1.2, 0]} scale={0.34} pose="marche" />
      {[[-0.3, -0.56, 0.1, 0.05], [0.42, -0.5, 0.08, 0.06], [0.24, -0.36, 0.02, 0.04]].map(([x, y, z, r]) => (
        <mesh key={x} position={[x, y, z]} scale={[1.3, 0.8, 1]}>
          <dodecahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color="#6f6358" roughness={1} />
        </mesh>
      ))}
      {/* L'œil ne répond plus à la faible lumière. */}
      <mesh position={[0, 0, 0.27]} renderOrder={9}>
        <circleGeometry args={[1.02, 64]} />
        <meshBasicMaterial color="#04060d" transparent opacity={0.96 * k ** 0.8} depthWrite={false} depthTest={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

// ——— Gencives ——————————————————————————————————————————————————————————————————————————————————

const DENTS = [[-0.82, 0.2, 0.56], [-0.5, 0.23, 0.68], [-0.17, 0.27, 0.76], [0.17, 0.27, 0.76], [0.5, 0.23, 0.68], [0.82, 0.2, 0.56]];
function Gencives({ k }) {
  const dent = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 40, 30);
    const p = g.attributes.position;
    const q = (v, e) => Math.sign(v) * Math.abs(v) ** e;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      p.setXYZ(i, q(p.getX(i), 0.62) * (0.8 + 0.2 * -y), q(y, 0.7), q(p.getZ(i), 0.8) * (0.72 + 0.28 * y));
    }
    g.computeVertexNormals();
    return g;
  }, []);
  // Bord festonné : la gencive descend entre les dents ; elle gonfle avec le manque.
  const gencive = useMemo(() => {
    const g = new THREE.PlaneGeometry(2.3, 1, 150, 40);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const v = p.getY(i) + 0.5;
      const pres = Math.min(...DENTS.map(([dx, l]) => Math.abs(x - dx) / l));
      const bord = 0.24 - 0.22 * Math.min(1, pres) ** 2 - 0.13 * k * Math.min(1, pres + 0.3);
      const y = bord + v * (1.05 - bord);
      const enfle = (0.05 + 0.13 * k) * Math.exp(-v * 7) * Math.sin(Math.min(1, v * 9) * Math.PI * 0.5);
      p.setXYZ(i, x, y, 0.06 + enfle * (0.8 + 0.4 * pres) + 0.1 * Math.sin(Math.min(1, v * 3) * 1.5) + 0.008 * (1 + k) * fbm2(x * 6, y * 6) - (v === 0 ? 0.1 : 0) - 0.09 * x * x);
    }
    g.computeVertexNormals();
    return g;
  }, [k]);
  const sang = useRef();
  useFrame(() => {
    sang.current?.children.forEach((g, i) => {
      const u = (TEMPS.value * 0.16 + i * 0.37) % 1;
      g.position.y = 0.16 - 0.13 * k - Math.max(0, u - 0.35) * 0.5;
      const s = Math.max(0, k - 0.55) * 2.2 * Math.min(1, u * 3) * (u > 0.9 ? (1 - u) * 10 : 1);
      g.scale.set(s * 0.9, s * (1 + u * 0.6), s);
    });
  });
  return (
    <group position={[0, 0.02, -0.02]}>
      {DENTS.map(([x, l, h], i) => (
        <mesh key={x} geometry={dent} position={[x, 0.18 - h * 0.62, -0.06 - 0.09 * x * x]} scale={[l * 0.72, h * 0.66, 0.15]} rotation={[0, x * 0.2, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial color={i % 2 ? '#fbf5e4' : '#f7efda'} roughness={0.22} clearcoat={0.8} />
        </mesh>
      ))}
      <mesh geometry={gencive} castShadow receiveShadow>
        <meshPhysicalMaterial color={mel('#e08d86', '#861c22', k)} roughness={0.45 - 0.1 * k} clearcoat={0.4 + 0.2 * k} clearcoatRoughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <group ref={sang}>
        {[-0.62, -0.05, 0.33, 0.68].map((x) => (
          <mesh key={x} position={[x, 0, 0.2]} scale={0}>
            <sphereGeometry args={[0.055, 18, 14]} />
            <meshPhysicalMaterial color="#a10d14" roughness={0.12} clearcoat={1} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ——— Muscle ————————————————————————————————————————————————————————————————————————————————————

function Muscle({ k }) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 64;
    const g = c.getContext('2d');
    for (let x = 0; x < 512; x++) {
      const v = 0.5 + 0.5 * Math.sin((x / 512) * Math.PI * 2 * 32);
      g.fillStyle = `rgb(${200 + v * 55},${150 + v * 90},${145 + v * 90})`;
      g.fillRect(x, 0, 1, 64);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.rotation = Math.PI / 2;
    return t;
  }, []);
  const l = useMemo(() => {
    const r = alea(12);
    const f = [];
    for (let j = -4; j <= 4; j++) for (let m = 0; m < 2; m++) f.push({ y: j * 0.235 + (m ? 0.117 : 0), z: m ? -0.02 : -0.17, e: 0.9 + r() * 0.2, a: r() * 6 });
    return f;
  }, []);
  const ref = useRef();
  useFrame(() => {
    // Contraction : les fibres raccourcissent et s'épaississent un peu.
    const c = Math.max(0, Math.sin(TEMPS.value * 1.6)) * (1 - 0.65 * k);
    ref.current?.children.forEach((g, i) => {
      const e = (0.122 - 0.066 * k) * l[i].e * (1 + 0.12 * c);
      g.scale.set(e, 1, e);
    });
    tex.repeat.set(1 + 0.12 * c, 1);
  });
  return (
    <group rotation={[0, 0, -0.22]}>
      <mesh position={[0, 0, -0.27]}>
        <planeGeometry args={[2.4, 2.4]} />
        <meshStandardMaterial color={mel('#7a201b', '#cda57a', k * 0.8)} roughness={0.9} />
      </mesh>
      <group ref={ref}>
        {l.map((f, i) => (
          <mesh key={i} position={[0, f.y, f.z]} rotation={[f.a, 0, Math.PI / 2]} castShadow receiveShadow>
            <cylinderGeometry args={[1, 1, 2.4, 26, 1]} />
            <meshPhysicalMaterial map={tex} color={mel('#c5372d', '#c98a7a', k)} roughness={0.42} clearcoat={0.35} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ——— Dent ————————————————————————————————————————————————————————————————————————————————————

/** Coupe d'une molaire : [x, y] du contour, dans le sens des aiguilles depuis la racine gauche. */
const COURONNE = [[-0.5, -0.1], [-0.58, 0.12], [-0.6, 0.36], [-0.52, 0.6], [-0.36, 0.68], [-0.2, 0.6], [0, 0.52], [0.2, 0.6], [0.36, 0.68], [0.52, 0.6], [0.6, 0.36], [0.58, 0.12], [0.5, -0.1]];
const RACINES = [[0.46, -0.3], [0.4, -0.62], [0.3, -0.88], [0.2, -0.84], [0.16, -0.58], [0.08, -0.34], [0, -0.26], [-0.08, -0.34], [-0.16, -0.58], [-0.2, -0.84], [-0.3, -0.88], [-0.4, -0.62], [-0.46, -0.3]];
const PULPE = [[-0.2, 0.0], [-0.26, 0.2], [-0.2, 0.3], [-0.08, 0.2], [0, 0.17], [0.08, 0.2], [0.2, 0.3], [0.26, 0.2], [0.2, 0.0], [0.26, -0.3], [0.27, -0.74], [0.22, -0.74], [0.18, -0.36], [0.08, -0.1], [-0.08, -0.1], [-0.18, -0.36], [-0.22, -0.74], [-0.27, -0.74], [-0.26, -0.3]];
const lisseContour = (pts, n = 180) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'catmullrom', 0.4).getPoints(n);
function Dent({ k }) {
  const trou = (x) => 0.66 - 0.5 * k * Math.exp(-(((x - 0.03) / (0.05 + 0.13 * k)) ** 4));
  const g = useMemo(() => {
    const extruder = (pts, z) => {
      const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p.x, k > 0 ? Math.min(p.y, trou(p.x)) : p.y)));
      return new THREE.ExtrudeGeometry(s, { depth: z, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 4 });
    };
    const email = lisseContour([...COURONNE, ...RACINES.map(([x, y]) => [x * 0.995, y])], 420);
    const dentine = lisseContour([...COURONNE.map(([x, y]) => [x * 0.8, y > 0.2 ? y - 0.13 : y]), ...RACINES], 420);
    return { email: extruder(email, 0.2), dentine: extruder(dentine, 0.225), pulpe: extruder(lisseContour(PULPE, 300), 0.245) };
  }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  const fond = useMemo(() => {
    if (k < 0.03) return null;
    const w = 0.06 + 0.13 * k;
    const pts = Array.from({ length: 26 }, (_, i) => {
      const x = 0.03 + (i / 25 - 0.5) * 2 * w;
      return new THREE.Vector3(x, Math.min(0.545 + Math.abs(x) * 0.2, trou(x)), 0.13);
    });
    return boyau(new THREE.CatmullRomCurve3(pts), 0.022 + 0.026 * k, 60, 12);
  }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  const l = useMemo(() => {
    const r = alea(9);
    return Array.from({ length: 46 }, () => ({ x: (r() - 0.5) * 0.95, h: r(), a: r() * 6, z: 0.02 + r() * 0.2, rang: r() }));
  }, []);
  const ref = useRef();
  const rouge = useRef();
  useFrame(() => {
    const t = TEMPS.value;
    ref.current?.children.forEach((q, i) => {
      const p = l[i];
      q.visible = p.rang < 0.12 + k * 0.9;
      const x = p.x * (1 - 0.45 * k * (p.rang < 0.6 ? 1 : 0)) + Math.sin(t * 0.6 + p.a) * 0.02;
      const surface = Math.min(0.56 + 0.12 * Math.cos((Math.abs(x) - 0.36) * 5), trou(x));
      q.position.set(x, surface + 0.035 + p.h * 0.06, p.z);
      q.rotation.z = p.a + Math.sin(t * 0.8 + p.a) * 0.4;
    });
    if (rouge.current) rouge.current.emissiveIntensity = k > 0.75 ? 0.16 + 0.16 * Math.sin(t * 6) : 0;
  });
  return (
    <group position={[0, 0.06, -0.24]}>
      {/* Os et gencive autour des racines. */}
      <mesh position={[0, -0.72, -0.04]}>
        <boxGeometry args={[2.2, 0.86, 0.12]} />
        <meshStandardMaterial color="#d9c29a" roughness={0.85} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.84, -0.24, 0.02]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <capsuleGeometry args={[0.14, 0.56, 10, 26]} />
          <meshPhysicalMaterial color="#d9817c" roughness={0.35} clearcoat={0.5} />
        </mesh>
      ))}
      <mesh geometry={g.email} castShadow receiveShadow>
        <meshPhysicalMaterial color="#fbfaf5" roughness={0.16} clearcoat={0.9} />
      </mesh>
      <mesh geometry={g.dentine} receiveShadow>
        <meshPhysicalMaterial color="#ecd08e" roughness={0.6} />
      </mesh>
      <mesh geometry={g.pulpe} receiveShadow>
        <meshPhysicalMaterial ref={rouge} color="#c63d36" emissive="#ff2a1a" emissiveIntensity={0} roughness={0.4} clearcoat={0.4} />
      </mesh>
      {fond && (
        <mesh geometry={fond}>
          <meshStandardMaterial color={mel('#a8763c', '#2c1a0e', Math.min(1, k * 1.3))} roughness={0.9} />
        </mesh>
      )}
      <group ref={ref}>
        {l.map((_, i) => (
          <mesh key={i}>
            <capsuleGeometry args={[0.013, 0.026, 6, 10]} />
            <meshPhysicalMaterial color={i % 3 ? '#5a8f3c' : '#7f63a8'} roughness={0.35} clearcoat={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ——— Artère ————————————————————————————————————————————————————————————————————————————————————

/** Demi-tube couché, ouvert vers l'élève : rayon r(x), angles du fond. */
function gouttiere(r0, r1, seg = 90, tours = 40) {
  const pos = [];
  const idx = [];
  const face = (r, s) => {
    const o = pos.length / 3;
    for (let i = 0; i <= seg; i++)
      for (let j = 0; j <= tours; j++) {
        const x = (i / seg - 0.5) * 2.3;
        const a = Math.PI * 0.5 + (j / tours) * Math.PI;
        const R = r(x, a);
        pos.push(x, Math.sin(a) * R, Math.cos(a) * R * 0.5);
      }
    for (let i = 0; i < seg; i++)
      for (let j = 0; j < tours; j++) {
        const a = o + i * (tours + 1) + j;
        const b = a + tours + 1;
        idx.push(...(s ? [a, b, a + 1, b, b + 1, a + 1] : [a, a + 1, b, b, a + 1, b + 1]));
      }
    return o;
  };
  const a = face(r0, true);
  const b = face(r1, false);
  // Tranche coupée, en haut et en bas.
  for (let i = 0; i < seg; i++)
    for (const j of [0, tours]) {
      const p = i * (tours + 1) + j;
      const q = p + tours + 1;
      idx.push(a + p, b + p, a + q, b + p, b + q, a + q, a + p, a + q, b + p, b + p, a + q, b + q);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const PAROI = 0.6;
function Artere({ k }) {
  const libre = (x) => PAROI - 0.4 * k * Math.exp(-(((x - 0.05) / 0.5) ** 2));
  const g = useMemo(() => {
    // Là où le dépôt est très mince, il passe sous la paroi, qui reste visible.
    const depot = (x, a) => PAROI + 0.05 - (PAROI + 0.05 - libre(x)) * (0.9 + 0.3 * fbm2(x * 5 + 3, a * 3));
    return { paroi: gouttiere(() => PAROI + 0.19, () => PAROI), depot: k > 0.02 ? gouttiere(() => PAROI + 0.052, depot) : null };
  }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  const l = useMemo(() => {
    const r = alea(4);
    return Array.from({ length: 26 }, () => ({ x: r() * 2.4 - 1.2, y: r() * 2 - 1, z: r(), a: r() * 6 }));
  }, []);
  const ref = useRef();
  // Copie : la découpe ronde ne doit pas toucher les autres scènes de sang.
  const globules = useMemo(() => materiauxSang().globule.clone(), []);
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    ref.current?.children.forEach((q, i) => {
      const p = l[i];
      const R = libre(p.x);
      // Passage étroit : le sang y va plus vite, mais il en passe moins.
      if (i < 26) p.x += d * 0.34 * (1 - 0.55 * k) * Math.min(3, (PAROI / R) ** 1.4);
      if (p.x > 1.2) p.x = -1.2;
      q.position.set(p.x, p.y * (R - 0.11), -0.1 + p.z * 0.12);
      q.rotation.set(p.a + TEMPS.value * 0.9, p.a, 0.4);
      q.visible = i / 26 < 1 - 0.45 * k;
    });
  });
  return (
    <group rotation={[0, 0, 0.12]}>
      <mesh geometry={g.paroi} receiveShadow castShadow>
        <meshPhysicalMaterial color="#c9574e" roughness={0.4} clearcoat={0.5} side={THREE.DoubleSide} />
      </mesh>
      {g.depot && (
        <mesh geometry={g.depot} receiveShadow castShadow>
          <meshPhysicalMaterial color="#f3cd8a" roughness={0.5} clearcoat={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}
      <group ref={ref}>
        {l.map((_, i) => (
          <mesh key={i} geometry={globule()} material={globules} scale={0.1} castShadow />
        ))}
      </group>
    </group>
  );
}

const Fer = ({ k }) => <Sang paleur={k} />;
const rond = (Effet) =>
  function Rond({ k }) {
    return (
      <Detoure>
        <Effet k={k} />
      </Detoure>
    );
  };
export const EFFET_3D = { fer: Fer, calcium: Os, iode: rond(Thyroide), vitA: Crepuscule, vitC: rond(Gencives), protides: rond(Muscle), sucre: rond(Dent), graisses: rond(Artere) };
export const FOND = { fer: '#8a2a24', calcium: '#7d2620', iode: '#5e4238', vitA: '#4a4a6d', vitC: '#4b1a1c', protides: '#6d211c', sucre: '#3c5a80', graisses: '#4a2a3a' };

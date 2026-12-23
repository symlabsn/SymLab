'use client';
// Milieux des six animaux : cour d'école, toit et arbre, bord de mare, fond du fleuve, champ de mil,
// terre humide en coupe. Le fond lointain est flou, comme sur une photographie prise de près.
import { useFrame } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Particules, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2, fbm3 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { Herbes, Neem, Nenuphars, zoneTouffes } from '../svt3d/flore';
import { bosseler, feuille } from '../svt3d/geometrie';
import { Banc, BatimentClasse, Cailloux, Eau, Pierre } from '../svt3d/objets';
import { ecorce, feuilleNervures, repeter, sol } from '../svt3d/textures';

// ——— Fond flou ————————————————————————————————————————————————————————————————————————————————————
const FONDS = {
  // [hauteur 0 (haut) à 1 (bas), couleur], teintes des taches et zone où elles tombent.
  mil: { ciel: [[0, '#bcd6ea'], [0.4, '#e8ead6'], [0.52, '#b9c27c'], [0.72, '#7e9a48'], [1, '#8a7a48']], taches: ['#6f9a3c', '#a9bd5a', '#d8c878', '#4f7a33', '#f0e6b0'], zone: [0.4, 0.86] },
  mare: { ciel: [[0, '#c3dcec'], [0.34, '#dfe8dc'], [0.46, '#6f9058'], [0.62, '#4f7466'], [1, '#3c5a50']], taches: ['#5d8a4a', '#8fb06a', '#cfe3df', '#3d6a52', '#e6efda'], zone: [0.34, 0.9] },
  jardin: { ciel: [[0, '#6fa8dc'], [0.3, '#b9d6ea'], [0.46, '#d3e2c4'], [0.56, '#7fa254'], [0.78, '#5c7f3c'], [1, '#6f6a3c']], taches: ['#5d8f3a', '#8db45a', '#c9d98a', '#3f6b2c', '#e4e7b4', '#c8452a'], zone: [0.26, 0.86] },
  corolle: { ciel: [[0, '#5a1512'], [0.35, '#8c2016'], [0.55, '#a83420'], [0.8, '#5d2416'], [1, '#2f1a10']], taches: ['#d2452c', '#f0a08a', '#7d1a12', '#e8c06a', '#5a7a35'], zone: [0.1, 0.95] },
  sousbois: { ciel: [[0, '#a9c48a'], [0.25, '#5f8248'], [0.5, '#3c5e34'], [0.7, '#2f4a2c'], [1, '#33301f']], taches: ['#dfeab0', '#8fb35c', '#3f6b34', '#c4d98c', '#254626'], zone: [0.02, 0.8] },
  toits: { ciel: [[0, '#8dbce6'], [0.45, '#dbe8ef'], [0.56, '#d9c39a'], [0.75, '#b79566'], [1, '#a48a63']], taches: ['#5f8a45', '#e8d6b0', '#c98f5a', '#86a862', '#f3ead2'], zone: [0.46, 0.8] },
};
const cache = new Map();
function texFond(nom) {
  if (cache.has(nom)) return cache.get(nom);
  const { ciel, taches, zone } = FONDS[nom];
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 512);
  ciel.forEach(([p, k]) => g.addColorStop(p, k));
  x.fillStyle = g;
  x.fillRect(0, 0, 1024, 512);
  const r = alea(17);
  for (let i = 0; i < 260; i++) {
    const y = (zone[0] + (zone[1] - zone[0]) * r()) * 512;
    const R = 10 + r() * 34;
    const X = r() * 1024;
    const t = taches[Math.floor(r() * taches.length)];
    for (const dx of [-1024, 0, 1024]) {
      const d = x.createRadialGradient(X + dx, y, R * 0.5, X + dx, y, R);
      d.addColorStop(0, `${t}66`);
      d.addColorStop(0.8, `${t}3a`);
      d.addColorStop(1, `${t}00`);
      x.fillStyle = d;
      x.beginPath();
      x.arc(X + dx, y, R, 0, 7);
      x.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  cache.set(nom, t);
  return t;
}
export function FondFlou({ nom, y = 0 }) {
  const t = useMemo(() => texFond(nom), [nom]);
  return (
    <mesh position={[0, y, 0]} renderOrder={-9} rotation={[0, 0.6, 0]}>
      <sphereGeometry args={[60, 48, 32]} />
      <meshBasicMaterial map={t} side={THREE.BackSide} fog={false} toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

// ——— Cour d'école ——————————————————————————————————————————————————————————————————————————————————
const HERBES_COUR = zoneTouffes([[-4, -5, 1], [4.6, -4, 1.1], [6, -7, 1.4]], 0.4);
function Cour() {
  return (
    <>
      <BatimentClasse position={[-2.4, 0, -8.5]} rotation={[0, 0.12, 0]} />
      <Neem position={[4.6, 0, -6.4]} graine={5} />
      <Banc position={[2.3, 0, -3.6]} rotation={[0, -0.3, 0]} />
      <Herbes zone={HERBES_COUR} nombre={420} hauteur={[0.1, 0.3]} graine={8} />
    </>
  );
}

// ——— Toit et branche du pigeon ————————————————————————————————————————————————————————————————————
function Branche() {
  const geo = useMemo(() => mergeSimple([tube([[-3.2, -0.2, -0.28], [-1.4, -0.07, -0.06], [0.2, -0.13, 0.02], [1.6, -0.06, 0.05], [3.4, 0.24, -0.1]], 0.16, 0.115, 16, 40), tube([[1.5, -0.08, 0.05], [2.2, 0.5, -0.3], [2.6, 1.3, -0.7]], 0.075, 0.03, 10, 18), tube([[-1.7, -0.09, -0.1], [-2.3, 0.45, -0.55], [-2.5, 1.2, -1.0]], 0.08, 0.03, 10, 18)]), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(ecorce('brune'), 2, 9), color: '#b9a48c', roughness: 0.95 }), []);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow />;
}
function geoFeuillage(points, n, taille, graine) {
  const r = alea(graine);
  const modele = feuille({ longueur: 1, largeur: 0.32, courbure: 0.3, pli: 0.2, segL: 8, segW: 4 });
  const l = [];
  const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const p = points[Math.floor(r() * points.length)];
    o.position.set(p[0] + (r() - 0.5) * p[3], p[1] + (r() - 0.5) * p[3], p[2] + (r() - 0.5) * p[3]);
    o.rotation.set(r() * 6, r() * 6, r() * 6);
    o.scale.setScalar(taille * (0.7 + r() * 0.6));
    o.updateMatrix();
    const g = modele.clone();
    g.applyMatrix4(o.matrix);
    l.push(g);
  }
  return mergeSimple(l);
}
function Perchoir() {
  const g = useMemo(() => geoFeuillage([[2.6, 1.3, -0.7, 1.3], [2.2, 0.7, -0.4, 1], [-2.5, 1.2, -1, 1.4], [-2.2, 0.5, -0.6, 1], [3.5, 0.3, -0.2, 0.9]], 130, 0.34, 7), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...feuilleNervures(), color: '#7fa04a', side: THREE.DoubleSide, roughness: 0.55 }), []);
  useEffect(() => () => g.dispose(), [g]);
  return (
    <>
      <Branche />
      <mesh geometry={g} material={mat} castShadow receiveShadow />
      <FondFlou nom="toits" />
    </>
  );
}

// ——— Bord de mare ——————————————————————————————————————————————————————————————————————————————————
function Vase() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(9, 7, 130, 100);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i), p.getZ(i)];
      const pente = Math.max(0, -z - 0.75) * -0.32;
      const plat = THREE.MathUtils.smoothstep(Math.hypot(x, z), 0.7, 1.5);
      const h = (fbm2(x * 1.3, z * 1.3) - 0.5) * 0.22 * plat + (fbm2(x * 7, z * 7) - 0.5) * 0.035 * (0.35 + 0.65 * plat);
      p.setY(i, h + pente);
      const m = 0.75 + fbm2(x * 3 + 9, z * 3) * 0.45;
      const mouille = THREE.MathUtils.smoothstep(z, 1.2, -1.2);
      c.set([m * (1 - 0.38 * mouille), m * (0.92 - 0.36 * mouille), m * (0.82 - 0.36 * mouille)], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ ...repeter(sol('sable'), 4, 3), color: '#8d6f4c', vertexColors: true, roughness: 0.55, clearcoat: 0.5, clearcoatRoughness: 0.35 }), []);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={mat} receiveShadow />;
}
const HERBE_MARE = zoneTouffes([[-2.4, -0.4, 0.5], [2.5, -0.5, 0.5], [3.3, 0.8, 0.5], [-3.2, 0.7, 0.5]], 0.35);
function Mare() {
  return (
    <>
      <Vase />
      <Eau rayon={6} couleur="#3f6a5c" opacite={0.86} irregulier={0} position={[0, -0.22, -5.6]} />
      <Nenuphars position={[-1.1, -0.2, -2.6]} scale={2.3} feuilles={[[0, 0, 0.24, 0.3], [0.42, 0.18, 0.19, 1.6], [-0.36, 0.1, 0.17, 3.2]]} fleur={[0.18, 0.16]} />
      <Pierre position={[1.75, 0.02, -1.0]} rayon={0.42} graine={4} type="basalte" />
      <Cailloux zone={(r) => { const a = r() * 6.28; const d = 1.25 + r() * 2; return [Math.cos(a) * d, Math.sin(a) * d * 0.7 + 0.3]; }} nombre={34} taille={[0.03, 0.1]} />
      <Herbes zone={HERBE_MARE} nombre={170} hauteur={[0.7, 1.7]} teintes="verte" graine={6} largeur={0.07} />
      <FondFlou nom="mare" />
    </>
  );
}

// ——— Sous l'eau ————————————————————————————————————————————————————————————————————————————————————
/** Le fond du fleuve vu de l'intérieur : dégradé, rayons de lumière, sable ridé, plantes, bulles. */
function SousEau() {
  const { anime } = useAmbiance();
  const eau = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: 'varying vec3 vP; void main() { vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vP;
void main() {
  float h = vP.y;
  vec3 fond = mix(vec3(0.02, 0.1, 0.11), vec3(0.06, 0.3, 0.33), smoothstep(-0.5, 0.15, h));
  vec3 c = mix(fond, vec3(0.42, 0.78, 0.74), smoothstep(0.1, 0.85, h));
  gl_FragColor = vec4(c, 1.0);
}`,
      }),
    [],
  );
  const caustique = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uT: TEMPS },
        vertexShader: 'varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: `varying vec3 vW; uniform float uT;
float c(vec2 p) {
  float v = 0.0;
  for (int i = 0; i < 3; i++) { p += vec2(sin(p.y * 1.7 + uT * 0.6 + float(i)), cos(p.x * 1.5 - uT * 0.5)); v += 1.0 / length(vec2(sin(p.x) , cos(p.y)) + 0.001) * 0.05; }
  return v;
}
void main() { float k = pow(c(vW.xz * 2.2), 1.9); gl_FragColor = vec4(vec3(0.75, 1.0, 0.92) * min(k, 1.2) * 0.42 * smoothstep(6.0, 1.0, length(vW.xz)), 1.0); }`,
      }),
    [],
  );
  const { geo, geoC } = useMemo(() => {
    const g = new THREE.PlaneGeometry(18, 14, 150, 116);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i), p.getZ(i)];
      p.setY(i, 0.05 * Math.sin(x * 3.4 + fbm2(x * 0.7, z * 0.7) * 7) * (0.5 + fbm2(x, z)) + (fbm2(x * 0.5 + 4, z * 0.5) - 0.5) * 0.4);
    }
    g.computeVertexNormals();
    const c = g.clone();
    c.translate(0, 0.012, 0);
    return { geo: g, geoC: c };
  }, []);
  const sable = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 5, 4), color: '#9db39a', roughness: 0.95 }), []);
  const rais = useRef();
  const lum = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'varying vec2 vU; void main() { float a = smoothstep(0.0, 0.5, vU.x) * smoothstep(1.0, 0.5, vU.x) * smoothstep(0.0, 0.9, vU.y); gl_FragColor = vec4(vec3(0.6, 0.95, 0.88) * a * 0.17, 1.0); }',
      }),
    [],
  );
  useEffect(() => () => [eau, caustique, geo, geoC, sable, lum].forEach((x) => x.dispose()), [eau, caustique, geo, geoC, sable, lum]);
  useFrame(() => {
    rais.current?.children.forEach((m, i) => (m.rotation.z = 0.24 + Math.sin((anime ? TEMPS.value : 0) * 0.25 + i * 1.7) * 0.045));
  });
  const bulles = useCallback((i, p, al) => Object.assign(p, { x: 1.9 + (al() - 0.5) * 0.2, y: al() * (p.vie === 1 ? 2.6 : 0.1), z: -1.1 + (al() - 0.5) * 0.2, vy: 0.35 + al() * 0.3, vie: 2 + al() * 6 }), []);
  const monte = useCallback((p, dt) => {
    p.y += p.vy * dt;
    p.x += Math.sin(TEMPS.value * 4 + p.vie) * 0.05 * dt;
    return p.y < 3.2;
  }, []);
  const suspension = useCallback((i, p, al) => Object.assign(p, { x: (al() - 0.5) * 7, y: al() * 2.6, z: (al() - 0.7) * 5, vx: -0.05 - al() * 0.05, vie: al() * 6 }), []);
  const derive = useCallback((p, dt) => {
    p.x += p.vx * dt;
    p.y += Math.sin(TEMPS.value * 0.6 + p.vie) * 0.02 * dt;
    return p.x > -3.6;
  }, []);
  const plantes = useMemo(() => zoneTouffes([[-2.0, -1.5, 1], [2.3, -1.7, 1], [0.4, -2.6, 1], [-3.2, -2.8, 1.2], [3.6, -3, 1.2]], 0.32), []);
  return (
    <>
      <mesh material={eau} renderOrder={-9} frustumCulled={false}>
        <sphereGeometry args={[60, 32, 24]} />
      </mesh>
      <mesh geometry={geo} material={sable} receiveShadow />
      <mesh geometry={geoC} material={caustique} renderOrder={1} />
      <Pierre position={[-1.35, 0.05, -1.2]} rayon={0.42} graine={4} type="basalte" />
      <Pierre position={[1.5, 0.02, -0.9]} rayon={0.28} graine={9} />
      <Pierre position={[2.9, 0.04, -2.2]} rayon={0.55} graine={12} type="basalte" />
      <Cailloux zone={(r) => [(r() - 0.5) * 8, (r() - 0.6) * 4]} nombre={70} taille={[0.03, 0.1]} />
      <Herbes zone={plantes} nombre={190} hauteur={[0.7, 2.1]} teintes={['#3f7a35', '#5c9440', '#2f6a3a', '#7aa84a']} graine={4} force={0.24} largeur={0.06} />
      <group ref={rais}>
        {[-2.6, -1.1, 0.5, 2.0, 3.2].map((x, i) => (
          <mesh key={x} material={lum} position={[x, 2.2, -1.4 - (i % 3) * 0.7]} renderOrder={6}>
            <planeGeometry args={[0.55 + (i % 2) * 0.4, 5.4]} />
          </mesh>
        ))}
      </group>
      <Particules nombre={18} init={bulles} maj={monte} taille={0.05} couleur="#eafffb" opacite={0.7} graine={3} />
      <Particules nombre={90} init={suspension} maj={derive} taille={0.022} couleur="#d8f5e8" opacite={0.45} graine={8} />
    </>
  );
}

// ——— Feuille de mil ————————————————————————————————————————————————————————————————————————————————
function Lame({ longueur = 6.4, largeur = 1.35, ...props }) {
  const geo = useMemo(() => {
    const g = feuille({ longueur, largeur, forme: 'lame', courbure: 0.06, pli: 0.1, segL: 40, segW: 14, ondulation: 0.02 });
    g.computeBoundingBox();
    const b = g.boundingBox;
    const c = b.getCenter(new THREE.Vector3());
    g.translate(-c.x, -b.max.y, -c.z);
    if (b.max.z - b.min.z > b.max.x - b.min.x) g.rotateY(Math.PI / 2);
    return g;
  }, [longueur, largeur]);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ ...feuilleNervures(), color: '#8fb34d', side: THREE.DoubleSide, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5 }), []);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow {...props} />;
}
function Champ() {
  return (
    <>
      <Lame position={[-0.2, 0.735, 0]} />
      <Lame position={[1.2, -1.1, -2.4]} rotation={[0.5, 0.9, 0.35]} longueur={8} />
      <Lame position={[-2.4, 0.9, -3.4]} rotation={[0.3, -0.7, -0.6]} longueur={8} />
      <Lame position={[3.2, 1.4, -4]} rotation={[-0.4, 0.4, 0.9]} longueur={9} />
      <FondFlou nom="mil" />
    </>
  );
}

// ——— Terre humide en coupe ————————————————————————————————————————————————————————————————————————
const relief = (x, y) => {
  const n = fbm3(x * 1.4, y * 1.4, 3, 4);
  const m = fbm3(x * 5, y * 5, 7, 3);
  const f = fbm3(x * 17, y * 17, 2, 2);
  // La galerie : gouttière horizontale où repose le ver ; dessous, une marche de terre.
  const d = (y - 0.16) / 0.34;
  const marche = THREE.MathUtils.smoothstep(y, 0.02, -0.16) * 0.42;
  return { h: -0.55 * Math.exp(-d * d) + marche + (n - 0.5) * 0.34 + (m - 0.5) * 0.17 + (f - 0.5) * 0.06, n, m, f, d };
};
/** Galerie ouverte dans un bloc de terre : grumeaux, racines fines, gouttes d'eau, poches d'air. */
function Galerie() {
  const { terre, racines, gouttes, grumeaux } = useMemo(() => {
    const g = new THREE.PlaneGeometry(8, 5.6, 300, 210);
    const p = g.attributes.position;
    const c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const [x, y] = [p.getX(i), p.getY(i)];
      const { h, n, m, f, d } = relief(x, y);
      p.setZ(i, h);
      // Fond des creux sombre, crêtes claires et plus sèches ; la terre de surface est plus noire.
      const k = Math.min(1.25, Math.max(0.35, 0.45 + (m - 0.4) * 1.5 + (f - 0.5) * 0.7)) * (1 - 0.3 * Math.exp(-d * d)) * (1 - 0.22 * THREE.MathUtils.smoothstep(y, 0.6, 2.2));
      c.set([k * (0.95 + n * 0.25), k * (0.92 + n * 0.16), k * 0.9], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.computeVertexNormals();
    const r = alea(12);
    const l = [];
    for (let i = 0; i < 13; i++) {
      let [x, y] = [-3.6 + i * 0.6 + (r() - 0.5) * 0.4, 2.7];
      const pts = [];
      const fin = 0.75 + r() * 1.2;
      while (y > fin) {
        pts.push([x, y, relief(x, y).h + 0.015]);
        x += (r() - 0.5) * 0.34;
        y -= 0.24;
      }
      if (pts.length < 3) continue;
      l.push(tube(pts, 0.032, 0.007, 7, pts.length * 5));
      for (let j = 2; j < pts.length - 1; j += 2) {
        const [a, b] = pts[j];
        const s = r() < 0.5 ? -1 : 1;
        l.push(tube([0, 1, 2, 3].map((k) => [a + s * k * 0.13, b - k * 0.07 - r() * 0.03, relief(a + s * k * 0.13, b - k * 0.07).h + 0.012]), 0.011, 0.003, 5, 12));
      }
    }
    const boules = (nombre, taille, garde) => {
      const q = [];
      for (let i = 0; i < nombre; i++) {
        const x = (r() - 0.5) * 6.6;
        const y = (r() - 0.5) * 4.6;
        if (!garde(x, y)) continue;
        q.push([x, y, relief(x, y).h, taille * (0.5 + r() * r())]);
      }
      return q;
    };
    const eau = boules(46, 0.05, (x, y) => Math.abs(y) > 0.4).map(([x, y, h, t]) => new THREE.SphereGeometry(t, 16, 12).translate(x, y, h + t * 0.4));
    const mottes = boules(420, 0.075, (x, y) => y < -0.12 || y > 0.55).map(([x, y, h, t]) => bosseler(new THREE.IcosahedronGeometry(t, 2), t * 0.5, 9, x * 7 + y).rotateX(x * 9).translate(x, y, h + t * 0.25));
    return { terre: g, racines: mergeSimple(l), gouttes: mergeSimple(eau), grumeaux: mergeSimple(mottes) };
  }, []);
  const m = useMemo(() => {
    const t = repeter(sol('terreau'), 7, 5);
    return {
      terre: new THREE.MeshStandardMaterial({ ...t, color: '#e9d3ba', vertexColors: true, roughness: 0.92 }),
      motte: new THREE.MeshStandardMaterial({ map: t.map, color: '#d8bfa2', roughness: 0.95 }),
      racine: new THREE.MeshStandardMaterial({ color: '#d9c9a4', roughness: 0.7 }),
      eau: new THREE.MeshPhysicalMaterial({ color: '#eaf6ff', roughness: 0.02, metalness: 0.1, transparent: true, opacity: 0.38, clearcoat: 1, envMapIntensity: 2 }),
    };
  }, []);
  useEffect(() => () => [terre, racines, gouttes, grumeaux].forEach((g) => g.dispose()), [terre, racines, gouttes, grumeaux]);
  return (
    <group position={[0, -0.02, 0.16]} rotation={[-0.42, 0, 0]}>
      <mesh geometry={terre} material={m.terre} receiveShadow castShadow />
      <mesh geometry={grumeaux} material={m.motte} receiveShadow castShadow />
      <mesh geometry={racines} material={m.racine} castShadow receiveShadow />
      <mesh geometry={gouttes} material={m.eau} />
    </group>
  );
}

export const DECOR = { enfant: Cour, pigeon: Perchoir, grenouille: Mare, tilapia: SousEau, criquet: Champ, ver: Galerie };

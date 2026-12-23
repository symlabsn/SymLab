'use client';
// Bloc-diagramme « berge du fleuve » (bibliothèque SVT) : savane à gauche, fleuve vu en coupe à
// droite (vitre de coupe, colonne d'eau, lit de sable, herbes aquatiques), ciel au-dessus. Chaque
// milieu peut défiler comme un tapis roulant sous l'animal qui s'y déplace (sol, herbes et
// piquets gradués pour la terre ; nuages pour l'air ; sable, plantes et particules pour l'eau).
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { TEMPS, Particules, avecVent, useAmbiance } from './Ambiance';
import { rythme } from './commandes';
import { herbes } from './geometrie';
import { tube } from './faune';
import { fabriquer, repeter, sol, vaguelettes, ecorce } from './textures';
import { alea, fbm2, lisse, perlin2 } from './bruit';

export const Z_COUPE = 1.2;
export const Y_EAU = -0.28;
export const Y_FOND = -1.8;
const Y_BAS = -2.2;
export const TERRE = [-9, 0.55];
export const EAU = [0.94, 3.92];
// Profil de la coupe (x, y), de gauche à droite par le dessus.
const DESSUS = [
  [-9, 0],
  [0.5, 0],
  [0.8, -0.12],
  [0.95, -0.3],
  [1.15, -1.2],
  [1.4, -1.8],
  [3.45, -1.8],
  [3.7, -1.2],
  [3.9, -0.3],
  [4.05, -0.12],
  [4.3, 0],
  [9, 0],
];
const POLY_EAU = [
  [0.935, Y_EAU],
  [1.15, -1.2],
  [1.4, -1.8],
  [3.45, -1.8],
  [3.7, -1.2],
  [3.917, Y_EAU],
];
/** Hauteur du terrain en x (profil). */
export function dessus(x) {
  for (let i = 0; i < DESSUS.length - 1; i++) {
    const [x0, y0] = DESSUS[i];
    const [x1, y1] = DESSUS[i + 1];
    if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return 0;
}

/** Strates de la coupe : terre végétale, latérite, sable argileux, vases sous le lit. */
function texStrates() {
  return fabriquer('strates-berge', (u, v, o) => {
    const prof = 1 - v; // 0 en haut, 1 en bas
    const n = fbm2(u * 6, v * 6, { periode: 6, octaves: 4 });
    const lim1 = 0.07 + n * 0.02;
    const lim2 = 0.42 + n * 0.05;
    let c;
    if (prof < lim1) c = [0.33, 0.24, 0.16];
    else if (prof < lim2) c = [0.66, 0.36, 0.2];
    else c = [0.78, 0.62, 0.42];
    const g = perlin2(u * 80, v * 80, 80, 80);
    const k = 0.9 + n * 0.12 + g * 0.06;
    c = c.map((x) => x * k);
    // Concrétions de latérite et petits cailloux.
    if (prof > lim1 && prof < lim2 && g > 0.45) c = c.map((x) => x * 0.72);
    o.c = c;
    o.h = 0.5 + g * 0.3 + n * 0.2;
    o.r = 0.92;
  }, { relief: 2.5, largeur: 512, hauteur: 256 });
}

function geoCoupe() {
  const s = new THREE.Shape();
  s.moveTo(-9, Y_BAS);
  s.lineTo(9, Y_BAS);
  for (let i = DESSUS.length - 1; i >= 0; i--) s.lineTo(DESSUS[i][0], DESSUS[i][1]);
  s.lineTo(-9, Y_BAS);
  const g = new THREE.ShapeGeometry(s, 4);
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 3, (p.getY(i) - Y_BAS) / -Y_BAS);
  g.translate(0, 0, Z_COUPE);
  return g;
}

/** Surface du terrain entre x0 et x1 (profil), de z = -14 à la coupe ; uv en mètres / 4. */
function geoSurface(x0, x1, nx, relief = 0) {
  const nz = 40;
  const z0 = -14;
  const pos = [];
  const uv = [];
  const col = [];
  const idx = [];
  for (let i = 0; i <= nx; i++)
    for (let j = 0; j <= nz; j++) {
      const x = x0 + ((x1 - x0) * i) / nx;
      const z = z0 + ((Z_COUPE - z0) * j) / nz;
      const bord = lisse(Z_COUPE, Z_COUPE - 0.6, z);
      const y = dessus(x) + relief * bord * fbm2(x * 0.4 + 7, z * 0.4, { octaves: 3 }) * (x < 0.4 || x > 4.4 ? 1 : 0);
      pos.push(x, y, z);
      uv.push(x / 4, z / 4);
      const humide = lisse(-0.05, -0.32, y);
      const k = 0.95 + 0.1 * fbm2(x * 0.3, z * 0.3, { octaves: 2 });
      col.push(k * (1 - 0.35 * humide), k * (1 - 0.3 * humide), k * (1 - 0.25 * humide));
    }
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const a = i * (nz + 1) + j;
      const b = a + nz + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const forme = (poly, z) => {
  const s = new THREE.Shape();
  poly.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  const g = new THREE.ShapeGeometry(s);
  g.translate(0, 0, z);
  return g;
};

const plan = (x, c) => new THREE.Plane(new THREE.Vector3(x, 0, 0), c);
/** Plans de découpe d'une bande [a, b] en x (le décor qui défile ne déborde pas). */
const bande = ([a, b]) => [plan(-1, b), plan(1, -a)];

/** Arbre mort au bord de l'eau (perchoir). */
function ArbreMort(props) {
  const geo = useMemo(() => {
    const r = alea(9);
    const branches = [
      [[0, 0, 0], [0.05, 0.9, 0.02], [-0.02, 1.7, 0.04], [0.06, 2.3, 0.0]],
      [[0.0, 1.25, 0.03], [0.3, 1.5, 0.1], [0.62, 1.72, 0.18]],
      [[0.02, 1.8, 0.03], [-0.3, 2.1, -0.05], [-0.45, 2.35, -0.1]],
      [[0.04, 2.1, 0.0], [0.25, 2.45, -0.05]],
    ];
    const gs = branches.map((pts, i) => tube(pts, i ? 0.05 - i * 0.008 : 0.11, i ? 0.015 : 0.035, 9, 18));
    void r;
    return gs;
  }, []);
  const mat = useMemo(() => {
    const t = repeter(ecorce('brune'), 1, 3);
    return new THREE.MeshStandardMaterial({ ...t, color: '#a49a8c', roughness: 0.95 });
  }, []);
  return (
    <group {...props}>
      {geo.map((g, i) => (
        <mesh key={i} geometry={g} material={mat} castShadow receiveShadow />
      ))}
    </group>
  );
}
/** Point de perchoir (bout de la branche basse) dans le repère de l'arbre mort. */
export const PERCHOIR = [0.6, 1.71, 0.17];

/** Herbes aquatiques (vallisnéries) : rubans enracinés dans le lit, ondulant dans le courant. */
function geoVallisneries(graine, x0, x1) {
  const r = alea(graine);
  const pos = [];
  const col = [];
  const sou = [];
  const idx = [];
  let v0 = 0;
  for (let n = 0; n < 70; n++) {
    const x = x0 + r() * (x1 - x0);
    const z = -2.5 + r() * 3.4;
    const y0 = dessus(Math.min(3.44, Math.max(1.41, x)));
    const h = 0.35 + r() * 0.75;
    const a = r() * Math.PI;
    const l = 0.012 + r() * 0.008;
    const tint = new THREE.Color('#3f7a3a').lerp(new THREE.Color('#7fa04a'), r() * 0.6);
    for (let s = 0; s <= 6; s++) {
      const t = s / 6;
      const px = x + Math.sin(t * 2.2 + n) * 0.04;
      pos.push(px - Math.cos(a) * l, y0 + h * t, z - Math.sin(a) * l, px + Math.cos(a) * l, y0 + h * t, z + Math.sin(a) * l);
      const c = tint.clone().multiplyScalar(0.55 + t * 0.5);
      col.push(c.r, c.g, c.b, c.r, c.g, c.b);
      sou.push(t * 1.4, t * 1.4);
    }
    for (let s = 0; s < 6; s++) {
      const b = v0 + s * 2;
      idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    }
    v0 += 14;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('aSouple', new THREE.Float32BufferAttribute(sou, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Galets sur le lit et sur la piste. */
function geoGalets(graine, zone, n, taille, sol0) {
  const r = alea(graine);
  const gs = [];
  for (let k = 0; k < n; k++) {
    const [x, z] = zone(r);
    const g = new THREE.IcosahedronGeometry(1, 1);
    const s = taille * (0.5 + r());
    g.scale(s, s * 0.55, s * (0.7 + r() * 0.5));
    g.rotateY(r() * 3);
    g.translate(x, sol0(x) + s * 0.25, z);
    gs.push(g.toNonIndexed());
  }
  const total = gs.reduce((t, g) => t + g.attributes.position.count, 0);
  const pos = new Float32Array(total * 3);
  let o = 0;
  for (const g of gs) {
    pos.set(g.attributes.position.array, o * 3);
    o += g.attributes.position.count;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

/** Plaque de piquet : « 10 m », etc. */
function texPlaque(n) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#f5f1e6';
  x.fillRect(0, 0, 128, 64);
  x.strokeStyle = '#2b2a26';
  x.lineWidth = 6;
  x.strokeRect(3, 3, 122, 58);
  x.fillStyle = '#1d1c19';
  x.font = 'bold 34px system-ui, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(`${n} m`, 64, 34);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Piquets gradués tous les 5 m le long de la piste : ils défilent avec le sol. */
function Piquets({ distance, clips }) {
  const textures = useMemo(() => new Map(), []);
  const refs = useRef([]);
  const mats = useMemo(() => ({ bois: new THREE.MeshStandardMaterial({ color: '#8a6a45', roughness: 0.9, clippingPlanes: clips, clipShadows: true }) }), [clips]);
  const plaques = useRef([]);
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);
  useFrame(() => {
    const d = distance.current;
    const premier = Math.floor(d / 5);
    for (let k = 0; k < 4; k++) {
      const n = (premier + k) * 5;
      const g = refs.current[k];
      if (!g) continue;
      g.position.x = -1.6 + (n - d) - 0.0;
      const m = plaques.current[k];
      if (m && m.userData.n !== n) {
        if (!textures.has(n)) textures.set(n, texPlaque(n));
        m.material.map = textures.get(n);
        m.material.needsUpdate = true;
        m.userData.n = n;
      }
    }
  });
  return (
    <group>
      {[0, 1, 2, 3].map((k) => (
        <group key={k} ref={(r) => (refs.current[k] = r)} position={[0, 0, -0.75]}>
          <mesh material={mats.bois} position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.022, 0.026, 0.5, 8]} />
          </mesh>
          <mesh ref={(r) => (plaques.current[k] = r)} position={[0, 0.5, 0.03]}>
            <planeGeometry args={[0.24, 0.12]} />
            <meshStandardMaterial roughness={0.8} clippingPlanes={clips} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function texNuage() {
  return fabriquer('nuage', (u, v, o) => {
    const dx = (u - 0.5) * 2;
    const dy = (v - 0.55) * 2.6;
    const n = fbm2(u * 5, v * 5, { octaves: 5 });
    const d = Math.hypot(dx, dy) - n * 0.45;
    o.a = lisse(0.95, 0.35, d) * lisse(0.95, 0.5, v);
    const l = 0.92 + n * 0.08 - lisse(0.4, 0.95, v) * 0.12;
    o.c = [l, l, l * 1.02];
    o.h = 0.5;
    o.r = 1;
  }, { taille: 128, repeter: false });
}

/**
 * Bloc-diagramme de la berge. `vitesses` : { terre, air, eau } en m/s (0 : immobile), vitesses
 * auxquelles défile chaque milieu ; `distanceTerre` : ref partagée de la distance parcourue sur
 * la piste (m), remise à zéro par la scène au départ d'un essai.
 */
export function BergeFleuve({ vitesses, distanceTerre, children }) {
  const { gl } = useThree();
  const { anime } = useAmbiance();
  useEffect(() => {
    gl.localClippingEnabled = true;
  }, [gl]);
  const clipTerre = useMemo(() => bande(TERRE), []);
  const clipEau = useMemo(() => bande(EAU), []);
  const geos = useMemo(() => {
    const zoneHerbes = (r) => {
      const x = -9 + r() * 9;
      let z = -6 + r() * 7.1;
      if (z > -0.45 && z < 0.8 && r() < 0.85) z = -0.45 - r() * 2;
      return [x, z];
    };
    return {
      coupe: geoCoupe(),
      terreG: geoSurface(-9, 0.95, 60, 0.12),
      lit: geoSurface(0.95, 3.9, 40, 0),
      terreD: geoSurface(3.9, 9, 30, 0.12),
      eau: (() => {
        const g = new THREE.PlaneGeometry(EAU[1] - EAU[0] + 0.02, 15.2);
        g.rotateX(-Math.PI / 2);
        g.translate((EAU[0] + EAU[1]) / 2, Y_EAU, Z_COUPE - 7.6);
        return g;
      })(),
      vitre: forme(POLY_EAU, Z_COUPE + 0.003),
      tranches: [0.5, -0.7, -2.2, -4.2, -7].map((z) => forme(POLY_EAU, z)),
      fondEau: forme(POLY_EAU, -9.5),
      herbes: [0, 9].map((dx) => {
        const g = herbes({ nombre: 900, zone: zoneHerbes, hauteur: [0.08, 0.32], graine: 11, sol: () => 0 });
        g.translate(dx, 0, 0);
        return g;
      }),
      herbesD: herbes({ nombre: 500, zone: (r) => [4.4 + r() * 4.5, -6 + r() * 7], hauteur: [0.08, 0.3], graine: 12, sol: () => 0 }),
      roseaux: herbes({ nombre: 260, zone: (r) => (r() < 0.5 ? [0.35 + r() * 0.5, -6 + r() * 6.6] : [3.95 + r() * 0.45, -6 + r() * 6.9]), hauteur: [0.6, 1.3], largeur: 0.022, teintes: ['#4f7a2e', '#6d8f3a', '#86964a', '#3f6a2a'], graine: 13, sol: (x) => dessus(x) }),
      plantes: [0, 2.98].map((dx) => {
        const g = geoVallisneries(21, EAU[0], EAU[0] + 2.98);
        g.translate(dx, 0, 0);
        return g;
      }),
      galetsLit: [0, 2.98].map((dx) => {
        const g = geoGalets(31, (r) => [EAU[0] + 0.45 + r() * 2.5, -3 + r() * 4.1], 45, 0.035, (x) => dessus(x));
        g.translate(dx, 0, 0);
        return g;
      }),
      galetsPiste: [0, 9].map((dx) => {
        const g = geoGalets(32, (r) => [-9 + r() * 9, -0.4 + r() * 1.5], 40, 0.03, () => 0);
        g.translate(dx, 0, 0);
        return g;
      }),
    };
  }, []);
  const mats = useMemo(() => {
    const st = texStrates();
    const savane = repeter(sol('savane'), 1, 1);
    const sable = repeter(sol('sable'), 1, 1);
    const vag = repeter(vaguelettes(), 3, 12);
    const nuage = texNuage();
    const herbe = avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.88, clippingPlanes: clipTerre, clipShadows: true }), 0.05, 'herbe');
    return {
      coupe: new THREE.MeshStandardMaterial({ ...st, roughness: 0.95 }),
      savane: new THREE.MeshStandardMaterial({ ...savane, vertexColors: true, roughness: 0.95 }),
      lit: new THREE.MeshStandardMaterial({ ...sable, vertexColors: true, color: '#9a9a7e', roughness: 0.8 }),
      eau: new THREE.MeshStandardMaterial({ color: '#3d7d7b', roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.62, normalMap: vag.normalMap, normalScale: new THREE.Vector2(0.5, 0.5), side: THREE.DoubleSide, depthWrite: false }),
      vitre: new THREE.MeshStandardMaterial({ color: '#cfeeee', roughness: 0.03, metalness: 0.4, transparent: true, opacity: 0.1, depthWrite: false }),
      tranche: new THREE.MeshBasicMaterial({ color: '#2f6e69', transparent: true, opacity: 0.17, depthWrite: false, side: THREE.DoubleSide }),
      fondEau: new THREE.MeshBasicMaterial({ color: '#1f4b48' }),
      herbe,
      herbeD: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.88 }), 0.05, 'herbe'),
      roseau: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), 0.08, 'herbe'),
      plante: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7, clippingPlanes: clipEau }), 0.14, 'herbe'),
      galetLit: new THREE.MeshStandardMaterial({ color: '#7d786c', roughness: 0.7, clippingPlanes: clipEau }),
      galetPiste: new THREE.MeshStandardMaterial({ color: '#9c7a58', roughness: 0.9, clippingPlanes: clipTerre, clipShadows: true }),
      nuage: new THREE.MeshBasicMaterial({ map: nuage.map, transparent: true, depthWrite: false, fog: false, color: '#ffffff' }),
      sv: { savane, sable, vag },
    };
  }, [clipTerre, clipEau]);
  useEffect(
    () => () => {
      for (const g of Object.values(geos).flat()) g?.dispose?.();
    },
    [geos],
  );
  const decorTerre = useRef();
  const decorEau = useRef();
  const nuages = useRef();
  const dEau = useRef(0);
  const dAir = useRef(0);
  const nuagesPos = useMemo(() => {
    const r = alea(5);
    return Array.from({ length: 9 }, () => [-9 + r() * 18, 2.4 + r() * 3.2, -6 - r() * 10, 1.6 + r() * 2.4]);
  }, []);
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05) * rythme();
    if (anime) {
      distanceTerre.current += (vitesses.terre ?? 0) * d;
      dEau.current += (vitesses.eau ?? 0) * d;
      dAir.current += (vitesses.air ?? 0) * d;
    }
    const dt0 = distanceTerre.current;
    mats.sv.savane.map.offset.x = mats.sv.savane.normalMap.offset.x = mats.sv.savane.roughnessMap.offset.x = dt0 / 4;
    if (decorTerre.current) decorTerre.current.position.x = -(dt0 % 9);
    mats.sv.sable.map.offset.x = mats.sv.sable.normalMap.offset.x = mats.sv.sable.roughnessMap.offset.x = dEau.current / 4;
    if (decorEau.current) decorEau.current.position.x = -(dEau.current % 2.98);
    mats.sv.vag.normalMap.offset.set(TEMPS.value * 0.01, TEMPS.value * 0.006);
    if (nuages.current)
      nuages.current.children.forEach((m, i) => {
        const [x0] = nuagesPos[i];
        m.position.x = ((((x0 - dAir.current * 0.25) % 18) + 27) % 18) - 9;
      });
  });
  return (
    <group>
      <mesh geometry={geos.coupe} material={mats.coupe} receiveShadow />
      <mesh geometry={geos.terreG} material={mats.savane} receiveShadow />
      <mesh geometry={geos.terreD} material={mats.savane} receiveShadow />
      <mesh geometry={geos.lit} material={mats.lit} receiveShadow />
      <mesh geometry={geos.fondEau} material={mats.fondEau} />
      {geos.tranches.map((g, i) => (
        <mesh key={i} geometry={g} material={mats.tranche} renderOrder={2} />
      ))}
      <mesh geometry={geos.eau} material={mats.eau} renderOrder={3} />
      <mesh geometry={geos.vitre} material={mats.vitre} renderOrder={4} />
      <mesh geometry={geos.herbesD} material={mats.herbeD} receiveShadow />
      <mesh geometry={geos.roseaux} material={mats.roseau} castShadow receiveShadow />
      <group ref={decorTerre}>
        {geos.herbes.map((g, i) => (
          <mesh key={i} geometry={g} material={mats.herbe} receiveShadow />
        ))}
        {geos.galetsPiste.map((g, i) => (
          <mesh key={i} geometry={g} material={mats.galetPiste} castShadow receiveShadow />
        ))}
      </group>
      <Piquets distance={distanceTerre} clips={clipTerre} />
      <group ref={decorEau}>
        {geos.plantes.map((g, i) => (
          <mesh key={i} geometry={g} material={mats.plante} />
        ))}
        {geos.galetsLit.map((g, i) => (
          <mesh key={i} geometry={g} material={mats.galetLit} receiveShadow />
        ))}
      </group>
      <Particules
        nombre={70}
        taille={0.018}
        couleur="#d9efe6"
        opacite={0.55}
        graine={4}
        init={(i, p, r) => {
          p.x = EAU[0] + 0.25 + r() * 2.7;
          p.y = Y_FOND + 0.1 + r() * 1.4;
          p.z = -1.5 + r() * 2.6;
          p.vx = -0.02;
          p.vy = 0.01 * r();
        }}
        maj={(p, dt) => {
          p.x -= ((vitesses.eau ?? 0) + 0.03) * dt;
          p.y += p.vy * dt;
          return p.x > EAU[0] + 0.15 && p.y < Y_EAU - 0.05;
        }}
      />
      <ArbreMort position={[-0.15, 0, -0.95]} />
      <group ref={nuages}>
        {nuagesPos.map(([x, y, z, s], i) => (
          <mesh key={i} position={[x, y, z]} material={mats.nuage} scale={[s * 1.8, s * 0.8, 1]}>
            <planeGeometry args={[1, 1]} />
          </mesh>
        ))}
      </group>
      {children}
    </group>
  );
}

/** Barre d'échelle posée dans la scène (longueur en mètres, texte). */
export function Echelle({ longueur, texte, ...props }) {
  return (
    <group {...props}>
      <mesh position={[longueur / 2, 0, 0]}>
        <boxGeometry args={[longueur, 0.012 * Math.max(1, longueur), 0.004]} />
        <meshBasicMaterial color="#1a1a1a" toneMapped={false} />
      </mesh>
      <mesh position={[longueur / 4, 0, 0.003]}>
        <boxGeometry args={[longueur / 2, 0.008 * Math.max(1, longueur), 0.004]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <Html position={[longueur / 2, 0.04 * Math.max(1, longueur * 1.5), 0]} center zIndexRange={[15, 0]} className="sv-etiquette mb-echelle">
        {texte}
      </Html>
    </group>
  );
}

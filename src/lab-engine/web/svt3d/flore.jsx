'use client';
// Végétaux réalistes (bibliothèque SVT) : baobab à tronc renflé et fruits « pain de singe »,
// touffes d'herbe sèche qui bougent au vent, champignons, nénuphars en fleur.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TEMPS, avecVent, useAmbiance } from './Ambiance';
import { alea, fbm3, lisse } from './bruit';
import { corps, feuille, feuilleRonde, herbes } from './geometrie';
import { ecorce, feuilleNervures, repeter } from './textures';

/** Ajoute l'attribut de souplesse (0 base, 1 pointe) le long de z à une géométrie de feuille. */
function souplesse(geo, longueur) {
  const p = geo.attributes.position;
  const a = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) a[i] = Math.min(1, Math.max(0, p.getZ(i) / longueur));
  geo.setAttribute('aSouple', new THREE.BufferAttribute(a, 1));
  return geo;
}

/** Feuille composée palmée (baobab) : 5 folioles en éventail. `leger` : appareils modestes. */
function feuillePalmee(taille = 0.15, leger = false) {
  const fol = [];
  for (let k = 0; k < 5; k++) {
    const g = feuille({ longueur: taille * (1 - Math.abs(k - 2) * 0.14), largeur: taille * 0.34, forme: 'lanceolee', courbure: 0.18, pli: 0.25, segL: leger ? 3 : 6, segW: leger ? 1 : 4 });
    g.rotateY((k - 2) * 0.42);
    fol.push(g);
  }
  const g = mergeGeometries(fol);
  fol.forEach((x) => x.dispose());
  return souplesse(g, taille);
}

/** Rameau de feuilles pennées (neem) : folioles en arête de poisson, moins nombreuses et plus larges si `leger`. */
function feuillesPennees(taille = 0.3, leger = false) {
  const fol = [];
  const bout = leger ? 4 : 8;
  for (let k = 0; k <= bout; k++) {
    for (const s of [1, -1]) {
      if (k === bout && s < 0) continue;
      const g = feuille({ longueur: taille * (leger ? 0.32 : 0.26), largeur: taille * (leger ? 0.135 : 0.08), forme: 'lanceolee', courbure: 0.15, pli: 0.2, segL: leger ? 2 : 4, segW: leger ? 1 : 2 });
      g.rotateY(k === bout ? 0 : s * 1.0);
      g.translate(0, -k * (leger ? 0.008 : 0.004), (k / bout) * taille);
      fol.push(g);
    }
  }
  const g = mergeGeometries(fol);
  fol.forEach((x) => x.dispose());
  return souplesse(g, taille * 1.2);
}

/** Matériau de feuillage (instances colorées, nervures, vent). */
export function materiauFeuillage(force = 0.04) {
  const t = feuilleNervures();
  return avecVent(new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, side: THREE.DoubleSide, roughness: 0.62, color: '#ffffff' }), force, 'feuillage');
}

// ——— Baobab —————————————————————————————————————————————————————————————————————————————

/**
 * Baobab (Adansonia digitata) : tronc énorme et renflé à contreforts, écorce lisse gris rosé,
 * grosses branches tortueuses, feuilles palmées, fruits allongés et veloutés pendus.
 */
export function Baobab({ graine = 4, fruits = 7, densite = 1, espece = 'baobab', ...props }) {
  const { qualite } = useAmbiance();
  const data = useMemo(() => {
    const r = alea(graine);
    // Tronc : profil lissé tourné autour de l'axe, puis renflements et contreforts.
    const neem = espece === 'neem';
    const cles = neem
      ? [[0.26, 0], [0.22, 0.15], [0.19, 0.6], [0.18, 1.2], [0.17, 1.7], [0.15, 2.0], [0.12, 2.15]]
      : [[1.15, 0], [1.02, 0.18], [0.92, 0.55], [0.86, 1.1], [0.84, 1.7], [0.78, 2.3], [0.68, 2.75], [0.55, 3.05], [0.42, 3.25], [0.3, 3.35]];
    const courbe = new THREE.SplineCurve(cles.map(([x, y]) => new THREE.Vector2(x, y)));
    const tronc = new THREE.LatheGeometry(courbe.getPoints(40), 56);
    const p = tronc.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const a = Math.atan2(z, x);
      const contrefort = neem ? 0 : Math.pow(Math.max(0, Math.cos(5 * a + 0.7)), 6) * 0.22 * (1 - lisse(0, 0.9, y));
      const sillons = Math.sin(a * 11 + fbm3(Math.cos(a), y * 0.5, Math.sin(a), 2) * 6) * 0.025;
      const f = 1 + fbm3(Math.cos(a) * 1.6 + graine, y * 0.7, Math.sin(a) * 1.6, 4) * (neem ? 0.12 : 0.22) + contrefort + (neem ? 0 : sillons);
      p.setXYZ(i, x * f, y, z * f);
    }
    tronc.computeVertexNormals();
    // Branches : récursives, tortueuses, de plus en plus fines.
    const branches = [];
    const bouts = [];
    const haut = new THREE.Vector3(0, 1, 0);
    const branche = (o, d, l, rayon, niveau) => {
      const pts = [o.clone()];
      const q = o.clone();
      const dir = d.clone();
      for (let k = 0; k < 4; k++) {
        dir.add(new THREE.Vector3((r() - 0.5) * 0.5, (r() - 0.3) * 0.3, (r() - 0.5) * 0.5)).normalize();
        q.add(dir.clone().multiplyScalar(l / 4));
        pts.push(q.clone());
      }
      const lat = new THREE.Vector3().crossVectors(dir, haut);
      if (lat.lengthSq() < 1e-4) lat.set(1, 0, 0);
      branches.push(corps({ points: pts, rayons: (t) => [rayon * (1 - 0.62 * t), rayon * (1 - 0.62 * t)], radial: niveau === 0 ? 12 : 8, segments: 12, haut: lat.normalize().toArray() }));
      if (niveau < 2) {
        const n = 2 + Math.floor(r() * 2);
        for (let k = 0; k < n; k++) {
          const t = 0.45 + r() * 0.5;
          const i0 = Math.min(pts.length - 1, Math.round(t * (pts.length - 1)));
          const nd = dir.clone().add(new THREE.Vector3((r() - 0.5) * 1.6, 0.35 + r() * 0.5, (r() - 0.5) * 1.6)).normalize();
          branche(pts[i0], nd, l * (0.55 + r() * 0.15), rayon * 0.5, niveau + 1);
        }
      } else bouts.push({ p: q.clone(), d: dir.clone() });
    };
    const principales = neem ? 5 : 7;
    for (let k = 0; k < principales; k++) {
      const a = (k / principales) * Math.PI * 2 + r() * 0.5;
      const o = neem ? new THREE.Vector3(Math.cos(a) * 0.06, 1.9 + r() * 0.25, Math.sin(a) * 0.06) : new THREE.Vector3(Math.cos(a) * 0.25, 3.0 + r() * 0.3, Math.sin(a) * 0.25);
      const d = new THREE.Vector3(Math.cos(a) * 0.9, (neem ? 0.75 : 0.45) + r() * 0.3, Math.sin(a) * 0.9).normalize();
      branche(o, d, neem ? 1.5 + r() * 0.5 : 2.1 + r() * 0.8, neem ? 0.09 : 0.2 + r() * 0.06, 0);
    }
    const bois = mergeGeometries(branches);
    branches.forEach((g) => g.dispose());
    // Feuillage : feuilles palmées groupées au bout des rameaux.
    const parBout = Math.round((qualite === 'haute' ? 44 : 22) * densite * (espece === 'neem' ? 2.2 : 1));
    const feuilles = [];
    for (const b of bouts)
      for (let k = 0; k < parBout; k++) {
        const etal = espece === 'neem' ? 1.5 : 0.95;
        const c = b.p.clone().add(b.d.clone().multiplyScalar(0.12)).add(new THREE.Vector3((r() - 0.5) * etal, (r() - 0.35) * etal * 0.65, (r() - 0.5) * etal));
        const rot = new THREE.Euler(-0.9 + r() * 0.9, r() * Math.PI * 2, (r() - 0.5) * 0.6);
        const ech = 0.8 + r() * 0.5;
        const teinte = neem ? new THREE.Color().setHSL(0.24 + r() * 0.05, 0.5 + r() * 0.2, 0.2 + r() * 0.1) : new THREE.Color().setHSL(0.21 + r() * 0.07, 0.45 + r() * 0.2, 0.26 + r() * 0.12);
        feuilles.push({ c, rot, ech, teinte });
      }
    // Fruits : « pain de singe » pendu au bout d'un long pédoncule.
    const lesFruits = (neem ? [] : bouts)
      .filter((_, i) => i % Math.max(1, Math.floor(bouts.length / fruits)) === 0)
      .slice(0, fruits)
      .map((b) => {
        const o = b.p.clone().add(new THREE.Vector3(0, -0.1, 0));
        const l = 0.35 + r() * 0.25;
        const tige = corps({ points: [o, o.clone().add(new THREE.Vector3(0.02, -l * 0.5, 0.01)), o.clone().add(new THREE.Vector3(0, -l, 0))], rayons: () => [0.008, 0.008], radial: 5, segments: 6, haut: [1, 0, 0] });
        const bas = o.clone().add(new THREE.Vector3(0, -l, 0));
        const fruit = corps({ points: [bas, bas.clone().add(new THREE.Vector3(0.01, -0.12, 0)), bas.clone().add(new THREE.Vector3(0.0, -0.26, 0.01))], rayons: (t) => [0.065 * Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.06)) + 0.004, 0.06 * Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.06)) + 0.004], radial: 14, segments: 14, haut: [1, 0, 0] });
        return { tige, fruit };
      });
    return { tronc, bois, feuilles, lesFruits };
  }, [graine, qualite, densite, fruits, espece]);
  const mats = useMemo(() => {
    const t = espece === 'neem' ? repeter(ecorce('brune'), 1, 2) : repeter(ecorce('baobab'), 4, 2.5);
    const tb = espece === 'neem' ? repeter(ecorce('brune'), 0.5, 2) : repeter(ecorce('baobab'), 1, 3);
    return {
      tronc: new THREE.MeshStandardMaterial({ ...t, roughness: 0.82, normalScale: new THREE.Vector2(1.2, 1.2) }),
      bois: new THREE.MeshStandardMaterial({ ...tb, roughness: 0.85 }),
      feuille: materiauFeuillage(0.035),
      tige: new THREE.MeshStandardMaterial({ color: '#6d6450', roughness: 0.9 }),
      fruit: new THREE.MeshPhysicalMaterial({ color: '#8e9473', roughness: 0.95, sheen: 1, sheenColor: new THREE.Color('#d9dcc6'), sheenRoughness: 0.6 }),
    };
  }, [espece]);
  const geoFeuille = useMemo(() => (espece === 'neem' ? feuillesPennees(0.5, qualite === 'basse') : feuillePalmee(0.22, qualite === 'basse')), [espece, qualite]);
  const inst = useRef();
  const remplir = (m) => {
    if (!m || m.userData.rempli === data.feuilles.length) return;
    const mat = new THREE.Matrix4();
    data.feuilles.forEach((f, i) => {
      mat.compose(f.c, new THREE.Quaternion().setFromEuler(f.rot), new THREE.Vector3(f.ech, f.ech, f.ech));
      m.setMatrixAt(i, mat);
      m.setColorAt(i, f.teinte);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.userData.rempli = data.feuilles.length;
    m.computeBoundingSphere();
  };
  return (
    <group {...props}>
      <mesh geometry={data.tronc} material={mats.tronc} castShadow receiveShadow />
      <mesh geometry={data.bois} material={mats.bois} castShadow receiveShadow />
      <instancedMesh
        key={data.feuilles.length}
        ref={(m) => {
          inst.current = m;
          remplir(m);
        }}
        args={[geoFeuille, mats.feuille, data.feuilles.length]}
        castShadow
        receiveShadow
      />
      {data.lesFruits.map((f, i) => (
        <group key={i}>
          <mesh geometry={f.tige} material={mats.tige} />
          <mesh geometry={f.fruit} material={mats.fruit} castShadow />
        </group>
      ))}
    </group>
  );
}

// ——— Herbe ———————————————————————————————————————————————————————————————————————————————

const SECHE = ['#a7a052', '#c4b26a', '#b99d58', '#8e9142', '#d2c084'];
const VERTE = ['#5f8a2e', '#78a03a', '#4f7a28', '#8aa848', '#6c8f35'];

/** Herbe au vent. `zone(r)` -> [x, z] ; `teintes` : 'seche', 'verte' ou liste de couleurs. */
export function Herbes({ zone, nombre = 600, hauteur = [0.12, 0.35], teintes = 'seche', graine = 1, force = 0.05, sol, largeur = 0.016 }) {
  const { qualite } = useAmbiance();
  const n = qualite === 'haute' ? nombre : Math.round(nombre * 0.5);
  const geo = useMemo(() => herbes({ nombre: n, zone, hauteur, largeur, teintes: teintes === 'seche' ? SECHE : teintes === 'verte' ? VERTE : teintes, graine, sol }), [n, zone, hauteur, largeur, teintes, graine, sol]);
  const mat = useMemo(() => avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.88 }), force, 'herbe'), [force]);
  return <mesh geometry={geo} material={mat} receiveShadow />;
}

/** Zone de tirage : touffes autour de centres (pour des herbes groupées naturellement). */
export function zoneTouffes(centres, rayon = 0.18) {
  return (r) => {
    const c = centres[Math.floor(r() * centres.length)];
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * rayon * (c[2] ?? 1);
    return [c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d];
  };
}

// ——— Champignons ———————————————————————————————————————————————————————————————————————

function geoChapeau(rayon, hauteur) {
  const prof = [
    [0.001, hauteur],
    [rayon * 0.35, hauteur * 0.97],
    [rayon * 0.7, hauteur * 0.78],
    [rayon * 0.95, hauteur * 0.42],
    [rayon, hauteur * 0.18],
    [rayon * 0.9, hauteur * 0.1],
    [rayon * 0.5, hauteur * 0.16],
    [rayon * 0.2, hauteur * 0.2],
    [0.001, hauteur * 0.22],
  ];
  const g = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), 36);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const dessus = new THREE.Color('#8b5530');
  const bord = new THREE.Color('#d3a679');
  const dessous = new THREE.Color('#e5d2b5');
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / hauteur;
    const rr = Math.hypot(p.getX(i), p.getZ(i)) / rayon;
    const sous = i % prof.length >= 5;
    c.copy(sous ? dessous : dessus.clone().lerp(bord, lisse(0.3, 1, rr) * (1 - y * 0.5)));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** Petite touffe de champignons (3 à 4 pieds). */
export function Champignons({ nombre = 4, graine = 6, ...props }) {
  const data = useMemo(() => {
    const r = alea(graine);
    return Array.from({ length: nombre }, (_, k) => {
      const t = 0.7 + r() * 0.6;
      const h = 0.07 * t;
      const pied = new THREE.LatheGeometry(
        [[0.011, 0], [0.012, 0.004], [0.0085, 0.02], [0.0078, h * 0.7], [0.0095, h]].map(([x, y]) => new THREE.Vector2(x * t, y)),
        16,
      );
      return { pied, chapeau: geoChapeau(0.042 * t, 0.032 * t), h, x: (r() - 0.5) * 0.09 + k * 0.025, z: (r() - 0.5) * 0.09, inclin: (r() - 0.5) * 0.3 };
    });
  }, [nombre, graine]);
  const mats = useMemo(
    () => ({
      pied: new THREE.MeshStandardMaterial({ color: '#efe5d1', roughness: 0.75 }),
      chapeau: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }),
    }),
    [],
  );
  return (
    <group {...props}>
      {data.map((c, i) => (
        <group key={i} position={[c.x, 0, c.z]} rotation={[c.inclin, 0, c.inclin * 0.6]}>
          <mesh geometry={c.pied} material={mats.pied} castShadow />
          <mesh geometry={c.chapeau} material={mats.chapeau} position={[0, c.h - 0.004, 0]} castShadow />
        </group>
      ))}
    </group>
  );
}

// ——— Nénuphars ——————————————————————————————————————————————————————————————————————————

function Fleur({ couleur = '#f6eef2', coeur = '#f2c230' }) {
  const geo = useMemo(() => feuille({ longueur: 0.075, largeur: 0.026, forme: 'lanceolee', courbure: -0.12, pli: 0.3, segL: 6, segW: 4 }), []);
  const mats = useMemo(
    () => ({
      petale: new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.45, sheen: 0.6, side: THREE.DoubleSide }),
      sepale: new THREE.MeshStandardMaterial({ color: '#5d7f3a', roughness: 0.5, side: THREE.DoubleSide }),
      coeur: new THREE.MeshStandardMaterial({ color: coeur, roughness: 0.6, emissive: '#5a3c00', emissiveIntensity: 0.15 }),
    }),
    [couleur, coeur],
  );
  return (
    <group>
      {Array.from({ length: 4 }, (_, k) => (
        <mesh key={`s${k}`} geometry={geo} material={mats.sepale} rotation={[-0.15, (k / 4) * Math.PI * 2 + 0.4, 0]} />
      ))}
      {Array.from({ length: 10 }, (_, k) => (
        <mesh key={`a${k}`} geometry={geo} material={mats.petale} rotation={[-0.75, (k / 10) * Math.PI * 2, 0]} position={[0, 0.006, 0]} />
      ))}
      {Array.from({ length: 8 }, (_, k) => (
        <mesh key={`b${k}`} geometry={geo} material={mats.petale} rotation={[-1.05, (k / 8) * Math.PI * 2 + 0.2, 0]} position={[0, 0.01, 0]} scale={0.8} />
      ))}
      <mesh material={mats.coeur} position={[0, 0.018, 0]}>
        <cylinderGeometry args={[0.012, 0.009, 0.012, 16]} />
      </mesh>
    </group>
  );
}

/** Feuilles flottantes de nénuphar (et une fleur) qui se balancent doucement sur l'eau. */
export function Nenuphars({ feuilles = [[0, 0, 0.2, 0]], fleur = [0.05, 0.02], ...props }) {
  const { anime } = useAmbiance();
  const geos = useMemo(() => feuilles.map(([, , r]) => feuilleRonde({ rayon: r, echancrure: 0.35, bombe: 0.04, segR: 5, segA: 40 })), [feuilles]);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#3f7a35', roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.3, side: THREE.DoubleSide }), []);
  const refs = useRef([]);
  useFrame(() => {
    if (!anime) return;
    const t = TEMPS.value;
    refs.current.forEach((o, i) => {
      if (!o) return;
      o.position.y = Math.sin(t * 1.3 + i) * 0.004;
      o.rotation.z = Math.sin(t * 0.9 + i * 2) * 0.03;
    });
  });
  return (
    <group {...props}>
      {feuilles.map(([x, z, , a], i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)}>
          <mesh geometry={geos[i]} material={mat} position={[x, 0, z]} rotation={[0, a, 0]} receiveShadow castShadow />
        </group>
      ))}
      {fleur && (
        <group position={[fleur[0], 0.004, fleur[1]]} ref={(el) => (refs.current[feuilles.length] = el)}>
          <Fleur />
        </group>
      )}
    </group>
  );
}

/** Neem (Azadirachta indica), l'arbre d'ombrage des cours d'école au Sénégal. */
export function Neem(props) {
  return <Baobab espece="neem" fruits={0} {...props} />;
}

'use client';
// Êtres vivants et décor de la savane sénégalaise (bibliothèque SVT) : souris, poule de village,
// vipère heurtante qui rampe, épervier shikra perché, champ de mil en chandelles, termitière
// cathédrale, bois mort, arbre sec. Corps modelés d'une seule pièce, dimensions réelles en mètres,
// tête vers +x, posés sur y = 0. Tout est animé (sauf si l'élève demande moins de mouvement).
import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, avecVent, onduler, useAmbiance } from './Ambiance';
import { alea, fbm3, lisse } from './bruit';
import { bosseler, corps, degrade, feuille, profil, revolution } from './geometrie';
import { ecailles, ecorce, pelage, plumage, repeter, sol } from './textures';
import { mergeSimple, tube } from './faune';

const oeil = (r, couleur = '#0b0b0b') => (
  <>
    <sphereGeometry args={[r, 14, 10]} />
    <meshPhysicalMaterial color={couleur} roughness={0.05} clearcoat={1} />
  </>
);

/** Applique dans l'ordre des rotations puis une translation à une géométrie (sur place). */
function orienter(geo, etapes, position = [0, 0, 0]) {
  for (const [axe, a] of etapes) geo[`rotate${axe}`](a);
  geo.translate(...position);
  return geo;
}

/** Couleur par sommet uniforme (pour fusionner avec des pièces colorées). */
function teinter(geo, couleur) {
  const c = new THREE.Color(couleur);
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

/** Ellipsoïde (sphère étirée), avec normales. */
function ellipsoide(rx, ry, rz, position, w = 14, h = 10) {
  const g = new THREE.SphereGeometry(1, w, h);
  g.scale(rx, ry, rz);
  g.translate(...position);
  return g;
}

// ——— Souris ——————————————————————————————————————————————————————————————————————————————

/** Souris des champs (≈ 8 cm sans la queue) : pelage brun, ventre clair, oreilles roses. */
export function Souris(props) {
  const geos = useMemo(() => {
    const couleur = degrade([[0, '#b98f86'], [0.07, '#7e6a58'], [0.25, '#76624f'], [0.6, '#6f5b48'], [1, '#655240']], { ventre: '#e8dfcf', ventreForce: 0.75 });
    const c = corps({
      points: [[0.05, 0.016, 0], [0.042, 0.019, 0], [0.03, 0.023, 0], [0.015, 0.025, 0], [-0.005, 0.026, 0], [-0.025, 0.023, 0], [-0.038, 0.016, 0]],
      rayons: profil([[0, 0.0015, 0.0015], [0.1, 0.006, 0.0058], [0.22, 0.0095, 0.009], [0.3, 0.0102, 0.0102], [0.45, 0.0135, 0.0132], [0.72, 0.0165, 0.0152], [0.9, 0.012, 0.011], [1, 0.003, 0.003]]),
      segments: 48,
      radial: 20,
      couleur,
      forme: (a) => (Math.sin(a) < 0 ? 0.86 : 1),
    });
    const pattes = [];
    for (const s of [1, -1]) {
      pattes.push(tube([[0.024, 0.014, 0.008 * s], [0.027, 0.006, 0.01 * s], [0.031, 0.001, 0.011 * s]], 0.0026, 0.0014, 6, 5));
      pattes.push(tube([[-0.02, 0.016, 0.011 * s], [-0.012, 0.006, 0.013 * s], [-0.006, 0.001, 0.013 * s], [0.004, 0.0008, 0.013 * s]], 0.0034, 0.0014, 6, 6));
    }
    const oreilles = [1, -1].map((s) => orienter(ellipsoide(0.0068, 0.0074, 0.0018, [0, 0, 0]), [['X', 0.25 * s], ['Y', 0.35 * s]], [0.029, 0.031, 0.0072 * s]));
    const queue = tube([[-0.036, 0.013, 0], [-0.055, 0.007, 0.004], [-0.075, 0.004, 0.012], [-0.095, 0.003, 0.006], [-0.115, 0.003, -0.008]], 0.0022, 0.0007, 7, 24);
    const mous = [];
    for (const s of [1, -1])
      for (let k = 0; k < 4; k++) {
        const a = -0.25 + k * 0.18;
        mous.push(0.046, 0.0175, 0.0028 * s, 0.046 + Math.cos(a) * 0.02, 0.0175 + Math.sin(a) * 0.008, (0.0028 + 0.016) * s);
      }
    const moustaches = new THREE.BufferGeometry();
    moustaches.setAttribute('position', new THREE.Float32BufferAttribute(mous, 3));
    return { c, pattes: mergeSimple(pattes), oreilles: mergeSimple(oreilles), queue, moustaches };
  }, []);
  const mats = useMemo(() => {
    const p = repeter(pelage(), 8, 4);
    const queue = new THREE.MeshStandardMaterial({ color: '#a98d80', roughness: 0.6, ...repeter(ecailles(10), 1, 10), normalScale: new THREE.Vector2(0.3, 0.3) });
    onduler(queue, { debut: -0.045, fin: -0.115, amplitude: 0.008, frequence: 60, vitesse: 5 });
    return {
      corps: new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: p.normalMap, roughnessMap: p.roughnessMap, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.92 }),
      patte: new THREE.MeshStandardMaterial({ color: '#c9a49a', roughness: 0.6 }),
      oreille: new THREE.MeshStandardMaterial({ color: '#c08f86', roughness: 0.55, side: THREE.DoubleSide }),
      queue,
      moustache: new THREE.LineBasicMaterial({ color: '#d9d2c4', transparent: true, opacity: 0.8 }),
    };
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geos.c} material={mats.corps} castShadow receiveShadow />
      <mesh geometry={geos.pattes} material={mats.patte} />
      <mesh geometry={geos.oreilles} material={mats.oreille} castShadow />
      <mesh geometry={geos.queue} material={mats.queue} castShadow />
      <lineSegments geometry={geos.moustaches} material={mats.moustache} />
      {[1, -1].map((s) => (
        <mesh key={s} position={[0.0385, 0.0235, 0.0058 * s]}>
          {oeil(0.0023)}
        </mesh>
      ))}
      <mesh position={[0.0505, 0.0168, 0]}>
        <sphereGeometry args={[0.0017, 10, 8]} />
        <meshStandardMaterial color="#d48a86" roughness={0.4} />
      </mesh>
    </group>
  );
}

// ——— Poule de village ————————————————————————————————————————————————————————————————————

/**
 * Poule de race locale (≈ 40 cm) : plumage roux, camail doré, queue sombre, crête et barbillons
 * rouges. `anim` (objet modifié par le parent) : { picore: 0..1, pas: phase des pattes }.
 */
export function Poule({ anim = null, ...props }) {
  const { anime } = useAmbiance();
  const cou = useRef();
  const patteG = useRef();
  const patteD = useRef();
  const geos = useMemo(() => {
    const roux = new THREE.Color('#8c4a20');
    const sombre = new THREE.Color('#4a2312');
    const dore = new THREE.Color('#b8762e');
    const c = corps({
      points: [[-0.15, 0.27, 0], [-0.1, 0.235, 0], [-0.03, 0.215, 0], [0.04, 0.215, 0], [0.09, 0.245, 0], [0.112, 0.285, 0]],
      rayons: profil([[0, 0.03, 0.03], [0.2, 0.078, 0.072], [0.45, 0.1, 0.095], [0.72, 0.094, 0.09], [0.9, 0.062, 0.062], [1, 0.04, 0.04]]),
      segments: 50,
      radial: 26,
      couleur: (t, a) => {
        const s = Math.sin(a);
        const col = roux.clone().lerp(sombre, lisse(0.25, 0.0, t) * 0.8);
        col.lerp(dore, lisse(0.75, 1, t) * lisse(0.2, 0.9, s) * 0.6);
        col.lerp(sombre, lisse(-0.2, -0.9, s) * 0.35);
        return [col.r, col.g, col.b];
      },
    });
    const ailes = [];
    for (const s of [1, -1])
      ailes.push(
        corps({
          points: [[0.065, 0.262, 0.07 * s], [0.02, 0.25, 0.086 * s], [-0.04, 0.24, 0.084 * s], [-0.09, 0.248, 0.07 * s]],
          rayons: profil([[0, 0.008, 0.03], [0.3, 0.012, 0.046], [0.75, 0.01, 0.036], [1, 0.003, 0.01]]),
          segments: 24,
          radial: 14,
          couleur: degrade([[0, '#7d3d18'], [0.6, '#6a3216'], [0.85, '#3c1f10'], [1, '#2a170c']]),
        }),
      );
    const plume = (L, W) => feuille({ longueur: L, largeur: W, forme: 'lame', courbure: -0.1, pli: 0.2, segL: 8, segW: 3 });
    const queue = [];
    // Queue en éventail : deux rangs de plumes qui se recouvrent.
    for (const [rang, L, W] of [[0, 0.15, 0.05], [1, 0.11, 0.045]])
      for (let k = 0; k < 9; k++) {
        const z = (k - 4) * 0.0075;
        queue.push(orienter(plume(L + (4 - Math.abs(k - 4)) * 0.01, W), [['Z', Math.PI / 2], ['Y', -Math.PI / 2 + (k - 4) * 0.07], ['Z', -1.0 - rang * 0.25 + Math.abs(k - 4) * 0.05]], [-0.135 + rang * 0.012, 0.27 - rang * 0.01, z]));
      }
    const patte = tube([[0.0, 0.16, 0.0], [0.004, 0.08, 0.0], [0.008, 0.012, 0.0]], 0.0085, 0.0058, 8, 8);
    const doigts = mergeSimple(
      [[1, 0, 0.055], [0.85, 0.5, 0.045], [0.85, -0.5, 0.045], [-1, 0, 0.025]].map(([dx, dz, l]) => tube([[0.008, 0.01, 0], [0.008 + dx * l * 0.5, 0.004, dz * l * 0.5], [0.008 + dx * l, 0.002, dz * l]], 0.0038, 0.002, 6, 5)),
    );
    // Cou et tête (pivot à la base du cou).
    const tete = corps({
      points: [[0.0, 0.0, 0], [0.022, 0.05, 0], [0.034, 0.09, 0], [0.045, 0.115, 0], [0.066, 0.12, 0]],
      rayons: profil([[0, 0.046, 0.046], [0.4, 0.031, 0.033], [0.7, 0.025, 0.027], [0.86, 0.023, 0.025], [1, 0.007, 0.007]]),
      segments: 30,
      radial: 20,
      couleur: degrade([[0, '#a35e27'], [0.5, '#b0692b'], [0.8, '#8e4423'], [1, '#86401f']]),
      haut: [-1, 0.3, 0],
    });
    const crete = mergeSimple(
      [0, 1, 2, 3, 4].map((k) => ellipsoide(0.0075 - Math.abs(k - 2) * 0.0008, 0.011 + (2 - Math.abs(k - 2)) * 0.0025, 0.0025, [0.032 + k * 0.009, 0.14 + Math.sin((k / 4) * Math.PI) * 0.006, 0])),
    );
    const barbillons = mergeSimple([1, -1].map((s) => ellipsoide(0.006, 0.011, 0.0026, [0.07, 0.096, 0.005 * s])));
    const bec = new THREE.ConeGeometry(0.0075, 0.026, 14);
    bec.rotateZ(-Math.PI / 2 - 0.25);
    bec.translate(0.078, 0.116, 0);
    return { c, ailes: mergeSimple(ailes), queue: mergeSimple(queue), patte, doigts, tete, crete, barbillons, bec };
  }, []);
  const mats = useMemo(() => {
    const p = repeter(plumage(), 5, 5);
    const plumes = { normalMap: p.normalMap, normalScale: new THREE.Vector2(0.45, 0.45) };
    return {
      corps: new THREE.MeshStandardMaterial({ vertexColors: true, ...plumes, roughness: 0.85 }),
      aile: new THREE.MeshStandardMaterial({ vertexColors: true, ...plumes, roughness: 0.8 }),
      queue: new THREE.MeshStandardMaterial({ color: '#2a1c10', ...repeter(plumage(), 1, 3), roughness: 0.5, metalness: 0.12, side: THREE.DoubleSide }),
      patte: new THREE.MeshStandardMaterial({ color: '#b9a35e', ...repeter(ecailles(12), 1, 4), roughness: 0.55 }),
      tete: new THREE.MeshStandardMaterial({ vertexColors: true, ...plumes, roughness: 0.85 }),
      crete: new THREE.MeshPhysicalMaterial({ color: '#c8231b', roughness: 0.45, clearcoat: 0.3 }),
      bec: new THREE.MeshStandardMaterial({ color: '#d9b45a', roughness: 0.4 }),
    };
  }, []);
  useFrame(() => {
    if (!cou.current) return;
    const a = anim ?? { picore: 0, pas: 0 };
    if (!anime) {
      cou.current.rotation.z = 0;
      return;
    }
    // Picorer : la tête plonge vers le sol par petits coups.
    const coup = a.picore > 0 ? Math.max(0, Math.sin(TEMPS.value * 9 + (a.phase ?? 0))) ** 2 : 0;
    cou.current.rotation.z = -(0.55 + coup * 0.75) * a.picore + Math.sin(TEMPS.value * 2.1 + (a.phase ?? 0)) * 0.05 * (1 - a.picore);
    const p = Math.sin(a.pas ?? 0) * 0.35;
    if (patteG.current) patteG.current.rotation.z = p;
    if (patteD.current) patteD.current.rotation.z = -p;
  });
  return (
    <group {...props}>
      <mesh geometry={geos.c} material={mats.corps} castShadow receiveShadow />
      <mesh geometry={geos.ailes} material={mats.aile} castShadow />
      <mesh geometry={geos.queue} material={mats.queue} castShadow />
      {[1, -1].map((s) => (
        <group key={s} ref={s > 0 ? patteG : patteD} position={[0.0, 0.16, 0.042 * s]}>
          <group position={[0, -0.16, 0]}>
            <mesh geometry={geos.patte} material={mats.patte} castShadow />
            <mesh geometry={geos.doigts} material={mats.patte} />
          </group>
        </group>
      ))}
      <group ref={cou} position={[0.1, 0.27, 0]}>
        <mesh geometry={geos.tete} material={mats.tete} castShadow />
        <mesh geometry={geos.crete} material={mats.crete} castShadow />
        <mesh geometry={geos.barbillons} material={mats.crete} />
        <mesh geometry={geos.bec} material={mats.bec} />
        {[1, -1].map((s) => (
          <mesh key={s} position={[0.058, 0.123, 0.0185 * s]}>
            {oeil(0.0048, '#b4741a')}
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ——— Serpent ————————————————————————————————————————————————————————————————————————————

/** Chemin sinueux fermé autour d'un centre (pour faire ramper un serpent). */
export function cheminSinueux({ rx = 0.7, rz = 0.45, ondes = 9, amplitude = 0.06, points = 90, phase = 0 } = {}) {
  const pts = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2 + phase;
    const x = Math.cos(a) * rx;
    const z = Math.sin(a) * rz;
    const nx = Math.cos(a) / rx;
    const nz = Math.sin(a) / rz;
    const l = Math.hypot(nx, nz);
    const o = Math.sin(a * ondes) * amplitude;
    pts.push(new THREE.Vector3(x + (nx / l) * o, 0, z + (nz / l) * o));
  }
  return new THREE.CatmullRomCurve3(pts, true, 'centripetal');
}

/**
 * Vipère heurtante (≈ 1 m) qui rampe le long d'un chemin : le corps suit exactement la trace de
 * la tête (comme un vrai serpent), dos sable à chevrons bruns, ventre clair.
 */
export function Serpent({ chemin, longueur = 0.95, rayon = 0.03, vitesse = 0.09, depart = 0, ...props }) {
  const { anime } = useAmbiance();
  const N = 56;
  const R = 12;
  const yeux = useRef();
  const data = useMemo(() => {
    const L = chemin.getLength();
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array((N + 1) * (R + 1) * 3);
    const uv = new Float32Array((N + 1) * (R + 1) * 2);
    const col = new Float32Array((N + 1) * (R + 1) * 3);
    const sable = new THREE.Color('#b69462');
    const brun = new THREE.Color('#4a3219');
    const clair = new THREE.Color('#e2cc98');
    const ventre = new THREE.Color('#e9dfc2');
    const c = new THREE.Color();
    const rayons = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      // Tête triangulaire, cou fin, corps épais, queue courte et pointue.
      const r = t < 0.04 ? 0.75 + t * 6 : t < 0.07 ? 0.98 - (t - 0.04) * 8 : t < 0.12 ? 0.74 + (t - 0.07) * 4 : t < 0.8 ? 0.94 + Math.sin(((t - 0.12) / 0.68) * Math.PI) * 0.12 : 0.94 * Math.pow(1 - (t - 0.8) / 0.2, 0.8) + 0.04;
      const large = t < 0.07 ? 1.35 : 1.15;
      rayons.push([r * rayon * large, r * rayon * 0.78]);
      for (let j = 0; j <= R; j++) {
        const a = (j / R) * Math.PI * 2;
        const s = Math.sin(a);
        const lat = Math.cos(a);
        // Chevrons : bandes en V tous les 6 cm, bordées de clair.
        const u = (t * longueur) / 0.06 - Math.abs(lat) * 0.7;
        const f = u - Math.floor(u);
        const chevron = t > 0.08 && t < 0.97 ? lisse(0.14, 0.22, f) * lisse(0.7, 0.6, f) : 0;
        const bord = t > 0.08 && t < 0.97 ? Math.max(lisse(0.1, 0.18, f) * lisse(0.28, 0.2, f), lisse(0.52, 0.6, f) * lisse(0.7, 0.62, f)) : 0;
        c.copy(sable).lerp(clair, bord * 0.9).lerp(brun, chevron * lisse(-0.5, 0.1, s) * 0.95);
        if (t < 0.07) c.copy(sable).lerp(brun, lisse(0.3, 0.8, s) * 0.5);
        c.lerp(ventre, lisse(-0.2, -0.75, s));
        col.set([c.r, c.g, c.b], (i * (R + 1) + j) * 3);
        uv.set([j / R, t * 10], (i * (R + 1) + j) * 2);
      }
    }
    const idx = [];
    for (let i = 0; i < N; i++)
      for (let j = 0; j < R; j++) {
        const a = i * (R + 1) + j;
        const b = a + R + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(idx);
    return { geo, L, rayons };
  }, [chemin, longueur, rayon]);
  const mat = useMemo(() => {
    const t = repeter(ecailles(14), 3, 3);
    return new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: t.normalMap, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.48 });
  }, []);
  const tmp = useMemo(() => ({ P: new THREE.Vector3(), T: new THREE.Vector3(), B: new THREE.Vector3(), Nn: new THREE.Vector3(), H: new THREE.Vector3(0, 1, 0) }), []);
  const poser = (sTete) => {
    const { P, T, B, Nn, H } = tmp;
    const pos = data.geo.attributes.position.array;
    for (let i = 0; i <= N; i++) {
      let s = (sTete - (i / N) * longueur) % data.L;
      if (s < 0) s += data.L;
      const u = s / data.L;
      chemin.getPointAt(u, P);
      chemin.getTangentAt(u, T);
      T.negate();
      B.crossVectors(T, H).normalize();
      Nn.crossVectors(B, T).normalize();
      const [rx, ry] = data.rayons[i];
      // La tête se soulève un peu.
      const y0 = ry * 0.6 + (i < 4 ? (4 - i) * 0.003 : 0);
      for (let j = 0; j <= R; j++) {
        const a = (j / R) * Math.PI * 2;
        const cx = Math.cos(a) * rx;
        const cy = Math.sin(a) * ry * (Math.sin(a) < 0 ? 0.55 : 1);
        const k = (i * (R + 1) + j) * 3;
        pos[k] = P.x + B.x * cx + Nn.x * cy;
        pos[k + 1] = y0 + P.y + B.y * cx + Nn.y * cy;
        pos[k + 2] = P.z + B.z * cx + Nn.z * cy;
      }
      if (i === 1 && yeux.current) {
        yeux.current.position.set(P.x, y0 + ry * 0.55, P.z);
        yeux.current.rotation.y = Math.atan2(-T.z, T.x);
      }
    }
    data.geo.attributes.position.needsUpdate = true;
    data.geo.computeVertexNormals();
    data.geo.computeBoundingSphere();
  };
  useLayoutEffect(() => poser(depart * data.L + longueur), []); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(() => {
    if (anime) poser(depart * data.L + longueur + TEMPS.value * vitesse);
  });
  return (
    <group {...props}>
      <mesh geometry={data.geo} material={mat} castShadow receiveShadow frustumCulled={false} />
      <group ref={yeux}>
        {[1, -1].map((s) => (
          <mesh key={s} position={[-0.004, 0, rayon * 0.95 * s]}>
            {oeil(rayon * 0.18, '#2a1c0c')}
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ——— Épervier ———————————————————————————————————————————————————————————————————————————

/** Épervier shikra perché (≈ 30 cm) : dos gris, poitrine barrée de roux, œil rouge orangé, bec crochu, pattes jaunes. */
export function Epervier(props) {
  const { anime } = useAmbiance();
  const tete = useRef();
  const queueRef = useRef();
  const geos = useMemo(() => {
    const gris = new THREE.Color('#6d757f');
    const creme = new THREE.Color('#f0e6d6');
    const roux = new THREE.Color('#b8693a');
    const c = corps({
      points: [[-0.032, 0.05, 0], [-0.012, 0.095, 0], [0.008, 0.14, 0], [0.016, 0.18, 0], [0.02, 0.215, 0]],
      rayons: profil([[0, 0.022, 0.024], [0.3, 0.042, 0.046], [0.62, 0.043, 0.047], [0.86, 0.031, 0.032], [1, 0.022, 0.022]]),
      segments: 40,
      radial: 24,
      haut: [1, 0, 0],
      couleur: (t, a) => {
        const s = Math.sin(a);
        // Devant (s > 0) : crème barré de roux ; dos : gris.
        const barre = lisse(0.45, 0.6, Math.sin(t * 70)) * lisse(0.95, 0.2, t);
        const col = creme.clone().lerp(roux, barre * 0.85);
        col.lerp(gris, lisse(0.15, -0.35, s));
        return [col.r, col.g, col.b];
      },
    });
    const teteGeo = ellipsoide(0.024, 0.024, 0.022, [0, 0, 0], 20, 16);
    const bec = corps({ points: [[0.018, 0.002, 0], [0.028, 0.0, 0], [0.034, -0.006, 0], [0.035, -0.013, 0]], rayons: profil([[0, 0.0075, 0.008], [0.5, 0.005, 0.0055], [1, 0.0008, 0.0008]]), segments: 12, radial: 10 });
    const ailes = [1, -1].map((s) =>
      corps({
        points: [[0.012, 0.19, 0.036 * s], [-0.012, 0.14, 0.044 * s], [-0.036, 0.08, 0.04 * s], [-0.055, 0.03, 0.03 * s]],
        rayons: profil([[0, 0.01, 0.026], [0.35, 0.014, 0.034], [0.8, 0.01, 0.024], [1, 0.003, 0.01]]),
        segments: 22,
        radial: 12,
        haut: [1, 0, 0],
        couleur: degrade([[0, '#6a727c'], [0.65, '#5d646e'], [0.85, '#3a3e45'], [1, '#2b2e33']]),
      }),
    );
    const queue = corps({
      points: [[0.0, 0.0, 0], [-0.012, -0.05, 0], [-0.022, -0.1, 0], [-0.03, -0.135, 0]],
      rayons: profil([[0, 0.016, 0.008], [0.5, 0.024, 0.006], [1, 0.026, 0.004]]),
      segments: 20,
      radial: 12,
      haut: [1, 0, 0],
      couleur: (t) => {
        const b = lisse(0.4, 0.55, Math.sin(t * 26)) * 0.65;
        const col = new THREE.Color('#7a828c').lerp(new THREE.Color('#33373d'), b);
        return [col.r, col.g, col.b];
      },
    });
    const pattes = [];
    for (const s of [1, -1]) {
      pattes.push(tube([[0.0, 0.055, 0.016 * s], [0.004, 0.028, 0.017 * s], [0.008, 0.004, 0.017 * s]], 0.0042, 0.0032, 6, 6));
      for (const a of [0.0, 0.5, -0.5, Math.PI])
        pattes.push(tube([[0.008, 0.004, 0.017 * s], [0.008 + Math.cos(a) * 0.014, 0.002, (0.017 + Math.sin(a) * 0.008) * s], [0.008 + Math.cos(a) * 0.02, -0.008, (0.017 + Math.sin(a) * 0.012) * s]], 0.0022, 0.0012, 5, 5));
    }
    return { c, teteGeo, bec, ailes: mergeSimple(ailes), queue, pattes: mergeSimple(pattes) };
  }, []);
  const mats = useMemo(() => {
    const p = repeter(plumage(), 4, 6);
    const plumes = { normalMap: p.normalMap, normalScale: new THREE.Vector2(0.4, 0.4) };
    return {
      corps: new THREE.MeshStandardMaterial({ vertexColors: true, ...plumes, roughness: 0.85 }),
      tete: new THREE.MeshStandardMaterial({ color: '#68707a', ...plumes, roughness: 0.8 }),
      bec: new THREE.MeshPhysicalMaterial({ color: '#25272b', roughness: 0.25, clearcoat: 0.6 }),
      patte: new THREE.MeshStandardMaterial({ color: '#e2b83a', roughness: 0.5 }),
    };
  }, []);
  useFrame(() => {
    if (!anime || !tete.current) return;
    const t = TEMPS.value;
    // L'épervier guette : la tête pivote par à-coups, la queue balance.
    const cran = Math.floor(t / 1.7);
    const cible = Math.sin(cran * 2.3) * 0.9;
    tete.current.rotation.y += (cible - tete.current.rotation.y) * 0.15;
    if (queueRef.current) queueRef.current.rotation.z = Math.sin(t * 1.1) * 0.06;
  });
  return (
    <group {...props}>
      <mesh geometry={geos.c} material={mats.corps} castShadow />
      <mesh geometry={geos.ailes} material={mats.corps} castShadow />
      <group ref={queueRef} position={[-0.03, 0.055, 0]}>
        <mesh geometry={geos.queue} material={mats.corps} castShadow />
      </group>
      <mesh geometry={geos.pattes} material={mats.patte} />
      <group ref={tete} position={[0.024, 0.235, 0]}>
        <mesh geometry={geos.teteGeo} material={mats.tete} castShadow />
        <mesh geometry={geos.bec} material={mats.bec} />
        <mesh position={[0.019, 0.004, 0]}>
          <sphereGeometry args={[0.0078, 12, 8]} />
          <meshStandardMaterial color="#e3c13d" roughness={0.5} />
        </mesh>
        {[1, -1].map((s) => (
          <mesh key={s} position={[0.013, 0.006, 0.0165 * s]}>
            {oeil(0.0062, '#c8451a')}
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ——— Mil ————————————————————————————————————————————————————————————————————————————————

/** Un pied de mil (plusieurs talles, longues feuilles retombantes, chandelles) ; deux géométries. */
function piedDeMil(graine) {
  const r = alea(graine);
  const tiges = [];
  const feuilles = [];
  const chandelles = [];
  const talles = 3 + Math.floor(r() * 2);
  const vert = new THREE.Color('#7f9441');
  const sec = new THREE.Color('#c8b06a');
  for (let k = 0; k < talles; k++) {
    const a = (k / talles) * Math.PI * 2 + r();
    const h = 1.45 + r() * 0.55;
    const pied = [Math.cos(a) * 0.035, 0, Math.sin(a) * 0.035];
    const haut = [pied[0] * 2.5 + (r() - 0.5) * 0.12, h, pied[2] * 2.5 + (r() - 0.5) * 0.12];
    const milieu = [(pied[0] + haut[0]) / 2 + (r() - 0.5) * 0.04, h * 0.5, (pied[2] + haut[2]) / 2];
    tiges.push(teinter(tube([pied, milieu, haut], 0.011, 0.006, 6, 10), '#9aa24f'));
    // Feuilles alternes, longues, qui retombent.
    for (let f = 0; f < 5; f++) {
      const y = 0.2 + f * (h * 0.16);
      const g = feuille({ longueur: 0.5 + r() * 0.25, largeur: 0.045, forme: 'lame', courbure: 0.45 + r() * 0.2, pli: 0.25, segL: 10, segW: 2 });
      const p = g.attributes.position;
      const col = new Float32Array(p.count * 3);
      const c = new THREE.Color();
      for (let i = 0; i < p.count; i++) {
        c.copy(vert).lerp(sec, lisse(0.35, 0.75, p.getZ(i) / 0.7) * 0.85);
        col.set([c.r, c.g, c.b], i * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.rotateX(-0.9 + r() * 0.2);
      g.rotateY(f * Math.PI + a + (r() - 0.5) * 0.6);
      const t = y / h;
      g.translate(pied[0] + (haut[0] - pied[0]) * t, y, pied[2] + (haut[2] - pied[2]) * t);
      feuilles.push(g);
    }
    // Chandelle : épi cylindrique couvert de grains.
    const L = 0.25 + r() * 0.12;
    const ch = corps({
      points: [haut, [haut[0] + (r() - 0.5) * 0.02, h + L * 0.5, haut[2]], [haut[0] + (r() - 0.5) * 0.05, h + L, haut[2] + (r() - 0.5) * 0.03]],
      rayons: profil([[0, 0.012, 0.012], [0.12, 0.022, 0.022], [0.8, 0.021, 0.021], [1, 0.006, 0.006]]),
      segments: 16,
      radial: 12,
      haut: [1, 0, 0],
    });
    teinter(ch, r() < 0.5 ? '#b89c64' : '#a58a58');
    chandelles.push(ch);
  }
  const vegetatif = mergeSimple([...tiges, ...feuilles]);
  const epis = mergeSimple(chandelles);
  // Souplesse pour le vent : 0 au pied, 1 en haut.
  for (const g of [vegetatif, epis]) {
    const p = g.attributes.position;
    const s = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) s[i] = Math.min(1, Math.max(0, p.getY(i) / 2.1));
    g.setAttribute('aSouple', new THREE.BufferAttribute(s, 1));
  }
  return { vegetatif, epis };
}

/**
 * Champ de mil : `places` = liste [x, z] (déjà mélangée), `nombre` = pieds visibles (les premiers
 * de la liste). `recolte` : il ne reste que les chaumes coupés.
 */
export function ChampMil({ places, nombre, recolte = false, echelle = 1 }) {
  const { qualite } = useAmbiance();
  const variantes = useMemo(() => [11, 23, 37].map(piedDeMil), []);
  const mats = useMemo(() => {
    const t = repeter(ecailles(18), 2, 10);
    return {
      feuille: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), 0.06, 'mil'),
      epi: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: t.normalMap, normalScale: new THREE.Vector2(1.2, 1.2), roughness: 0.85 }), 0.06, 'mil-epi'),
      chaume: new THREE.MeshStandardMaterial({ color: '#c9b37a', roughness: 0.9 }),
    };
  }, []);
  const refs = useRef([]);
  const refsEpi = useRef([]);
  const chaumes = useRef();
  const max = places.length;
  const n = Math.max(0, Math.min(max, Math.round(nombre)));
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const parVariante = [0, 0, 0];
    places.forEach(([x, z], i) => {
      const v = i % 3;
      const k = Math.floor(i / 3);
      e.set(0, (i * 2.399) % (Math.PI * 2), 0);
      q.setFromEuler(e);
      const s = (0.9 + ((i * 0.37) % 0.25)) * echelle;
      m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s, s));
      refs.current[v]?.setMatrixAt(k, m);
      refsEpi.current[v]?.setMatrixAt(k, m);
      if (i < n) parVariante[v]++;
      chaumes.current?.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, 0.07, z), q, new THREE.Vector3(1, 1, 1)));
    });
    for (let v = 0; v < 3; v++) {
      for (const ref of [refs.current[v], refsEpi.current[v]]) {
        if (!ref) continue;
        ref.count = parVariante[v];
        ref.instanceMatrix.needsUpdate = true;
        ref.computeBoundingSphere();
      }
    }
    if (chaumes.current) {
      chaumes.current.count = max;
      chaumes.current.instanceMatrix.needsUpdate = true;
    }
  }, [places, n, max, recolte, qualite, echelle]);
  const parVariante = Math.ceil(max / 3);
  if (recolte)
    return (
      <instancedMesh ref={chaumes} args={[null, null, max]} material={mats.chaume} castShadow receiveShadow>
        <cylinderGeometry args={[0.012, 0.016, 0.14, 6]} />
      </instancedMesh>
    );
  return (
    <group>
      {variantes.map((v, i) => (
        <group key={i}>
          <instancedMesh ref={(el) => (refs.current[i] = el)} args={[v.vegetatif, mats.feuille, parVariante]} castShadow receiveShadow frustumCulled={false} />
          <instancedMesh ref={(el) => (refsEpi.current[i] = el)} args={[v.epis, mats.epi, parVariante]} castShadow frustumCulled={false} />
        </group>
      ))}
    </group>
  );
}

/** Bottes de chandelles de mil récoltées (posées au bord du champ). */
export function BottesMil(props) {
  const geo = useMemo(() => {
    const r = alea(5);
    const ch = [];
    for (let k = 0; k < 14; k++) {
      const z = (r() - 0.5) * 0.12;
      const y = 0.03 + r() * 0.06;
      const g = corps({ points: [[-0.18, y, z], [0, y + 0.01, z + (r() - 0.5) * 0.02], [0.2, y, z]], rayons: profil([[0, 0.006, 0.006], [0.35, 0.006, 0.006], [0.4, 0.02, 0.02], [0.95, 0.02, 0.02], [1, 0.006, 0.006]]), segments: 16, radial: 10 });
      ch.push(teinter(g, r() < 0.5 ? '#b89c64' : '#a58a58'));
    }
    return mergeSimple(ch);
  }, []);
  const mat = useMemo(() => {
    const t = repeter(ecailles(18), 2, 6);
    return new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: t.normalMap, roughness: 0.85 });
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} material={mat} castShadow receiveShadow />
      <mesh position={[-0.05, 0.065, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.075, 0.006, 6, 20]} />
        <meshStandardMaterial color="#8a6a3e" roughness={0.9} />
      </mesh>
    </group>
  );
}

// ——— Termitière, bois mort, litière ————————————————————————————————————————————————————————

/** Termitière cathédrale en latérite (≈ 1,5 m), avec ses cheminées. */
export function Termitiere({ hauteur = 1.5, ...props }) {
  const geo = useMemo(() => {
    const parts = [];
    const cone = (r0, h, x, z, graine) => {
      const g = revolution(
        [[r0, 0], [r0 * 0.92, h * 0.1], [r0 * 0.7, h * 0.35], [r0 * 0.48, h * 0.62], [r0 * 0.28, h * 0.85], [r0 * 0.12, h * 0.97], [0.001, h]],
        28,
      );
      const p = g.attributes.position;
      // Côtes verticales et bosses irrégulières.
      for (let i = 0; i < p.count; i++) {
        const X = p.getX(i);
        const Y = p.getY(i);
        const Z = p.getZ(i);
        const a = Math.atan2(Z, X);
        const k = 1 + Math.sin(a * 7 + Y * 3) * 0.06 + fbm3(X * 4 + graine, Y * 3, Z * 4, 3) * 0.22;
        p.setXYZ(i, X * k + x, Y, Z * k + z);
      }
      g.computeVertexNormals();
      return g;
    };
    parts.push(cone(0.6, hauteur, 0, 0, 1));
    parts.push(cone(0.28, hauteur * 0.72, 0.32, 0.12, 2));
    parts.push(cone(0.22, hauteur * 0.55, -0.3, 0.2, 3));
    parts.push(cone(0.18, hauteur * 0.45, 0.05, -0.36, 4));
    const g = mergeSimple(parts);
    return bosseler(g, 0.025, 6, 3);
  }, [hauteur]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('laterite'), 1.5, 1.5), color: '#e0a07a', roughness: 0.95 }), []);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow {...props} />;
}

/** Tronc mort couché, écorce grise qui se détache, bouts cassés clairs. */
export function BoisMort({ longueur = 1.1, rayon = 0.11, ...props }) {
  const geos = useMemo(() => {
    const t = corps({
      points: [[-longueur / 2, rayon * 0.85, 0], [-longueur / 6, rayon * 0.9, 0.03], [longueur / 6, rayon * 0.82, -0.02], [longueur / 2, rayon * 0.7, 0.01]],
      rayons: profil([[0, rayon, rayon], [0.5, rayon * 0.88, rayon * 0.88], [1, rayon * 0.72, rayon * 0.72]]),
      segments: 30,
      radial: 20,
      haut: [0, 0, 1],
    });
    bosseler(t, 0.01, 9, 2);
    const branche = tube([[0.15, rayon * 1.4, 0.02], [0.24, rayon * 2.1, 0.09], [0.33, rayon * 2.4, 0.16]], 0.025, 0.012, 8, 8);
    return { t, branche };
  }, [longueur, rayon]);
  const mats = useMemo(() => {
    const e = repeter(ecorce('brune'), 3, 2);
    return {
      ecorce: new THREE.MeshStandardMaterial({ ...e, color: '#f4ebe0', roughness: 0.95 }),
      bout: new THREE.MeshStandardMaterial({ color: '#c9ad82', roughness: 0.9 }),
    };
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geos.t} material={mats.ecorce} castShadow receiveShadow />
      <mesh geometry={geos.branche} material={mats.ecorce} castShadow />
      <mesh position={[-longueur / 2 - 0.002, rayon * 0.85, 0]} rotation={[0, -Math.PI / 2, 0]} material={mats.bout}>
        <circleGeometry args={[rayon * 0.98, 20]} />
      </mesh>
    </group>
  );
}

/** Feuilles mortes éparses (litière) dans un disque. */
export function Litiere({ rayon = 0.8, nombre = 90, graine = 4, ...props }) {
  const geo = useMemo(() => {
    const r = alea(graine);
    const fs = [];
    const teintes = ['#8a6234', '#a77b45', '#6e4a28', '#b98f56', '#5c3f22'];
    for (let k = 0; k < nombre; k++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * rayon;
      const g = feuille({ longueur: 0.05 + r() * 0.04, largeur: 0.025 + r() * 0.02, forme: 'ovale', courbure: -0.05, pli: 0.3, segL: 4, segW: 2 });
      g.rotateY(r() * Math.PI * 2);
      g.rotateX((r() - 0.5) * 0.3);
      g.translate(Math.cos(a) * d, 0.004 + r() * 0.006, Math.sin(a) * d);
      fs.push(teinter(g, teintes[Math.floor(r() * teintes.length)]));
    }
    return mergeSimple(fs);
  }, [rayon, nombre, graine]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }), []);
  return <mesh geometry={geo} material={mat} receiveShadow {...props} />;
}

/**
 * Arbre sec (acacia mort) : tronc tortueux et quelques branches nues. `perchoir` : point où se
 * pose l'oiseau (bout de la branche horizontale), en coordonnées locales.
 */
export const PERCHOIR_ARBRE_SEC = [0.78, 2.12, 0.08];
export function ArbreSec(props) {
  const geo = useMemo(() => {
    const parts = [];
    parts.push(corps({ points: [[0, -0.05, 0], [0.05, 0.6, 0.02], [0.02, 1.2, -0.03], [0.12, 1.75, 0.02]], rayons: profil([[0, 0.13, 0.13], [0.15, 0.09, 0.09], [1, 0.05, 0.05]]), segments: 24, radial: 14, haut: [1, 0, 0] }));
    parts.push(tube([[0.1, 1.6, 0.0], [0.35, 1.95, 0.04], [0.6, 2.08, 0.07], [0.9, 2.1, 0.09]], 0.04, 0.012, 10, 14));
    parts.push(tube([[0.1, 1.7, 0.0], [0.0, 2.1, -0.1], [-0.15, 2.45, -0.2], [-0.3, 2.6, -0.22]], 0.035, 0.01, 10, 12));
    parts.push(tube([[0.05, 1.3, 0.0], [-0.25, 1.5, 0.1], [-0.55, 1.62, 0.15]], 0.03, 0.009, 8, 10));
    parts.push(tube([[0.12, 1.75, 0.02], [0.2, 2.2, 0.0], [0.25, 2.55, 0.05]], 0.03, 0.008, 8, 10));
    parts.push(tube([[0.5, 2.05, 0.06], [0.58, 2.25, 0.12], [0.62, 2.38, 0.14]], 0.012, 0.004, 6, 6));
    parts.push(tube([[-0.1, 2.3, -0.15], [-0.05, 2.55, -0.32], [0.0, 2.7, -0.38]], 0.014, 0.004, 6, 6));
    return bosseler(mergeSimple(parts), 0.006, 12, 5);
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(ecorce('brune'), 2, 3), color: '#a99c8c', roughness: 0.95 }), []);
  return (
    <group {...props}>
      <mesh geometry={geo} material={mat} castShadow receiveShadow />
    </group>
  );
}

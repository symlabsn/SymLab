'use client';
// Quartier d'habitation sénégalais (bibliothèque SVT) : maisons à toit de tôle qui s'ouvrent,
// lits et moustiquaires, cour (natte, foyer, canari, bassines), latrines, lave-mains, puits, poste
// de santé, eaux stagnantes que l'on vide. Chaque petit objet est fondu en un seul maillage coloré
// pour rester léger sur téléphone. Mètres ; façade vers +z.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TEMPS, useAmbiance } from './Ambiance';
import { alea } from './bruit';
import { revolution } from './geometrie';
import { Larve } from './moustiques';
import { Eau } from './objets';
import { NOM_GITE, TYPES_GITE } from './noms-gites';
import { crinting, enduit, repeter, sol, tole } from './textures';

// ——— Maillages fondus ————————————————————————————————————————————————————————————————————————

const boite = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cyl = (r1, r2, h, n = 18, ouvert = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, ouvert);
const boule = (r, n = 14) => new THREE.SphereGeometry(r, n, Math.ceil(n * 0.7));
/** Fond des pièces [géométrie, couleur, position, rotation, échelle] en un maillage à couleurs de sommets. */
export function fondre(pieces) {
  const l = pieces.map(([g0, couleur, p = [0, 0, 0], r = [0, 0, 0], e = 1]) => {
    const g = g0.index ? g0.toNonIndexed() : g0.clone();
    g0.dispose();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), typeof e === 'number' ? new THREE.Vector3(e, e, e) : new THREE.Vector3(...e)));
    const c = new THREE.Color(couleur);
    const col = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < col.length; i += 3) col.set([c.r, c.g, c.b], i);
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  });
  const g = mergeGeometries(l, false);
  l.forEach((x) => x.dispose());
  return g;
}
const cache = new Map();
/** Garde un objet (géométrie, matériau) construit une seule fois. */
const unique = (cle, faire) => {
  if (!cache.has(cle)) cache.set(cle, faire());
  return cache.get(cle);
};
const matObjet = () => unique('mat-objet', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }));
const matBrillant = () => unique('mat-brillant', () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.35, clearcoatRoughness: 0.3, side: THREE.DoubleSide }));
function Fondu({ cle, pieces, brillant = false, ombre = true, ...props }) {
  const geo = unique(cle, () => fondre(pieces()));
  return <mesh geometry={geo} material={brillant ? matBrillant() : matObjet()} castShadow={ombre} receiveShadow {...props} />;
}

/** Valeur qui rejoint sa cible en douceur, appliquée par `appliquer(v)`. */
function useDoux(cible, appliquer, vitesse = 5) {
  const v = useRef(cible);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const f = useRef(appliquer);
  f.current = appliquer;
  useLayoutEffect(() => {
    if (!anime) v.current = cible;
    f.current(v.current);
    invalidate();
  }, [cible, anime, invalidate]);
  useFrame((_, dt) => {
    if (Math.abs(v.current - cible) < 0.0005) return;
    v.current += (cible - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * vitesse));
    if (Math.abs(v.current - cible) < 0.0005) v.current = cible;
    f.current(v.current);
  });
}

// ——— Maison ——————————————————————————————————————————————————————————————————————————————————

export const MAISON = { l: 3.2, p: 2.6, h: 2.35, arriere: 2.02 };
const E = 0.13;
const COULEURS_MURS = ['#ead2a4', '#dcb98a', '#e7ddc8', '#cfd8c3', '#e3b79a', '#c9d6dd'];
const BLEUS = ['#2f6f9f', '#2f7d5b', '#8a4b2a', '#3c5b9a'];

/** Mur plein percé d'ouvertures, extrudé ; soubassement plus sombre dans les couleurs de sommets. */
function mur(contour, trous = []) {
  const f = new THREE.Shape(contour.map(([x, y]) => new THREE.Vector2(x, y)));
  trous.forEach(([x0, y0, x1, y1]) => f.holes.push(new THREE.Path([new THREE.Vector2(x0, y0), new THREE.Vector2(x0, y1), new THREE.Vector2(x1, y1), new THREE.Vector2(x1, y0)])));
  return new THREE.ExtrudeGeometry(f, { depth: E, bevelEnabled: false });
}
function teinterSoubassement(g, h = 0.48) {
  const p = g.attributes.position;
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) c.set(p.getY(i) < 0.02 ? [0.62, 0.5, 0.42] : p.getY(i) < h + 0.01 ? [0.8, 0.7, 0.6] : [1, 1, 1], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}
const geosMaison = () =>
  unique('maison', () => {
    const { l, p, h, arriere } = MAISON;
    const x = l / 2;
    const avant = mur([[-x, 0], [x, 0], [x, h], [-x, h]], [[-0.55, 0.02, 0.27, 1.85], [0.72, 0.95, 1.32, 1.6]]);
    const fond = mur([[-x, 0], [x, 0], [x, arriere], [-x, arriere]]);
    fond.translate(0, 0, -p / 2);
    // Pignons : contour en (z, y), tourné vers x.
    const pignon = (s) => {
      const g = mur([[-p / 2 + E, 0], [p / 2 - E, 0], [p / 2 - E, h - 0.03], [-p / 2 + E, arriere]], [[-0.35, 1.0, 0.25, 1.55]]);
      g.rotateY(-Math.PI / 2);
      g.translate(s > 0 ? x : -x + E, 0, 0);
      return g;
    };
    const murs = teinterSoubassement(mergeGeometries([fond, pignon(1), pignon(-1)], false));
    teinterSoubassement(avant);
    // Toit de tôle ondulée, articulé sur le mur du fond.
    const L = l + 0.5;
    const pente = Math.atan2(h - arriere, p);
    const P = Math.hypot(p, h - arriere) + 0.6;
    const toit = new THREE.PlaneGeometry(L, P, 76, 1);
    const q = toit.attributes.position;
    for (let i = 0; i < q.count; i++) q.setZ(i, Math.sin(q.getX(i) * 42) * 0.018);
    toit.computeVertexNormals();
    toit.rotateX(-Math.PI / 2);
    toit.translate(0, 0.03, P / 2 - 0.25);
    toit.rotateX(-pente);
    return { murs, avant, toit };
  });

const texTulle = () =>
  unique('tulle', () => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = 'rgba(255,255,255,0.32)';
    x.fillRect(0, 0, 128, 128);
    x.strokeStyle = 'rgba(255,255,255,0.95)';
    x.lineWidth = 2.4;
    for (let i = 0; i <= 128; i += 16) {
      x.beginPath();
      x.moveTo(i, 0);
      x.lineTo(i, 128);
      x.moveTo(0, i);
      x.lineTo(128, i);
      x.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  });

/** Moustiquaire suspendue par un anneau, qui tombe en plis jusqu'au sol autour du couchage. */
export function Moustiquaire({ l = 1.5, p = 2, h = 2, couleur = '#dcebf5', posee = true, ...props }) {
  const ref = useRef();
  const { geo, mat } = useMemo(() => {
    const n = 96;
    const m = 14;
    const pos = [];
    const uv = [];
    const idx = [];
    for (let j = 0; j <= m; j++) {
      const v = j / m;
      // Étroite en haut, elle s'élargit vite puis tombe droit.
      const k = 0.14 + 0.86 * Math.pow(Math.min(1, v * 1.7), 0.75);
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        // Rectangle arrondi.
        const r = 1 / Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(Math.abs(s), 5), 0.2);
        const pli = 1 + Math.sin(a * 22) * 0.022 * v;
        pos.push((c * r * k * pli * l) / 2, h * (1 - v), (s * r * k * pli * p) / 2);
        uv.push(((i / n) * 2 * (l + p)) / 0.24, (v * h) / 0.24);
      }
    }
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) {
        const a = j * (n + 1) + i;
        idx.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return { geo: g, mat: new THREE.MeshStandardMaterial({ map: texTulle(), color: couleur, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.9, opacity: 0.62 }) };
  }, [l, p, h, couleur]);
  // Elle se déroule quand on l'installe, se replie sous le toit quand on l'enlève.
  useDoux(posee ? 1 : 0, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.02;
    ref.current.scale.set(0.4 + 0.6 * v, Math.max(0.05, v), 0.4 + 0.6 * v);
    ref.current.position.y = h * (1 - Math.max(0.05, v));
  });
  return (
    <group {...props}>
      <group ref={ref}>
        <mesh geometry={geo} material={mat} renderOrder={3} />
        <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[Math.min(l, p) * 0.08, 0.012, 6, 20]} />
          <meshStandardMaterial color="#f5f8fa" />
        </mesh>
      </group>
    </group>
  );
}

/** Places de couchage dans la maison : [x, y, z, rotation]. Deux adultes au lit, enfants au matelas. */
export const COUCHAGES = [
  [0.62, 0.45, -0.05, -Math.PI / 2],
  [1.15, 0.45, -0.05, -Math.PI / 2],
  [-1.18, 0.17, -0.18, -Math.PI / 2],
  [-0.72, 0.17, -0.18, -Math.PI / 2],
  [-0.95, 0.17, -0.18, -Math.PI / 2],
];
const interieur = () => [
  [boite(2.92, 0.04, 2.32), '#a89c8c', [0, 0.02, 0]],
  // Lit de bois, matelas, drap, oreillers.
  [boite(1.22, 0.1, 1.95), '#7d5230', [0.87, 0.25, -0.12]],
  ...[[0.31, -1.04], [1.43, -1.04], [0.31, 0.8], [1.43, 0.8]].map(([x, z]) => [boite(0.07, z < 0 ? 0.75 : 0.42, 0.07), '#6b4426', [x, z < 0 ? 0.375 : 0.21, z]]),
  [boite(1.18, 0.32, 0.04), '#7d5230', [0.87, 0.58, -1.05]],
  [boite(1.16, 0.13, 1.86), '#e9e2d4', [0.87, 0.365, -0.12]],
  [boite(1.18, 0.02, 1.15), '#3f7ca6', [0.87, 0.438, 0.24]],
  [boite(0.42, 0.08, 0.26), '#f6f2ea', [0.61, 0.46, -0.86]],
  [boite(0.42, 0.08, 0.26), '#f6f2ea', [1.12, 0.46, -0.86]],
  // Matelas des enfants posé sur une natte.
  [boite(1.12, 0.015, 1.9), '#c9a860', [-0.92, 0.047, -0.15]],
  [boite(1.02, 0.12, 1.75), '#d9c4b4', [-0.92, 0.11, -0.18]],
  [boite(1.04, 0.02, 1.0), '#c1553d', [-0.92, 0.172, 0.16]],
  [boite(0.7, 0.06, 0.22), '#f3ede2', [-0.92, 0.19, -0.92]],
  // Malle, seau.
  [boite(0.36, 0.28, 0.5), '#355a86', [0.04, 0.18, -0.85]],
];

/**
 * Maison d'une famille. `ouverte` : le toit se lève et la façade s'abaisse pour montrer les lits ;
 * `nuit` : fenêtre éclairée ; `filets` : moustiquaires installées ; `children` : dormeurs.
 */
export function Maison({ n = 0, ouverte = false, nuit = false, filets = false, children = null, ...props }) {
  const geos = geosMaison();
  const c = n % COULEURS_MURS.length;
  const mats = useMemo(
    () => ({
      mur: unique(`mur-${c}`, () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#f4eee2'), 0.45), color: COULEURS_MURS[c], vertexColors: true, roughness: 0.92 })),
      toit: unique('mat-toit', () => new THREE.MeshStandardMaterial({ ...repeter(tole(), 3.2, 1), metalness: 0.55, roughness: 0.5, side: THREE.DoubleSide })),
    }),
    [c],
  );
  const toit = useRef();
  const face = useRef();
  const dedans = useRef();
  useDoux(
    ouverte ? 1 : 0,
    (v) => {
      if (!toit.current) return;
      toit.current.rotation.x = -v * 1.75;
      face.current.scale.y = 1 - v * 0.74;
      dedans.current.visible = v > 0.01;
    },
    4,
  );
  const bleu = BLEUS[n % BLEUS.length];
  return (
    <group {...props}>
      <mesh geometry={geos.murs} material={mats.mur} castShadow receiveShadow />
      <group ref={face} position={[0, 0, MAISON.p / 2 - E]}>
        <mesh geometry={geos.avant} material={mats.mur} castShadow receiveShadow />
        {/* Porte entrouverte, volets. */}
        <Fondu
          cle={`menuiserie-${n % BLEUS.length}`}
          pieces={() => [
            [boite(0.8, 1.8, 0.035), bleu, [-0.24, 0.93, 0.42], [0, -1.25, 0]],
            [boite(0.62, 0.05, 0.05), '#e8e0cf', [-0.24, 1.37, 0.43], [0, -1.25, 0]],
            [boite(0.31, 0.66, 0.03), bleu, [0.6, 1.275, 0.15]],
            [boite(0.31, 0.66, 0.03), bleu, [1.45, 1.275, 0.15]],
            [boite(0.7, 0.05, 0.18), '#d8c7a8', [1.02, 0.92, 0.1]],
            [boite(1.05, 0.1, 0.4), '#b9a88e', [-0.14, 0.05, 0.3]],
          ]}
        />
        {nuit && (
          <mesh position={[1.02, 1.275, 0.05]}>
            <planeGeometry args={[0.6, 0.65]} />
            <meshBasicMaterial color="#ffcf7a" toneMapped={false} />
          </mesh>
        )}
      </group>
      {!ouverte && (
        <mesh position={[-0.14, 0.93, MAISON.p / 2 - E - 0.03]}>
          <planeGeometry args={[0.84, 1.86]} />
          <meshBasicMaterial color={nuit ? '#b87a34' : '#1d1813'} />
        </mesh>
      )}
      <group ref={toit} position={[0, MAISON.arriere + 0.02, -MAISON.p / 2]}>
        <mesh geometry={geos.toit} material={mats.toit} castShadow receiveShadow />
        <Fondu cle="pierres-toit" pieces={() => [[boule(0.11, 7), '#8b6a55', [-1.1, 0.24, 1.3], [0, 0, 0], [1.2, 0.7, 1]], [boule(0.1, 7), '#7d6050', [0.9, 0.36, 2.2], [0, 1, 0], [1, 0.7, 1.3]]]} />
      </group>
      <group ref={dedans}>
        {ouverte && (
          <>
            <Fondu cle="interieur" pieces={interieur} />
            <Moustiquaire position={[0.87, 0.06, -0.12]} l={1.34} p={2.06} h={1.95} posee={filets} />
            <Moustiquaire position={[-0.92, 0.04, -0.16]} l={1.18} p={1.98} h={1.95} couleur="#dff0e6" posee={filets} />
            {nuit && <pointLight position={[0, 1.7, 0.3]} intensity={16} distance={5} color="#ffd394" />}
            {children}
          </>
        )}
      </group>
    </group>
  );
}

/** Moustiquaire imprégnée qui sèche à l'ombre sur une corde, devant la maison. */
export function FiletQuiSeche(props) {
  const mat = unique('filet-seche', () => new THREE.MeshStandardMaterial({ map: texTulle(), color: '#cfe5f3', transparent: true, opacity: 0.8, side: THREE.DoubleSide, roughness: 0.9 }));
  const geo = unique('geo-filet-seche', () => {
    const g = new THREE.PlaneGeometry(1.1, 0.85, 30, 8);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i), p.getY(i) - 0.425 - Math.cos(p.getX(i) * 2.6) * 0.03, Math.sin(p.getX(i) * 17) * 0.035 * (0.6 - p.getY(i)));
    const u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 5, u.getY(i) * 4);
    g.computeVertexNormals();
    return g;
  });
  return (
    <group {...props}>
      <Fondu cle="corde-linge" pieces={() => [[cyl(0.022, 0.026, 1.5, 7), '#7c6650', [-0.68, 0.75, 0]], [cyl(0.022, 0.026, 1.5, 7), '#7c6650', [0.68, 0.75, 0]], [cyl(0.005, 0.005, 1.36, 5), '#e6ded0', [0, 1.44, 0], [0, 0, Math.PI / 2]]]} />
      <mesh geometry={geo} material={mat} position={[0, 1.43, 0]} castShadow />
    </group>
  );
}

// ——— Cour et hygiène —————————————————————————————————————————————————————————————————————————

/** Natte de la cour, tressée. */
export function Natte({ l = 1.9, p = 1.15, ...props }) {
  const mat = unique('mat-natte', () => new THREE.MeshStandardMaterial({ ...repeter(crinting(), 1.6, 1.2), color: '#ffe9bd', roughness: 0.95 }));
  return (
    <group {...props}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} material={mat} receiveShadow>
        <planeGeometry args={[l, p]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} rotation={[-Math.PI / 2, 0, 0]} position={[(s * l) / 2 - s * 0.06, 0.014, 0]} receiveShadow>
          <planeGeometry args={[0.07, p]} />
          <meshStandardMaterial color="#a8362f" roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}

const canari = () => revolution([[0, 0.0], [0.12, 0.01], [0.21, 0.1], [0.24, 0.22], [0.2, 0.34], [0.12, 0.4], [0.11, 0.44], [0.15, 0.47], [0.13, 0.47], [0.09, 0.42]], 22);
/** Mobilier de cour : foyer à trois pierres et marmite, canari sur son pied, tabourets, mortier. */
export function Mobilier({ variante = 0, ...props }) {
  const s = variante % 2 ? -1 : 1;
  return (
    <group {...props}>
      <Fondu
        cle={`mobilier-${variante % 2}`}
        pieces={() => [
          ...[0, 2.1, 4.2].map((a) => [boule(0.09, 8), '#6d6058', [1.35 * s + Math.cos(a) * 0.19, 0.05, 0.95 + Math.sin(a) * 0.19]]),
          [revolution([[0, 0.12], [0.16, 0.13], [0.21, 0.22], [0.2, 0.33], [0.22, 0.35]], 20), '#2b2a2b', [1.35 * s, 0, 0.95]],
          [cyl(0.2, 0.2, 0.02, 20), '#6b665f', [1.35 * s, 0.35, 0.95]],
          [boule(0.025, 8), '#2b2a2b', [1.35 * s, 0.375, 0.95]],
          [cyl(0.02, 0.026, 0.5, 6), '#5a3c23', [1.52 * s, 0.05, 1.1], [1.35, 0, 0.7]],
          [cyl(0.02, 0.026, 0.5, 6), '#6a4a2c', [1.2 * s, 0.05, 1.12], [1.35, 0, -0.7]],
          [canari(), '#a4522f', [-1.42 * s, 0.2, 0.12]],
          [cyl(0.13, 0.17, 0.2, 14), '#8a7a66', [-1.42 * s, 0.1, 0.12]],
          [cyl(0.15, 0.15, 0.015, 18), '#cfd6da', [-1.42 * s, 0.68, 0.12]],
          // Tabourets de bois.
          ...[[0.75 * s, 1.35], [-0.1 * s, 0.35]].flatMap(([x, z]) => [
            [cyl(0.17, 0.17, 0.045, 16), '#8c5d34', [x, 0.4, z]],
            ...[0.5, 2.6, 4.7].map((a) => [cyl(0.018, 0.022, 0.4, 6), '#70481f', [x + Math.cos(a) * 0.11, 0.2, z + Math.sin(a) * 0.11], [Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12]]),
          ]),
          // Banc de planches contre le mur.
          [boite(1.15, 0.045, 0.28), '#9b7a55', [0.75 * s, 0.4, 0.28]],
          [boite(0.05, 0.4, 0.24), '#7c5c3c', [0.3 * s, 0.2, 0.28]],
          [boite(0.05, 0.4, 0.24), '#7c5c3c', [1.2 * s, 0.2, 0.28]],
        ]}
      />
    </group>
  );
}

/** Latrine : cabine enduite, porte, toit de tôle, tuyau d'aération. */
export function Latrine(props) {
  return (
    <Fondu
      cle="latrine"
      pieces={() => [
        [boite(1.1, 0.12, 1.15), '#b8ad9c', [0, 0.06, 0]],
        [boite(0.98, 1.85, 0.98), '#e6dcc6', [0, 1.02, -0.03]],
        [boite(1.0, 0.4, 1.0), '#8fb7c9', [0, 0.32, -0.03]],
        [boite(0.6, 1.6, 0.04), '#2f7a68', [0, 0.95, 0.475]],
        [boite(0.03, 0.12, 0.05), '#e4e8ea', [0.22, 0.95, 0.5]],
        [boite(1.2, 0.04, 1.35), '#aab2b6', [0, 2.02, 0.02], [0.1, 0, 0]],
        [cyl(0.05, 0.05, 2.3, 10), '#d8dcd9', [0.4, 1.25, -0.58]],
        [cyl(0.075, 0.075, 0.05, 10), '#8d9698', [0.4, 2.42, -0.58]],
      ]}
      {...props}
    />
  );
}

/** Lave-mains : seau à robinet sur trépied, savon, bassine qui recueille l'eau. */
export function LaveMains(props) {
  return (
    <group {...props}>
      <Fondu
        cle="lave-mains"
        brillant
        pieces={() => [
          ...[0.6, 2.7, 4.8].map((a) => [cyl(0.02, 0.024, 0.78, 6), '#7a5532', [Math.cos(a) * 0.17, 0.38, Math.sin(a) * 0.17], [Math.sin(a) * 0.14, 0, -Math.cos(a) * 0.14]]),
          [cyl(0.2, 0.2, 0.035, 18), '#8c623a', [0, 0.77, 0]],
          [cyl(0.17, 0.14, 0.34, 22), '#2d7fc0', [0, 0.96, 0]],
          [cyl(0.18, 0.18, 0.025, 22), '#f1f4f5', [0, 1.14, 0]],
          [cyl(0.014, 0.014, 0.09, 8), '#d5dadd', [0, 0.85, 0.18], [Math.PI / 2, 0, 0]],
          [cyl(0.011, 0.011, 0.05, 8), '#d5dadd', [0, 0.83, 0.22]],
          [boite(0.05, 0.015, 0.015), '#c13c30', [0, 0.875, 0.2]],
          [boite(0.08, 0.035, 0.05), '#f2d36b', [0.13, 0.805, 0.13], [0, 0.6, 0]],
          [revolution([[0, 0.02], [0.17, 0.02], [0.21, 0.13], [0.22, 0.13], [0.18, 0]], 22), '#d8592f', [0, 0, 0.24]],
        ]}
      />
    </group>
  );
}

/** Bassine d'eau potable où trempent des légumes. */
export function LegumesLaves(props) {
  return (
    <Fondu
      cle="legumes"
      brillant
      pieces={() => [
        [revolution([[0, 0.02], [0.24, 0.02], [0.32, 0.17], [0.34, 0.17], [0.26, 0]], 26), '#cfd8dc'],
        [cyl(0.29, 0.27, 0.01, 24), '#9cc4d4', [0, 0.115, 0]],
        ...[[0.1, 0.08], [0.02, 0.15], [0.17, -0.03]].map(([x, z]) => [boule(0.055, 12), '#d23a26', [x, 0.135, z]]),
        ...[[-0.12, 0.06], [-0.1, -0.1], [0.04, -0.13]].map(([x, z], i) => [boule(0.085, 9), ['#6fae3f', '#86bf4e', '#5c9a35'][i], [x, 0.14, z], [0, i, 0.3], [1, 0.62, 1]]),
        [new THREE.ConeGeometry(0.03, 0.2, 10), '#e67a22', [-0.02, 0.15, 0.02], [1.4, 0, 0.5]],
      ]}
      {...props}
    />
  );
}

/** Réserve d'eau traitée : bidon à robinet étiqueté, gobelet, flacon doseur. */
export function EauTraitee(props) {
  return (
    <Fondu
      cle="eau-traitee"
      brillant
      pieces={() => [
        [boite(0.6, 0.05, 0.34), '#8c623a', [0, 0.36, 0]],
        ...[[-0.26, -0.13], [0.26, -0.13], [-0.26, 0.13], [0.26, 0.13]].map(([x, z]) => [boite(0.04, 0.36, 0.04), '#70481f', [x, 0.18, z]]),
        [cyl(0.13, 0.13, 0.3, 22), '#bfe0ef', [-0.12, 0.54, 0]],
        [cyl(0.05, 0.12, 0.07, 18), '#bfe0ef', [-0.12, 0.72, 0]],
        [cyl(0.05, 0.05, 0.03, 14), '#2b69b5', [-0.12, 0.77, 0]],
        [cyl(0.132, 0.132, 0.11, 22), '#2b69b5', [-0.12, 0.54, 0]],
        [cyl(0.012, 0.012, 0.06, 8), '#e8ecee', [-0.12, 0.43, 0.15], [Math.PI / 2, 0, 0]],
        [cyl(0.035, 0.028, 0.09, 14), '#e9edf0', [0.1, 0.43, 0.06]],
        [cyl(0.03, 0.03, 0.12, 12), '#f7f7f2', [0.21, 0.445, -0.04]],
        [cyl(0.014, 0.018, 0.03, 10), '#d23a26', [0.21, 0.52, -0.04]],
      ]}
      {...props}
    />
  );
}

// ——— Lieux communs ————————————————————————————————————————————————————————————————————————————

/** Texture d'enseigne : fond, croix verte facultative, lignes de texte. */
function enseigne(lignes, { fond = '#f7f7f2', encre = '#1c5c3c', croix = false } = {}) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 200;
  const x = c.getContext('2d');
  x.fillStyle = fond;
  x.fillRect(0, 0, 1024, 200);
  x.strokeStyle = encre;
  x.lineWidth = 10;
  x.strokeRect(8, 8, 1008, 184);
  x.fillStyle = '#2f9e5b';
  if (croix) {
    x.fillRect(76, 40, 40, 120);
    x.fillRect(36, 80, 120, 40);
  }
  x.fillStyle = encre;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = `800 ${lignes.length > 1 ? 70 : 100}px Montserrat, Arial, sans-serif`;
  lignes.forEach((t, i) => x.fillText(t, croix ? 590 : 512, 104 + (i - (lignes.length - 1) / 2) * 80, croix ? 800 : 960));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Poste de santé : bâtiment clair à bande verte, enseigne, auvent, banc d'attente ; `ouvert` : soins rapides. */
export function PosteSante({ ouvert = false, ...props }) {
  const map = useMemo(() => enseigne(['POSTE DE SANTÉ'], { croix: true }), []);
  useEffect(() => () => map.dispose(), [map]);
  const mur = unique('mur-poste', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#f6f3ea'), 1.6, 1), roughness: 0.9 }));
  const porte = useRef();
  useDoux(ouvert ? 1 : 0, (v) => {
    if (porte.current) porte.current.rotation.y = -v * 1.9;
  });
  return (
    <group {...props}>
      <mesh position={[0, 1.35, 0]} material={mur} castShadow receiveShadow>
        <boxGeometry args={[4.4, 2.7, 2.6]} />
      </mesh>
      <Fondu
        cle="poste"
        pieces={() => [
          [boite(4.43, 0.7, 2.63), '#4f9b78', [0, 0.35, 0]],
          [boite(4.9, 0.09, 3.9), '#a9b2b5', [0, 2.78, 0.5], [0.05, 0, 0]],
          ...[-2.2, 2.2].map((x) => [cyl(0.05, 0.05, 2.7, 10), '#f1efe8', [x, 1.35, 2.2]]),
          [boite(4.6, 0.1, 1.1), '#c3baaa', [0, 0.05, 1.8]],
          [boite(1.0, 0.85, 0.05), '#3f86a8', [-1.4, 1.5, 1.31]],
          [boite(1.04, 0.05, 0.08), '#e9e6dc', [-1.4, 1.5, 1.33]],
          [boite(0.05, 0.85, 0.08), '#e9e6dc', [-1.4, 1.5, 1.33]],
          [boite(0.98, 2.05, 0.03), '#2b2f2d', [0.2, 1.1, 1.3]],
          [boite(1.4, 0.05, 0.34), '#8c623a', [1.45, 0.5, 1.6]],
          [boite(0.06, 0.45, 0.3), '#70481f', [0.88, 0.28, 1.6]],
          [boite(0.06, 0.45, 0.3), '#70481f', [2.02, 0.28, 1.6]],
        ]}
      />
      <group ref={porte} position={[-0.27, 1.1, 1.33]}>
        <mesh position={[0.47, 0, 0]} castShadow>
          <boxGeometry args={[0.94, 2.03, 0.04]} />
          <meshStandardMaterial color="#3a8a68" roughness={0.5} />
        </mesh>
      </group>
      <mesh position={[0, 2.98, 2.3]} rotation={[-0.05, 0, 0]} castShadow>
        <boxGeometry args={[3.1, 0.6, 0.04]} />
        <meshStandardMaterial map={map} roughness={0.7} />
      </mesh>
    </group>
  );
}

/** Puits à margelle, portique et poulie ; `souille` (0 à 1) : eau trouble ; `couvert` : couvercle. */
export function Puits({ souille = 0, couvert = false, ...props }) {
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.06, clearcoat: 1 }), []);
  useEffect(() => {
    mat.color.set('#2f6f86').lerp(new THREE.Color('#6f6a34'), Math.min(1, souille));
  }, [mat, souille]);
  const mur = unique('mur-puits', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#cfc5b2'), 3, 0.7), side: THREE.DoubleSide, roughness: 0.95 }));
  const geo = unique('margelle', () => revolution([[0.86, 0], [0.86, 0.72], [0.82, 0.78], [0.68, 0.78], [0.64, 0.72], [0.64, 0.02]], 40));
  return (
    <group {...props}>
      <mesh geometry={geo} material={mur} castShadow receiveShadow />
      <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mat}>
        <circleGeometry args={[0.66, 40]} />
      </mesh>
      <Fondu
        cle="portique"
        pieces={() => [
          [cyl(1.35, 1.4, 0.07, 40), '#b3a893', [0, 0.02, 0]],
          [cyl(0.05, 0.06, 2.2, 9), '#6f4a28', [-0.95, 1.1, 0]],
          [cyl(0.05, 0.06, 2.2, 9), '#6f4a28', [0.95, 1.1, 0]],
          [cyl(0.05, 0.05, 2.1, 9), '#7d5633', [0, 2.12, 0], [0, 0, Math.PI / 2]],
          [new THREE.TorusGeometry(0.12, 0.025, 8, 20), '#3c4146', [0, 1.95, 0], [0, Math.PI / 2, 0]],
          [cyl(0.009, 0.009, 1.0, 6), '#d8c9a0', [0, 1.4, 0.12]],
          [cyl(0.12, 0.09, 0.2, 18), '#2d2f33', [0, 0.92, 0.12]],
        ]}
      />
      {couvert && (
        <mesh position={[0, 0.81, 0]} castShadow>
          <cylinderGeometry args={[0.84, 0.84, 0.05, 36]} />
          <meshStandardMaterial color="#8f979a" metalness={0.5} roughness={0.5} />
        </mesh>
      )}
    </group>
  );
}

// ——— Eaux stagnantes ——————————————————————————————————————————————————————————————————————————

export { NOM_GITE, TYPES_GITE };
const RECIPIENTS = {
  pneu: { eau: 0.24, y: 0.1, pieces: () => [[new THREE.TorusGeometry(0.33, 0.115, 16, 44), '#26272a', [0, 0.115, 0], [Math.PI / 2, 0, 0]], [new THREE.TorusGeometry(0.4, 0.045, 8, 44), '#1c1d1f', [0, 0.115, 0], [Math.PI / 2, 0, 0], [1, 1, 2.1]]] },
  bassine: { eau: 0.32, y: 0.15, pieces: () => [[revolution([[0, 0.015], [0.26, 0.015], [0.36, 0.22], [0.4, 0.23], [0.4, 0.215], [0.28, 0]], 36), '#2f9a8a']] },
  canari: { eau: 0.19, y: 0.2, pieces: () => [[revolution([[0, 0.01], [0.13, 0.01], [0.22, 0.12], [0.24, 0.24], [0.225, 0.3], [0.215, 0.29], [0.23, 0.23], [0.2, 0.12], [0.12, 0.02]], 26), '#a4522f'], [boule(0.1, 8), '#9a4b2b', [0.42, 0.02, 0.14], [0.4, 0, 0.2], [1.2, 0.18, 0.9]]] },
  pot: { eau: 0.105, y: 0.14, pieces: () => [[cyl(0.115, 0.115, 0.2, 24, true), '#c9ced1', [0, 0.1, 0]], [cyl(0.113, 0.113, 0.01, 24), '#9aa0a3', [0, 0.01, 0]], [cyl(0.117, 0.117, 0.1, 24, true), '#c7462f', [0, 0.1, 0]], [new THREE.TorusGeometry(0.115, 0.006, 6, 24), '#e4e7e8', [0, 0.2, 0], [Math.PI / 2, 0, 0]]] },
  seau: { eau: 0.15, y: 0.24, pieces: () => [[cyl(0.17, 0.13, 0.32, 26, true), '#e0a52a', [0, 0.16, 0]], [cyl(0.13, 0.13, 0.01, 26), '#b98620', [0, 0.01, 0]], [new THREE.TorusGeometry(0.17, 0.01, 6, 26), '#c98f1f', [0, 0.32, 0], [Math.PI / 2, 0, 0]], [new THREE.TorusGeometry(0.17, 0.005, 5, 22, Math.PI), '#4a4f54', [0, 0.32, 0], [0.5, 0, 0]]] },
  bidon: { eau: 0, y: 0.12, rect: [0.42, 0.22], pieces: () => [[boite(0.46, 0.012, 0.26), '#e6d774', [0, 0.01, 0]], [boite(0.012, 0.18, 0.26), '#e6d774', [-0.23, 0.09, 0]], [boite(0.012, 0.18, 0.26), '#dccb62', [0.23, 0.09, 0]], [boite(0.46, 0.18, 0.012), '#e6d774', [0, 0.09, -0.13]], [boite(0.46, 0.18, 0.012), '#dccb62', [0, 0.09, 0.13]]] },
};
const RAYON_SOL = { flaque: 0.62, orniere: 0.5, mare: 1.25 };
export const rayonGite = (type) => RAYON_SOL[type] ?? 0.42;

/** Point d'eau stagnante. `vide` : récipient retourné, flaque comblée de sable. `larves` : on montre des larves agrandies. */
export function EauStagnante({ type = 'bassine', vide = false, larves = false, graine = 1, ...props }) {
  const rec = RECIPIENTS[type];
  const ref = useRef();
  const eau = useRef();
  const sable = useRef();
  useDoux(vide ? 1 : 0, (v) => {
    if (rec && ref.current) {
      ref.current.rotation.x = Math.PI * v * (type === 'pneu' ? 0.42 : 1);
      ref.current.position.y = type === 'pneu' ? 0.36 * v : Math.sin(Math.PI * v) * 0.3 + v * (type === 'seau' ? 0.32 : type === 'canari' ? 0.3 : 0.2);
    }
    if (eau.current) eau.current.visible = v < 0.12;
    if (sable.current) {
      sable.current.visible = v > 0.02;
      sable.current.scale.setScalar(Math.max(0.01, v));
    }
  });
  const R = RAYON_SOL[type];
  const terre = unique('mat-terre-gite', () => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 0.8), color: '#fff0d2', roughness: 1, transparent: true }));
  const boue = unique('mat-boue-gite', () => new THREE.MeshStandardMaterial({ color: '#7d6244', roughness: 0.75, transparent: true, opacity: 0.75, depthWrite: false }));
  const petites = useMemo(() => {
    const r = alea(70 + graine);
    const k = rec ? (rec.rect ? 0.09 : rec.eau * 0.55) : R * 0.4;
    return Array.from({ length: 5 }, (_, i) => ({ p: [(r() - 0.5) * 2 * k, 0, (r() - 0.5) * 2 * k], a: r() * 6, f: i * 0.37 }));
  }, [graine, rec, R]);
  const e = rec ? (rec.rect ? 0.16 : rec.eau * 0.75) : 0.4;
  return (
    <group {...props}>
      {rec && (
        <group ref={ref}>
          <Fondu cle={`gite-${type}`} brillant={type !== 'pneu' && type !== 'canari'} pieces={rec.pieces} />
        </group>
      )}
      {!rec && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} scale={type === 'orniere' ? [2.1, 0.75, 1] : [1.1, 0.9, 1]} material={boue} receiveShadow>
          <circleGeometry args={[R * 1.16, 40]} />
        </mesh>
      )}
      <group ref={eau} position={[0, rec ? rec.y : 0.014, 0]}>
        {rec?.rect ? (
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={rec.rect} />
            <meshPhysicalMaterial color="#5b6a48" roughness={0.05} clearcoat={1} transparent opacity={0.85} />
          </mesh>
        ) : (
          <group scale={type === 'orniere' ? [1.9, 1, 0.6] : [1, 1, rec ? 1 : 0.82]}>
            <Eau rayon={rec ? rec.eau : R} irregulier={rec ? 0 : 0.14} couleur={type === 'mare' ? '#4a5b3a' : '#5d6b4c'} opacite={0.84} />
          </group>
        )}
        {larves && !vide && petites.map((l, i) => <Larve key={i} position={[l.p[0], 0.004, l.p[2]]} rotation={[0, l.a, 0]} scale={e} phase={l.f} plonge={0.05} />)}
      </group>
      {!rec && type !== 'mare' && (
        <group ref={sable}>
          <mesh scale={type === 'orniere' ? [2.3, 0.09, 0.9] : [1.3, 0.1, 1.1]} material={terre} receiveShadow>
            <sphereGeometry args={[R, 36, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
        </group>
      )}
    </group>
  );
}

// ——— Moustiques du soir ———————————————————————————————————————————————————————————————————————

/** Petit moustique très simplifié (mètres, agrandi), pour les nuées vues de loin. */
const geoMoustique = () =>
  unique('petit-moustique', () =>
    fondre([
      [boule(0.035, 8), '#4a3a2c', [0, 0, 0], [0, 0, 0], [1.3, 1.2, 1]],
      [boule(0.02, 8), '#33281f', [0.055, -0.005, 0]],
      [cyl(0.018, 0.01, 0.13, 7), '#6b5540', [-0.09, -0.02, 0], [0, 0, 1.35]],
      [cyl(0.003, 0.002, 0.07, 4), '#2a211a', [0.095, -0.03, 0], [0, 0, 1.0]],
      ...[-1, 1].map((s) => [new THREE.CircleGeometry(0.075, 10), '#cfd6da', [-0.03, 0.035, 0.075 * s], [-Math.PI / 2 + 0.25 * s, 0, 0], [0.42, 1, 1]]),
      ...[-1, 1].flatMap((s) => [-0.6, 0, 0.6].map((a) => [cyl(0.0025, 0.0025, 0.12, 4), '#3a2d22', [a * 0.05, -0.05, 0.045 * s], [0.75 * s, 0, a]])),
    ]),
  );
/**
 * Nuée de moustiques (agrandis) : chacun va de son point d'eau à une personne puis revient.
 * `trajets` : [{ de: [x, y, z], vers: [x, y, z] }].
 */
export function Nuee({ trajets, taille = 1 }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const mat = unique('mat-nuee', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }));
  const o = useMemo(() => new THREE.Object3D(), []);
  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    const t = anime ? TEMPS.value : 3;
    trajets.forEach((tr, i) => {
      const f = 0.5 - 0.5 * Math.cos(t * (0.22 + (i % 5) * 0.02) + i * 1.7);
      const x = tr.de[0] + (tr.vers[0] - tr.de[0]) * f + Math.sin(t * 2.1 + i) * 0.35;
      const y = tr.de[1] + (tr.vers[1] - tr.de[1]) * f + Math.sin(f * Math.PI) * 0.8 + Math.sin(t * 3.3 + i * 2) * 0.12;
      const z = tr.de[2] + (tr.vers[2] - tr.de[2]) * f + Math.cos(t * 1.8 + i * 3) * 0.35;
      o.position.set(x, y, z);
      o.rotation.set(0, t * 0.8 + i * 2.4, Math.sin(t * 40 + i) * 0.06);
      o.scale.setScalar(taille * (0.85 + (i % 4) * 0.1));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.count = trajets.length;
    m.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geoMoustique(), mat, 80]} frustumCulled={false} />;
}

/** Anneaux au sol sous les personnes suivies : [{ x, z, couleur }]. */
export function Reperes({ points, rayon = 0.34 }) {
  const ref = useRef();
  const geo = unique('repere', () => {
    const g = new THREE.RingGeometry(0.74, 1, 32);
    g.rotateX(-Math.PI / 2);
    return g;
  });
  const mat = unique('mat-repere', () => new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.92, depthWrite: false, toneMapped: false }));
  const { invalidate } = useThree();
  useLayoutEffect(() => {
    const m = ref.current;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    points.forEach((p, i) => {
      o.position.set(p.x, 0.03, p.z);
      o.scale.setScalar(rayon);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, c.set(p.couleur));
    });
    m.count = points.length;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    invalidate();
  }, [points, rayon, invalidate]);
  return <instancedMesh ref={ref} args={[geo, mat, 70]} frustumCulled={false} renderOrder={4} />;
}

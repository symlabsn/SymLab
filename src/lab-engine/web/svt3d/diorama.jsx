'use client';
// Pièces de paysage à l'échelle d'une maquette (bibliothèque SVT) : 1 unité ≈ 8 m. Bloc de terrain
// en relief avec sa tranche de sous-sol, eau, arbres miniatures (acacia, filao, palmier, baobab…),
// roseaux et riz, cases, maisons, immeubles, phare, mosquée, forage, pirogues, voitures. Tout est
// calculé sur place ; les arbres et les bâtiments répétés sont dessinés en une seule fois.
import { useFrame, useThree } from '@react-three/fiber';
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TEMPS, avecVent, useAmbiance } from './Ambiance';
import { alea, lisse } from './bruit';
import { corps } from './geometrie';
import { repeter, sol, vaguelettes } from './textures';
import { fondre } from './village';

const cache = new Map();
const unique = (cle, faire) => {
  if (!cache.has(cle)) cache.set(cle, faire());
  return cache.get(cle);
};

// ——— Deux époques —————————————————————————————————————————————————————————————————————————————
/** Avancée entre les deux époques d'une maquette : ref { v } de 0 (autrefois) à 1 (aujourd'hui). */
const Temps2 = createContext({ current: { v: 1 } });
export function DeuxEpoques({ cible, children }) {
  const ref = useRef({ v: cible });
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    if (!anime) ref.current.v = cible;
    invalidate();
  }, [cible, anime, invalidate]);
  useFrame((_, dt) => {
    const e = ref.current;
    if (e.v === cible) return;
    const pas = Math.min(dt, 0.05) / 1.5;
    e.v = Math.abs(cible - e.v) <= pas ? cible : e.v + Math.sign(cible - e.v) * pas;
    invalidate();
  });
  return <Temps2.Provider value={ref}>{children}</Temps2.Provider>;
}
/** Appelle `f(v)` au montage puis chaque fois que l'époque avance. */
function useEpoque(f) {
  const ref = useContext(Temps2);
  const vu = useRef(null);
  const g = useRef(f);
  g.current = f;
  useLayoutEffect(() => {
    vu.current = null;
  }, [f]);
  useFrame(() => {
    const v = ref.current.v;
    if (vu.current === v) return;
    vu.current = v;
    g.current(v);
  });
}
/** Groupe présent à une époque ou aux deux : il pousse ou s'efface en douceur. */
export function Present({ avant = 1, apres = 1, children, ...props }) {
  const ref = useRef();
  useEpoque((v) => {
    const s = avant + (apres - avant) * lisse(0, 1, v);
    ref.current.visible = s > 0.01;
    ref.current.scale.setScalar(Math.max(0.01, s));
  });
  return (
    <group {...props}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

// ——— Terrain en bloc ——————————————————————————————————————————————————————————————————————————
/**
 * Bloc de paysage : surface en relief `hauteur(x, z, t)`, couleurs `couleur(x, z, y, t)`, tranche
 * montrant les couches du sous-sol et l'eau vue par le côté.
 */
export function BlocTerrain({ l, p, bas, hauteur, couleur, couches, eau }) {
  const { qualite } = useAmbiance();
  const nx = qualite === 'haute' ? 180 : 108;
  const nz = Math.round((nx * p) / l);
  const d = useMemo(() => {
    const n = (nx + 1) * (nz + 1);
    const c = new THREE.Color();
    const etat = (t) => {
      const Y = new Float32Array(n);
      const K = new Float32Array(n * 3);
      for (let j = 0; j <= nz; j++)
        for (let i = 0; i <= nx; i++) {
          const x = (i / nx - 0.5) * l;
          const z = (j / nz - 0.5) * p;
          const k = j * (nx + 1) + i;
          Y[k] = hauteur(x, z, t);
          const q = couleur(x, z, Y[k], t);
          c.setRGB(q[0], q[1], q[2], THREE.SRGBColorSpace);
          K.set([c.r, c.g, c.b], k * 3);
        }
      return { Y, K };
    };
    const A = etat(0);
    const B = etat(1);
    const g = new THREE.PlaneGeometry(l, p, nx, nz);
    g.rotateX(-Math.PI / 2);
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * l, uv.getY(i) * p);
    // Contour du bloc : liste ordonnée de sommets du bord, pour la tranche.
    const bord = [];
    for (let i = 0; i <= nx; i++) bord.push([nz * (nx + 1) + i, 0, 1]);
    for (let j = nz; j >= 0; j--) bord.push([j * (nx + 1) + nx, 1, 0]);
    for (let i = nx; i >= 0; i--) bord.push([i, 0, -1]);
    for (let j = 0; j <= nz; j++) bord.push([j * (nx + 1), -1, 0]);
    return { A, B, g, bord };
  }, [l, p, nx, nz, hauteur, couleur]);
  // Tranche : une bande par couche, qui suit la surface.
  const tranche = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const m = d.bord.length;
    const nb = couches.length;
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(m * nb * 2 * 3), 3));
    const col = new Float32Array(m * nb * 2 * 3);
    const nor = new Float32Array(m * nb * 2 * 3);
    const uv = new Float32Array(m * nb * 2 * 2);
    const idx = [];
    couches.forEach(([, hex], b) => {
      const c = new THREE.Color(hex);
      for (let i = 0; i < m; i++)
        for (let s = 0; s < 2; s++) {
          const k = (b * m + i) * 2 + s;
          const f = s ? 0.92 : 1.04;
          col.set([c.r * f, c.g * f, c.b * f], k * 3);
          nor.set([d.bord[i][1], 0, d.bord[i][2]], k * 3);
          if (i < m - 1 && s === 0) idx.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
        }
    });
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    // Eau vue par la tranche.
    const e = new THREE.BufferGeometry();
    e.setAttribute('position', new THREE.BufferAttribute(new Float32Array(m * 2 * 3), 3));
    const ie = [];
    for (let i = 0; i < m - 1; i++) ie.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
    e.setIndex(ie);
    const ne = new Float32Array(m * 2 * 3);
    d.bord.forEach(([, a, b], i) => {
      ne.set([a, 0, b], i * 6);
      ne.set([a, 0, b], i * 6 + 3);
    });
    e.setAttribute('normal', new THREE.BufferAttribute(ne, 3));
    return { g, e };
  }, [d, couches]);
  const mats = useMemo(() => {
    const t = repeter(sol('sable'), 0.55);
    return {
      // La texture de sable donne le grain ; la couleur vient du paysage.
      haut: new THREE.MeshStandardMaterial({ normalMap: t.normalMap, roughness: 0.96, normalScale: new THREE.Vector2(0.45, 0.45), vertexColors: true }),
      cote: new THREE.MeshStandardMaterial({ normalMap: t.normalMap, normalScale: new THREE.Vector2(0.7, 0.7), roughness: 0.95, vertexColors: true, side: THREE.DoubleSide }),
      eau: new THREE.MeshPhysicalMaterial({ color: eau, transparent: true, opacity: 0.72, roughness: 0.15, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }),
    };
  }, [eau]);
  useEpoque((v) => {
    const t = lisse(0, 1, v);
    const pos = d.g.attributes.position;
    const col = d.g.attributes.color;
    for (let k = 0; k < pos.count; k++) pos.setY(k, d.A.Y[k] + (d.B.Y[k] - d.A.Y[k]) * t);
    for (let k = 0; k < col.array.length; k++) col.array[k] = d.A.K[k] + (d.B.K[k] - d.A.K[k]) * t;
    pos.needsUpdate = true;
    col.needsUpdate = true;
    d.g.computeVertexNormals();
    d.g.computeBoundingSphere();
    const m = d.bord.length;
    const q = tranche.g.attributes.position;
    const u = tranche.g.attributes.uv;
    const e = tranche.e.attributes.position;
    d.bord.forEach(([k], i) => {
      const x = pos.getX(k);
      const z = pos.getZ(k);
      const y = pos.getY(k);
      couches.forEach(([prof], b) => {
        const h = Math.max(bas, y - prof * (1 + 0.12 * Math.sin((x + z) * 1.7 + b)));
        const f = b + 1 < couches.length ? Math.max(bas, y - couches[b + 1][0] * (1 + 0.12 * Math.sin((x + z) * 1.7 + b + 1))) : bas;
        const s = (b * m + i) * 2;
        q.setXYZ(s, x, h, z);
        q.setXYZ(s + 1, x, f, z);
        u.setXY(s, x + z, h);
        u.setXY(s + 1, x + z, f);
      });
      const bord = 0.002;
      const ex = x + Math.sign(x) * (Math.abs(Math.abs(x) - l / 2) < 1e-3 ? bord : 0);
      const ez = z + Math.sign(z) * (Math.abs(Math.abs(z) - p / 2) < 1e-3 ? bord : 0);
      e.setXYZ(i * 2, ex, y < 0 ? 0 : y, ez);
      e.setXYZ(i * 2 + 1, ex, y, ez);
    });
    q.needsUpdate = true;
    u.needsUpdate = true;
    e.needsUpdate = true;
    tranche.g.computeBoundingSphere();
    tranche.e.computeBoundingSphere();
  });
  useEffect(() => () => d.g.dispose(), [d]);
  return (
    <group>
      <mesh geometry={d.g} material={mats.haut} castShadow receiveShadow />
      <mesh geometry={tranche.g} material={mats.cote} receiveShadow />
      <mesh geometry={tranche.e} material={mats.eau} />
      <mesh position={[0, bas - 0.06, 0]} receiveShadow castShadow>
        <boxGeometry args={[l + 0.24, 0.12, p + 0.24]} />
        <meshStandardMaterial color="#5a3f28" roughness={0.55} />
      </mesh>
    </group>
  );
}

/**
 * Nappe d'eau du paysage (niveau 0) : transparente et claire au bord, plus sombre en profondeur ;
 * `teinte(x, z)` donne la couleur de l'eau profonde ; `courant` : sens de l'écoulement.
 */
export function NappeEau({ l, p, hauteur, teinte, courant = [0.012, 0.02] }) {
  const { anime } = useAmbiance();
  const nx = 132;
  const nz = Math.round((nx * p) / l);
  const { geo, A, B } = useMemo(() => {
    const g = new THREE.PlaneGeometry(l - 0.004, p - 0.004, nx, nz);
    g.rotateX(-Math.PI / 2);
    const q = g.attributes.position;
    const c = new THREE.Color();
    const clair = new THREE.Color('#9fd0c9');
    const etat = (t) => {
      const K = new Float32Array(q.count * 4);
      for (let i = 0; i < q.count; i++) {
        const x = q.getX(i);
        const z = q.getZ(i);
        const f = lisse(0.02, 0.42, -hauteur(x, z, t));
        c.set(teinte(x, z));
        c.lerp(clair, (1 - f) * 0.45);
        K.set([c.r, c.g, c.b, 0.42 + 0.5 * f], i * 4);
      }
      return K;
    };
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(q.count * 4), 4));
    return { geo: g, A: etat(0), B: etat(1) };
  }, [l, p, nz, hauteur, teinte]);
  useEpoque((v) => {
    const t = lisse(0, 1, v);
    const a = geo.attributes.color;
    for (let k = 0; k < a.array.length; k++) a.array[k] = A[k] + (B[k] - A[k]) * t;
    a.needsUpdate = true;
  });
  const mat = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(l * 0.42, p * 0.42);
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ vertexColors: true, transparent: true, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.1, clearcoatNormalMap: n, clearcoatNormalScale: new THREE.Vector2(0.25, 0.25), normalMap: n, normalScale: new THREE.Vector2(0.3, 0.3) });
  }, [l, p]);
  useFrame(() => {
    if (anime) mat.normalMap.offset.set(TEMPS.value * courant[0], TEMPS.value * courant[1]);
  });
  return <mesh geometry={geo} material={mat} receiveShadow renderOrder={1} />;
}

// ——— Arbres miniatures ————————————————————————————————————————————————————————————————————————
/** Bouquet de petites feuilles peint une fois (fond transparent). */
function texBouquet(type) {
  return unique(`bouquet-${type}`, () => {
    const n = 128;
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const x = c.getContext('2d');
    const r = alea(type.length * 7 + 3);
    const nb = { fin: 330, feuille: 130, aiguille: 105 }[type];
    for (let i = 0; i < nb; i++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * n * 0.44;
      const g = 0.62 + r() * 0.38;
      x.fillStyle = `rgb(${255 * g},${255 * g},${235 * g})`;
      x.strokeStyle = x.fillStyle;
      x.save();
      x.translate(n / 2 + Math.cos(a) * d, n / 2 + Math.sin(a) * d);
      x.rotate(r() * 6.28);
      if (type === 'aiguille') {
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(-18, 0);
        x.quadraticCurveTo(0, 4, 18, -2);
        x.stroke();
      } else {
        const t = type === 'fin' ? 3.2 : 7;
        x.beginPath();
        x.ellipse(0, 0, t * 1.5, t * 0.62, 0, 0, 6.29);
        x.fill();
      }
      x.restore();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  });
}
const matBouquet = (type) =>
  unique(`mat-bouquet-${type}`, () => avecVent(new THREE.MeshStandardMaterial({ map: texBouquet(type), alphaTest: 0.38, roughness: 0.9, vertexColors: true }), 0.018, `bouquet-${type}`));
const matBois = () => unique('mat-bois-mini', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }));

const teinter = (g, hex) => {
  const c = new THREE.Color(hex);
  const col = new Float32Array(g.attributes.position.count * 3);
  for (let i = 0; i < col.length; i += 3) col.set([c.r, c.g, c.b], i);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
};
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const tige = (pts, r0, r1, hex, radial = 7) => teinter(corps({ points: pts, rayons: (t) => [r0 + (r1 - r0) * t, r0 + (r1 - r0) * t], radial, segments: 8, haut: [1, 0.01, 0] }), hex);

/** Feuillage : cartes de feuilles tournées au hasard ; normales vers l'extérieur de la couronne. */
function couronne(centres, { taille, teintes, graine }) {
  const r = alea(graine);
  const pos = [];
  const nor = [];
  const uv = [];
  const col = [];
  const souple = [];
  const idx = [];
  const q = new THREE.Quaternion();
  const c = new THREE.Color();
  for (const { p, n, k = 1 } of centres) {
    const t = taille * k * (0.8 + r() * 0.45);
    q.setFromEuler(new THREE.Euler((r() - 0.5) * 2.4, r() * 6.28, (r() - 0.5) * 2.4));
    c.set(teintes[Math.floor(r() * teintes.length)]).multiplyScalar(0.85 + 0.6 * Math.max(0, n.y * 0.6 + 0.4) + r() * 0.12);
    const o = pos.length / 3;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const v = V(a * t * 0.5, b * t * 0.5, 0).applyQuaternion(q).add(p);
      pos.push(v.x, v.y, v.z);
      nor.push(n.x, n.y, n.z);
      uv.push((a + 1) / 2, (b + 1) / 2);
      col.push(c.r, c.g, c.b);
      souple.push(0.6);
    }
    // Les deux faces gardent la normale de la couronne : pas de feuille noire vue de dos.
    idx.push(o, o + 1, o + 2, o, o + 2, o + 3, o, o + 2, o + 1, o, o + 3, o + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('aSouple', new THREE.Float32BufferAttribute(souple, 1));
  g.setIndex(idx);
  return g;
}
const boule = (r, [cx, cy, cz], [rx, ry, rz], n, creux = 0.55) =>
  Array.from({ length: n }, () => {
    const a = r() * 6.28;
    const u = r() * 2 - 1;
    const s = Math.sqrt(1 - u * u);
    const d = V(Math.cos(a) * s, u, Math.sin(a) * s);
    const k = creux + (1 - creux) * Math.sqrt(r());
    return { p: V(cx + d.x * rx * k, cy + d.y * ry * k, cz + d.z * rz * k), n: V(d.x / rx, d.y / ry, d.z / rz).normalize().lerp(V(0, 1, 0), 0.25).normalize() };
  });

/** Modèles d'arbres : { bois, feuilles, matiere }. */
function modeleArbre(type, riche) {
  return unique(`arbre-${type}-${riche}`, () => {
    const r = alea({ acacia: 5, filao: 8, palmier: 13, feuillu: 17, baobab: 21, buisson: 29 }[type]);
    const n = (x) => Math.round(x * (riche ? 1 : 0.6));
    if (type === 'acacia') {
      // Couronne étalée en parasol, tronc qui se divise bas.
      const bois = [tige([V(0, -0.05, 0), V(0.02, 0.2, 0.01), V(0.0, 0.36, 0)], 0.034, 0.024, '#5d4a38')];
      const c = [];
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * 6.28 + r() * 0.5;
        const d = 0.24 + r() * 0.13;
        const bout = V(Math.cos(a) * d, 0.68 + r() * 0.09, Math.sin(a) * d);
        bois.push(tige([V(0, 0.33, 0), V(bout.x * 0.5, 0.53, bout.z * 0.5), bout], 0.018, 0.005, '#5d4a38', 5));
        c.push(...boule(r, [bout.x, bout.y + 0.03, bout.z], [0.24, 0.075, 0.24], n(15)));
      }
      c.push(...boule(r, [0, 0.77, 0], [0.26, 0.08, 0.26], n(18)));
      return { bois: mergeGeometries(bois), feuilles: couronne(c, { taille: 0.17, teintes: ['#8f9c4c', '#7c8d3f', '#a1a55a'], graine: 3 }), matiere: 'fin' };
    }
    if (type === 'filao') {
      const bois = [tige([V(0, -0.05, 0), V(0.01, 0.4, 0), V(0.0, 1.0, 0.01)], 0.026, 0.005, '#6b574a')];
      const c = [];
      for (let k = 0; k < n(66); k++) {
        const t = Math.pow(r(), 0.85);
        const y = 0.24 + t * 0.86;
        const R = 0.21 * (1 - t) ** 0.75 + 0.02;
        const a = r() * 6.28;
        const d = R * (0.45 + r() * 0.55);
        c.push({ p: V(Math.cos(a) * d, y, Math.sin(a) * d), n: V(Math.cos(a), 0.5, Math.sin(a)).normalize(), k: 0.75 + (1 - t) * 0.5 });
      }
      return { bois: mergeGeometries(bois), feuilles: couronne(c, { taille: 0.17, teintes: ['#5b7748', '#4d6a40', '#6d8554'], graine: 4 }), matiere: 'aiguille' };
    }
    if (type === 'feuillu') {
      const bois = [tige([V(0, -0.05, 0), V(0.015, 0.2, 0), V(0, 0.42, 0)], 0.034, 0.022, '#5c4838')];
      const c = [];
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * 6.28 + r();
        const d = k === 0 ? 0 : 0.17 + r() * 0.08;
        const b = [Math.cos(a) * d, 0.58 + r() * 0.2, Math.sin(a) * d];
        bois.push(tige([V(0, 0.34, 0), V(b[0] * 0.6, 0.5, b[2] * 0.6), V(...b)], 0.014, 0.005, '#5c4838', 5));
        c.push(...boule(r, b, [0.18, 0.15, 0.18], n(17)));
      }
      return { bois: mergeGeometries(bois), feuilles: couronne(c, { taille: 0.15, teintes: ['#54752f', '#466528', '#6a8a3a'], graine: 6 }), matiere: 'feuille' };
    }
    if (type === 'buisson') {
      const c = boule(r, [0, 0.12, 0], [0.2, 0.15, 0.18], n(34), 0.3);
      return { bois: tige([V(0, -0.03, 0), V(0, 0.05, 0), V(0.01, 0.13, 0)], 0.012, 0.006, '#6a5641', 5), feuilles: couronne(c, { taille: 0.12, teintes: ['#7c8a45', '#69793a', '#969757'], graine: 9 }), matiere: 'fin' };
    }
    if (type === 'baobab') {
      const lat = new THREE.LatheGeometry([[0.2, -0.05], [0.175, 0.04], [0.15, 0.2], [0.145, 0.4], [0.115, 0.55], [0.06, 0.66], [0.01, 0.7]].map(([a, b]) => new THREE.Vector2(a, b)), 22);
      const p = lat.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const a = Math.atan2(p.getZ(i), p.getX(i));
        const f = 1 + 0.09 * Math.sin(a * 5 + 1) * lisse(0.6, 0, p.getY(i)) + 0.05 * Math.sin(a * 9);
        p.setX(i, p.getX(i) * f);
        p.setZ(i, p.getZ(i) * f);
      }
      lat.computeVertexNormals();
      const bois = [teinter(lat, '#8d7a6e')];
      const c = [];
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * 6.28 + r() * 0.4;
        const d = 0.36 + r() * 0.14;
        const b = V(Math.cos(a) * d, 0.86 + r() * 0.22, Math.sin(a) * d);
        bois.push(tige([V(Math.cos(a) * 0.06, 0.54, Math.sin(a) * 0.06), V(b.x * 0.62, 0.73, b.z * 0.62), b], 0.042, 0.009, '#85736a', 6));
        for (const s of [-1, 1]) {
          const e = V(b.x + Math.cos(a + s) * 0.16, b.y + 0.07, b.z + Math.sin(a + s) * 0.16);
          bois.push(tige([V(b.x * 0.8, 0.8, b.z * 0.8), b.clone().lerp(e, 0.5), e], 0.014, 0.004, '#85736a', 5));
          c.push(...boule(r, [e.x, e.y, e.z], [0.13, 0.08, 0.13], n(8)));
        }
      }
      return { bois: mergeGeometries(bois), feuilles: couronne(c, { taille: 0.14, teintes: ['#718a3c', '#5f7932', '#879648'], graine: 12 }), matiere: 'feuille' };
    }
    // Palmier à huile : tronc écailleux, palmes arquées à folioles.
    const bois = [tige([V(0, -0.05, 0), V(0.015, 0.4, 0.01), V(0.0, 0.82, 0)], 0.045, 0.035, '#6d5a45', 9)];
    const pos = [];
    const nor = [];
    const uv = [];
    const col = [];
    const so = [];
    const idx = [];
    const c = new THREE.Color();
    const nbPalmes = riche ? 16 : 11;
    for (let k = 0; k < nbPalmes; k++) {
      const a = (k / nbPalmes) * 6.28 * 2.6 + r() * 0.3;
      const monte = 0.75 - (k / nbPalmes) * 0.95;
      const lg = 0.5 + r() * 0.08;
      const dir = V(Math.cos(a), 0, Math.sin(a));
      const cote = V(-dir.z, 0, dir.x);
      const nf = riche ? 15 : 10;
      const at = (t) => dir.clone().multiplyScalar(lg * t).add(V(0, 0.83 + monte * lg * t - 0.62 * lg * t * t * (1.2 - monte * 0.4), 0));
      for (let f = 1; f <= nf; f++) {
        const t = f / nf;
        const o = at(t);
        const m = 0.13 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.12));
        for (const s of [-1, 1]) {
          const b = o.clone().addScaledVector(cote, s * m).addScaledVector(dir, m * 0.55).add(V(0, -m * 0.35, 0));
          const w = dir.clone().multiplyScalar((0.46 * lg) / nf);
          const i0 = pos.length / 3;
          c.set(r() > 0.5 ? '#557a30' : '#466a28').multiplyScalar(1 + 0.25 * t);
          for (const v of [o.clone().sub(w), o.clone().add(w), b]) {
            pos.push(v.x, v.y, v.z);
            nor.push(dir.x * 0.4, 0.85, dir.z * 0.4);
            uv.push(0.5, 0.5);
            col.push(c.r, c.g, c.b);
            so.push(0.4 + t * 0.6);
          }
          idx.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 1);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    for (const [nom, t, k] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3], ['aSouple', so, 1]]) g.setAttribute(nom, new THREE.Float32BufferAttribute(t, k));
    g.setIndex(idx);
    return { bois: mergeGeometries(bois), feuilles: g, matiere: 'palme' };
  });
}
const matPalme = () => unique('mat-palme', () => avecVent(new THREE.MeshStandardMaterial({ roughness: 0.7, vertexColors: true }), 0.03, 'palme'));

/** Pose un modèle en plusieurs exemplaires ; chaque exemplaire suit son époque. */
function Exemplaires({ geometrie, materiau, l, ombre = true, ombree = true }) {
  const ref = useRef();
  const maj = useMemo(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const haut = V(0, 1, 0);
    return (v) => {
      const k = lisse(0, 1, v);
      l.forEach((a, i) => {
        const s = Math.max(0.0001, a.e * (a.avant + (a.apres - a.avant) * k));
        const y = typeof a.y === 'function' ? a.y(k) : a.y;
        ref.current.setMatrixAt(i, m.compose(V(a.x, y, a.z), q.setFromAxisAngle(haut, a.a ?? 0), V(s, s * (a.ey ?? 1), s)));
      });
      ref.current.instanceMatrix.needsUpdate = true;
      ref.current.computeBoundingSphere();
    };
  }, [l]);
  useEpoque(maj);
  if (!l.length) return null;
  return <instancedMesh key={l.length} ref={ref} args={[geometrie, materiau, l.length]} castShadow={ombre} receiveShadow={ombree} />;
}

/** Bosquets : liste d'arbres { type, x, y, z, e, a, avant, apres }. */
export function Bosquets({ arbres }) {
  const { qualite } = useAmbiance();
  const groupes = useMemo(() => [...new Set(arbres.map((a) => a.type))].map((type) => ({ type, l: arbres.filter((a) => a.type === type), m: modeleArbre(type, qualite === 'haute') })), [arbres, qualite]);
  return groupes.map(({ type, l, m }) => (
    <group key={type}>
      <Exemplaires geometrie={m.bois} materiau={matBois()} l={l} />
      <Exemplaires geometrie={m.feuilles} materiau={m.matiere === 'palme' ? matPalme() : matBouquet(m.matiere)} l={l} ombree={false} />
    </group>
  ));
}

/**
 * Peuplement dont chaque arbre pousse ou disparaît à son rythme : `tailles[i]` (0 à 1) est la part
 * de sa taille adulte que l'arbre i doit atteindre.
 */
export function Peuplement({ arbres, tailles }) {
  const { qualite } = useAmbiance();
  const groupes = useMemo(() => [...new Set(arbres.map((a) => a.type))].map((type) => ({ type, l: arbres.map((a, i) => ({ ...a, i })).filter((a) => a.type === type), m: modeleArbre(type, qualite === 'haute') })), [arbres, qualite]);
  return groupes.map(({ type, l, m }) => <Espece key={type} type={type} l={l} m={m} tailles={tailles} />);
}
function Espece({ l, m, tailles }) {
  const bois = useRef();
  const feuilles = useRef();
  const etat = useRef(null);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const poser = useMemo(() => {
    const M = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const haut = V(0, 1, 0);
    return (v) => {
      l.forEach((a, k) => {
        const s = Math.max(0.0001, a.e * v[k]);
        M.compose(V(a.x, a.y, a.z), q.setFromAxisAngle(haut, a.a ?? 0), V(s, s, s));
        bois.current.setMatrixAt(k, M);
        feuilles.current.setMatrixAt(k, M);
      });
      for (const r of [bois, feuilles]) {
        r.current.instanceMatrix.needsUpdate = true;
        r.current.computeBoundingSphere();
      }
    };
  }, [l]);
  useLayoutEffect(() => {
    if (!anime || !etat.current || etat.current.l !== l) {
      etat.current = { l, v: l.map((a) => tailles[a.i] ?? 0) };
      poser(etat.current.v);
    }
    invalidate();
  }, [l, tailles, anime, poser, invalidate]);
  useFrame((_, dt) => {
    const e = etat.current;
    let bouge = false;
    l.forEach((a, k) => {
      const c = tailles[a.i] ?? 0;
      if (e.v[k] === c) return;
      bouge = true;
      const pas = Math.min(dt, 0.05) * 1.4;
      e.v[k] = Math.abs(c - e.v[k]) <= pas ? c : e.v[k] + Math.sign(c - e.v[k]) * pas;
    });
    if (bouge) poser(e.v);
  });
  return (
    <>
      <instancedMesh ref={bois} args={[m.bois, matBois(), l.length]} castShadow receiveShadow />
      <instancedMesh ref={feuilles} args={[m.feuilles, m.matiere === 'palme' ? matPalme() : matBouquet(m.matiere), l.length]} castShadow />
    </>
  );
}

// ——— Herbes, roseaux, riz, légumes ————————————————————————————————————————————————————————————
function touffe({ brins, haut, ecart, teintes, epi = null, graine = 1, largeur = 0.006 }) {
  const r = alea(graine);
  const pos = [];
  const nor = [];
  const col = [];
  const so = [];
  const c = new THREE.Color();
  for (let i = 0; i < brins; i++) {
    const a = r() * 6.28;
    const d = r() * ecart;
    const b = V(Math.cos(a) * d, 0, Math.sin(a) * d);
    const h = haut * (0.7 + r() * 0.45);
    const p = b.clone().add(V((r() - 0.5) * h * 0.5, h, (r() - 0.5) * h * 0.5));
    const w = V(Math.cos(a + 1.5), 0, Math.sin(a + 1.5)).multiplyScalar(largeur);
    c.set(teintes[Math.floor(r() * teintes.length)]);
    const v = [b.clone().sub(w), b.clone().add(w), p, b.clone().add(w), b.clone().sub(w), p];
    v.forEach((q, i6) => {
      const k = i6 % 3;
      pos.push(q.x, q.y, q.z);
      nor.push(0, 1, 0);
      const f = k === 2 ? 1.12 : 0.6;
      col.push(c.r * f, c.g * f, c.b * f);
      so.push(k === 2 ? 1 : 0);
    });
    if (epi && i % 4 === 0) {
      c.set(epi);
      const e = largeur * 1.7;
      for (let k = 0; k < 3; k++) {
        const u = V(Math.cos(k * 2.1), 0, Math.sin(k * 2.1)).multiplyScalar(e);
        const u2 = V(Math.cos(k * 2.1 + 2.1), 0, Math.sin(k * 2.1 + 2.1)).multiplyScalar(e);
        const q = b.clone().add(V(0, h * 0.84, 0));
        const t = b.clone().add(V(0, h * 1.12, 0));
        const f = [q.clone().add(u), q.clone().add(u2), t.clone().add(u2), q.clone().add(u), t.clone().add(u2), t.clone().add(u)];
        f.forEach((s) => {
          pos.push(s.x, s.y, s.z);
          nor.push(u.x / e, 0.3, u.z / e);
          col.push(c.r, c.g, c.b);
          so.push(0.8);
        });
      }
    }
  }
  const g = new THREE.BufferGeometry();
  for (const [nom, t, k] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['aSouple', so, 1]]) g.setAttribute(nom, new THREE.Float32BufferAttribute(t, k));
  return g;
}
const TOUFFES = {
  herbe: () => touffe({ brins: 13, haut: 0.09, ecart: 0.06, teintes: ['#a79c4e', '#8f9545', '#c2b063'], graine: 3 }),
  verte: () => touffe({ brins: 13, haut: 0.08, ecart: 0.06, teintes: ['#6f8d38', '#85a046', '#5d7c30'], graine: 4 }),
  typha: () => touffe({ brins: 22, haut: 0.36, ecart: 0.085, teintes: ['#6d8a3d', '#587634', '#83994c'], epi: '#5b3517', graine: 5, largeur: 0.0065 }),
  riz: () => touffe({ brins: 12, haut: 0.12, ecart: 0.03, teintes: ['#86ad3c', '#9cbd4d', '#74992f'], graine: 6, largeur: 0.0045 }),
  mil: () => touffe({ brins: 9, haut: 0.27, ecart: 0.03, teintes: ['#7d9a3e', '#94a84a', '#6b8634'], epi: '#a9834a', graine: 7, largeur: 0.008 }),
  chou: () => {
    const g = touffe({ brins: 20, haut: 0.05, ecart: 0.03, teintes: ['#6fa15a', '#8ab878', '#5b8b4b'], graine: 8, largeur: 0.013 });
    return g;
  },
};
const matTouffe = () => unique('mat-touffe', () => avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), 0.02, 'touffe'));
/** Touffes posées : liste { x, y, z, e, a, avant, apres } d'un même type. */
export function Touffes({ type, l }) {
  const { qualite } = useAmbiance();
  const liste = useMemo(() => (qualite === 'haute' ? l : l.filter((_, i) => i % 5 < 3)), [l, qualite]);
  return <Exemplaires geometrie={unique(`touffe-${type}`, TOUFFES[type])} materiau={matTouffe()} l={liste} ombre={type === 'typha'} />;
}

// ——— Bâtiments ————————————————————————————————————————————————————————————————————————————————
const bx = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cy = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
const MURS = ['#ecdcc0', '#d9c2a0', '#f2ead8', '#dbc7b4'];
const VOLETS = ['#2f6d92', '#3f7d57', '#8c4f33', '#46586b'];
const VITRE = '#31465c';
function maison(v) {
  const m = MURS[v % 4];
  const o = VOLETS[v % 4];
  const p = [
    [bx(0.52, 0.34, 0.4), m, [0, 0.13, 0]],
    [bx(0.56, 0.035, 0.44), '#b9b2a4', [0, 0.315, 0]],
    [bx(0.54, 0.05, 0.02), m, [0, 0.35, 0.2]],
    [bx(0.54, 0.05, 0.02), m, [0, 0.35, -0.2]],
    [bx(0.02, 0.05, 0.42), m, [0.26, 0.35, 0]],
    [bx(0.02, 0.05, 0.42), m, [-0.26, 0.35, 0]],
    [bx(0.1, 0.21, 0.02), o, [-0.06, 0.105, 0.2]],
    [bx(0.1, 0.1, 0.02), o, [0.14, 0.17, 0.2]],
    [bx(0.02, 0.1, 0.1), o, [0.26, 0.17, 0.05]],
    [bx(0.02, 0.1, 0.1), o, [-0.26, 0.17, -0.05]],
  ];
  // Cour fermée par un muret, réservoir ou étage en construction selon la variante.
  p.push([bx(0.52, 0.12, 0.018), m, [0, 0.06, 0.46]], [bx(0.018, 0.12, 0.26), m, [0.255, 0.06, 0.33]], [bx(0.018, 0.12, 0.26), m, [-0.255, 0.06, 0.33]]);
  if (v % 2) p.push([cy(0.045, 0.045, 0.1), '#25282c', [0.14, 0.41, -0.08]]);
  if (v === 2) for (const [x, z] of [[-0.2, -0.14], [0, -0.14], [0.2, -0.14], [-0.2, 0.12]]) p.push([bx(0.025, 0.13, 0.025), '#a9a397', [x, 0.4, z]]);
  return p;
}
function immeuble(v) {
  const etages = [5, 6, 4][v % 3];
  const m = ['#efe6d6', '#e4cdb0', '#d8dde0'][v % 3];
  const a = ['#c65f3a', '#3a7fa3', '#6b8f6a'][v % 3];
  const he = 0.27;
  const H = etages * he;
  const p = [[bx(0.66, H, 0.52), m, [0, H / 2, 0]], [bx(0.7, 0.03, 0.56), '#aaa49a', [0, H + 0.01, 0]], [bx(0.18, 0.14, 0.16), m, [0.14, H + 0.08, -0.08]], [cy(0.05, 0.05, 0.1), '#2a2d31', [-0.16, H + 0.07, 0.02]], [bx(0.68, 0.2, 0.02), a, [0, 0.1, 0.262]]];
  for (let e = 0; e < etages; e++) {
    const y = e * he + 0.15;
    if (e > 0) p.push([bx(0.66, 0.018, 0.022), '#c6bfb3', [0, e * he, 0.262]]);
    for (const x of [-0.21, 0, 0.21]) {
      p.push([bx(0.115, 0.13, 0.012), e === 0 ? '#20303f' : VITRE, [x, y, 0.262]]);
      p.push([bx(0.115, 0.13, 0.012), VITRE, [x, y, -0.262]]);
      if (e > 0 && x !== 0) p.push([bx(0.17, 0.015, 0.075), '#c6bfb3', [x, y - 0.085, 0.3]], [bx(0.17, 0.05, 0.008), a, [x, y - 0.055, 0.335]]);
    }
    for (const z of [-0.12, 0.12]) for (const s of [1, -1]) p.push([bx(0.012, 0.12, 0.1), VITRE, [s * 0.332, y, z]]);
  }
  return p;
}
function caseRonde() {
  const p = [[cy(0.17, 0.175, 0.24, 20), '#b08a5f', [0, 0.1, 0]], [bx(0.09, 0.17, 0.03), '#3b2a1c', [0, 0.085, 0.165]]];
  // Toit de paille : couches superposées, un peu ébouriffées.
  for (let k = 0; k < 6; k++) {
    const t = k / 6;
    p.push([new THREE.ConeGeometry(0.285 * (1 - t) + 0.03, 0.12, 22, 1, true), k % 2 ? '#b99a5c' : '#a78748', [0, 0.25 + t * 0.21, 0]]);
  }
  p.push([new THREE.ConeGeometry(0.05, 0.1, 12), '#8f7038', [0, 0.51, 0]]);
  return p;
}
function phare() {
  return [
    [bx(0.62, 0.17, 0.3), '#f3f1ea', [0.06, 0.085, 0]], [bx(0.66, 0.02, 0.34), '#a94f37', [0.06, 0.18, 0]], [cy(0.085, 0.105, 0.52, 20), '#f7f5ee', [0, 0.34, 0]], [cy(0.12, 0.12, 0.02, 20), '#30343a', [0, 0.61, 0]],
    [cy(0.062, 0.062, 0.11, 16), '#8fb7cc', [0, 0.67, 0]], [new THREE.SphereGeometry(0.072, 16, 8, 0, 6.29, 0, 1.57), '#30343a', [0, 0.725, 0]], ...[-0.14, 0, 0.14, 0.28].map((x) => [bx(0.05, 0.08, 0.012), '#41586a', [x, 0.09, 0.152]]),
  ];
}
function mosquee() {
  const v = '#2f7f63';
  const p = [[bx(0.86, 0.42, 0.66), '#f4efe2', [0, 0.2, 0]], [bx(0.9, 0.03, 0.7), '#d9d2c0', [0, 0.42, 0]], [cy(0.2, 0.2, 0.08, 24), '#f4efe2', [0.05, 0.47, 0]], [new THREE.SphereGeometry(0.2, 24, 12, 0, 6.29, 0, 1.57), v, [0.05, 0.51, 0]], [cy(0.006, 0.006, 0.1, 6), '#c9a13a', [0.05, 0.75, 0]]];
  p.push([bx(0.17, 0.95, 0.17), '#f4efe2', [-0.42, 0.47, 0.3]], [bx(0.23, 0.03, 0.23), '#d9d2c0', [-0.42, 0.96, 0.3]], [cy(0.07, 0.07, 0.24, 14), '#f4efe2', [-0.42, 1.09, 0.3]], [new THREE.SphereGeometry(0.078, 16, 10), v, [-0.42, 1.23, 0.3], [0, 0, 0], [1, 1.25, 1]], [cy(0.005, 0.005, 0.09, 6), '#c9a13a', [-0.42, 1.36, 0.3]]);
  for (const x of [-0.2, 0, 0.2, 0.36]) {
    p.push([bx(0.1, 0.2, 0.012), '#3c5562', [x, 0.15, 0.332]], [cy(0.05, 0.05, 0.012, 16), '#3c5562', [x, 0.25, 0.332], [Math.PI / 2, 0, 0]]);
  }
  for (const y of [0.35, 0.65]) p.push([bx(0.05, 0.12, 0.012), '#3c5562', [-0.42, y, 0.387]]);
  return p;
}
function forage() {
  const p = [[cy(0.33, 0.25, 0.3, 26), '#d7d2c6', [0, 1.33, 0]], [new THREE.ConeGeometry(0.35, 0.1, 26), '#c4beb0', [0, 1.53, 0]], [cy(0.06, 0.06, 1.2, 12), '#c4beb0', [0, 0.6, 0]]];
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * 6.28;
    p.push([bx(0.04, 1.2, 0.04), '#d7d2c6', [Math.cos(a) * 0.22, 0.6, Math.sin(a) * 0.22]]);
  }
  for (const y of [0.45, 0.85]) p.push([new THREE.TorusGeometry(0.22, 0.014, 6, 26), '#c4beb0', [0, y, 0], [Math.PI / 2, 0, 0]]);
  // Abri de la pompe et abreuvoir.
  p.push([bx(0.3, 0.22, 0.24), '#e6d8bd', [0.62, 0.11, -0.1]], [bx(0.35, 0.02, 0.3), '#9aa2a8', [0.62, 0.23, -0.1]], [bx(0.62, 0.07, 0.16), '#bdb6a8', [-0.12, 0.035, 0.6]], [bx(0.56, 0.01, 0.1), '#5d93ad', [-0.12, 0.072, 0.6]]);
  return p;
}
/** École : longue salle de classe à véranda, mât et cour. */
function ecole() {
  const p = [[bx(1.5, 0.34, 0.5), '#efe2c4', [0, 0.16, -0.1]], [bx(1.5, 0.1, 0.504), '#b5583a', [0, 0.05, -0.1]], [bx(1.62, 0.03, 0.8), '#a8b0b6', [0, 0.36, 0.0], [0.09, 0, 0]]];
  for (let k = 0; k < 3; k++) {
    const x = -0.5 + k * 0.5;
    p.push([bx(0.1, 0.22, 0.012), '#2f6d92', [x - 0.14, 0.11, 0.155]], [bx(0.18, 0.1, 0.012), '#2f6d92', [x + 0.07, 0.2, 0.155]]);
  }
  for (const x of [-0.74, -0.37, 0, 0.37, 0.74]) p.push([bx(0.025, 0.32, 0.025), '#d8cbb0', [x, 0.16, 0.34]]);
  p.push([cy(0.008, 0.008, 0.7, 6), '#e5e8ea', [0.45, 0.35, 0.62]], [bx(0.06, 0.1, 0.004), '#1f8a4c', [0.485, 0.63, 0.62]], [bx(0.06, 0.1, 0.004), '#f2ce2e', [0.545, 0.63, 0.62]], [bx(0.06, 0.1, 0.004), '#c8342c', [0.605, 0.63, 0.62]]);
  return p;
}
/** Poste de santé : bâtiment blanc à croix verte. */
function poste() {
  const p = [[bx(0.85, 0.34, 0.5), '#f4f3ee', [0, 0.16, 0]], [bx(0.92, 0.03, 0.62), '#c9cfd3', [0, 0.345, 0.03]], [bx(0.85, 0.05, 0.504), '#2f8f62', [0, 0.28, 0]], [bx(0.12, 0.22, 0.012), '#5b7f92', [0, 0.11, 0.252]]];
  p.push([bx(0.12, 0.036, 0.012), '#1f9a5a', [0, 0.44, 0.27]], [bx(0.036, 0.12, 0.012), '#1f9a5a', [0, 0.44, 0.27]], [bx(0.02, 0.05, 0.01), '#9aa2a8', [0, 0.37, 0.265]]);
  for (const x of [-0.27, 0.27]) p.push([bx(0.16, 0.12, 0.012), VITRE, [x, 0.18, 0.252]]);
  return p;
}
/** Étal de marché : quatre poteaux, toile rayée, cageots de légumes. */
function etal(v) {
  const c = ['#c94f36', '#2f7da6', '#d9a22e'][v % 3];
  const p = [];
  for (const x of [-0.13, 0.13]) for (const z of [-0.09, 0.09]) p.push([cy(0.006, 0.006, 0.24, 6), '#7a5a3a', [x, 0.12, z]]);
  for (let k = 0; k < 6; k++) p.push([bx(0.053, 0.008, 0.25), k % 2 ? '#f3ecdc' : c, [-0.1325 + k * 0.053, 0.245, 0], [0.16, 0, 0]]);
  p.push([bx(0.28, 0.012, 0.16), '#96704a', [0, 0.095, 0]]);
  ['#d8552f', '#6d9a3a', '#e0b13a', '#8c3f62'].forEach((h, k) => p.push([new THREE.SphereGeometry(0.03, 8, 6), h, [-0.1 + k * 0.066, 0.108, (k % 2) * 0.05 - 0.02], [0, 0, 0], [1, 0.6, 1.2]]));
  return p;
}
const BATIS = { ecole, poste, etal, maison, immeuble, case: caseRonde, phare, mosquee, forage };
export const matBati = () => unique('mat-bati', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, side: THREE.DoubleSide }));
/** Bâtiments : [type, x, z, angle, échelle, avant, apres, variante] ; `sol(x, z, t)` : hauteur du terrain. */
export function Batiments({ liste, sol: hauteurSol }) {
  const groupes = useMemo(() => {
    const m = new Map();
    for (const [type, x, z, a, e, avant, apres, v = 0] of liste) {
      const cle = `${type}-${v}`;
      if (!m.has(cle)) m.set(cle, { type, v, l: [] });
      const y0 = hauteurSol(x, z, 0);
      const y1 = hauteurSol(x, z, 1);
      m.get(cle).l.push({ x, z, a, e, avant, apres, y: (k) => y0 + (y1 - y0) * k - 0.02 });
    }
    return [...m.entries()];
  }, [liste, hauteurSol]);
  return groupes.map(([cle, { type, v, l }]) => <Exemplaires key={cle} geometrie={unique(`bati-${cle}`, () => fondre(BATIS[type](v)))} materiau={matBati()} l={l} />);
}

// ——— Pirogue, voitures, barrage ————————————————————————————————————————————————————————————————
const COULEURS_PIROGUE = [['#d8432f', '#f4d03f', '#2f7f5c'], ['#2c6fa8', '#f5f0e2', '#d8432f'], ['#f0b429', '#2f7f5c', '#f5f0e2']];
/** Pirogue de pêche sénégalaise : coque effilée relevée aux deux bouts, bandes peintes, bancs. */
export function Pirogue({ variante = 0, ...props }) {
  const geo = unique(`pirogue-${variante}`, () => {
    const [a, b, c] = COULEURS_PIROGUE[variante % 3].map((x) => new THREE.Color(x));
    const bois = new THREE.Color('#8a6a48');
    const n = 40;
    const m = 14;
    const pos = [];
    const col = [];
    const idx = [];
    for (let i = 0; i <= n; i++) {
      const u = (i / n) * 2 - 1;
      const w = 0.075 * Math.pow(Math.max(0, 1 - Math.abs(u) ** 2.4), 0.75);
      const releve = 0.13 * Math.abs(u) ** 3.2;
      const h = 0.085 + releve * 0.35;
      for (let j = 0; j <= m; j++) {
        const v = (j / m) * 2 - 1;
        const y = releve + h * Math.abs(v) ** 1.9;
        const z = w * Math.sign(v) * Math.abs(v) ** 0.62;
        pos.push(u * 0.46 + Math.sign(u) * releve * 0.25, y, z);
        const k = Math.abs(v);
        const q = k > 0.9 ? a : k > 0.76 ? b : k > 0.6 ? c : bois;
        col.push(q.r, q.g, q.b);
        if (i < n && j < m) {
          const o = i * (m + 1) + j;
          idx.push(o, o + 1, o + m + 1, o + m + 1, o + 1, o + m + 2);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const coque = g.toNonIndexed();
    const bancs = fondre([-0.2, -0.05, 0.1, 0.24].map((x) => [bx(0.022, 0.008, 0.135), '#b08c60', [x, 0.075, 0]]));
    bancs.deleteAttribute('uv');
    return mergeGeometries([coque, bancs]);
  });
  return <mesh geometry={geo} material={matBati()} castShadow receiveShadow {...props} />;
}
const roue = (x, z) => [cy(0.022, 0.022, 0.016, 12), '#1c1d20', [x, 0.022, z], [Math.PI / 2, 0, 0]];
const VEHICULES = {
  taxi: () => [[bx(0.2, 0.035, 0.085), '#f2c230', [0, 0.042, 0]], [bx(0.105, 0.035, 0.075), '#1c1d20', [-0.01, 0.075, 0]], [bx(0.1, 0.008, 0.077), '#f2c230', [-0.01, 0.094, 0]], ...[[0.062, 0.04], [0.062, -0.04], [-0.062, 0.04], [-0.062, -0.04]].map((p) => roue(...p))],
  voiture: () => [[bx(0.2, 0.035, 0.085), '#e8ebee', [0, 0.042, 0]], [bx(0.11, 0.035, 0.075), '#27323d', [-0.012, 0.075, 0]], [bx(0.105, 0.008, 0.077), '#e8ebee', [-0.012, 0.094, 0]], ...[[0.062, 0.04], [0.062, -0.04], [-0.062, 0.04], [-0.062, -0.04]].map((p) => roue(...p))],
  // Car rapide : avant bleu, bas bleu, haut jaune.
  car: () => [[bx(0.26, 0.05, 0.1), '#2b62a8', [-0.02, 0.05, 0]], [bx(0.26, 0.07, 0.1), '#f0c02c', [-0.02, 0.11, 0]], [bx(0.24, 0.035, 0.103), '#22303c', [-0.02, 0.112, 0]], [bx(0.07, 0.05, 0.09), '#2b62a8', [0.14, 0.05, 0]], [bx(0.27, 0.012, 0.106), '#f5f2e6', [-0.02, 0.15, 0]], ...[[0.11, 0.045], [0.11, -0.045], [-0.1, 0.045], [-0.1, -0.045]].map((p) => roue(...p))],
};
/** Voitures qui roulent d'un bord à l'autre ; `voie(x, sens)` renvoie [y, z]. */
export function Circulation({ voie, l, voitures = ['taxi', 'car', 'voiture', 'taxi', 'voiture', 'car'], de = -3 }) {
  const refs = useRef([]);
  const { anime } = useAmbiance();
  useFrame(() => {
    refs.current.forEach((g, i) => {
      if (!g) return;
      const sens = i % 2 ? -1 : 1;
      const portee = l / 2 - 0.15 - de;
      const t = ((anime ? TEMPS.value * (0.32 + (i % 3) * 0.05) : 0) + (i * portee) / voitures.length + i * 0.37) % portee;
      const x = sens > 0 ? de + t : l / 2 - 0.15 - t;
      const [y, z] = voie(x, sens);
      const [, z2] = voie(x + 0.05 * sens, sens);
      g.position.set(x, y, z);
      g.rotation.y = -Math.atan2(z2 - z, 0.05 * sens);
      // La voiture apparaît et s'efface en douceur au bout de la route.
      g.scale.setScalar(Math.max(0.01, lisse(0, 0.25, t) * lisse(portee, portee - 0.25, t)));
    });
  });
  return voitures.map((v, i) => <mesh key={i} ref={(g) => (refs.current[i] = g)} geometry={unique(`vehicule-${v}`, () => fondre(VEHICULES[v]()))} material={matBati()} castShadow />);
}
/** Barrage à portes en travers d'un cours d'eau (le long de z). */
export function Barrage({ longueur = 1.9, ...props }) {
  const geo = unique(`barrage-${longueur}`, () => {
    const p = [[bx(0.24, 0.05, longueur), '#c9c5ba', [0, 0.52, 0]], [bx(0.015, 0.05, longueur), '#8f979d', [0.11, 0.57, 0]], [bx(0.015, 0.05, longueur), '#8f979d', [-0.11, 0.57, 0]]];
    const n = 6;
    for (let k = 0; k <= n; k++) {
      const z = -longueur / 2 + (k / n) * longueur;
      p.push([bx(0.3, 1.0, 0.07), '#bdb8ab', [0, 0.02, z]], [bx(0.1, 0.22, 0.06), '#d6d2c7', [0, 0.65, z]]);
      if (k < n) p.push([bx(0.03, 0.5, longueur / n - 0.07), '#3f6f8d', [0.05, 0.02, z + longueur / n / 2]]);
    }
    p.push([bx(0.08, 0.05, longueur + 0.06), '#6d767d', [0, 0.78, 0]]);
    return fondre(p);
  });
  return <mesh geometry={geo} material={matBati()} castShadow receiveShadow {...props} />;
}

// ——— Épingle ——————————————————————————————————————————————————————————————————————————————————
/** Épingle d'un repère de la maquette : grossit quand elle est choisie, anneau blanc si le relevé est juste. */
const OU = new THREE.Vector3();
export function Epingle({ haut, couleur, choisi, ok }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const e = choisi ? 1.35 : 1;
  useFrame(({ camera }) => {
    if (!ref.current) return;
    // Vue du sol : l'épingle proche rapetisse pour ne pas cacher le paysage.
    const loin = camera.position.distanceTo(ref.current.getWorldPosition(OU));
    ref.current.scale.setScalar(e * Math.min(1, Math.max(0.16, loin / 12)));
    ref.current.position.y = haut + (choisi && anime ? Math.abs(Math.sin(TEMPS.value * 3)) * 0.06 : 0);
  });
  return (
    <group ref={ref} position={[0, haut, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[0.135, 24, 18]} />
        <meshPhysicalMaterial color={couleur} roughness={0.25} clearcoat={0.8} emissive={couleur} emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, -0.18, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.075, 0.23, 18]} />
        <meshPhysicalMaterial color={couleur} roughness={0.3} emissive={couleur} emissiveIntensity={0.2} />
      </mesh>
      {ok && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.175, 0.02, 8, 32]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

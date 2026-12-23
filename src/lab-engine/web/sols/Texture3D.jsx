'use client';
// Dans la motte : un petit cube de terre très grossi (sables, limons, argiles, humus, eau, air) et la
// même terre mouillée roulée sur une planche.
import { useThree } from '@react-three/fiber';
import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { retenue } from '@/lab-engine/models/sols/modele';
import { Suiveur } from '../anatomie/pieces';
import { useLiberer, useVers } from '../fougere/pieces';
import { peindre } from '../respiration/flux3d';
import { Laboratoire } from '../svt3d/Ambiance';
import { alea, fbm3, lisse } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { bosseler, rocher } from '../svt3d/geometrie';
import { bois, repeter, sol } from '../svt3d/textures';
import { useVerre } from '../svt3d/verrerie';
import { FondSalle, couleurTerre } from './pieces';

const C = 4; // côté du cube
const D = C / 2;
export const cadrageTexture = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 14.6 * (etroit ? 0.94 / aspect : 1);
  const cible = [etroit ? d * 0.045 : 0.15, 1.75 - (aspect < 0.9 ? d * 0.1 : 0.9), 0.6];
  return { position: [cible[0] + d * 0.3, cible[1] + d * 0.38, cible[2] + d * 0.87], cible };
};
export const LIMITES_TEXTURE = { min: 2, max: 28, polaire: 1.52 };

/** Place les constituants dans le cube : sables tassés, puis humus, limons, argiles et eau dans les vides. */
function ranger(c, qualite) {
  const r = alea(5);
  const k = qualite === 'haute' ? 1 : 0.6;
  // Sables et miettes d'humus : écartés les uns des autres par petites poussées.
  const gros = [];
  const n = Math.round(c.sable * 1.5);
  for (let i = 0; i < n; i++) gros.push({ t: 'sable', q: 0.27 + 0.23 * r() });
  for (let i = 0; i < Math.round(c.humus * 5); i++) gros.push({ t: 'humus', q: 0.13 + 0.17 * r() });
  gros.forEach((g) => (g.p = [0, 1, 2].map(() => (r() * 2 - 1) * (D - g.q))));
  for (let it = 0; it < 46; it++)
    for (let i = 0; i < gros.length; i++)
      for (let j = 0; j < i; j++) {
        const [a, b] = [gros[i], gros[j]];
        const e = [0, 1, 2].map((q) => a.p[q] - b.p[q]);
        const d = Math.hypot(...e) || 1e-3;
        const m = (a.q + b.q) * 0.97 - d;
        if (m <= 0) continue;
        for (let q = 0; q < 3; q++) {
          a.p[q] = Math.max(a.q - D, Math.min(D - a.q, a.p[q] + (e[q] / d) * m * 0.5));
          b.p[q] = Math.max(b.q - D, Math.min(D - b.q, b.p[q] - (e[q] / d) * m * 0.5));
        }
      }
  const libre = (p, q) => gros.every((g) => (g.p[0] - p[0]) ** 2 + (g.p[1] - p[1]) ** 2 + (g.p[2] - p[2]) ** 2 > (g.q + q * 0.6) ** 2);
  // Les petits constituants ne se voient que près des faces du cube.
  const tirer = (nb, q) => {
    const l = [];
    for (let g = 0; l.length < nb && g < nb * 5; g++) {
      const p = [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1].map((x) => x * (D - q));
      const f = Math.floor(r() * 3);
      p[f] = (r() < 0.12 ? -1 : 1) * (D - q - r() ** 1.6 * 1.3);
      if (libre(p, q)) l.push([p, q * (0.65 + 0.7 * r()), r() * 6.28, r() * 6.28]);
    }
    return l;
  };
  const contacts = [];
  const voulue = Math.round((retenue(c) / 250) * 210 * k);
  for (let i = 0; i < gros.length; i++)
    for (let j = 0; j < i; j++) {
      const [a, b] = [gros[i], gros[j]];
      const d = Math.hypot(...a.p.map((x, q) => x - b.p[q]));
      if (d < (a.q + b.q) * 1.06) contacts.push([a.p.map((x, q) => x + ((b.p[q] - x) * a.q) / (a.q + b.q)), 0.17 + 0.05 * r(), 0, 0]);
    }
  // L'eau tient d'abord aux points de contact ; on montre ceux des faces visibles.
  const eau = contacts.sort((a, b) => Math.max(...b[0]) - Math.max(...a[0])).slice(0, voulue);
  eau.push(...tirer(Math.max(0, voulue - eau.length), 0.15));
  return { sable: gros.filter((g) => g.t === 'sable'), humus: gros.filter((g) => g.t === 'humus'), limon: tirer(Math.round(c.limon * 42 * k), 0.075), argile: tirer(Math.round(c.argile * 58 * k), 0.06), eau };
}
function Nuage({ geo, mat, liste, ombre = true }) {
  const o = useMemo(() => new THREE.Object3D(), []);
  if (!liste.length) return null;
  return (
    <instancedMesh
      key={liste.length}
      ref={(x) => {
        if (!x || x.userData.l === liste) return;
        liste.forEach((e, i) => {
          const [p, q, a, b] = Array.isArray(e) ? e : [e.p, e.q, i * 2.1, i * 0.7];
          o.position.set(...p);
          o.rotation.set(a, b, 0);
          o.scale.setScalar(q);
          o.updateMatrix();
          x.setMatrixAt(i, o.matrix);
          if (mat.userData.teintes) x.setColorAt(i, mat.userData.teintes[i % mat.userData.teintes.length]);
        });
        x.instanceMatrix.needsUpdate = true;
        if (x.instanceColor) x.instanceColor.needsUpdate = true;
        x.computeBoundingSphere();
        x.userData.l = liste;
      }}
      args={[geo, mat, liste.length]}
      castShadow={ombre}
      receiveShadow={ombre}
    />
  );
}
const teinte = (m, l) => Object.assign(m, { userData: { teintes: l.map((h) => new THREE.Color(h)) } });

function Cube({ c, qualite }) {
  const verre = useVerre({ opacite: 0.05, bord: 0.4 });
  const g = useMemo(
    () => ({
      sable: bosseler(new THREE.SphereGeometry(1, 30, 22), 0.2, 1.3, 3),
      humus: bosseler(new THREE.SphereGeometry(1, 26, 18), 0.6, 2.4, 8),
      limon: bosseler(new THREE.IcosahedronGeometry(1, 1), 0.25, 1.5, 2),
      argile: new THREE.CylinderGeometry(1.25, 1.25, 0.24, 6),
      eau: new THREE.SphereGeometry(1, 14, 10),
      matrice: bosseler(new THREE.BoxGeometry(C - 0.12, C - 0.12, C - 0.12, 34, 34, 34), 0.05, 1.6, 3),
      cadre: new THREE.EdgesGeometry(new THREE.BoxGeometry(C + 0.02, C + 0.02, C + 0.02)),
      boite: new THREE.BoxGeometry(C + 0.03, C + 0.03, C + 0.03),
    }),
    [],
  );
  useLiberer(g);
  const m = useMemo(
    () => ({
      sable: teinte(new THREE.MeshPhysicalMaterial({ roughness: 0.38, clearcoat: 0.35, clearcoatRoughness: 0.4 }), ['#d9bb7e', '#cf9f5a', '#e6d2a4', '#b98445', '#cbb083', '#a98a60']),
      humus: teinte(new THREE.MeshStandardMaterial({ roughness: 1 }), ['#2a190c', '#3b2412', '#1f1208']),
      limon: teinte(new THREE.MeshStandardMaterial({ roughness: 0.8 }), ['#b89468', '#a7835a', '#c6a57c']),
      argile: teinte(new THREE.MeshStandardMaterial({ roughness: 0.55 }), ['#8f5d43', '#7c4f3a', '#a06c50']),
      eau: new THREE.MeshPhysicalMaterial({ color: '#2f8fdc', transparent: true, opacity: 0.7, roughness: 0.04, clearcoat: 1, depthWrite: false }),
      matrice: new THREE.MeshStandardMaterial({ ...repeter(sol('boue'), 1.2), roughnessMap: null, roughness: 0.8, transparent: true }),
    }),
    [],
  );
  useLiberer(m);
  const l = useMemo(() => ranger(c, qualite), [c, qualite]);
  const pate = lisse(14, 38, c.argile + c.limon * 0.25);
  const ref = useRef();
  const fond = useMemo(() => new THREE.Color('#e8c0a6').lerp(new THREE.Color('#ffe2b8'), c.limon / 100).lerp(new THREE.Color('#40291a'), Math.min(0.75, c.humus / 11)), [c]);
  useVers(pate, 5, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.02;
    m.matrice.opacity = v;
    m.matrice.depthWrite = v > 0.9;
    m.matrice.color.copy(fond);
  });
  return (
    <group>
      <Nuage geo={g.sable} mat={m.sable} liste={l.sable} />
      <Nuage geo={g.humus} mat={m.humus} liste={l.humus} />
      <Nuage geo={g.limon} mat={m.limon} liste={l.limon} />
      <Nuage geo={g.argile} mat={m.argile} liste={l.argile} />
      <Nuage geo={g.eau} mat={m.eau} liste={l.eau} ombre={false} />
      <mesh ref={ref} geometry={g.matrice} material={m.matrice} receiveShadow />
      <mesh geometry={g.boite} material={verre} renderOrder={6} />
      <lineSegments geometry={g.cadre}>
        <lineBasicMaterial color="#e9f4ff" />
      </lineSegments>
    </group>
  );
}

/** Terre mouillée façonnée : miettes, boule, boudin cassé ou anneau. */
function geoMotte(forme) {
  const r = alea(3);
  if (forme === 'coule') {
    const gs = [bosseler(new THREE.SphereGeometry(1, 60, 24, 0, 6.283, 0, 1.571), 0.12, 3, 2).scale(1.05, 0.42, 0.8)];
    for (let i = 0; i < 90; i++) {
      const a = r() * 6.28;
      const k = 0.55 + r() * 0.75;
      gs.push(rocher(0.05 + r() * 0.09, i + 1, { detail: 1, aplati: 0.8 }).translate(Math.cos(a) * k * 1.1, 0.04 + Math.max(0, 0.36 * (1 - k)), Math.sin(a) * k * 0.8));
    }
    return mergeSimple(gs.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => (g.deleteAttribute('uv'), g)));
  }
  if (forme === 'boule') return bosseler(bosseler(new THREE.IcosahedronGeometry(0.62, 24), 0.07, 1.6, 4), 0.03, 6, 9).translate(0, 0.58, 0);
  const cylindre = (pts, q) => bosseler(tube(pts, q, q, 26, 80), 0.022, 3.4, 5);
  if (forme === 'casse') {
    const a = cylindre([[-1.35, 0.2, 0.25], [-0.9, 0.2, 0.02], [-0.35, 0.2, -0.12]], 0.2);
    const b = cylindre([[-0.17, 0.2, -0.14], [0.35, 0.2, -0.02], [0.75, 0.2, 0.24]], 0.2);
    const c = cylindre([[0.92, 0.2, 0.42], [1.1, 0.2, 0.72], [1.18, 0.2, 1.02]], 0.2);
    return mergeSimple([a, b, c]);
  }
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const a = 0.12 + (i / 24) * (6.283 - 0.2);
    pts.push([Math.cos(a) * 0.8, 0.2, Math.sin(a) * 0.8]);
  }
  return cylindre(pts, 0.19);
}
function Motte({ forme, c }) {
  const g = useMemo(() => {
    const q = couleurTerre(c).multiplyScalar(0.62); // terre mouillée
    return { m: peindre(geoMotte(forme), (x, y, z) => q.clone().multiplyScalar(0.75 + 0.55 * fbm3(x * 5, y * 5, z * 5) + 0.25)), p: new THREE.BoxGeometry(3.7, 0.16, 2.5) };
  }, [forme, c]);
  useLiberer(g);
  const planche = useMemo(() => repeter(bois('clair'), 1.4, 0.9), []);
  const ref = useRef();
  useVers(1, 6, (v) => ref.current?.scale.setScalar(Math.max(0.01, v)));
  return (
    <group>
      <mesh geometry={g.p} position={[0, 0.08, 0]} castShadow receiveShadow>
        <meshStandardMaterial {...planche} roughness={0.55} />
      </mesh>
      <group position={[0, 0.16, 0]} ref={ref}>
        <mesh geometry={g.m} castShadow receiveShadow>
          <meshPhysicalMaterial vertexColors roughness={forme === 'coule' ? 0.95 : 0.55} clearcoat={forme === 'coule' ? 0 : 0.25} clearcoatRoughness={0.5} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
const CUBE = [0.35, 2.35, -1.1];
const MOTTE = [-1.75, 0, 2.75];

export default function Texture3D({ s, res, calque, choisi }) {
  const { size } = useThree();
  const c = res.terre;
  const l = useMemo(() => ranger(c, 'basse'), [c]);
  const reperes = useMemo(() => {
    // Un exemple bien visible de chaque constituant : sur la face avant, et loin des autres repères.
    const pris = [];
    const choix = (liste) => {
      const cand = liste.map((e) => (Array.isArray(e) ? { p: e[0], q: e[1] } : e)).filter((e) => e.p[2] + e.q > D - 0.55 && Math.abs(e.p[0]) < 1.7);
      const m = (cand.length ? cand : liste.map((e) => (Array.isArray(e) ? { p: e[0], q: e[1] } : e))).map((e) => [e, Math.min(9, ...pris.map((x) => Math.hypot(x[0] - e.p[0], 1.6 * (x[1] - e.p[1])))) + e.p[2] * 0.6]).sort((a, b) => b[1] - a[1])[0]?.[0];
      if (m) pris.push(m.p);
      return m ? [m.p[0], m.p[1], m.p[2] + m.q * 0.8] : null;
    };
    return Object.fromEntries(['sable', 'humus', 'limon', 'argile', 'eau'].map((k) => [k, choix(l[k])]));
  }, [l]);
  const ids = useMemo(() => ['sable', 'limon', 'argile', 'humus', 'eau'].filter((k) => reperes[k] && (k === 'eau' || c[k] >= 1)), [reperes, c]);
  const ancre = useCallback(
    (k, _oeil, sortie) => {
      if (!reperes[k]) return false;
      sortie.set(reperes[k][0] + CUBE[0], reperes[k][1] + CUBE[1], reperes[k][2] + CUBE[2]);
      return true;
    },
    [reperes],
  );
  return (
    <>
      <Laboratoire table={[36, 18]} plateau="resine" etendueOmbres={7} fond={false} />
      <FondSalle echelle={1.6} y={3} />
      <group position={CUBE}>
        <Cube c={c} qualite={size.width >= 600 ? 'haute' : 'basse'} />
      </group>
      <mesh position={[CUBE[0], 0.14, CUBE[2]]} castShadow receiveShadow>
        <boxGeometry args={[C + 0.5, 0.28, C + 0.5]} />
        <meshStandardMaterial color="#1d2530" roughness={0.4} metalness={0.3} />
      </mesh>
      <group position={MOTTE}>
        <Motte key={res.toucher} forme={res.toucher} c={c} />
      </group>
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}

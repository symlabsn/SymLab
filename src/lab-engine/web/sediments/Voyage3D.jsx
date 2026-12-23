'use client';
// Le voyage des grains : une maquette coupée le long du cours d'eau, de la montagne au large. Les galets
// s'arrêtent les premiers, l'argile la dernière. La pente et le débit déplacent les dépôts.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { GRAINS, ZONES, vitesse } from '@/lab-engine/models/sediments/modele';
import { useLiberer, useVers } from '../fougere/pieces';
import { FondFlou } from '../respiration/decors';
import { Chevalet } from '../sols/pieces';
import { TEMPS, Exterieur, useAmbiance } from '../svt3d/Ambiance';
import { alea, clamp, fbm2, lisse } from '../svt3d/bruit';
import { Bosquets } from '../svt3d/diorama';
import { rocher } from '../svt3d/geometrie';
import { repeter, rgb, sol, vaguelettes } from '../svt3d/textures';
import { matiere } from './matieres';

const [L, P, BAS] = [12, 4.4, -2.5];
const AV = P / 2; // face coupée, au milieu du cours d'eau
const X = (s) => -L / 2 + s * L;
const S = (x) => x / L + 0.5;
export const COULEURS = { galets: '#8f7f6c', graviers: '#b98e5c', sable: '#e8c67c', limon: '#a07a4c', argile: '#7f8c96' };
export const cadrageVoyage = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 19.4 * (etroit ? 1.02 / aspect : 1);
  const cible = [etroit ? 0.15 : 0.6, 0.1 + (aspect < 0.9 ? -d * 0.05 : -0.75), 0.6];
  return { position: [cible[0] + d * 0.1, cible[1] + d * 0.4, cible[2] + d * 0.91], cible };
};
export const LIMITES_VOYAGE = { min: 2.5, max: 40, polaire: 1.5 };

/** Lit du cours d'eau, puis fond de la mer. */
const hautLit = (pente) => 1.15 + 1.35 * (pente / 5) ** 0.6;
const lit = (s, pente) => (s < 0.6 ? -0.24 + hautLit(pente) * ((0.6 - s) / 0.6) ** 1.7 : -0.24 - 1.45 * lisse(0.6, 1, s));
const surface = (s, pente) => Math.max(0, lit(s, pente) + 0.24);
const largeur = (s) => 0.34 + 0.32 * lisse(0.2, 0.5, s) + 5.5 * lisse(0.58, 0.78, s) ** 1.5;
function hauteurSol(x, z, pente) {
  const s = S(x);
  const b = lit(s, pente);
  const d = AV - z - 0.1 * Math.sin(x * 2.1);
  const w = largeur(s);
  if (d < w) return b + 0.3 * clamp(d / w) ** 3;
  const e = d - w;
  const mont = lisse(0.42, 0.02, s);
  const n = fbm2(x * 0.75 + 3, z * 0.75);
  const rive = 0.3 + (0.12 + 0.9 * mont) * Math.min(e, 3.4) * (0.75 + 0.6 * n) + 0.5 * mont * Math.abs(fbm2(x * 1.7, z * 1.7 + 5)) * Math.min(1, e);
  return b + rive * (s > 0.6 ? 1 - 0.75 * lisse(0.6, 0.8, s) : 1);
}
const T = { roc: rgb('#8b7f74'), herbe: rgb('#7f9a45'), sec: rgb('#b7a45c'), sable: rgb('#dcc189'), fond: rgb('#a08a62'), sombre: rgb('#5f574f') };
const mel = (a, b, t) => a.map((x, i) => x + (b[i] - x) * clamp(t));
function geoTerrain(pente) {
  const [nx, nz] = [190, 74];
  const g = new THREE.PlaneGeometry(L, P, nx, nz).rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) p.setY(i, hauteurSol(p.getX(i), p.getZ(i), pente));
  g.computeVertexNormals();
  const n = g.attributes.normal;
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const s = S(x);
    const f = fbm2(x * 2.2, z * 2.2);
    let k = mel(T.herbe, T.sec, 0.35 + 0.8 * f + 0.4 * lisse(0.3, 0.6, s));
    k = mel(k, T.roc, lisse(0.86, 0.66, n.getY(i)) + lisse(1.7, 2.6, y + f) * 0.7);
    const eau = y - surface(s, pente);
    k = mel(k, T.sable, lisse(0.14, 0.02, eau) * lisse(0.4, 0.6, s) + lisse(0.05, 0, eau) * 0.6);
    k = mel(k, T.fond, lisse(0, -0.5, eau));
    c.setRGB(k[0] * (0.92 + 0.2 * f), k[1] * (0.92 + 0.2 * f), k[2] * (0.92 + 0.2 * f), THREE.SRGBColorSpace);
    col.set([c.r, c.g, c.b], i * 3);
    uv.setXY(i, x, z);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
/** Bande verticale le long de la face coupée, entre deux profils. */
function bande(haut, bas, z, { de = 0, a = 1, n = 220, sens = 1 } = {}) {
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= n; i++) {
    const s = de + ((a - de) * i) / n;
    const [h, b] = [haut(s), bas(s)];
    for (let j = 0; j <= 8; j++) {
      const y = h + ((b - h) * j) / 8;
      pos.push(X(s), y, z);
      uv.push(X(s) * 0.4, y * 0.4);
      if (i < n && j < 8) {
        const q = i * 9 + j;
        if (sens > 0) idx.push(q, q + 1, q + 9, q + 9, q + 1, q + 10);
        else idx.push(q, q + 9, q + 1, q + 9, q + 10, q + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
/** Côté du bloc, à x fixe. */
function cote(x, pente, haut) {
  const n = 60;
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= n; i++) {
    const z = AV - (i / n) * P;
    const h = haut(x, z, pente);
    pos.push(x, h, z, x, BAS, z);
    uv.push(z * 0.4, h * 0.4, z * 0.4, BAS * 0.4);
    if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function geoSurface(pente) {
  const [nx, nz] = [150, 40];
  const g = new THREE.PlaneGeometry(L, P, nx, nz).rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, surface(S(p.getX(i)), pente));
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * 0.5, p.getZ(i) * 0.5);
  g.computeVertexNormals();
  return g;
}
function Eau({ pente, debit }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const g = useMemo(() => ({ haut: geoSurface(pente), face: bande((s) => surface(s, pente), (s) => lit(s, pente), AV + 0.012) }), [pente]);
  useLiberer(g);
  const m = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.needsUpdate = true;
    return {
      haut: new THREE.MeshPhysicalMaterial({ color: '#3f8fb0', transparent: true, opacity: 0.66, roughness: 0.12, clearcoat: 1, normalMap: n, normalScale: new THREE.Vector2(0.45, 0.45), depthWrite: false }),
      face: new THREE.MeshPhysicalMaterial({ color: '#4fa3c4', transparent: true, opacity: 0.42, roughness: 0.1, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }),
    };
  }, []);
  useLiberer(m);
  useFrame(() => {
    if (!anime) return;
    m.haut.normalMap.offset.x = -TEMPS.value * (0.1 + 0.12 * (debit / 100) ** 0.4);
    invalidate();
  });
  return (
    <>
      <mesh geometry={g.haut} material={m.haut} renderOrder={2} receiveShadow />
      <mesh geometry={g.face} material={m.face} renderOrder={3} />
    </>
  );
}
/** Écume du torrent : d'autant plus que l'eau va vite. */
function Ecume({ pente, debit }) {
  const { anime } = useAmbiance();
  const N = 260;
  const ref = useRef();
  const g = useMemo(() => new THREE.IcosahedronGeometry(0.03, 1), []);
  const o = useMemo(() => new THREE.Object3D(), []);
  const q = useMemo(() => {
    const r = alea(6);
    return Array.from({ length: N }, () => [r(), r(), 0.6 + r()]);
  }, []);
  useFrame(() => {
    if (!ref.current) return;
    const v0 = vitesse(debit, pente, 0.05);
    const n = Math.round(N * clamp((v0 - 0.8) / 5));
    ref.current.count = n;
    for (let i = 0; i < n; i++) {
      const [a, b, k] = q[i];
      const s = ((a + (anime ? TEMPS.value * 0.05 * k : 0)) % 1) * 0.42;
      const z = AV - 0.03 - b * largeur(s) * 0.9;
      o.position.set(X(s), surface(s, pente) + 0.02 + 0.03 * Math.sin(a * 90 + TEMPS.value * 7 * k), z);
      o.scale.setScalar(k * (0.6 + 0.6 * Math.sin((s / 0.42) * Math.PI)));
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[g, undefined, N]} frustumCulled={false} renderOrder={4}>
      <meshStandardMaterial color="#ffffff" roughness={0.5} transparent opacity={0.85} />
    </instancedMesh>
  );
}
const RAYON = { galets: 0.105, graviers: 0.055, sable: 0.036, limon: 0.024, argile: 0.017 };
const NOMBRE = { galets: 26, graviers: 60, sable: 120, limon: 150, argile: 170 };
/** Hauteur du grain dans l'eau : roulé sur le fond, par bonds, ou en suspension. */
const NIVEAU = { galets: 0, graviers: 0.16, sable: 0.4, limon: 0.85, argile: 0.95 };
function Flot({ id, s0, pente, debit, actif, choisi }) {
  const { anime, qualite } = useAmbiance();
  const { invalidate } = useThree();
  const N = Math.round(NOMBRE[id] * (qualite === 'haute' ? 1 : 0.6));
  const r = RAYON[id];
  const ref = useRef();
  const g = useMemo(() => (id === 'galets' || id === 'graviers' ? rocher(r, id === 'galets' ? 4 : 9, { detail: 3, aplati: 0.75, rugosite: 0.12 }) : new THREE.IcosahedronGeometry(r, 1)), [id, r]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const depart = useRef(null);
  const q = useMemo(() => {
    const a = alea(GRAINS.findIndex((x) => x.id === id) * 7 + 3);
    return Array.from({ length: N }, () => [a(), a(), a(), 0.75 + 0.5 * a()]);
  }, [N, id]);
  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    m.visible = actif;
    if (!actif) {
      depart.current = null;
      return;
    }
    depart.current ??= anime ? TEMPS.value : TEMPS.value - 60;
    const t = TEMPS.value - depart.current;
    const v = 0.055 * (debit / 100) ** 0.2;
    for (let i = 0; i < N; i++) {
      const [a, b, c, k] = q[i];
      // Le voyage recommence sans cesse ; les grains arrivés restent posés un moment.
      const duree = Math.max(0.25, s0 + 0.1) / (v * k);
      const T0 = t - a * duree * 0.7;
      const u = T0 < 0 ? 0 : ((T0 % (duree * 1.35)) * v * k);
      const s = Math.min(u, s0 + (b - 0.5) * 0.06 * (0.5 + s0));
      const S1 = clamp(s, 0.002, 0.996);
      const fond = lit(S1, pente) + r * 0.7;
      const prof = Math.max(0.02, surface(S1, pente) - lit(S1, pente) - r * 1.4);
      const reste = clamp((s0 - S1) / 0.1);
      const saut = id === 'graviers' || id === 'galets' ? NIVEAU[id] * Math.abs(Math.sin(u * 60 + a * 9)) : NIVEAU[id] * (0.25 + 0.75 * c);
      const y = fond + prof * saut * Math.min(1, reste * 1.4) * (S1 > 0.62 ? Math.min(1, 0.5 / prof + 0.35) + (id === 'argile' || id === 'limon' ? 0.3 : 0) : 1);
      o.position.set(X(S1), Math.min(y, surface(S1, pente) - r), AV + 0.03 - c * Math.min(1.7, largeur(S1) * 0.75));
      o.rotation.set(a * 6, b * 6, reste > 0 ? -u * 90 * k : a * 6);
      o.scale.setScalar(T0 < 0 ? 0 : (choisi ? 1.45 : 1) * (0.8 + 0.4 * b));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
    if (anime) invalidate();
  });
  return (
    <instancedMesh key={N} ref={ref} args={[g, undefined, N]} frustumCulled={false} castShadow={id === 'galets'}>
      <meshStandardMaterial color={COULEURS[id]} roughness={0.7} emissive={choisi ? '#ffb000' : '#000000'} emissiveIntensity={choisi ? 0.55 : 0} />
    </instancedMesh>
  );
}
/** Dépôt d'une classe de grains, étalé sur le fond et visible sur la coupe. */
function Depot({ id, s0, pente, actif, rang, onSelect }) {
  const l = { galets: 0.055, graviers: 0.05, sable: 0.06, limon: 0.075, argile: 0.09 }[id];
  const e = { galets: 0.24, graviers: 0.18, sable: 0.3, limon: 0.24, argile: 0.18 }[id];
  const g = useMemo(() => {
    const de = clamp(s0 - l * 1.25, 0, 0.9);
    const a = clamp(s0 + l * 1.25, 0.1, 1);
    const m = (de + a) / 2;
    const forme = (s) => e * Math.max(0, 1 - ((s - m) / ((a - de) / 2)) ** 2) ** 0.9;
    const base = (s) => lit(s, pente) - 0.02;
    const face = bande((s) => base(s) + forme(s), base, AV + 0.02, { de, a, n: 50 });
    // Dessus : même profil, qui s'amincit vers le fond de la maquette.
    const [nx, nz] = [40, 16];
    const pos = [];
    const uv = [];
    const idx = [];
    for (let i = 0; i <= nx; i++)
      for (let j = 0; j <= nz; j++) {
        const s = de + ((a - de) * i) / nx;
        const w = Math.min(2.6, largeur(s) * 0.92);
        const z = AV + 0.02 - (j / nz) * w;
        const f = Math.min(forme(s), e * 0.8) * (1 - (j / nz) ** 2) * (0.88 + 0.24 * fbm2(X(s) * 3, z * 3)) - (j / nz) * 0.05 * (1 + 1.6 * fbm2(X(s) * 2.4 + 7, z * 2.4));
        pos.push(X(s), hauteurSol(X(s), z, pente) - 0.02 + f, z);
        uv.push(X(s) * 0.4, z * 0.4);
        if (i < nx && j < nz) {
          const q = i * (nz + 1) + j;
          idx.push(q, q + nz + 1, q + 1, q + 1, q + nz + 1, q + nz + 2);
        }
      }
    const dessus = new THREE.BufferGeometry();
    dessus.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    dessus.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    dessus.setIndex(idx);
    dessus.computeVertexNormals();
    return { face, dessus, y: lit(m, pente) };
  }, [s0, l, e, pente]);
  useLiberer(g);
  const m = useMemo(() => {
    const t = matiere({ galets: 'galets', graviers: 'galets', sable: 'sable', limon: 'sable', argile: 'argile' }[id]);
    const k = { galets: 1.7, graviers: 4, sable: 1.4, limon: 2.2, argile: 1 }[id];
    return new THREE.MeshStandardMaterial({ ...repeter(t, k), color: { galets: '#ffffff', graviers: '#ffdcb0', sable: '#ffffff', limon: '#a3917a', argile: '#cfd8e0' }[id], roughness: 0.9, side: THREE.DoubleSide });
  }, [id]);
  const ref = useRef();
  useVers(actif ? 1 : 0, 0.7, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.02;
    ref.current.position.y = -(1 - v) * (e + 0.04) - rang * 0.002;
  });
  const clic = { onClick: (ev) => (ev.stopPropagation(), onSelect()), onPointerOver: () => (document.body.style.cursor = 'pointer'), onPointerOut: () => (document.body.style.cursor = '') };
  return (
    <group ref={ref}>
      <mesh geometry={g.face} material={m} receiveShadow {...clic} />
      <mesh geometry={g.dessus} material={m} receiveShadow {...clic} />
    </group>
  );
}
export default function Voyage3D({ s, res, actions }) {
  const p = s.pente;
  const g = useMemo(
    () => ({
      terrain: geoTerrain(p),
      face: bande((q) => lit(q, p), () => BAS, AV),
      gauche: cote(-L / 2, p, hauteurSol),
      droite: cote(L / 2, p, hauteurSol),
      arriere: bande((q) => hauteurSol(X(q), -P / 2, p), () => BAS, -P / 2, { sens: -1 }),
    }),
    [p],
  );
  useLiberer(g);
  const m = useMemo(() => {
    const t = repeter(sol('sable'), 0.6);
    return {
      haut: new THREE.MeshStandardMaterial({ normalMap: t.normalMap, vertexColors: true, roughness: 0.95, normalScale: new THREE.Vector2(0.6, 0.6) }),
      face: new THREE.MeshStandardMaterial({ ...repeter(sol('savane'), 0.7), color: '#a8937c', roughness: 0.95, side: THREE.DoubleSide }),
    };
  }, []);
  const arbres = useMemo(() => {
    const r = alea(17);
    const l = [];
    for (let i = 0; i < 130 && l.length < 46; i++) {
      const [x, z] = [-L / 2 + 0.3 + r() * L * 0.62, -P / 2 + 0.2 + r() * 3.1];
      const q = S(x);
      if (AV - z < largeur(q) + 0.35) continue;
      l.push({ type: q < 0.3 ? 'feuillu' : r() < 0.5 ? 'acacia' : 'feuillu', x, z, y: hauteurSol(x, z, p) - 0.02, e: 0.36 + r() * 0.28, a: r() * 6, avant: 1, apres: 1 });
    }
    return l;
  }, [p]);
  return (
    <>
      <Exterieur soleil={[-0.42, 0.78, 0.72]} etendueOmbres={10} cible={[0, 0, 0]} intensite={3.2} solVisible={false} horizon={false} />
      <FondFlou nom="mil" y={-5} />
      <mesh geometry={g.terrain} material={m.haut} receiveShadow castShadow />
      {['face', 'gauche', 'droite', 'arriere'].map((k) => (
        <mesh key={k} geometry={g[k]} material={m.face} receiveShadow />
      ))}
      <mesh position={[0, BAS - 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[L + 0.4, 0.2, P + 0.4]} />
        <meshStandardMaterial color="#5a3f28" roughness={0.6} />
      </mesh>
      <Bosquets key={p} arbres={arbres} />
      <Eau pente={p} debit={s.debit} />
      <Ecume pente={p} debit={s.debit} />
      {GRAINS.map((q, i) => (
        <group key={`${q.id}-${s.debit}-${p}`}>
          <Depot id={q.id} s0={res.depots[q.id].s} pente={p} actif={s.lache} rang={i} onSelect={() => actions.suivre(q.id)} />
          <Flot id={q.id} s0={res.depots[q.id].s} pente={p} debit={s.debit} actif={s.lache} choisi={s.suivi === q.id} />
        </group>
      ))}
      {ZONES.map((z, i) => (
        <Chevalet key={z.id} texte={`${z.nom} ${res.vitesses[i] < 0.05 ? '< 0,1' : res.vitesses[i].toFixed(1).replace('.', ',')} m/s`} largeur={2.3} hauteur={0.52} position={[X((z.de + Math.min(1, z.a)) / 2), Math.min(lit((z.de + Math.min(1, z.a)) / 2, p) - 0.95, -0.75), AV + 0.12]} />
      ))}
    </>
  );
}

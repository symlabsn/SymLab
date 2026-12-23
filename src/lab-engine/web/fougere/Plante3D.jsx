'use client';
// Une fougère au bord de l'eau, dans un bloc de terre coupé : frondes, crosses, rhizome, racines ; une
// pierre moussue ; une fronde cueillie que l'on retourne pour voir les sores. 1 unité = 1 dm.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Suiveur } from '../anatomie/pieces';
import { FondFlou } from '../respiration/decors';
import { peindre } from '../respiration/flux3d';
import { Exterieur, Interactif, avecVent, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2, fbm3, lisse } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { Herbes } from '../svt3d/flore';
import { rocher, terrain } from '../svt3d/geometrie';
import { Eau } from '../svt3d/objets';
import { repeter, sol } from '../svt3d/textures';
import { brinMousse, capsuleMousse, crosse, fronde, penne, soresPenne } from './geometrie';

const ZF = 1.5; // plan de coupe du bloc
const COUPEE = { p: [-3.05, 0.16, 0.95], L: 3.5 };
export const cadragePlante = (retournee) => (aspect) => {
  const etroit = aspect < 0.95;
  if (retournee) {
    const d = 4.6 * (etroit ? 1.08 / aspect : Math.max(1, 1.15 / aspect));
    const cible = [-1.35 + d * (etroit ? 0.09 : -0.03), 2.05 - d * (etroit ? 0.12 : 0.04), 3.25];
    return { position: [cible[0] + d * 0.05, cible[1] + d * 0.22, cible[2] + d * 0.97], cible };
  }
  const d = 12.4 * (etroit ? 1.1 / aspect : Math.max(1, 1.18 / aspect));
  const cible = [etroit ? 0.9 : -0.15, 1.75 - d * (etroit ? 0.1 : 0.035), 0];
  return { position: [cible[0] + d * 0.06, cible[1] + d * 0.17, d * 0.98], cible };
};
export const LIMITES_PLANTE = { min: 1, max: 24, polaire: 1.52 };

const RELIEF = (x, z) => 0.16 * fbm2(x * 0.5 + 3, z * 0.5) + 0.25 * lisse(0.4, -2.6, z) * lisse(-1, 3, x) - 0.55 * lisse(1.35, 0.55, Math.hypot(x + 3.4, (z + 1.6) * 1.1) / 1.25);
/** Frondes : azimut (0 = vers +x), longueur, hauteur de l'arc. */
const FRONDES = [
  [-0.35, 5.0, 3.5], [0.35, 4.6, 3.9], [2.75, 5.1, 3.6], [3.55, 4.7, 3.3], [1.25, 4.2, 4.6], [1.95, 4.4, 4.7], [-0.72, 4.0, 2.7], [3.92, 4.0, 2.6], [0.95, 4.9, 4.2], [2.3, 5.0, 4.1],
];
function pointsFronde([a, L, h], x0, z0) {
  const pts = [];
  const portee = Math.sqrt(Math.max(1, L * L - h * h * 0.55));
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const r = portee * (0.16 * t + 0.84 * t ** 1.9);
    pts.push([x0 + Math.cos(a) * r, -0.35 + h * Math.sin(Math.PI * 0.62 * t ** 0.82) * 1.02 + 0.35 * t, z0 - Math.sin(a) * r * 0.85]);
  }
  return pts;
}
function useFeuillage() {
  return useMemo(() => {
    const m = [];
    const tiges = [];
    FRONDES.forEach((f, i) => {
      const x0 = -0.55 + i * 0.13;
      const g = fronde({ points: pointsFronde(f, x0, ZF - 0.3 - (i % 3) * 0.12), L: 0.92 + 0.12 * (f[1] - 4), n: 21, nu: 0.3, graine: i + 1 });
      m.push(...g.matrices);
      tiges.push(g.rachis);
    });
    return { matrices: m, tiges: mergeSimple(tiges) };
  }, []);
}
const vert = (geo, a = '#3f7f22', b = '#86b53e') => peindre(geo, (x, y, z) => new THREE.Color(a).lerp(new THREE.Color(b), 0.15 + 0.75 * z + 0.25 * fbm3(x * 9, y * 9, z * 9)));

/** Coupe verticale du sol : couche noire, puis terre brune, grumeaux et petits cailloux. */
function texCoupe() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const g = c.getContext('2d');
  const d = g.createLinearGradient(0, 0, 0, 256);
  [[0, '#2a1c10'], [0.3, '#3a2818'], [0.55, '#5a3f27'], [1, '#7a5836']].forEach(([p, k]) => d.addColorStop(p, k));
  g.fillStyle = d;
  g.fillRect(0, 0, 1024, 256);
  const r = alea(8);
  for (let i = 0; i < 5200; i++) {
    const y = r() * 256;
    g.fillStyle = r() < 0.5 ? `rgba(20,12,6,${0.1 + r() * 0.25})` : `rgba(190,150,100,${0.05 + r() * 0.18})`;
    g.beginPath();
    g.ellipse(r() * 1024, y, 1 + r() * 4, 1 + r() * 3, r() * 3, 0, 7);
    g.fill();
  }
  for (let i = 0; i < 46; i++) {
    g.fillStyle = ['#8a7a68', '#a08c74', '#6f6154'][i % 3];
    g.beginPath();
    g.ellipse(r() * 1024, 90 + r() * 160, 4 + r() * 9, 3 + r() * 6, r() * 3, 0, 7);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const LX = 9.2;
const PROF = 1.55;
/** Face coupée du bloc : le haut suit le relief. */
function geoCoupe(axe) {
  const n = 90;
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const [x, z] = axe === 'x' ? [-LX / 2 + LX * t, ZF] : [LX / 2, ZF - 5.5 * t];
    const h = RELIEF(x, z);
    pos.push(x, h, z, x, -PROF, z);
    uv.push(t * (axe === 'x' ? 1 : 0.6), 1, t * (axe === 'x' ? 1 : 0.6), 0);
    if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function Bloc() {
  const g = useMemo(() => {
    const t = terrain({ l: LX, p: 5.5, seg: 110, repetition: 2.4 });
    t.translate(0, 0, ZF - 2.75);
    const p = t.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, RELIEF(p.getX(i), p.getZ(i)));
    t.computeVertexNormals();
    return { dessus: t, face: geoCoupe('x'), cote: geoCoupe('z') };
  }, []);
  const m = useMemo(() => {
    const c = texCoupe();
    return { sol: new THREE.MeshStandardMaterial({ ...sol('terreau'), roughness: 0.95 }), coupe: new THREE.MeshStandardMaterial({ map: c, bumpMap: c, bumpScale: 2, roughness: 1, side: THREE.DoubleSide }) };
  }, []);
  useEffect(() => () => [...Object.values(g), ...Object.values(m)].forEach((x) => x.dispose()), [g, m]);
  return (
    <>
      <mesh geometry={g.dessus} material={m.sol} receiveShadow />
      <mesh geometry={g.face} material={m.coupe} receiveShadow />
      <mesh geometry={g.cote} material={m.coupe} receiveShadow />
    </>
  );
}
/** Rhizome écailleux et racines, dégagés sur la face coupée. */
function Rhizome() {
  const g = useMemo(() => {
    const axe = [[-1.5, -0.62, ZF], [-0.8, -0.5, ZF + 0.02], [0, -0.45, ZF], [0.8, -0.52, ZF + 0.02], [1.45, -0.42, ZF - 0.02]];
    const r = alea(3);
    const rh = tube(axe, 0.17, 0.12, 18, 60);
    const ec = [];
    const c = new THREE.CatmullRomCurve3(axe.map((p) => new THREE.Vector3(...p)));
    for (let i = 0; i < 240; i++) {
      const p = c.getPointAt(r());
      const a = r() * 6.28;
      const e = new THREE.ConeGeometry(0.022, 0.13, 5).rotateZ(-1.1).rotateX(a);
      e.translate(p.x, p.y + Math.cos(a) * 0.15, p.z + Math.sin(a) * 0.15);
      ec.push(e);
    }
    const ra = [];
    for (let i = 0; i < 54; i++) {
      const p = c.getPointAt(0.04 + 0.92 * r());
      const l = 0.45 + r() * 0.75;
      const dx = (r() - 0.5) * 0.9;
      const z = ZF + 0.02 + r() * 0.05;
      const pts = [[p.x, p.y - 0.1, z - 0.03]];
      for (let k = 1; k <= 5; k++) pts.push([p.x + dx * (k / 5) + (r() - 0.5) * 0.1, Math.max(-PROF + 0.05, p.y - 0.1 - l * (k / 5)), z + (r() - 0.5) * 0.03]);
      ra.push(tube(pts, 0.017, 0.006, 5, 18));
    }
    return { rh: peindre(mergeSimple([rh, ...ec]), (x, y, z) => new THREE.Color('#8a5a30').lerp(new THREE.Color('#4a2a14'), fbm3(x * 7, y * 7, z * 7) + 0.2)), ra: mergeSimple(ra) };
  }, []);
  useEffect(() => () => Object.values(g).forEach((x) => x.dispose()), [g]);
  return (
    <>
      <mesh geometry={g.rh} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.85} />
      </mesh>
      <mesh geometry={g.ra} castShadow>
        <meshStandardMaterial color="#b58f5e" roughness={0.8} />
      </mesh>
    </>
  );
}
const PIERRE = [3.0, 0.2, 0.55];
/** Pierre couverte de mousse, avec ses capsules. */
function PierreMoussue() {
  const g = useMemo(() => ({ pierre: peindre(rocher(1.05, 4, { aplati: 0.72, detail: 4, rugosite: 0.28 }), (x, y, z) => new THREE.Color('#c9c4ba').lerp(new THREE.Color(fbm2(x * 5, z * 5) > 0 ? '#5f8f22' : '#47731a'), lisse(0.02, 0.2, y - 0.1 + 0.4 * fbm2(x * 2, z * 2)))), brin: vert(brinMousse(), '#4f7a1c', '#b3cf4a'), capsule: capsuleMousse() }), []);
  const m = useMemo(() => ({ pierre: new THREE.MeshStandardMaterial({ ...repeter(sol('basalte'), 2), vertexColors: true, roughness: 0.95 }), brin: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.75, emissive: '#5b8a1c', emissiveIntensity: 0.1 }), capsule: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.45, clearcoat: 0.4 }) }), []);
  useEffect(() => () => [...Object.values(g), ...Object.values(m)].forEach((x) => x.dispose()), [g, m]);
  const l = useMemo(() => {
    const p = g.pierre.attributes.position;
    const n = g.pierre.attributes.normal;
    const r = alea(9);
    const o = new THREE.Object3D();
    const brins = [];
    const caps = [];
    let garde = 0;
    while (brins.length < 3200 && garde++ < 40000) {
      const i = Math.floor(r() * p.count);
      const nv = new THREE.Vector3(n.getX(i), n.getY(i), n.getZ(i));
      if (p.getY(i) - 0.02 + 0.4 * fbm2(p.getX(i) * 2, p.getZ(i) * 2) < 0) continue;
      o.position.set(p.getX(i) + (r() - 0.5) * 0.26, p.getY(i) - 0.03, p.getZ(i) + (r() - 0.5) * 0.26);
      o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nv.lerp(new THREE.Vector3((r() - 0.5) * 0.5, 1, (r() - 0.5) * 0.5), 0.6).normalize());
      o.rotateY(r() * 6);
      const s = 0.12 + r() * 0.07;
      o.scale.set(s * 0.85, s, s * 0.85);
      o.updateMatrix();
      brins.push(o.matrix.clone());
      if (brins.length % 60 === 0) {
        o.scale.setScalar(0.4 + r() * 0.14);
        o.updateMatrix();
        caps.push(o.matrix.clone());
      }
    }
    return { brins, caps };
  }, [g]);
  const poser = (liste) => (x) => {
    if (!x || x.userData.ok) return;
    liste.forEach((q, i) => x.setMatrixAt(i, q));
    x.instanceMatrix.needsUpdate = true;
    x.userData.ok = true;
    x.computeBoundingSphere();
  };
  return (
    <group position={PIERRE}>
      <mesh geometry={g.pierre} material={m.pierre} castShadow receiveShadow />
      <instancedMesh key={l.brins.length} ref={poser(l.brins)} args={[g.brin, m.brin, l.brins.length]} receiveShadow castShadow />
      <instancedMesh key={`c${l.caps.length}`} ref={poser(l.caps)} args={[g.capsule, m.capsule, l.caps.length]} castShadow />
    </group>
  );
}

/** Fronde cueillie, posée sur une ardoise ; elle se lève et se retourne. */
function FrondeCueillie({ retournee, onRetourner, repere }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const ref = useRef();
  const g = useMemo(() => {
    const L = COUPEE.L;
    const f = fronde({ points: [[0, 0, 0], [L * 0.3, 0.02, 0], [L * 0.65, 0.04, 0.03], [L, -0.02, 0.1]], L: 0.86, n: 17, nu: 0.17, graine: 4, retombe: 0.06 });
    return { ...f, penne: vert(penne({ fin: true })), sores: soresPenne() };
  }, []);
  useEffect(() => () => [g.rachis, g.penne, g.sores].forEach((x) => x.dispose()), [g]);
  const m = useMemo(() => ({ penne: new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.5, clearcoat: 0.2, emissive: '#4c7a1a', emissiveIntensity: 0.1 }), sores: new THREE.MeshStandardMaterial({ color: '#8a4a1c', roughness: 0.8 }), tige: new THREE.MeshStandardMaterial({ color: '#7c7a3a', roughness: 0.6 }) }), []);
  const poser = (x) => {
    if (!x || x.userData.ok) return;
    g.matrices.forEach((q, i) => x.setMatrixAt(i, q));
    x.instanceMatrix.needsUpdate = true;
    x.userData.ok = true;
    x.computeBoundingSphere();
  };
  const k = useRef(retournee ? 1 : 0);
  useFrame((_, dt) => {
    const v = retournee ? 1 : 0;
    k.current += (v - k.current) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 3.2) : 1);
    if (Math.abs(v - k.current) < 1e-3) k.current = v;
    else invalidate();
    const e = k.current;
    const o = ref.current;
    o.position.set(COUPEE.p[0] + 0.0 * e, COUPEE.p[1] + 1.95 * e, COUPEE.p[2] + 2.3 * e);
    o.rotation.set(-Math.PI * 1.0 * e + 0.62 * e, 0.05 * (1 - e), 0.06 * e);
    repere.current = o;
  });
  return (
    <>
      <mesh position={[COUPEE.p[0] + 1.75, 0.09, COUPEE.p[2]]} rotation={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.0, 0.09, 1.9]} />
        <meshStandardMaterial {...repeter(sol('basalte'), 1.5)} color="#d3d6dc" roughness={0.75} />
      </mesh>
      <Interactif nom={retournee ? 'Remettre à l’endroit' : 'Retourner la fronde'} halo={false} hauteurNom={0} onSelect={onRetourner}>
        <group ref={ref}>
          <mesh geometry={g.rachis} material={m.tige} castShadow />
          <instancedMesh ref={poser} args={[g.penne, m.penne, g.matrices.length]} castShadow receiveShadow />
          <instancedMesh ref={poser} args={[g.sores, m.sores, g.matrices.length]} castShadow />
        </group>
      </Interactif>
    </>
  );
}
const LIEUX = { fronde: [1.75, 3.35, 0.4], crosse: [0.72, 1.62, ZF - 0.05], rhizome: [0.55, -0.45, ZF + 0.12], racine: [-0.55, -1.0, ZF + 0.05], mousse: [2.65, 0.85, 1.05], capsule: [3.2, 1.32, 0.75] };

export default function Plante3D({ f, actions, choisi, calque }) {
  const { size } = useThree();
  const feuillage = useFeuillage();
  const g = useMemo(() => ({ penne: vert(penne({ lobes: 10 })), crosses: [crosse({ h: 1.7, graine: 1 }).translate(0.5, -0.2, ZF - 0.12), crosse({ h: 1.15, R: 0.17, r: 0.04, graine: 2 }).rotateY(2.6).translate(-0.35, -0.2, ZF - 0.05), crosse({ h: 0.6, R: 0.13, r: 0.045, graine: 3 }).rotateY(0.5).translate(1.05, -0.2, ZF - 0.12)] }), []);
  const m = useMemo(() => ({ penne: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, emissive: '#3f6a14', emissiveIntensity: 0.12 }), 0.0, 'fougere'), tige: new THREE.MeshStandardMaterial({ color: '#6d6a30', roughness: 0.65 }), crosse: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }) }), []);
  useEffect(() => () => [g.penne, ...g.crosses, ...Object.values(m), feuillage.tiges].forEach((x) => x.dispose()), [g, m, feuillage]);
  const repere = useRef(null);
  const ids = useMemo(() => {
    const l = f.retournee ? ['sore', 'fronde'] : ['fronde', 'crosse', 'rhizome', 'racine', 'mousse', 'capsule'];
    if (size.width >= 600 || l.length <= 4) return l;
    const rang = (id) => (id === choisi ? 0 : f.vus.includes(id) ? 2 : 1);
    return [...l].sort((a, b) => rang(a) - rang(b)).slice(0, 4);
  }, [f.retournee, f.vus, choisi, size.width]);
  const ancre = useCallback(
    (id, _oeil, sortie) => {
      if (f.retournee) {
        if (!repere.current) return false;
        repere.current.localToWorld(sortie.set(...(id === 'sore' ? [1.35, -0.02, 0.42] : [0.35, 0, 0])));
      } else sortie.set(...LIEUX[id]);
      return true;
    },
    [f.retournee],
  );
  return (
    <>
      <Exterieur soleil={[-0.35, 0.85, 0.5]} etendueOmbres={7} cible={[0, 1, 0]} intensite={3.1} solVisible={false} horizon={false} />
      <FondFlou nom="sousbois" y={-1} />
      <Bloc />
      <Rhizome />
      <group position={[-3.4, -0.2, -1.6]}>
        <Eau rayon={1.75} couleur="#2f4a3c" />
      </group>
      <Herbes zone={(r) => { const a = r() * 6.28; const q = 1.75 + r() * 0.9; return [-3.4 + Math.cos(a) * q, Math.max(-3.8, -1.6 + Math.sin(a) * q)]; }} nombre={420} hauteur={[0.35, 0.95]} teintes="verte" graine={5} sol={RELIEF} largeur={0.045} />
      <mesh geometry={feuillage.tiges} material={m.tige} castShadow />
      <instancedMesh
        ref={(x) => {
          if (!x || x.userData.ok) return;
          feuillage.matrices.forEach((q, i) => x.setMatrixAt(i, q));
          x.instanceMatrix.needsUpdate = true;
          x.userData.ok = true;
          x.computeBoundingSphere();
        }}
        args={[g.penne, m.penne, feuillage.matrices.length]}
        castShadow
        receiveShadow
      />
      {g.crosses.map((c, i) => (
        <mesh key={i} geometry={c} material={m.crosse} castShadow receiveShadow />
      ))}
      <PierreMoussue />
      <FrondeCueillie retournee={f.retournee} onRetourner={actions.retourner} repere={repere} />
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}

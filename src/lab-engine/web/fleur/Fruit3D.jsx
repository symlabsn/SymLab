'use client';
// De la fleur à la gousse : la même fleur, semaine après semaine, posée sur la paillasse contre une
// règle. Les pétales fanent, l'ovaire grandit, les ovules fécondés deviennent des graines, puis la
// gousse s'ouvre et une graine semée donne un jeune flamboyant. 1 unité = 10 cm.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { OVULES, longueurFruit, stadeFruit } from '@/lab-engine/models/fleur/modele';
import { Suiveur } from '../anatomie/pieces';
import { peindre } from '../respiration/flux3d';
import { Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3, lisse } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { feuille } from '../svt3d/geometrie';
import { PotTerre } from '../svt3d/plantes';
import { bois, repeter } from '../svt3d/textures';
import { Feuillage } from './Pollen3D';
import { fleurEntiere, matieres } from './geometrie';

const palier = (L, stade) => (stade === 'plantule' ? 'plantule' : L < 0.35 ? 'fleur' : L < 1.6 ? 'jeune' : 'gousse');
export const etapeFruit = (f) => palier(longueurFruit(f.semaine, f.graines) / 10, stadeFruit(f.semaine, f.graines).id);
export const cadrageFruit = (etape) => (aspect) => {
  const etroit = aspect < 0.95;
  const f = etroit ? 1.3 / aspect : Math.max(1, 1.12 / aspect);
  const v = { fleur: { d: 2.45, c: [0.12, 0.08, 0.1], h: 0.62 }, jeune: { d: 3.5, c: [0.55, 0.05, 0.05], h: 0.85 }, gousse: { d: 6.3, c: [2.05, 0, 0], h: 0.8 }, plantule: { d: 6.6, c: [2.4, 0.75, -0.2], h: 0.42 } }[etape];
  const d = v.d * f;
  const cible = [v.c[0] + d * (etroit ? 0.05 : 0), v.c[1] - d * (etroit ? 0.09 : 0.06), v.c[2] + d * (etroit ? 0.04 : 0.02)];
  const q = new THREE.Vector3(-0.06, v.h, 1).normalize().multiplyScalar(d);
  return { position: [cible[0] + q.x, cible[1] + q.y, cible[2] + q.z], cible };
};
export const LIMITES_FRUIT = { min: 0.4, max: 15, polaire: 1.5 };

/** Largeur de la gousse (dm) le long de son axe, pour une longueur 1. */
const profilG = (t) => (0.14 + 0.86 * Math.sqrt(lisse(0, 0.075, t))) * (1 - 0.94 * lisse(0.93, 1, t) ** 1.6) * (0.96 + 0.05 * Math.sin(t * 17) * Math.sin(t * 9));
const LARGE = 0.27;
const arc = (t) => 0.16 * Math.sin(Math.PI * t);
/** Une valve : coque creuse, bosselée par les graines ; `s` = 1 dessus, -1 dessous. */
function valve(s, interieur) {
  const [n, m] = [120, 20];
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const w = profilG(t);
    for (let j = 0; j <= m; j++) {
      const u = (j / m) * 2 - 1;
      const bosse = 0.12 * Math.max(0, Math.cos(t * Math.PI * 2 * 20)) * (1 - u * u) * lisse(0.05, 0.1, t) * lisse(0.95, 0.9, t);
      const creux = Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 3.2));
      pos.push(t, s * (creux * (0.78 + bosse) * w * (interieur ? 0.84 : 1) + (interieur ? 0.0 : 0.02)), u * w * (interieur ? 0.95 : 1) + arc(t));
      uv.push(t, (u + 1) / 2);
    }
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = i * (m + 1) + j;
      if (s > 0 !== !!interieur) idx.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1);
      else idx.push(a, a + m + 1, a + 1, a + 1, a + m + 1, a + m + 2);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return peindre(g, (x, y, z) => {
    const k = 0.72 + 0.4 * fbm3(x * 24, y * 5, z * 9) + (interieur ? 0.1 : -0.14 * Math.max(0, Math.sin(x * 210 + z * 6)) ** 6);
    return new THREE.Color(k, k, k);
  });
}
/** Règle en bois graduée de 60 cm. */
function Regle() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 4096;
    c.height = 210;
    const g = c.getContext('2d');
    g.fillStyle = '#f0d9a4';
    g.fillRect(0, 0, 4096, 210);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = `rgba(150,105,50,${0.05 + 0.07 * ((i * 7) % 5) / 5})`;
      g.fillRect(0, (i * 37) % 210, 4096, 2);
    }
    g.fillStyle = '#2a1c10';
    g.textAlign = 'center';
    g.font = 'bold 50px sans-serif';
    const px = 4096 / 61;
    for (let mm = 0; mm <= 600; mm++) {
      const x = (mm / 10 + 0.5) * px;
      const L = mm % 10 === 0 ? 78 : mm % 5 === 0 ? 56 : 36;
      g.fillRect(x - (mm % 10 ? 1 : 2), 0, mm % 10 ? 2 : 4, L);
      if (mm % 10 === 0 && (mm <= 100 || mm % 20 === 0)) g.fillText(String(mm / 10), x, 134);
    }
    g.font = '40px sans-serif';
    g.fillText('cm', 1.3 * px, 190);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 16;
    return t;
  }, []);
  const cote = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 4, 0.2), roughness: 0.6 }), []);
  const face = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }), [tex]);
  useEffect(() => () => [tex, cote, face].forEach((x) => x.dispose()), [tex, cote, face]);
  return (
    <mesh position={[3.0, 0.022, 0.56]} castShadow receiveShadow material={[cote, cote, face, cote, cote, cote]}>
      <boxGeometry args={[6.1, 0.044, 0.32]} />
    </mesh>
  );
}
/** Jeune flamboyant : tige, deux cotylédons charnus, premières feuilles deux fois divisées. */
function Plantule() {
  const m = matieres();
  const tige = useMemo(() => tube([[0, 0.9, 0], [0.02, 1.3, 0.01], [-0.01, 1.7, 0], [0.01, 2.0, 0]], 0.035, 0.022, 12, 24), []);
  const cot = useMemo(() => mergeSimple([1, -1].map((s) => feuille({ longueur: 0.42, largeur: 0.24, courbure: 0.18, pli: 0.12, segL: 12, segW: 8 }).rotateY((s * Math.PI) / 2).translate(0.0, 1.72, 0))), []);
  const vert = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#79a53a', side: THREE.DoubleSide, roughness: 0.5, clearcoat: 0.3 }), []);
  const feuilles = useMemo(() => [{ p: [0, 1.98, 0], dir: [0.7, 0.55, 0.3], L: 1.15, tombe: 0.35, graine: 2 }, { p: [0, 1.98, 0], dir: [-0.75, 0.6, 0.1], L: 1.05, tombe: 0.35, graine: 3 }, { p: [0, 2.0, 0], dir: [0.05, 0.95, -0.4], L: 0.8, tombe: 0.2, graine: 4 }], []);
  return (
    <group position={[2.4, 0, -1.0]}>
      <PotTerre scale={10} />
      <mesh geometry={tige} material={m.tige} castShadow />
      <mesh geometry={cot} material={vert} castShadow receiveShadow />
      <group scale={0.62} position={[0, 0.75, 0]}>
        <Feuillage feuilles={feuilles} teinte="#6fa83a" />
      </group>
    </group>
  );
}

const VERT = new THREE.Color('#6d9a35');
const TENDRE = new THREE.Color('#9ac35a');
const BRUN = new THREE.Color('#4a2c18');
const GRAINE = [new THREE.Color('#eef2c4'), new THREE.Color('#a9c46a'), new THREE.Color('#8b7a5c')];

export default function Fruit3D({ f, choisi, calque }) {
  const m = matieres();
  const { anime } = useAmbiance();
  const { invalidate, size } = useThree();
  const s = f.semaine;
  const st = stadeFruit(s, f.graines);
  const fruit = f.graines > 0 && s >= 1;
  const mure = st.id === 'mure' || st.id === 'plantule';
  const ouvert = f.coupe || mure;
  const fleur = fleurEntiere();
  const fanee = useMemo(() => fleurEntiere(true, 1), []);
  const sec = useMemo(() => ({ petale: new THREE.MeshStandardMaterial({ color: '#8a3a20', roughness: 0.95, side: THREE.DoubleSide }), filet: new THREE.MeshStandardMaterial({ color: '#7a4a2a', roughness: 0.95 }) }), []);
  const g = useMemo(() => ({ haut: valve(1), hautIn: valve(1, true), bas: valve(-1), basIn: valve(-1, true) }), []);
  const mats = useMemo(() => ({ dehors: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, clearcoat: 0.2, side: THREE.DoubleSide }), dedans: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }) }), []);
  useEffect(() => () => [...Object.values(g), ...Object.values(mats), ...Object.values(sec)].forEach((x) => x.dispose()), [g, mats, sec]);
  const refs = useRef({});
  const v = useRef({ s, o: ouvert ? 1 : 0 });
  const o3 = useMemo(() => new THREE.Object3D(), []);
  const c = useMemo(() => new THREE.Color(), []);
  useFrame((_, dt) => {
    const e = v.current;
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 3) : 1;
    e.s += (s - e.s) * k;
    if (Math.abs(e.s - s) < 0.01) e.s = s;
    e.o += ((ouvert ? 1 : 0) - e.o) * k;
    const { gousse, haut, graines } = refs.current;
    if (!gousse) return;
    const L = longueurFruit(e.s, f.graines) / 10;
    const W = 0.02 + LARGE * Math.min(1, (L / 4.6) ** 0.72);
    const T = 0.013 + 0.1 * Math.min(1, (L / 4.6) ** 0.8);
    gousse.scale.set(L, T, W);
    gousse.position.y = T * 0.8 + 0.012;
    // La valve du dessus se soulève et se couche derrière.
    haut.position.set(0, e.o * 2.4 * Math.sin(Math.PI * Math.min(1, e.o)) * 0.6, -e.o * 2.35);
    haut.rotation.x = e.o * Math.PI;
    haut.position.y += e.o * -0.0;
    const brun = lisse(15, 22, e.s);
    mats.dehors.color.copy(TENDRE).lerp(VERT, lisse(2, 8, e.s)).lerp(BRUN, brun);
    mats.dehors.roughness = 0.5 + 0.35 * brun;
    mats.dedans.color.set('#e4ecb0').lerp(c.set('#b98d5a'), brun);
    const gr = lisse(1, 14, e.s);
    for (let i = 0; i < OVULES; i++) {
      const t = 0.93 - 0.85 * (i / (OVULES - 1));
      const ok = i < f.graines;
      const x = t * L;
      const long = ok ? 0.012 + 0.098 * gr : 0.009 + 0.01 * gr;
      o3.position.set(x, gousse.position.y - T * 0.12 + long * 0.1, arc(t) * W);
      o3.rotation.set(0, 0.12 * Math.sin(i * 3), 0);
      o3.scale.set(long * 0.37, long * 0.34, long * Math.min(1, W / 0.24 + 0.2));
      o3.updateMatrix();
      graines.setMatrixAt(i, o3.matrix);
      graines.setColorAt(i, ok ? c.copy(GRAINE[0]).lerp(GRAINE[1], lisse(3, 12, e.s)).lerp(GRAINE[2], brun) : c.set('#7a5a34'));
    }
    graines.instanceMatrix.needsUpdate = true;
    graines.instanceColor.needsUpdate = true;
    graines.visible = e.o > 0.02;
    if (Math.abs(e.s - s) > 0 || Math.abs(e.o - (ouvert ? 1 : 0)) > 0.002) invalidate();
  });
  const plantule = st.id === 'plantule';
  const ids = useMemo(() => {
    let l;
    if (plantule) l = ['plantule', 'fruit', 'graine'];
    else if (!fruit) l = s < 2 ? ['petale', 'ovaire', 'stigmate'] : ['pedoncule'];
    else l = [s < 8 ? 'ovaire' : 'fruit', ...(ouvert ? [s < 8 ? 'ovule' : 'graine'] : []), ...(ouvert && f.graines < OVULES ? ['avorte'] : []), ...(s < 3 ? ['petale'] : []), 'pedoncule'];
    return size.width >= 600 ? l : l.slice(0, 3);
  }, [plantule, fruit, s, ouvert, f.graines, size.width]);
  const ancre = useCallback(
    (id, _oeil, sortie) => {
      const L = longueurFruit(v.current.s, f.graines) / 10;
      const y = 0.06;
      const place = {
        petale: s < 2 && !fruit ? [0.25, 0.35, 0.2] : [0.42, 0.04, -0.42],
        ovaire: fruit ? [L * 0.5, 0.04, 0.05] : [0.1, 0.21, 0.0],
        stigmate: [0.48, 0.21, 0],
        pedoncule: [-0.22, 0.05, 0],
        fruit: [L * 0.62, y + 0.05, 0.12],
        ovule: [L * 0.93, y, 0.0],
        graine: [L * 0.72, y, 0.05],
        avorte: [L * 0.1, y, 0.03],
        plantule: [2.4, 1.9, -1.0],
      }[id];
      if (!place) return false;
      sortie.set(...place);
      return true;
    },
    [f.graines, fruit, s],
  );
  const pedoncule = useMemo(() => tube([[0.01, 0, 0], [-0.12, 0.0, 0.01], [-0.3, 0.01, 0.05], [-0.42, 0.0, 0.12]], 0.024, 0.017, 12, 20), []);
  const r = useMemo(() => alea(4), []);
  const tombes = useMemo(() => Array.from({ length: 4 }, (_, i) => [0.1 + r() * 0.75, i % 2 ? -0.4 - r() * 0.2 : -0.62 - r() * 0.2, r() * 6]), [r]);
  return (
    <>
      <Laboratoire table={[18, 9]} etendueOmbres={plantule ? 5.5 : 4.4} plateau="resine" soleil={[-0.5, 0.85, 0.45]} cible={[2, 0, 0]} />
      <pointLight position={[2.4, 3.2, 2.6]} intensity={6} distance={10} decay={1.5} color="#fff3e2" />
      <Regle />
      {/* Fleur couchée, ouverte ou fanée. */}
      {(s < 2 || (s < 3 && fruit)) && (
        <group position={[0, s < 1 ? 0.21 : 0.16, 0]} rotation={[0, 0, -Math.PI / 2 + 0.05]}>
          {s < 1 ? (
            <>
              <mesh geometry={fleur.petales} material={m.petale} castShadow receiveShadow />
              <mesh geometry={fleur.etendard} material={m.etendard} castShadow receiveShadow />
              <mesh geometry={fleur.filets} material={m.filet} castShadow />
              <mesh geometry={fleur.antheres} material={m.anthere} castShadow />
            </>
          ) : s < 2 ? (
            <>
              <mesh geometry={fanee.petales} material={sec.petale} castShadow receiveShadow />
              <mesh geometry={fanee.filets} material={sec.filet} castShadow />
            </>
          ) : null}
          <mesh geometry={fleur.calice} material={m.calice} castShadow />
          <mesh geometry={fleur.calice} material={s < 1 ? m.rouge : sec.petale} />
          {!fruit && (
            <>
              <mesh geometry={fleur.ovaire} material={m.ovaire} castShadow />
              <mesh geometry={fleur.style} material={m.style} castShadow />
              <mesh geometry={fleur.stigmate} material={m.stigmate} />
            </>
          )}
        </group>
      )}
      {s >= 2 &&
        s < 8 &&
        tombes.map(([x, z, a], i) => (
          <mesh key={i} geometry={fanee.etendard} material={sec.petale} position={[x, 0.05, z]} rotation={[0, a, -0.5]} scale={0.7} castShadow receiveShadow />
        ))}
      <mesh geometry={pedoncule} material={mure ? sec.filet : m.tige} position={[0, 0.045, 0]} castShadow />
      <group visible={fruit}>
        <group
          ref={(x) => {
            refs.current.gousse = x;
          }}
        >
          <mesh geometry={g.bas} material={mats.dehors} castShadow receiveShadow />
          <mesh geometry={g.basIn} material={mats.dedans} receiveShadow />
          <group
            ref={(x) => {
              refs.current.haut = x;
            }}
          >
            <mesh geometry={g.haut} material={mats.dehors} castShadow receiveShadow />
            <mesh geometry={g.hautIn} material={mats.dedans} receiveShadow />
          </group>
        </group>
        <instancedMesh
          ref={(x) => {
            if (x) refs.current.graines = x;
          }}
          args={[undefined, undefined, OVULES]}
          castShadow
          receiveShadow
          frustumCulled={false}
        >
          <sphereGeometry args={[1, 20, 14]} />
          <meshPhysicalMaterial roughness={0.3} clearcoat={0.7} />
        </instancedMesh>
      </group>
      {plantule && <Plantule />}
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}

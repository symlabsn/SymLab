'use client';
// Développement du veau : la vache au pâturage, puis, corps transparent, l'utérus avec son placenta en
// boutons, la poche de liquide, le cordon et le fœtus à sa vraie taille ; à la fin, le veau qui tète.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { GESTATION, longueurFoetus, structuresVisibles } from '@/lab-engine/models/reproduction/modele';
import { VoileSombre } from '../anatomie/pieces';
import { peindre } from '../respiration/flux3d';
import { Etiquette, Exterieur, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { AnimauxProches } from '../svt3d/animaux-legers';
import { alea, fbm3 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { Bovin, Jeune } from './betes';
import { Paturage } from './Couples3D';
import { Division, membrane } from './gametes3d';
import { Doux, Legendes } from './outils3d';

const PHASE = (j) => (j < 45 ? 0 : j < 100 ? 1 : j < 190 ? 2 : 3);
/** Taille du contenu de l'utérus : 1 pour un fœtus de 75 cm ; au début, tout est agrandi. */
const TAILLE_MIN = 0.075;
const tailleDe = (j) => Math.min(1.12, Math.max(TAILLE_MIN, longueurFoetus(j) / 75));
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const placeDe = (q) => lerp([-0.5, 0.98, 0.02], [-0.2, 0.84, 0.03], Math.min(1, q / 0.9));

export const cadrageGestation = (j, vue) => (aspect) => {
  const etroit = aspect < 0.95;
  const f = etroit ? 0.98 / aspect : Math.max(1, 1.12 / aspect);
  if (vue !== 'dedans' || j >= GESTATION) {
    const d = 5.1 * f;
    return { position: [d * 0.1, 0.9 + d * 0.16, d], cible: [d * (etroit ? 0.03 : 0), 0.9 - d * 0.075, 0.1] };
  }
  const p = PHASE(j);
  const q = tailleDe([25, 80, 165, 270][p]);
  const c = placeDe(q);
  const d = [0.3, 0.66, 1.7, 3.0][p] * f;
  return { position: [c[0] + d * 0.12, c[1] + d * 0.14, d], cible: [c[0] + d * (etroit ? 0.05 : 0.01), c[1] - d * (etroit ? 0.07 : 0.075), 0] };
};
export const LIMITES_GESTATION = { min: 0.18, max: 14, polaire: 1.54 };

const SAC = [0.41, 0.34, 0.25];
/** Forme de l'utérus (repère du fœtus) : sac ovale prolongé vers le bassin. */
function geoSac(k, graine) {
  const g = new THREE.SphereGeometry(1, 72, 50);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  const col = new THREE.Vector3(-0.8, 0.6, 0).normalize();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.max(0, v.dot(col));
    const e = 1 + 0.55 * a ** 9 + (fbm3(v.x * 2 + graine, v.y * 2, v.z * 2) - 0.5) * 0.12;
    p.setXYZ(i, 0.045 + v.x * SAC[0] * e * k, 0.065 + v.y * SAC[1] * e * k, v.z * SAC[2] * e * k * (1 - 0.4 * a ** 6));
  }
  g.computeVertexNormals();
  return g;
}
const surSac = (v, k = 1) => [0.045 + v.x * SAC[0] * k, 0.065 + v.y * SAC[1] * k, v.z * SAC[2] * k];
/** Placentomes : boutons d'échange entre l'utérus et l'enveloppe du fœtus. */
function geoPlacenta() {
  const r = alea(9);
  const gs = [];
  const n = 74;
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const a = i * 2.39996 + r() * 0.3;
    const q = Math.sqrt(1 - y * y);
    const v = new THREE.Vector3(q * Math.cos(a), y, q * Math.sin(a));
    // On dégage le devant pour laisser voir le fœtus.
    if (v.z > 0.42 && Math.hypot(v.x, v.y) < 0.86) continue;
    const t = 0.028 + r() * 0.018;
    const g = new THREE.SphereGeometry(1, 18, 12);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const b = 0.86 + 0.32 * fbm3(p.getX(k) * 4 + i, p.getY(k) * 4, p.getZ(k) * 4);
      p.setXYZ(k, p.getX(k) * b, p.getY(k) * b, p.getZ(k) * b);
    }
    g.computeVertexNormals();
    g.scale(t, t, t * 0.55);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), v));
    g.translate(...surSac(v, 0.955));
    gs.push(peindre(g, (x, yy, z) => new THREE.Color('#8e2230').lerp(new THREE.Color('#c4525a'), fbm3(x * 60, yy * 60, z * 60))));
  }
  return mergeSimple(gs);
}
function geoCordon() {
  const c = [[-0.045, 0.02, 0.0], [-0.03, -0.03, 0.09], [0.06, -0.09, 0.13], [0.16, -0.14, 0.1], [0.22, -0.19, 0.03]];
  const gs = [];
  for (const [k, t] of [[0, '#d9b7c9'], [1, '#a3222a'], [2, '#5a67a8']]) {
    const pts = Array.from({ length: 40 }, (_, i) => {
      const u = (i / 39) * (c.length - 1);
      const n = Math.min(c.length - 2, Math.floor(u));
      const p = lerp(c[n], c[n + 1], u - n);
      const a = i * 0.5 + (k * Math.PI * 2) / 3;
      return [p[0], p[1] + Math.cos(a) * 0.0065, p[2] + Math.sin(a) * 0.0065];
    });
    gs.push(peindre(tube(pts, 0.0062, 0.0055, 8, 90), () => new THREE.Color(t)));
  }
  // Vaisseaux qui s'étalent vers les boutons du placenta.
  const r = alea(4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const v0 = new THREE.Vector3(0.45, -0.82, 0.05);
    const v1 = new THREE.Vector3(0.45 + Math.cos(a) * 1.0, -0.75 + Math.sin(a) * 0.9 * 0.7 + 0.25, -0.35 + r() * 0.4).normalize();
    const pts = Array.from({ length: 9 }, (_, k) => surSac(v0.clone().lerp(v1, k / 8).normalize(), 0.92));
    gs.push(peindre(tube(pts, 0.0045, 0.002, 6, 24), () => new THREE.Color(i % 2 ? '#a3222a' : '#5a67a8')));
  }
  return mergeSimple(gs);
}

function Uterus({ j, repere }) {
  const q = tailleDe(j);
  const m = useMemo(
    () => ({
      uterus: membrane('#e88a92', { force: 0.62, fond: 0.05 }),
      poche: membrane('#bfe0ff', { force: 0.5, fond: 0.03 }),
      placenta: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.45, clearcoat: 0.6 }),
      cordon: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.9 }),
    }),
    [],
  );
  const g = useMemo(() => ({ uterus: geoSac(1.06, 2), poche: geoSac(0.88, 7), placenta: geoPlacenta(), cordon: geoCordon() }), []);
  useEffect(() => () => [...Object.values(m), ...Object.values(g)].forEach((x) => x.dispose()), [m, g]);
  const flotte = useRef();
  const { anime } = useAmbiance();
  useFrame(() => {
    if (!flotte.current || !anime) return;
    const t = TEMPS.value;
    flotte.current.position.set(Math.sin(t * 0.5) * 0.006, Math.sin(t * 0.8) * 0.008, 0);
    flotte.current.rotation.z = Math.sin(t * 0.4) * 0.03;
  });
  const embryon = j < 45;
  const lE = longueurFoetus(j);
  return (
    <Doux position={placeDe(q)} taille={q} vitesse={1.8} refGroupe={repere}>
      <pointLight position={[0.1, 0.35, 0.75]} intensity={Math.max(0.05, q) ** 2 * 2.6} distance={2.6 * q} decay={1.6} color="#fff0e6" />
      <mesh geometry={g.uterus} material={m.uterus} renderOrder={5} />
      {j >= 25 && <mesh geometry={g.placenta} material={m.placenta} scale={1} />}
      {j >= 20 && <mesh geometry={g.poche} material={m.poche} renderOrder={4} />}
      {j >= 45 && <mesh geometry={g.cordon} material={m.cordon} />}
      <group ref={flotte}>
        {j < 15 && (
          <group position={[0.05, 0.05, 0]}>
            <Division cellules={8} rayon={0.2} couleur="#f1b591" />
          </group>
        )}
        {embryon && j >= 15 && <Jeune nom="embryon" position={[0.05, 0.06, 0]} scale={Math.min(34, 8 + lE * 9)} />}
        {!embryon && <Jeune nom="foetus-veau" poils={Math.max(0, Math.min(1, (j - 190) / 60))} vif={1.5} />}
      </group>
    </Doux>
  );
}

/** Le sol s'assombrit avec le fond quand on regarde dans le corps. */
function SolSombre({ force }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    const m = ref.current?.material;
    if (m) m.opacity += (force - m.opacity) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 4) : 1);
  });
  return (
    <mesh ref={ref} position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
      <circleGeometry args={[2.6, 64]} />
      <meshBasicMaterial color="#030813" transparent opacity={0} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

const LIEUX = { uterus: [0.3, 0.33, 0.06], placenta: [-0.29, 0.17, 0.1], cordon: [0.06, -0.09, 0.14], liquide: [0.34, -0.03, 0.12], foetus: [-0.03, 0.2, 0.08] };
const LIEUX_TOT = { ...LIEUX, cordon: [0.12, -0.02, 0.05], foetus: [0.04, 0.12, 0.06], liquide: [0.26, -0.06, 0.12] };

export default function Gestation3D({ r, choisi, calque }) {
  const j = r.jours.vache;
  const ne = j >= GESTATION;
  const dedans = r.vue === 'dedans' && !ne;
  const repere = useRef();
  const ids = useMemo(() => structuresVisibles(r), [r]);
  const agrandi = longueurFoetus(j) / 75 < TAILLE_MIN;
  return (
    <>
      <Exterieur soleil={[-0.4, 0.62, 0.68]} etendueOmbres={4} cible={[0, 0.3, 0]} intensite={3.9} />
      <Paturage />
      <VoileSombre force={dedans ? 0.72 : 0} position={[0, 1.05, 0]} rayon={2.9} />
      <SolSombre force={dedans ? 0.72 : 0} />
      <AnimauxProches>
        <Bovin sexe="femelle" verre={dedans} phase={1} />
        {ne && <Jeune nom="veau" position={[-0.145, 0, 0.65]} rotation={[0, 2.09, 0]} vif={1.6} tete={0.05} />}
        {dedans && <Uterus j={j} repere={repere} />}
      </AnimauxProches>
      {dedans && agrandi && (
        <Etiquette position={[-0.5, 0.905, 0.03]} variante="cu-tag">
          Agrandi : taille réelle dans le panneau
        </Etiquette>
      )}
      <Legendes calque={calque} repere={repere} lieux={j < 45 ? LIEUX_TOT : LIEUX} ids={dedans ? ids : []} choisi={choisi} />
    </>
  );
}

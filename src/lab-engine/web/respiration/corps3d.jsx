'use client';
// Les six animaux qui respirent : peau vivante ou peau de verre, organes respiratoires nets, autres
// organes effacés. Le mouvement suit le rythme du modèle (mouvements par minute).
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { materiauVerre, poserPieces, useCouches } from '../svt3d/anatomie';
import { alea } from '../svt3d/bruit';
import { rythme } from '../svt3d/commandes';
import { CorpsTransparent, boyau } from '../svt3d/corps';
import { criquetSculpte } from '../svt3d/especes';
import { Grenouille, mergeSimple } from '../svt3d/faune';
import { Habitant } from '../svt3d/habitants';
import { Pigeon, TilapiaNageur } from '../svt3d/locomotion';
import { PLANS } from '../svt3d/sculpture/anatomie/plans';
import { useSculpture } from '../svt3d/sculpture/charger';
import { REPERES, STIGMATES, courbeVer } from './reperes';
import { regler, soufflant } from './souffle';

/** Phase commune (0 à 1) des mouvements respiratoires ; 0 à 0,5 : entrée du gaz. */
export function useSouffle(parMinute) {
  const phase = useRef(0.25);
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    phase.current = anime ? (phase.current + (Math.min(dt, 0.1) * rythme() * parMinute) / 60) % 1 : 0.25;
  }, 0);
  return phase;
}
/** 0 : vide, 1 : plein. */
export const gonfle = (p) => 0.5 - 0.5 * Math.cos(p * Math.PI * 2);

const ZONES = {
  pigeon: [{ a: [0.022, -0.026, 0], b: [-0.022, -0.026, 0], ra: 0.036, rb: 0.032 }],
  tilapia: [
    { a: [0.066, 0.006, 0.019], b: [0.07, -0.017, 0.015], ra: 0.022, rb: 0.018, dir: [-0.25, 0, 1] },
    { a: [0.158, -0.009, 0], b: [0.13, -0.016, 0], ra: 0.012, rb: 0.012, dir: [0.25, -1, 0] },
  ],
  criquet: [{ a: [0.002, 0.0085, 0], b: [-0.02, 0.0075, 0], ra: 0.0075, rb: 0.006, dir: [0, -1, 0] }],
};

// ——— Animaux aux couches déjà sculptées ———————————————————————————————————————————————————————————

const SUJETS = {
  pigeon: (p) => <Pigeon {...p} />,
  grenouille: (p) => <Grenouille {...p} />,
  tilapia: (p) => <TilapiaNageur allure="lente" cadence={0.9} ralenti={0.7} {...p} />,
};
function Sculpte({ id, transparent, phase, choisi, onModele }) {
  const [modele, setModele] = useState(null);
  useEffect(() => onModele?.(modele), [modele, onModele]);
  const Sujet = SUJETS[id];
  const { verre } = useCouches(modele, PLANS[id], { couche: transparent ? 'transparent' : 'entier', sansOs: true, garder: REPERES[id].organes, selection: transparent ? choisi : null, bpm: 60, echelle: REPERES[id].k });
  const organes = useRef([]);
  useEffect(() => {
    if (!modele) return;
    const z = ZONES[id];
    if (z) for (const m of [verre, ...modele.peaux.flatMap((p) => [p.materiau].flat())]) soufflant(m, z);
  }, [modele, verre, id]);
  useFrame(() => {
    if (!modele) return;
    const g = gonfle(phase.current);
    const mats = [verre, ...modele.peaux.flatMap((p) => [p.materiau].flat())];
    if (id === 'pigeon') for (const m of mats) regler(m, g * 0.0028);
    if (id === 'tilapia') {
      // La bouche s'ouvre, puis les ouïes : l'eau avance toujours dans le même sens.
      const b = gonfle(phase.current);
      const o = gonfle((phase.current + 0.55) % 1);
      for (const m of mats) regler(m, o * 0.0085, b * 0.0075);
    }
    if (id === 'grenouille') {
      const t = TEMPS.value;
      modele.os.gorge.scale.set(1, 1.42 - g * 0.5, 1.12 - g * 0.12);
      modele.os.corps.scale.set(1, 1 + Math.sin(t * 1.1) * 0.012, 1 + Math.sin(t * 1.1) * 0.01);
    }
    if (transparent && id !== 'tilapia') {
      organes.current = modele.groupe.userData.poumons ??= [];
      if (!organes.current.length || !organes.current[0].parent) {
        organes.current.length = 0;
        modele.groupe.traverse((o) => ['poumons', 'sacs'].includes(o.userData.piece) && organes.current.push(o));
      }
      for (const m of organes.current) {
        const s = m.userData.piece === 'sacs' ? 0.96 + 0.16 * g : id === 'pigeon' ? 1 : 0.88 + 0.24 * (1 - g);
        m.scale.setScalar(s);
        m.position.copy(m.userData.origine).addScaledVector(m.userData.centre, 1 - s);
      }
    }
  }, 0);
  return <Sujet onModele={setModele} />;
}

// ——— Enfant ———————————————————————————————————————————————————————————————————————————————————————

const ORGANE_ENFANT = { trachee: 'trachee', bronches: 'trachee', alveoles: 'poumons', sang: 'coeur', estomac: 'estomac' };
function Enfant({ transparent, phase, choisi, effort }) {
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const g = gonfle(phase.current);
    // La poitrine se soulève ; après la course, les épaules bougent aussi.
    ref.current.traverse((o) => {
      if (o.isSkinnedMesh) for (const m of [o.material].flat()) regler(soufflant(m, [{ a: [0.03, 0.96, 0.03], b: [0.035, 0.9, 0.03], ra: 0.1, rb: 0.09 }, { a: [0.0, 1.03, 0.07], b: [0, 1.02, 0.1], ra: 0.08, rb: 0.07, dir: [0, 1, 0] }]), g * (effort ? 0.017 : 0.0085), g * (effort ? 0.012 : 0.002));
    });
  }, 0);
  // Le matériau des habitants est commun aux autres ateliers : on le rend immobile en partant.
  useEffect(() => {
    const g = ref.current;
    return () => g?.traverse((o) => o.isSkinnedMesh && [o.material].flat().forEach((m) => regler(m)));
  }, [transparent]);
  const souffle = useRef(1);
  useFrame(() => (souffle.current = 0.95 + gonfle(phase.current) * (effort ? 0.15 : 0.09)), 0);
  return <group ref={ref}>{transparent ? <CorpsTransparent organe={ORGANE_ENFANT[choisi]} souffle={souffle} /> : <Habitant qui="enfant" pose="debout" detail="proche" />}</group>;
}

// ——— Criquet : trachées argentées, muscles, tube digestif effacé —————————————————————————————————————

let matAir = null;
/** Paroi d'une trachée : argentée, renforcée par une spirale (dessinée le long du tube). */
export function materiauTrachee(repetition = 60) {
  matAir ??= {};
  if (matAir[repetition]) return matAir[repetition];
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 16;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, '#bfc9d4');
  g.addColorStop(0.35, '#ffffff');
  g.addColorStop(0.55, '#8d99a8');
  g.addColorStop(1, '#bfc9d4');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 16);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repetition, 1);
  t.colorSpace = THREE.SRGBColorSpace;
  const b = t.clone();
  b.colorSpace = THREE.NoColorSpace;
  return (matAir[repetition] = new THREE.MeshPhysicalMaterial({ map: t, bumpMap: b, bumpScale: 1.2, color: '#eef4fb', roughness: 0.25, metalness: 0.35, clearcoat: 0.6, emissive: '#7fa6d8', emissiveIntensity: 0.18 }));
}
function geosCriquet() {
  const r = alea(5);
  const l = [];
  const t = (p, r0, r1 = r0, n = 24) => l.push(boyau(p, (u) => r0 + (r1 - r0) * u, n, 8));
  for (const s of [1, -1]) {
    const P = (x, y, z) => [x, y, z * s];
    // Troncs : un le long du flanc, un près du dos, reliés à chaque stigmate.
    t([P(0.0235, 0.0092, 0.0022), P(0.0172, 0.0086, 0.0027), P(0.009, 0.0082, 0.0028), P(0, 0.0082, 0.0025), P(-0.012, 0.0074, 0.0017), P(-0.021, 0.007, 0.0009)], 0.00046, 0.0002, 90);
    t([P(0.021, 0.0125, 0.0014), P(0.013, 0.0128, 0.0017), P(0.004, 0.0122, 0.0014), P(-0.006, 0.011, 0.0011), P(-0.018, 0.0092, 0.0007)], 0.00034, 0.00014, 80);
    for (const [i, [x, y, z]] of STIGMATES.entries()) {
      t([P(x, y, z), P(x, y - 0.0002, z - 0.0009), P(x - 0.0005, 0.0083 - i * 0.00012, Math.max(0.0013, z - 0.0018))], 0.00036, 0.0003, 12);
      t([P(x - 0.0005, 0.0083 - i * 0.00012, Math.max(0.0013, z - 0.0018)), P(x + 0.0004, 0.0098 - i * 0.00015, z - 0.0012), P(x + 0.0014, 0.0112 - i * 0.00022, Math.max(0.001, z - 0.0023))], 0.0002, 0.00015, 12);
      for (let j = 0; j < 7; j++) {
        const a = (r() - 0.5) * 2.6;
        const b = r() * Math.PI * 2;
        const L = 0.0014 + r() * 0.0012;
        const o = [x - 0.0005, 0.0084 - i * 0.00012, Math.max(0.0012, z - 0.0018)];
        const d = [Math.sin(a) * L, Math.cos(b) * L * 0.9, -Math.abs(Math.sin(b)) * L * 0.6];
        t([P(...o), P(o[0] + d[0] * 0.5, o[1] + d[1] * 0.4, o[2] + d[2] * 0.6), P(o[0] + d[0], o[1] + d[1], Math.max(0.0002, o[2] + d[2]))], 0.00011, 0.00003, 8);
      }
    }
    // Vers la tête, l'œil et la patte sauteuse.
    t([P(0.0205, 0.0112, 0.0018), P(0.0232, 0.0128, 0.0016), P(0.026, 0.0148, 0.0014)], 0.0003, 0.00012, 14);
    t([P(0.0092, 0.0084, 0.0036), P(0.0035, 0.0082, 0.0046), P(-0.0035, 0.0112, 0.006), P(-0.0155, 0.0162, 0.0082)], 0.00024, 0.00008, 26);
  }
  const muscles = [];
  for (const s of [1, -1])
    for (const [x, y, z, a] of [[0.0165, 0.0112, 0.0012, 0.2], [0.0128, 0.0116, 0.0013, 0.1], [0.0092, 0.0112, 0.0012, -0.1]]) {
      const g = new THREE.CapsuleGeometry(0.00105, 0.0036, 8, 16);
      g.rotateZ(Math.PI / 2 - 0.6 - a);
      g.translate(x, y, z * s);
      muscles.push(g);
    }
  return { trachees: mergeSimple(l), muscles: mergeSimple(muscles) };
}
let geosC = null;
function Criquet3D({ transparent, phase, choisi }) {
  const { anime } = useAmbiance();
  const { donnees } = useSculpture('criquet');
  const { donnees: organesD } = useSculpture(transparent ? 'criquet-organes' : null);
  const modele = useMemo(() => (donnees ? criquetSculpte(donnees) : null), [donnees]);
  const verre = useMemo(() => soufflant(materiauVerre('#7f97b8', { force: 0.5, fond: 0.035 }), ZONES.criquet), []);
  const mats = useMemo(() => ({ muscle: new THREE.MeshPhysicalMaterial({ color: '#c05a4c', roughness: 0.5, clearcoat: 0.4 }), trachee: materiauTrachee(1).clone(), stigmate: new THREE.MeshStandardMaterial({ color: '#1a1410', roughness: 0.7 }), levre: new THREE.MeshStandardMaterial({ color: '#e9d9a8', roughness: 0.5 }) }), []);
  geosC ??= geosCriquet();
  const digestif = useRef(null);
  useEffect(() => {
    if (!modele || !organesD) return undefined;
    const p = poserPieces(organesD, modele.oss, { genre: 'organe', grainParMetre: 2600 });
    digestif.current = p;
    p.meshes.forEach((m) => (m.visible = REPERES.criquet.organes.includes(m.userData.piece)));
    p.garder([]);
    return () => {
      p.dispose();
      digestif.current = null;
    };
  }, [modele, organesD]);
  useEffect(() => {
    if (!modele) return;
    for (const { mesh, materiau } of modele.peaux) {
      soufflant(materiau, ZONES.criquet);
      mesh.material = transparent ? verre : materiau;
      mesh.castShadow = !transparent;
      mesh.renderOrder = transparent ? 5 : 0;
    }
    digestif.current?.choisir(choisi === 'jabot' ? 'jabot' : null, false);
    mats.trachee.emissiveIntensity = choisi === 'trachees' ? 0.7 : 0.18;
    mats.muscle.emissive.set(choisi === 'organes' ? '#2a6cff' : '#000000');
    mats.muscle.emissiveIntensity = 0.45;
  }, [modele, organesD, transparent, choisi, verre, mats]);
  useFrame(() => {
    if (!modele) return;
    const k = (1 - gonfle(phase.current)) * 0.0011 - 0.0002;
    regler(modele.peaux[0].materiau, k);
    regler(verre, k);
    const t = anime ? TEMPS.value : 0;
    modele.os.antenneG.rotation.set(0, Math.sin(t * 1.7) * 0.15, Math.sin(t * 2.9) * 0.1);
    modele.os.antenneD.rotation.set(0, Math.sin(t * 1.7 + 1) * 0.15, Math.sin(t * 2.6 + 2) * 0.1);
  }, 0);
  return (
    <>
      {modele && <primitive object={modele.groupe} />}
      {STIGMATES.flatMap(([x, y, z], i) =>
        [1, -1].map((s) => (
          <group key={`${i}${s}`} position={[x, y, z * s]}>
            <mesh material={mats.levre} scale={[1, 1.35, 1]}>
              <torusGeometry args={[0.00042, 0.00014, 8, 18]} />
            </mesh>
            <mesh material={mats.stigmate} scale={[1, 1.35, 0.4]}>
              <sphereGeometry args={[0.00036, 12, 8]} />
            </mesh>
          </group>
        )),
      )}
      {transparent && (
        <>
          <mesh geometry={geosC.trachees} material={mats.trachee} />
          <mesh geometry={geosC.muscles} material={mats.muscle} />
        </>
      )}
    </>
  );
}

// ——— Ver de terre : vaisseaux sous la peau ————————————————————————————————————————————————————————————

/** Plie une géométrie droite (axe x) le long de la courbe du ver. */
function plier(g) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + courbeVer(p.getX(i))[1]);
  p.needsUpdate = true;
  g.computeBoundingSphere();
  return g;
}
export const plierPoint = ([x, y, z]) => [x, y, z + courbeVer(x)[1]];
function geosVer(donnees) {
  const peau = new THREE.BufferGeometry();
  for (const k of ['position', 'normal', 'color']) peau.setAttribute(k, donnees.geo.attributes[k].clone());
  peau.setIndex(donnees.geo.index);
  plier(peau);
  const X = Array.from({ length: 30 }, (_, i) => 0.068 - i * 0.00468);
  const long = (y, r) => boyau(X.map((x) => [x, y, 0]), r, 160, 8);
  const anses = [];
  for (let i = 0; i < 74; i++) {
    const x = 0.066 - i * 0.0018;
    for (const s of [1, -1]) anses.push(boyau([0, 1, 2, 3, 4, 5].map((j) => { const a = Math.PI / 2 - (j / 5) * Math.PI; return [x - j * 0.00012, 0.0036 + Math.sin(a) * 0.0027, s * Math.cos(a) * 0.0028]; }), 0.00013, 14, 5));
  }
  const coeurs = [];
  for (let i = 0; i < 5; i++) for (const s of [1, -1]) coeurs.push(boyau([0, 1, 2, 3, 4].map((j) => { const a = Math.PI / 2 - (j / 4) * Math.PI; return [0.05 - i * 0.0022, 0.0036 + Math.sin(a) * 0.0022, s * Math.cos(a) * 0.0016]; }), (u) => 0.0002 + 0.0002 * Math.sin(u * Math.PI), 14, 6));
  return {
    peau,
    vaisseaux: plier(mergeSimple([long(0.0062, 0.0003), long(0.0014, 0.00026), ...coeurs])),
    anses: plier(mergeSimple(anses)),
    tube: plier(boyau(X.map((x) => [x, 0.0037, 0]), (u) => 0.0009 + 0.0004 * Math.min(1, u * 6) + 0.0001 * Math.sin(u * 420), 300, 10)),
  };
}
function Ver3D({ transparent, choisi }) {
  const { donnees } = useSculpture('ver');
  const g = useMemo(() => (donnees ? geosVer(donnees) : null), [donnees]);
  useEffect(() => () => g && Object.values(g).forEach((x) => x.dispose()), [g]);
  const m = useMemo(
    () => ({
      peau: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }),
      verre: materiauVerre('#c79a96', { force: 0.62, fond: 0.09 }),
      sang: new THREE.MeshPhysicalMaterial({ color: '#c1201b', roughness: 0.35, clearcoat: 0.6, emissive: '#5a0c08', emissiveIntensity: 0.5 }),
      tube: new THREE.MeshPhysicalMaterial({ color: '#8a6a4a', roughness: 0.6, transparent: true, opacity: 0.55, depthWrite: false }),
    }),
    [],
  );
  useEffect(() => {
    m.sang.emissive.set(choisi === 'sang' ? '#2a6cff' : '#5a0c08');
    m.tube.opacity = choisi === 'organes' ? 0.95 : 0.55;
    m.verre.emissiveIntensity = choisi === 'peau' ? 1.1 : 0.35;
  }, [choisi, m]);
  if (!g) return null;
  return (
    <>
      <mesh geometry={g.peau} material={transparent ? m.verre : m.peau} castShadow={!transparent} receiveShadow renderOrder={transparent ? 5 : 0} />
      {transparent && (
        <>
          <mesh geometry={g.vaisseaux} material={m.sang} />
          <mesh geometry={g.anses} material={m.sang} />
          <mesh geometry={g.tube} material={m.tube} renderOrder={2} />
        </>
      )}
    </>
  );
}

const _p = new THREE.Vector3();
/** Os qui porte un point du repos : la tête et le cou de l'oiseau bougent à part. */
const OS_DU_POINT = { pigeon: ([x]) => (x > 0.098 ? 'tete' : x > 0.056 ? 'cou' : 'corps'), tilapia: ([x]) => (x > 0.07 ? 'tete' : 'corps'), grenouille: () => 'corps' };
/** Point du repos `p` à sa place dans la pose du moment, dans le repère du groupe `parent`. */
export function poserPoint(id, modele, p, parent) {
  const nom = OS_DU_POINT[id]?.(p);
  const os = modele?.oss.par[nom];
  if (!os || !parent) return p;
  const a = modele.oss.abs[nom];
  os.updateWorldMatrix(true, false);
  parent.updateWorldMatrix(true, false);
  parent.worldToLocal(os.localToWorld(_p.set(p[0] - a[0], p[1] - a[1], p[2] - a[2])));
  return [_p.x, _p.y, _p.z];
}

/** Un animal, en vraie grandeur (l'agrandissement se fait autour). */
export function AnimalRespirant({ id, transparent, phase, choisi, effort, onModele }) {
  if (id === 'enfant') return <Enfant transparent={transparent} phase={phase} choisi={choisi} effort={effort} />;
  if (id === 'criquet') return <Criquet3D transparent={transparent} phase={phase} choisi={choisi} />;
  if (id === 'ver') return <Ver3D transparent={transparent} choisi={choisi} />;
  return <Sculpte key={id} id={id} onModele={onModele} transparent={transparent} phase={phase} choisi={{ sacs: 'sacs', poumons: 'poumons', trachee: 'trachee', branchies: 'branchies', sang: 'coeur', gesier: 'gesier', estomac: 'estomac', vessie: 'vessie-gazeuse' }[choisi] ?? null} />;
}


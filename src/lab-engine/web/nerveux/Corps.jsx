'use client';
// Élève transparent : cerveau, moelle et nerfs. Les messages nerveux voyagent le long des nerfs, même quand la jambe bouge.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { trajet } from '@/lab-engine/models/nerveux/modele';
import { matBois } from '../commun/marche';
import { Ecran } from '../paillasse/ecran';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { Etiquette, Interactif, Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { CerveauDetaille } from '../svt3d/cerveau';
import { boyau } from '../svt3d/corps';
import { rocher } from '../svt3d/geometrie';
import { Habitant } from '../svt3d/habitants';
import { sol, repeter } from '../svt3d/textures';
import { materiauVerre } from '../svt3d/verrerie';
import { CENTRE, MOTEUR, SENSITIF, prises } from './noms';

// Repères du corps au repos (enfant sculpté, 1,26 m, face vers +x) ; jambe gauche : z > 0.
const PIED = [[0.052, 0.014, 0.077], [0.01, 0.02, 0.073], [-0.016, 0.058, 0.071]];
const JAMBE = [[-0.016, 0.058, 0.071], [-0.014, 0.2, 0.07], [-0.01, 0.357, 0.068]];
const CUISSE = [[-0.01, 0.357, 0.068], [-0.018, 0.5, 0.066], [-0.022, 0.64, 0.056]];
const BASSIN = [[-0.022, 0.64, 0.056], [-0.03, 0.7, 0.032], [-0.034, 0.765, 0.004]];
const MOELLE = [[-0.034, 0.765, 0], [-0.038, 0.87, 0], [-0.04, 0.96, 0], [-0.028, 1.05, 0], [-0.004, 1.115, 0]];
const MUSCLE = [[-0.022, 0.64, 0.056], [0.0, 0.6, 0.064], [0.014, 0.53, 0.068]];
const OEIL = [[0.075, 1.165, 0.026], [0.045, 1.165, 0.02], [0.0, 1.17, 0.012], [-0.05, 1.17, 0.012]];
const os = (n, l) => l.map((p) => ({ os: n, p }));
const inverse = (l) => [...l].reverse();
/** Chemins des messages : points de repos portés par un os. */
const CHEMINS = {
  'nerf-sensitif': [...os('piedG', PIED), ...os('jambeG', JAMBE.slice(1)), ...os('cuisseG', CUISSE.slice(1)), ...os('bassin', BASSIN.slice(1))],
  'nerf-moteur': [...os('bassin', inverse(BASSIN)), ...os('cuisseG', MUSCLE.slice(1))],
  montee: os('torse', MOELLE),
  descente: os('torse', inverse(MOELLE)),
  'nerf-optique': os('tete', OEIL),
};
const Tube = ({ pts, r = 0.0042, c = '#f3dc9a', dz = 0 }) => {
  const g = useMemo(() => boyau(pts.map(([x, y, z]) => [x, y, z + dz]), r, 30, 8), [pts, r, dz]);
  return <mesh geometry={g} renderOrder={8}><meshStandardMaterial color={c} roughness={0.45} emissive={c} emissiveIntensity={0.22} /></mesh>;
};
/** Nerf : gaine jaune pâle, une fibre sensitive bleue et une fibre motrice rouge. */
const Nerf = ({ pts, r }) => <><Tube pts={pts} r={r} /><Tube pts={pts} r={0.0022} c={SENSITIF} dz={0.0042} /><Tube pts={pts} r={0.0022} c={MOTEUR} dz={0.0078} /></>;
const N_IMP = 9;
/** Paquet d'impulsions sur un chemin ; `de` et `a` : instants d'entrée et de sortie (ms). */
function Message({ chemin, de, a, couleur, corps, temps, taille = 0.014 }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const c = corps.current;
    const mesh = ref.current;
    if (!mesh) return;
    const t = temps.current;
    const u = (t - de) / (a - de);
    mesh.visible = Boolean(c) && t >= 0 && u > -0.02 && u < 1.25;
    if (!mesh.visible) return;
    const pts = CHEMINS[chemin].map(({ os: n, p }) => { v.set(p[0] - c.abs[n][0], p[1] - c.abs[n][1], p[2] - c.abs[n][2]); c.os[n].localToWorld(v); return c.groupe.worldToLocal(v).clone(); });
    const ligne = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    for (let i = 0; i < N_IMP; i++) {
      const w = u - i * 0.032;
      const vis = w >= 0 && w <= 1;
      if (vis) o.position.copy(ligne.getPointAt(w));
      o.scale.setScalar(vis ? taille * (1 - i / (N_IMP + 3)) : 1e-5);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, N_IMP]} frustumCulled={false} renderOrder={12}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color={couleur} toneMapped={false} depthTest={false} transparent /></instancedMesh>;
}
const fuseau = (pts, r) => boyau(pts, (u) => 0.006 + r * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.8), 30, 16);
function MuscleCuisse({ contracte }) {
  const g = useMemo(() => [fuseau([[0.012, 0.655, 0.066], [0.03, 0.52, 0.07], [0.022, 0.375, 0.069]], 0.021), fuseau([[-0.03, 0.62, 0.066], [-0.034, 0.5, 0.068], [-0.016, 0.37, 0.069]], 0.017)], []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c4453a', roughness: 0.45, clearcoat: 0.4, transparent: true, opacity: 0.88 }), []);
  const { anime } = useAmbiance();
  const ref = useRef();
  useFrame((_, dt) => {
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.1) * 7) : 1;
    mat.emissive.lerp(new THREE.Color(contracte ? '#ff3a1c' : '#000000'), k);
    mat.emissiveIntensity = 0.45;
    const s = ref.current.scale;
    s.z += ((contracte ? 1.16 : 1) - s.z) * k;
    ref.current.position.z = -(s.z - 1) * 0.068;
  });
  return <group ref={ref}>{g.map((x, i) => <mesh key={i} geometry={x} material={mat} castShadow renderOrder={6} />)}</group>;
}
/** Points que l'on peut toucher pour tracer le trajet : [élément, os, position]. */
const TOUCHES = [
  ['peau', 'piedG', [0.045, 0.03, 0.077], 0.05], ['nerf-sensitif', 'jambeG', [-0.012, 0.2, 0.07], 0.05], ['muscle', 'cuisseG', [0.03, 0.51, 0.07], 0.05], ['nerf-moteur', 'bassin', [-0.024, 0.665, 0.05], 0.045],
  ['moelle', 'torse', [-0.038, 0.86, 0], 0.055], ['cerveau', 'tete', [-0.015, 1.18, 0], 0.075], ['oeil', 'tete', [0.075, 1.165, 0.026], 0.028], ['nerf-optique', 'tete', [0.035, 1.166, 0.02], 0.02],
];
function Touche({ id, p, r, rang, actions }) {
  const [survol, setSurvol] = useState(false);
  return (
    <group position={p}>
      <mesh visible={false} onClick={(e) => { e.stopPropagation(); actions.tracer(id); }} onPointerOver={(e) => { e.stopPropagation(); setSurvol(true); }} onPointerOut={() => setSurvol(false)}><sphereGeometry args={[r, 12, 10]} /><meshBasicMaterial /></mesh>
      {survol && <mesh renderOrder={13}><sphereGeometry args={[r * 0.6, 18, 14]} /><meshBasicMaterial color={CENTRE} transparent opacity={0.45} depthTest={false} toneMapped={false} /></mesh>}
      {rang > 0 && <Etiquette position={[0, 0, r * 0.4]}><b>{rang}</b></Etiquette>}
    </group>
  );
}
/** Temps affiché : il rejoint le temps du modèle à vitesse constante (ralenti ×20 environ). */
export function useTemps(t) {
  const x = useRef(t ?? -1);
  const [phase, setPhase] = useState(t ?? -1);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => invalidate(), [t, invalidate]);
  useFrame((_, dt) => {
    const but = t ?? -1;
    if (x.current === but) return;
    x.current = but < x.current || !anime || x.current < 0 ? (anime && but > 0 && x.current < 0 ? 0 : but) : Math.min(but, x.current + Math.min(dt, 0.08) * rythme() * 42);
    if (Math.abs(x.current - phase) >= 1 || x.current === but) setPhase(x.current);
    invalidate();
  });
  return [x, phase];
}
export function EleveNerveux({ m, temps, phase, actions }) {
  const peau = useMemo(() => materiauVerre({ teinte: '#cfe3f3', opacite: 0.16, bord: 0.95 }), []);
  const corps = useRef(null);
  const T = trajet(m.situation);
  const epine = m.situation === 'epine';
  const contracte = phase >= T.fin - 40 && phase < T.fin + 80;
  const pose = epine ? (phase >= T.fin - 40 ? 'retrait' : 'pas') : phase >= T.fin - 40 ? 'tir' : 'elan';
  const rang = (id) => m.suite.indexOf(id) + 1;
  const touches = (n) => TOUCHES.filter((q) => q[1] === n).map(([id, , p, r]) => <Touche key={id} id={id} p={p} r={r} rang={rang(id)} actions={actions} />);
  const pense = !epine && phase >= 32 && phase < 190;
  const surOs = {
    piedG: <><Nerf pts={PIED} r={0.0035} />{touches('piedG')}</>,
    jambeG: <><Nerf pts={JAMBE} />{touches('jambeG')}</>,
    cuisseG: <><Nerf pts={CUISSE} /><Tube pts={MUSCLE} r={0.0026} c={MOTEUR} /><MuscleCuisse contracte={contracte} />{touches('cuisseG')}</>,
    piedD: <Tube pts={PIED.map(([x, y, z]) => [x, y, -z])} r={0.003} />, jambeD: <Tube pts={JAMBE.map(([x, y, z]) => [x, y, -z])} r={0.0036} />, cuisseD: <Tube pts={CUISSE.map(([x, y, z]) => [x, y, -z])} r={0.0036} />,
    bassin: <><Nerf pts={BASSIN} /><Tube pts={BASSIN.map(([x, y, z]) => [x, y, -z])} r={0.0036} />{touches('bassin')}</>,
    torse: <><Tube pts={MOELLE} r={0.0085} c="#f0cf86" />{[0, 1, 2, 3, 4, 5].map((i) => [1, -1].map((s) => <Tube key={`${i}${s}`} pts={[[-0.037, 0.8 + i * 0.036, 0], [-0.03, 0.795 + i * 0.036, 0.022 * s], [0.01, 0.78 + i * 0.035, 0.055 * s]]} r={0.0018} />))}{touches('torse')}</>,
    tete: <><CerveauDetaille fin={false} position={[-0.012, 1.178, 0]} scale={0.152} aires={pense ? { vue: phase < 90 ? 1 : 0.4, 'moteur-pied': phase > 130 ? 1 : 0 } : epine && phase >= T.conscience - 120 && phase < T.conscience + 100 ? { 'sensible-pied': 1 } : {}} /><mesh position={[0.07, 1.165, 0.027]} renderOrder={8}><sphereGeometry args={[0.013, 18, 14]} /><meshPhysicalMaterial color="#f6f2ec" roughness={0.15} clearcoat={1} /></mesh><Tube pts={OEIL} r={0.003} />{touches('tete')}</>,
    brasG: <Tube pts={[[-0.03, 1.0, 0.02], [-0.006, 1.008, 0.11], [-0.012, 0.8, 0.14]]} r={0.0028} />, avbG: <Tube pts={[[-0.012, 0.8, 0.14], [0.004, 0.7, 0.148], [0.018, 0.62, 0.154]]} r={0.0022} />,
  };
  return (
    <group>
      <Habitant qui="enfant" matiere={peau} pose={pose} fige raideur={epine ? 9 : 12} surOs={surOs} onModele={(x) => { corps.current = x; }} detail="proche">
        {epine ? (
          <>
            <Message chemin="nerf-sensitif" de={0} a={20} couleur={SENSITIF} corps={corps} temps={temps} />
            <Message chemin="nerf-moteur" de={30} a={40} couleur={MOTEUR} corps={corps} temps={temps} />
            <Message chemin="montee" de={22} a={34} couleur={SENSITIF} corps={corps} temps={temps} taille={0.011} />
          </>
        ) : (
          <>
            <Message chemin="nerf-optique" de={22} a={34} couleur={SENSITIF} corps={corps} temps={temps} taille={0.008} />
            <Message chemin="descente" de={188} a={200} couleur={MOTEUR} corps={corps} temps={temps} />
            <Message chemin="nerf-moteur" de={199} a={211} couleur={MOTEUR} corps={corps} temps={temps} />
          </>
        )}
      </Habitant>
      {epine && phase >= T.conscience && <Etiquette position={[0.16, 1.3, 0]}><b>« Aïe ! »</b></Etiquette>}
      {pense && phase > 90 && <Etiquette position={[0.2, 1.32, 0]}>« Je tire ! »</Etiquette>}
    </group>
  );
}

// ——— Moelle épinière en coupe ——————————————————————————————————————————————————————————————————————
const forme = (pts) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); s.splineThru(pts.slice(1).concat([pts[0]]).map((p) => new THREE.Vector2(...p))); return s; };
const extr = (s, d) => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 40 });
const SENS = [[-1.25, -0.02, 0.1], [-1.0, 0.0, 0.1], [-0.78, 0.18, 0.1], [-0.6, 0.3, 0.1], [-0.36, 0.27, 0.1], [-0.17, 0.15, 0.12], [-0.12, 0.08, 0.13]];
const INTER = [[-0.12, 0.08, 0.13], [-0.09, 0.0, 0.14], [-0.14, -0.1, 0.13]];
const MOT = [[-0.14, -0.1, 0.13], [-0.24, -0.2, 0.12], [-0.45, -0.3, 0.1], [-0.72, -0.2, 0.1], [-1.0, -0.08, 0.1], [-1.25, -0.08, 0.1]];
const MONTE = [[-0.12, 0.08, 0.13], [-0.03, 0.2, 0.14], [0.0, 0.28, 0.24], [0.0, 0.32, 0.5]];
const DESC = [[0.22, 0.1, 0.5], [0.2, 0.05, 0.22], [0.06, -0.06, 0.15], [-0.14, -0.1, 0.13]];
function Trait3D({ pts, c, r = 0.016 }) {
  const g = useMemo(() => boyau(pts, r, 40, 10), [pts, r]);
  return <mesh geometry={g} castShadow><meshStandardMaterial color={c} roughness={0.4} emissive={c} emissiveIntensity={0.25} /></mesh>;
}
function Bille({ pts, de, a, c, temps }) {
  const ref = useRef();
  const ligne = useMemo(() => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), [pts]);
  useFrame(() => {
    const u = (temps.current - de) / (a - de);
    ref.current.children.forEach((x, i) => { const w = u - i * 0.07; x.visible = temps.current >= 0 && w >= 0 && w <= 1; if (x.visible) x.position.copy(ligne.getPointAt(w)); });
  });
  return <group ref={ref}>{[0, 1, 2, 3].map((i) => <mesh key={i} renderOrder={9}><sphereGeometry args={[0.046 - i * 0.007, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>)}</group>;
}
export function CoupeMoelle({ situation, temps }) {
  const g = useMemo(() => ({
    blanche: extr(forme([[0, 0.4], [0.32, 0.33], [0.46, 0.05], [0.36, -0.28], [0.06, -0.37], [0, -0.3], [-0.06, -0.37], [-0.36, -0.28], [-0.46, 0.05], [-0.32, 0.33]]), 0.14),
    grise: extr(forme([[0, 0.05], [0.1, 0.1], [0.2, 0.3], [0.27, 0.28], [0.22, 0.05], [0.29, -0.13], [0.2, -0.24], [0.09, -0.1], [0, -0.05], [-0.09, -0.1], [-0.2, -0.24], [-0.29, -0.13], [-0.22, 0.05], [-0.27, 0.28], [-0.2, 0.3], [-0.1, 0.1]]), 0.02),
    dorsale: boyau([[-0.36, 0.3, 0.06], [-0.6, 0.32, 0.06], [-0.8, 0.17, 0.06], [-1.0, -0.02, 0.06], [-1.28, -0.05, 0.06]], (u) => 0.055 + 0.055 * Math.exp(-(((u - 0.32) / 0.1) ** 2)) + (u > 0.75 ? 0.03 : 0), 50, 18),
    ventrale: boyau([[-0.3, -0.24, 0.06], [-0.5, -0.32, 0.06], [-0.76, -0.2, 0.06], [-1.0, -0.06, 0.06]], 0.05, 40, 16),
  }), []);
  const nerf = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f2dca2', roughness: 0.5, clearcoat: 0.3, transparent: true, opacity: 0.55, depthWrite: false }), []);
  const epine = situation === 'epine';
  return (
    <group>
      <mesh geometry={g.blanche} position={[0, 0, -0.07]} castShadow receiveShadow><meshPhysicalMaterial color="#f4ecdc" roughness={0.5} clearcoat={0.4} /></mesh>
      <mesh geometry={g.grise} position={[0, 0, 0.09]}><meshPhysicalMaterial color="#c99a94" roughness={0.5} clearcoat={0.3} /></mesh>
      {[1, -1].map((s) => <group key={s} scale={[s, 1, 1]}>{[g.dorsale, g.ventrale].map((x, i) => <mesh key={i} geometry={x} material={nerf} renderOrder={5}>{s < 0 && null}</mesh>)}</group>)}
      <Trait3D pts={SENS} c={SENSITIF} />
      <Trait3D pts={INTER} c={CENTRE} r={0.013} />
      <Trait3D pts={MOT} c={MOTEUR} />
      <Trait3D pts={epine ? MONTE : DESC} c={epine ? SENSITIF : MOTEUR} r={0.012} />
      {[[-0.7, 0.33, 0.13, SENSITIF, 0.045], [-0.14, -0.1, 0.15, MOTEUR, 0.05], [-0.1, 0.03, 0.15, CENTRE, 0.034]].map(([x, y, z, c, r]) => <mesh key={c} position={[x, y, z]} castShadow><sphereGeometry args={[r, 20, 16]} /><meshPhysicalMaterial color={c} roughness={0.3} clearcoat={0.6} /></mesh>)}
      {epine ? (
        <>
          <Bille pts={SENS} de={13} a={22} c="#9fd0ff" temps={temps} />
          <Bille pts={INTER} de={21} a={29} c="#ffe08a" temps={temps} />
          <Bille pts={MOT} de={28} a={37} c="#ffb3a3" temps={temps} />
          <Bille pts={MONTE} de={22} a={31} c="#9fd0ff" temps={temps} />
        </>
      ) : (
        <><Bille pts={DESC} de={190} a={200} c="#ffb3a3" temps={temps} /><Bille pts={MOT} de={199} a={209} c="#ffb3a3" temps={temps} /></>
      )}
    </group>
  );
}
/** Rameau d'acacia posé sur le sable, une épine dressée. */
function Epine() {
  const g = useMemo(() => ({ bois: boyau([[-0.24, 0.018, 0.06], [-0.06, 0.03, 0.0], [0.12, 0.024, 0.03], [0.26, 0.02, -0.05]], (u) => 0.016 - u * 0.007, 40, 9), pique: new THREE.ConeGeometry(0.009, 0.12, 10).translate(0, 0.06, 0) }), []);
  return (
    <group>
      <mesh geometry={g.bois} castShadow><meshStandardMaterial color="#6d5034" roughness={0.9} /></mesh>
      {[[0, 0.03, 0.004, 0, 0], [0.09, 0.03, 0.02, 0.5, -0.4], [-0.12, 0.028, 0.02, -0.6, 0.4], [0.18, 0.025, -0.01, -0.5, -0.5], [-0.05, 0.03, 0, 1.0, 0.2], [0.05, 0.03, 0.01, -1.1, 0.1]].map(([x, y, z, a, b], i) => <mesh key={i} geometry={g.pique} position={[x, y, z]} rotation={[a, 0, b]} castShadow><meshStandardMaterial color={i ? '#d9c8a4' : '#efe2c4'} roughness={0.55} /></mesh>)}
    </group>
  );
}
function Ballon({ parti }) {
  const ref = useRef();
  const u = useRef(parti ? 1 : 0);
  const { anime } = useAmbiance();
  const g = useMemo(() => {
    const x = new THREE.IcosahedronGeometry(0.115, 12);
    const p = x.attributes.position;
    const c = new Float32Array(p.count * 3);
    const centres = new THREE.IcosahedronGeometry(1, 0).attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize();
      let d = 0;
      for (let k = 0; k < centres.count; k++) d = Math.max(d, v.x * centres.getX(k) + v.y * centres.getY(k) + v.z * centres.getZ(k));
      const n = d > 0.935 ? 0.05 : 0.93;
      c.set([n, n, n], i * 3);
    }
    x.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return x;
  }, []);
  useFrame((_, dt) => {
    u.current = parti ? (anime ? Math.min(1, u.current + Math.min(dt, 0.08) * rythme() * 1.6) : 1) : 0;
    const k = u.current;
    ref.current.position.set(0.62 + k * 1.15, 0.115 + Math.sin(k * Math.PI * 0.62) * 0.75, 0.115);
    ref.current.rotation.z = -k * 7;
  });
  return <mesh ref={ref} geometry={g} castShadow><meshStandardMaterial vertexColors roughness={0.45} /></mesh>;
}
export function PosteTrajet({ m, r, actions, sel }) {
  const I = prises(actions, sel);
  const [temps, phase] = useTemps(m.t);
  const sable = useMemo(() => repeter(sol('sable'), 3, 1.6), []);
  const cailloux = useMemo(() => [1, 2, 3].map((i) => rocher(0.05, i)), []);
  const epine = m.situation === 'epine';
  const T = r.trajet;
  const S = 1.9;
  return (
    <>
      <Laboratoire table={[14, 6.8]} soleil={[-0.35, 0.85, 0.5]} etendueOmbres={4} />
      <group position={[-0.7, 0, 0]}>
        {/* Panneau sombre : le corps transparent et ses nerfs ressortent. */}
        <mesh position={[0.15, 1.32, -0.86]} castShadow receiveShadow><boxGeometry args={[2.3, 2.64, 0.05]} /><meshStandardMaterial color="#16283f" roughness={0.85} /></mesh>
        <mesh position={[0.15, 0.03, 0]} castShadow receiveShadow material={matBois('#b98a58')}><boxGeometry args={[2.3, 0.06, 1.3]} /></mesh>
        <mesh position={[0.15, 0.066, 0]} receiveShadow><boxGeometry args={[2.2, 0.03, 1.2]} /><meshStandardMaterial {...sable} color="#e8cf9f" /></mesh>
        {cailloux.map((g, i) => <mesh key={i} geometry={g} position={[[-0.7, 0.75, 1.05][i], 0.09, [0.35, -0.4, 0.42][i]]} castShadow><meshStandardMaterial color="#a8794f" roughness={0.95} /></mesh>)}
        <Interactif {...I('eleve-nerveux', { rayon: 0.6, hauteurNom: 2.35, position: [0, 0.08, 0] })}><group scale={S}><EleveNerveux key={m.situation} m={m} temps={temps} phase={phase} actions={actions} /></group></Interactif>
        <Interactif {...I('stimuli-nerveux', { rayon: 0.3, hauteurNom: 0.45, position: [0.36, 0.08, 0.13] })}>{epine ? <Epine /> : <group position={[-0.36, 0, -0.13]} scale={1}><Ballon parti={phase >= T.fin - 8} /></group>}</Interactif>
      </group>
      <Interactif {...I('coupe-moelle', { rayon: 0.6, hauteurNom: 0.7, position: [1.08, 1.32, 0.1], scale: 0.76 })}>
        <CoupeMoelle situation={m.situation} temps={temps} />
        <mesh position={[0, -0.97, -0.02]} material={inox()} castShadow><cylinderGeometry args={[0.025, 0.025, 1.2, 14]} /></mesh>
        <mesh position={[0, -1.58, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.24, 0.28, 0.06, 32]} /></mesh>
      </Interactif>
      <Ecran titre={phase < 0 ? 'Prêt' : 'Ralenti'} lignes={[['temps', `${Math.max(0, Math.round(phase))} ms`], ['jambe', phase >= T.fin ? (epine ? 'pliée' : 'a tiré') : phase >= T.fin - 40 ? 'bouge' : 'immobile'], ['élève', phase >= T.conscience ? (epine ? 'a senti' : 'a décidé') : epine ? 'rien senti' : 'réfléchit']]} position={[1.18, 0, -0.75]} l={1.15} h={0.62} y={2.35} />
    </>
  );
}

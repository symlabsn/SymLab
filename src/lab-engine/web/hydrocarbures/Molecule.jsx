'use client';
// Table des molécules : squelette de carbone, tiges libres à remplir, tableau de la formule développée, bulle de gaz.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { structure } from '@/lab-engine/models/hydrocarbures/modele';
import { matBois } from '../commun/marche';
import { geoBoule, matAtome } from '../matiere/Molecules3D';
import { Ecriteau } from '../paillasse/appareils';
import { inox, useToile } from '../paillasse/verres';
import { useGeste } from '../solutions/Verrerie';
import { Interactif, Laboratoire, Particules, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { developpee, prises } from './noms';

const CARBONE = '#2b2f35';
const HYDRO = '#f7f7f4';
const Y = 1.42;
const XM = 0.42;
const BOITE = [-0.98, 0, 1.02];
const RAYON = { eclate: { C: 0.42, H: 0.28 }, compact: { C: 1.55, H: 1.12 } };
const HAUT = new THREE.Vector3(0, 1, 0);
const geoTige = (() => { let g; return () => (g ??= new THREE.CylinderGeometry(1, 1, 1, 18)); })();
const matTige = (() => { const c = {}; return (t) => (c[t] ??= new THREE.MeshPhysicalMaterial({ color: t, roughness: 0.35, clearcoat: 0.6 })); })();
/** Tige entre deux points. */
function Tige({ a, b, r = 0.05, couleur = '#c3c9d2' }) {
  const { p, q, l } = useMemo(() => {
    const [u, v] = [new THREE.Vector3(...a), new THREE.Vector3(...b)];
    const d = v.clone().sub(u);
    const l = d.length();
    return { p: u.add(v).multiplyScalar(0.5), q: new THREE.Quaternion().setFromUnitVectors(HAUT, d.normalize()), l };
  }, [a, b]);
  return <mesh geometry={geoTige()} material={matTige(couleur)} position={p} quaternion={q} scale={[r, l, r]} castShadow />;
}
/** Hydrogène qui vole de la boîte à sa place. */
function Hydrogene({ vers, taille, de, onClick }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const t = useRef(anime ? 0 : 1);
  const s = useRef(taille);
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.06);
    if (t.current < 1) { t.current = Math.min(1, t.current + (d * Math.max(0.25, rythme())) / 0.9); invalidate(); }
    const u = THREE.MathUtils.smootherstep(t.current, 0, 1);
    s.current = anime ? THREE.MathUtils.damp(s.current, taille, 7, d) : taille;
    ref.current.position.set(de[0] + (vers[0] - de[0]) * u, de[1] + (vers[1] - de[1]) * u + Math.sin(u * Math.PI) * 0.35, de[2] + (vers[2] - de[2]) * u);
    ref.current.scale.setScalar(s.current);
  });
  return <mesh ref={ref} geometry={geoBoule()} material={matAtome(HYDRO)} castShadow onClick={onClick} />;
}
/** Bout de tige libre : il clignote pour appeler un atome. */
function Libre({ a, b, onClick }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const t = useRef(0);
  const fin = useMemo(() => a.map((x, i) => x + (b[i] - x) * 0.78), [a, b]);
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.06);
    ref.current.scale.setScalar(0.085 * (1 + 0.28 * Math.sin(t.current * 5)));
  });
  return (
    <group onClick={onClick}>
      <Tige a={a} b={fin} r={0.032} couleur="#e6a623" />
      <mesh ref={ref} position={fin} geometry={geoBoule()}><meshStandardMaterial color="#ffb52e" emissive="#ff9a00" emissiveIntensity={0.7} roughness={0.4} /></mesh>
      <mesh position={b} visible={false}><sphereGeometry args={[0.2, 10, 8]} /><meshBasicMaterial /></mesh>
    </group>
  );
}
function Maquette({ m, actions }) {
  const { anime } = useAmbiance();
  const tourne = useRef();
  const s = useMemo(() => structure(m.nC, m.liaison, m.ramifie), [m.nC, m.liaison, m.ramifie]);
  const k = useMemo(() => {
    const loin = (de) => Math.max(...s.hydrogenes.map((h) => Math.hypot(h.p[0], h.p[2]) + de));
    return m.compact ? Math.min(0.32, 1.02 / loin(1.12)) : Math.min(0.4, 1.02 / loin(0.6));
  }, [s, m.compact]);
  const P = useMemo(() => { const f = (p) => p.map((x) => x * k); return { C: s.carbones.map(f), H: s.hydrogenes.map((h) => ({ c: h.c, p: f(h.p) })) }; }, [s, k]);
  const R = RAYON[m.compact ? 'compact' : 'eclate'];
  useFrame((_, dt) => { if (anime) tourne.current.rotation.y += Math.min(dt, 0.05) * rythme() * 0.22; });
  // Décalage des liaisons multiples : dans le plan de la chaîne.
  const barres = (q) => {
    const [a, b] = [P.C[q.a], P.C[q.b]];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const n = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
    return Array.from({ length: q.ordre }, (_, j) => { const e = (j - (q.ordre - 1) / 2) * 0.3 * k; return [[a[0] + n[0] * e, a[1] + n[1] * e, a[2]], [b[0] + n[0] * e, b[1] + n[1] * e, b[2]]]; });
  };
  return (
    <group ref={tourne} position={[XM, Y, 0]} rotation={[0, -0.35, 0]}>
      {P.C.map((p, i) => <mesh key={i} geometry={geoBoule()} material={matAtome(CARBONE)} position={p} scale={R.C * k} castShadow />)}
      {!m.compact && s.liaisons.flatMap((q) => barres(q).map(([a, b], j) => <Tige key={`${q.a}-${q.b}-${j}`} a={a} b={b} r={q.ordre > 1 ? 0.036 : 0.05} couleur={{ 1: '#c3c9d2', 2: '#e08a1a', 3: '#d23b2a' }[q.ordre]} />))}
      {P.H.map((h, i) =>
        m.poses.includes(i) ? (
          <group key={i}>
            {!m.compact && <Tige a={P.C[h.c]} b={h.p} />}
            <Hydrogene vers={h.p} taille={R.H * k} de={[BOITE[0] - XM, 0.3 - Y, BOITE[2]]} onClick={(e) => { if (e.delta > 4) return; e.stopPropagation(); actions.oter(i); }} />
          </group>
        ) : <Libre key={i} a={P.C[h.c]} b={h.p} onClick={(e) => { if (e.delta > 4) return; e.stopPropagation(); actions.poser(1, i); }} />,
      )}
    </group>
  );
}
function Tableau({ m, r }) {
  const x = r.molecule;
  const tex = useToile((g, l, h) => {
    g.fillStyle = '#fbfcfd';
    g.fillRect(0, 0, l, h);
    g.fillStyle = x.complete ? '#10233f' : '#b86a00';
    g.fillRect(0, 0, l, h * 0.14);
    const { traits, lettres, k } = developpee(m, x.ramifie, l * 0.94, h * 0.55);
    g.save();
    g.translate(l * 0.03, h * 0.16);
    traits.forEach((t) => { g.strokeStyle = t.libre ? '#e08a1a' : '#23405e'; g.lineWidth = Math.max(3, k * 0.055); g.setLineDash(t.libre ? [8, 7] : []); g.beginPath(); g.moveTo(...t.a); g.lineTo(...t.b); g.stroke(); });
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    lettres.forEach((q) => { g.font = `800 ${k * 0.34}px system-ui`; g.fillStyle = q.t === 'C' ? '#10233f' : q.pose ? '#1f6fc4' : '#e6b46a'; g.fillText(q.pose ? q.t : '?', q.p[0], q.p[1] + k * 0.02); });
    g.restore();
    g.textAlign = 'center';
    g.fillStyle = '#ffffff';
    g.font = `800 ${h * 0.082}px system-ui`;
    g.fillText(x.complete ? `${(x.usuel || x.nom).toUpperCase()} : ${x.famille}` : 'MOLÉCULE À COMPLÉTER', l / 2, h * 0.075, l * 0.94);
    g.fillStyle = '#7a1f14';
    g.font = `800 ${h * 0.09}px system-ui`;
    g.fillText(x.complete ? x.semi : `encore ${x.libres} H`, l / 2, h * 0.78, l * 0.94);
    g.fillStyle = '#0e7490';
    g.font = `800 ${h * 0.08}px system-ui`;
    g.fillText(x.complete ? `${x.formule}    M = ${x.masse} g/mol    d = ${fr(x.densite)}` : x.formule, l / 2, h * 0.92, l * 0.94);
  }, `${m.nC}|${m.liaison}|${x.ramifie}|${m.poses.join()}`, 960, 660);
  return (
    <group>
      <mesh position={[0, 1.4, -0.03]} material={matBois('fonce')} castShadow><boxGeometry args={[1.82, 1.27, 0.05]} /></mesh>
      <mesh position={[0, 1.4, 0]}><planeGeometry args={[1.72, 1.1825]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      {[-0.7, 0.7].map((i) => <mesh key={i} position={[i, 0.45, -0.05]} material={matBois('fonce')} castShadow><boxGeometry args={[0.07, 0.9, 0.07]} /></mesh>)}
    </group>
  );
}
/** Boîte à deux cases : carbones noirs, hydrogènes blancs. */
function Boite({ actions }) {
  const boules = useMemo(() => { const x = alea(12); return [0, 1].flatMap((c) => Array.from({ length: 14 }, (_, i) => ({ c, p: [(c ? 0.27 : -0.27) + ((i % 4) - 1.5) * 0.115 + (x() - 0.5) * 0.02, 0.1 + (i > 11 ? 0.1 : 0) , (Math.floor((i % 12) / 4) - 1) * 0.13 + (x() - 0.5) * 0.02] }))); }, []);
  return (
    <group>
      <mesh position={[0, 0.02, 0]} material={matBois('clair')} castShadow receiveShadow><boxGeometry args={[1.12, 0.04, 0.54]} /></mesh>
      {[[0, 0.27, 1.12, 0.03], [0, -0.27, 1.12, 0.03]].map(([x, z, l, p]) => <mesh key={z} position={[x, 0.1, z]} material={matBois('clair')} castShadow><boxGeometry args={[l, 0.2, p]} /></mesh>)}
      {[-0.55, 0, 0.55].map((x) => <mesh key={x} position={[x, 0.1, 0]} material={matBois('clair')} castShadow><boxGeometry args={[0.03, 0.2, 0.54]} /></mesh>)}
      {boules.map((b, i) => <mesh key={i} geometry={geoBoule()} material={matAtome(b.c ? HYDRO : CARBONE)} position={b.p} scale={b.c ? 0.052 : 0.062} castShadow />)}
      <mesh position={[0.27, 0.16, 0]} visible={false} onClick={(e) => { if (e.delta > 4) return; e.stopPropagation(); actions.poser(1); }}><boxGeometry args={[0.52, 0.3, 0.52]} /><meshBasicMaterial /></mesh>
      <Ecriteau texte="C" l={0.26} h={0.17} position={[-0.27, 0.02, 0.33]} />
      <Ecriteau texte="H" l={0.26} h={0.17} position={[0.27, 0.02, 0.33]} />
    </group>
  );
}
/** Bulle irisée gonflée avec le gaz : elle monte si d < 1, descend sinon. */
const ANNEAU = [1.42, 0.92, 0.6];
function Bulle({ m, r }) {
  const { g, actif } = useGeste(m, 5.5);
  const ref = useRef();
  const d = r.molecule.densite;
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, roughness: 0.02, metalness: 0, iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [120, 480], clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []);
  useEffect(() => () => mat.dispose(), [mat]);
  useFrame(() => {
    const { nom, u } = g.current;
    const on = nom === 'bulle' && u < 1;
    ref.current.visible = on;
    if (!on) return;
    const gonfle = THREE.MathUtils.smoothstep(u, 0.02, 0.28);
    const t = Math.max(0, u - 0.3) / 0.7;
    // Vitesse d'autant plus grande que le gaz est loin de la densité de l'air.
    const v = THREE.MathUtils.clamp((1 - d) * 3.6, -2.2, 2.2);
    const y = v * t * (0.35 + 0.65 * t) * 1.5;
    ref.current.position.set(ANNEAU[0] + Math.sin(t * 9) * 0.05 * t, Math.max(0.17, ANNEAU[1] + 0.16 * gonfle * (v > 0 ? 1 : -1) + y), ANNEAU[2]);
    const eclat = y < -(ANNEAU[1] - 0.36) ? Math.max(0, 1 - (u - 0.9) * 12) : 1;
    ref.current.scale.setScalar(Math.max(0.001, 0.17 * gonfle * Math.min(1, eclat)));
    ref.current.scale.y *= 1 + 0.05 * Math.sin(u * 60) * (1 - t);
  });
  return (
    <>
      <mesh ref={ref} visible={false} material={mat} renderOrder={8}><sphereGeometry args={[1, 48, 32]} /></mesh>
      {actif === 'bulle' && <Particules nombre={14} taille={0.02} couleur="#7d5bd6" opacite={0.7} graine={3} init={(i, p, x) => Object.assign(p, { x: ANNEAU[0] + (x() - 0.5) * 0.12, y: ANNEAU[1] - 0.6 * x(), z: ANNEAU[2], v: 0.4 })} maj={(p, dt) => ((p.y += p.v * dt), p.y < ANNEAU[1])} />}
    </>
  );
}
function Anneau() {
  const pot = useMemo(() => revolution([[0, 0], [0.17, 0], [0.19, 0.03], [0.17, 0.26], [0.155, 0.26], [0.16, 0.05], [0, 0.03]], 40), []);
  return (
    <group position={[ANNEAU[0], 0, ANNEAU[2]]}>
      <mesh position={[0, ANNEAU[1], 0]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow><torusGeometry args={[0.1, 0.012, 10, 40]} /></mesh>
      <mesh position={[0.1, ANNEAU[1] / 2 + 0.03, 0]} material={inox()} castShadow><cylinderGeometry args={[0.012, 0.012, ANNEAU[1] - 0.06, 10]} /></mesh>
      <mesh position={[0.1, 0.02, 0]} castShadow receiveShadow><cylinderGeometry args={[0.16, 0.18, 0.04, 30]} /><meshStandardMaterial color="#39424e" roughness={0.5} /></mesh>
      <mesh geometry={pot} position={[-0.3, 0, 0.12]} castShadow receiveShadow><meshPhysicalMaterial color="#e9f3f6" roughness={0.2} clearcoat={0.8} side={THREE.DoubleSide} /></mesh>
      <mesh position={[-0.3, 0.21, 0.12]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.16, 32]} /><meshPhysicalMaterial color="#bfe3ee" roughness={0.08} clearcoat={1} /></mesh>
    </group>
  );
}
export function PosteMolecule({ m, r, actions, sel }) {
  const I = prises(actions, sel);
  const x = r.molecule;
  return (
    <>
      <Laboratoire table={[14, 6.8]} soleil={[-0.42, 0.85, 0.4]} etendueOmbres={4} />
      <Interactif {...I('molecule-hc', { rayon: 0.9, hauteurNom: 2.35, position: [XM, 0, 0] })}>
        <mesh position={[0, 0.05, 0]} castShadow receiveShadow><cylinderGeometry args={[0.62, 0.68, 0.1, 64]} /><meshPhysicalMaterial color="#1f3d6d" roughness={0.35} clearcoat={0.7} /></mesh>
        <mesh position={[0, 0.105, 0]} receiveShadow><cylinderGeometry args={[0.55, 0.55, 0.02, 64]} /><meshStandardMaterial color="#e9f0f8" roughness={0.45} /></mesh>
        <mesh position={[0, 0.72, 0]}><cylinderGeometry args={[0.014, 0.014, 1.25, 10]} /><meshPhysicalMaterial color="#dfeaf5" transparent opacity={0.45} /></mesh>
      </Interactif>
      <Maquette key={`${m.nC}|${m.liaison}|${x.ramifie}`} m={m} actions={actions} />
      <Interactif {...I('atomes-ch', { rayon: 0.6, hauteurNom: 0.55, position: BOITE, rotation: [0, 0.18, 0] })}><Boite actions={actions} /></Interactif>
      <Interactif {...I('bulle-gaz', { rayon: 0.4, hauteurNom: 1.3 })}><Anneau /></Interactif>
      <Bulle m={m} r={r} />
      <group position={[-0.98, 0, -1.3]} rotation={[0, 0.2, 0]} scale={0.96}><Tableau m={m} r={r} /></group>
    </>
  );
}

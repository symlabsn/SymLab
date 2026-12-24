'use client';
// Appareil urinaire : torse transparent d'un enfant (reins, uretères, vessie, vaisseaux, colonne vertébrale), rein gauche ouvert,
// traceur vert, calcul, étiquettes à ranger dans l'ordre du trajet. 1 mètre du corps = 7 unités.
import { useEffect, useMemo, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { ORGANES } from '@/lab-engine/models/rein/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { boyau } from '../svt3d/corps';
import { fusionner, rocher } from '../svt3d/geometrie';
import { Habitant } from '../svt3d/habitants';
import { ReinOuvert, reinEntier, useMatieresTracees } from '../svt3d/rein';
import { materiauVerre } from '../svt3d/verrerie';
import { prises } from './noms';

const E = 7;
const [BAS, HAUT] = [0.545, 0.985]; // partie du corps montrée (m)
const PIED = 0.12;

// ——— Organes dans le repère de l'élève : x vers la droite de l'écran (gauche du corps), y vers le haut, z vers l'élève. Mètres.
const REINS = { droit: { p: [-0.041, 0.803, -0.022], s: -1, r: 0.1 }, gauche: { p: [0.041, 0.812, -0.022], s: 1, r: -0.1 } };
const URETERE = { droit: [[-0.0215, 0.799, -0.018], [-0.0185, 0.782, -0.012], [-0.02, 0.745, -0.008], [-0.024, 0.705, -0.008], [-0.021, 0.676, -0.004], [-0.011, 0.6555, 0.0]], gauche: [[0.0215, 0.808, -0.018], [0.0185, 0.79, -0.012], [0.02, 0.75, -0.008], [0.024, 0.705, -0.008], [0.021, 0.676, -0.004], [0.011, 0.6555, 0.0]] };
const courbes = Object.fromEntries(Object.entries(URETERE).map(([k, l]) => [k, new THREE.CatmullRomCurve3(l.map((p) => new THREE.Vector3(...p)), false, 'centripetal')]));
/** Place du calcul sur l'uretère gauche (0 : rein, 1 : vessie). */
const CALCUL = 0.42;
let geos = null;
function GEOS() {
  if (geos) return geos;
  const vessie = new THREE.SphereGeometry(1, 40, 30); const p = vessie.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); const k = 1 - 0.22 * Math.max(0, -y) ** 1.5; p.setXYZ(i, p.getX(i) * k, y * (y > 0 ? 0.86 : 1.04), p.getZ(i) * k * 0.9); }
  vessie.computeVertexNormals();
  const vert = []; for (let i = 0; i < 13; i++) { const y = 0.655 + i * 0.0262; const z = -0.047 - 0.008 * Math.sin((i / 12) * 3.4 + 0.4); const c = new THREE.CylinderGeometry(0.0128, 0.0128, 0.0176, 22); const a = c.attributes.position; for (let k = 0; k < a.count; k++) { const h = Math.abs(a.getY(k)) / 0.0088; a.setX(k, a.getX(k) * (0.9 + 0.14 * h)); a.setZ(k, a.getZ(k) * (0.78 + 0.12 * h)); } c.translate(0, y, z); vert.push(c, boyau([[-0.03, y + 0.001, z - 0.01], [0, y, z - 0.008], [0.03, y + 0.001, z - 0.01]], (u) => 0.0026 + 0.0026 * Math.sin(Math.PI * u), 14, 8), boyau([[0, y, z - 0.01], [0, y - 0.006, z - 0.03]], 0.0034, 6, 8)); }
  const cotes = []; for (const s of [-1, 1]) for (const [y, l, r] of [[0.884, 1, 0.074], [0.912, 1.35, 0.08], [0.94, 1.6, 0.082]]) cotes.push(boyau(Array.from({ length: 12 }, (_, i) => { const a = -1.45 + (i / 11) * l * 1.35; return [s * r * Math.cos(a), y - (i / 11) * 0.03 * l, 0.005 + 0.062 * Math.sin(a)]; }), (u) => 0.0036 * (1 - 0.35 * u), 34, 8));
  const aile = (() => { const g = new THREE.SphereGeometry(1, 36, 22, 0, Math.PI * 1.05, 0.5, 1.25).toNonIndexed(); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const [x, y, z] = [a.getX(i), a.getY(i), a.getZ(i)]; a.setXYZ(i, x * 0.05 * (1 + 0.1 * Math.sin(y * 5)), y * 0.062, -z * 0.05); } g.rotateY(-1.9); g.rotateZ(-0.35); g.translate(0.036, 0.635, -0.016); g.computeVertexNormals(); return g; })();
  const miroir = aile.clone(); for (const k of ['position', 'normal']) { const a = miroir.attributes[k]; for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i)); } for (let i = 0; i < miroir.attributes.position.count; i += 3) for (const k of ['position', 'normal']) { const a = miroir.attributes[k]; const [x, y, z] = [a.getX(i + 1), a.getY(i + 1), a.getZ(i + 1)]; a.setXYZ(i + 1, a.getX(i + 2), a.getY(i + 2), a.getZ(i + 2)); a.setXYZ(i + 2, x, y, z); }
  const bassin = [aile, miroir];
  bassin.push(boyau([[-0.05, 0.62, 0.012], [-0.02, 0.604, 0.034], [0, 0.603, 0.036], [0.02, 0.604, 0.034], [0.05, 0.62, 0.012]], 0.0062, 30, 10));
  const aorte = [boyau([[0.006, 1.0, -0.026], [0.005, 0.9, -0.028], [0.005, 0.8, -0.026], [0.004, 0.715, -0.022]], (u) => 0.0068 - 0.0012 * u, 40, 14), ...[1, -1].map((s) => boyau([[0.004, 0.72, -0.022], [0.004 + s * 0.013, 0.69, -0.018], [s * 0.036, 0.645, 0.004], [s * 0.05, 0.6, 0.014], [s * 0.054, 0.53, 0.012]], (u) => 0.0046 - 0.001 * u, 40, 10)), boyau([[0.005, 0.814, -0.026], [0.016, 0.813, -0.024], [0.03, 0.813, -0.022]], 0.0027, 20, 10), boyau([[0.004, 0.811, -0.027], [-0.012, 0.807, -0.03], [-0.03, 0.804, -0.022]], 0.0027, 20, 10)];
  const cave = [boyau([[-0.011, 1.0, -0.022], [-0.011, 0.9, -0.026], [-0.011, 0.8, -0.024], [-0.009, 0.712, -0.024]], (u) => 0.008 - 0.0012 * u, 40, 14), ...[1, -1].map((s) => boyau([[-0.009, 0.718, -0.024], [-0.005 + s * 0.014, 0.69, -0.024], [s * 0.032, 0.645, -0.002], [s * 0.045, 0.6, 0.008], [s * 0.048, 0.53, 0.006]], (u) => 0.0052 - 0.001 * u, 40, 10)), boyau([[-0.011, 0.805, -0.022], [0.006, 0.806, -0.016], [0.03, 0.806, -0.018]], 0.0036, 24, 10), boyau([[-0.011, 0.797, -0.024], [-0.02, 0.797, -0.021], [-0.03, 0.798, -0.02]], 0.0036, 16, 10)];
  return (geos = { vessie, os: fusionner([...vert, ...cotes, ...bassin].map((g) => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!['position', 'normal'].includes(k)) n.deleteAttribute(k); return n; })), aorte: fusionner(aorte), cave: fusionner(cave), droit: boyau(courbes.droit, 0.0021, 80, 10), gauche: boyau(courbes.gauche, 0.0021, 80, 10), uretre: boyau([[0, 0.632, 0.006], [0, 0.615, 0.008], [0, 0.596, 0.014]], 0.0026, 20, 10), caillou: rocher(1, 5, { aplati: 0.85, detail: 2, rugosite: 0.3 }) });
}
const VERTS = new THREE.SphereGeometry(1, 12, 9);
/** Gouttes de traceur qui descendent dans les uretères, poussées par les ondes de la paroi. */
function Gouttes({ m }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const v = useMemo(() => new THREE.Vector3(), []); const N = 14; const ph = useRef(0);
  const vu = useRef(m); vu.current = m;
  useAnime((t, dt) => {
    ph.current += Math.min(dt, 0.05) * 0.35; const { m: k, x } = vu.current; const front = x.uretere;
    for (let i = 0; i < N * 2; i++) { const g = i % 2 ? 'gauche' : 'droit'; const u = ((i >> 1) / N + ph.current) % 1; const max = g === 'gauche' && k.calcul ? Math.min(front, CALCUL - 0.03) : front; courbes[g].getPointAt(u, v); o.position.copy(v); o.scale.setScalar(k.t >= 0 && u < max && x.uretere > 0 ? 0.0031 * (0.8 + 0.4 * Math.sin(u * 40)) : 1e-5); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[VERTS, undefined, N * 2]} frustumCulled={false} raycast={() => null} renderOrder={5}><meshBasicMaterial color="#3dff7e" toneMapped={false} /></instancedMesh>;
}
function Torse({ m, r, actions }) {
  const g = GEOS(); const { gl } = useThree();
  useEffect(() => { gl.localClippingEnabled = true; }, [gl]);
  const plans = useMemo(() => [new THREE.Plane(new THREE.Vector3(0, 1, 0), -PIED), new THREE.Plane(new THREE.Vector3(0, -1, 0), PIED + (HAUT - BAS) * E)], []);
  const peau = useMemo(() => { const x = materiauVerre({ teinte: '#a9cbe6', opacite: 0.13, bord: 0.8 }); x.clippingPlanes = plans; x.clipShadows = true; return x; }, [plans]);
  const mats = useMatieresTracees(() => ({ rd: ['#ffffff', { vertexColors: true }], rg: ['#ffffff', { vertexColors: true }], ud: ['#eabb80', {}], ug: ['#eabb80', {}], vessie: ['#e8a48c', { transparent: true, opacity: 0.42, depthWrite: false }], uretre: ['#e2a37c', {}], aorte: ['#d0281f', { clippingPlanes: null }], cave: ['#4a5fae', {}] }));
  useMemo(() => { mats.aorte.clippingPlanes = plans; mats.cave.clippingPlanes = plans; }, [mats, plans]);
  const plein = useRef(); const refs = useRef({});
  const x = r.x; const vert = { rd: x.rein * (1 - 0.35 * x.vessie), rg: m.calcul && x.uretere > 0.5 ? 1 : x.rein * (1 - 0.35 * x.vessie), ud: x.uretere * 0.7, ug: x.uretere * (m.calcul ? 0.3 : 0.7), aorte: Math.max(0, x.sang - 0.45) * 1.4, cave: Math.max(0, x.sang - 0.5), vessie: 0, uretre: 0 };
  const choix = { rein: ['rd', 'rg'], uretere: ['ud', 'ug'], vessie: ['vessie'], uretre: ['uretre'], artere: ['aorte'], veine: ['cave'] }[m.organe] ?? [];
  const cib = useRef({}); cib.current = { vert, choix, vessie: x.vessie, enfle: m.calcul && x.uretere > 0.5 ? 1 : 0 };
  const enfle = useRef(0);
  useAnime((t, dt) => {
    const q = Math.min(1, dt * 4); const c = cib.current;
    for (const [k, z] of Object.entries(mats)) { const u = z.userData.u; u.vert.value += (c.vert[k] - u.vert.value) * q; u.choix.value = c.choix.includes(k) ? 1 : 0; }
    const s = plein.current; const v = Math.cbrt(Math.max(0.0001, c.vessie)); s.scale.setScalar(s.scale.x + (v - s.scale.x) * q); s.position.y = -0.28 * (1 - s.scale.x);
    enfle.current += (c.enfle - enfle.current) * Math.min(1, dt * 1.5); for (const [k, e] of Object.entries(refs.current)) if (e) { const w = 0.042 * (1 + (k === 'gauche' ? 0.2 * enfle.current : 0)); e.scale.set(REINS[k].s * w, w, w * (1 + (k === 'gauche' ? 0.3 * enfle.current : 0))); }
  });
  const organe = (id, nom = ORGANES[id].nom) => ({ nom, halo: false, onSelect: () => actions.montrer(id) });
  return (
    <group>
      <group position={[0, PIED - BAS * E, 0]} scale={E}>
        <group rotation={[0, -Math.PI / 2, 0]}><Habitant qui="enfant" matiere={peau} pose="debout" detail="proche" fige /></group>
        <mesh geometry={g.os} raycast={() => null} castShadow><meshStandardMaterial color="#efe6d2" roughness={0.75} transparent opacity={0.62} side={THREE.DoubleSide} /></mesh>
        <Interactif {...organe('artere', 'Aorte et artères rénales')} hauteurNom={0.95}><mesh geometry={g.aorte} material={mats.aorte} castShadow /></Interactif>
        <Interactif {...organe('veine', 'Veine cave et veines rénales')} hauteurNom={0.93}><mesh geometry={g.cave} material={mats.cave} castShadow /></Interactif>
        {Object.entries(REINS).map(([k, q]) => <Interactif key={k} {...organe('rein', `Rein ${k}`)} hauteurNom={0.055} position={q.p}><group rotation={[0, q.s * 0.25, q.r * 1.4]}><mesh ref={(e) => { refs.current[k] = e; }} geometry={reinEntier()} material={mats[k === 'droit' ? 'rd' : 'rg']} castShadow /></group></Interactif>)}
        <Interactif {...organe('uretere')} hauteurNom={0.74}><mesh geometry={g.droit} material={mats.ud} castShadow /><mesh geometry={g.gauche} material={mats.ug} castShadow /></Interactif>
        <Interactif {...organe('vessie')} hauteurNom={0.035} position={[0, 0.655, 0.006]}>
          <mesh geometry={g.vessie} material={mats.vessie} scale={0.0255} renderOrder={6} />
          <group scale={0.0232}><mesh ref={plein} geometry={g.vessie} scale={0.05}><meshPhysicalMaterial color="#2fbf5c" emissive="#18c24a" emissiveIntensity={0.9} roughness={0.3} transparent opacity={0.92} /></mesh></group>
        </Interactif>
        <Interactif {...organe('uretre')} hauteurNom={0.6}><mesh geometry={g.uretre} material={mats.uretre} castShadow /></Interactif>
        {m.calcul && <group position={courbes.gauche.getPointAt(CALCUL)}><mesh geometry={g.caillou} scale={0.0062} castShadow><meshStandardMaterial color="#c8b184" roughness={0.95} /></mesh></group>}
        <Gouttes m={{ m, x }} />
      </group>
      <mesh position={[0, PIED / 2, -0.05]} castShadow receiveShadow><cylinderGeometry args={[1.12, 1.18, PIED, 64]} /><meshPhysicalMaterial color="#3b2a20" roughness={0.45} clearcoat={0.5} /></mesh>
      {[['droite', -0.68], ['gauche', 0.68]].map(([t, px]) => <Ecriteau key={t} texte={t} l={0.52} h={0.2} position={[px, PIED, 0.72]} />)}
    </group>
  );
}
/** Seringue de traceur : posée sur un plateau, elle vient au bras du torse pendant l'injection. */
function Seringue({ g, plein }) {
  const ref = useRef(); const piston = useRef(); const liq = useRef();
  useAnime(() => { const on = g.current.nom === 'injecter' && g.current.u < 1; const u = on ? plateau(g.current.u, 0.3, 0.72) : 0; const v = on ? 1 - Math.min(1, Math.max(0, (g.current.u - 0.32) / 0.32)) : plein ? 1 : 0; ref.current.position.set(-0.1 * u, 0.12 + 1.35 * u, -0.98 * u); ref.current.rotation.set(0, 0.35 * u, Math.PI / 2 - 0.35 * u); piston.current.position.y = 0.12 + 0.3 * v; liq.current.scale.y = Math.max(0.001, v); liq.current.position.y = -0.17 + 0.145 * v; });
  return (
    <group>
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow material={inox()}><boxGeometry args={[1.0, 0.04, 0.42]} /></mesh>
      <group ref={ref}>
        <mesh renderOrder={6}><cylinderGeometry args={[0.075, 0.075, 0.42, 28, 1, true]} /><meshPhysicalMaterial color="#e8f4fa" transparent opacity={0.35} roughness={0.08} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
        <mesh ref={liq}><cylinderGeometry args={[0.064, 0.064, 0.29, 24]} /><meshPhysicalMaterial color="#35d46a" emissive="#12a83f" emissiveIntensity={0.7} roughness={0.2} /></mesh>
        <group ref={piston}><mesh position={[0, -0.12, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.064, 0.064, 0.05, 22]} /></mesh><mesh position={[0, 0.08, 0]}><cylinderGeometry args={[0.02, 0.02, 0.36, 12]} /><meshStandardMaterial color="#f4f6f8" /></mesh><mesh position={[0, 0.26, 0]}><cylinderGeometry args={[0.075, 0.075, 0.02, 22]} /><meshStandardMaterial color="#f4f6f8" /></mesh></group>
        <mesh position={[0, 0.215, 0]}><boxGeometry args={[0.28, 0.018, 0.07]} /><meshStandardMaterial color="#f4f6f8" /></mesh>
        <mesh position={[0, -0.24, 0]}><cylinderGeometry args={[0.03, 0.018, 0.07, 16]} /><meshStandardMaterial color="#e2622a" /></mesh>
        <mesh position={[0, -0.37, 0]} material={inox()}><cylinderGeometry args={[0.006, 0.004, 0.2, 8]} /></mesh>
      </group>
    </group>
  );
}
/** Étiquettes aimantées : on les touche dans l'ordre du trajet, le numéro apparaît. */
const ORDRE = ['vessie', 'rein', 'uretre', 'uretere'];
function Etiquette({ o, n, juste, faux, onClick, ...props }) {
  const tex = useToile((g, w, h) => { g.fillStyle = n ? (juste ? '#d6f3dd' : faux ? '#fbdfd6' : '#dfeafc') : '#fdfbf4'; g.fillRect(0, 0, w, h); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#10233f'; g.font = `800 ${h * 0.44}px system-ui, sans-serif`; g.fillText(ORGANES[o].nom, w * 0.3, h * 0.54, w * 0.66); g.fillStyle = n ? (juste ? '#1f8f45' : faux ? '#c9481f' : '#1553c1') : '#c6cedb'; g.beginPath(); g.arc(w * 0.15, h / 2, h * 0.33, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `800 ${h * 0.44}px system-ui, sans-serif`; g.fillText(n || '?', w * 0.15, h * 0.54); }, `${o}${n}${juste}${faux}`, 420, 130);
  return (
    <Interactif nom={`${n ? 'Retirer' : 'Ajouter'} : ${ORGANES[o].nom.toLowerCase()}`} halo={false} hauteurNom={0.36} onSelect={onClick} {...props}>
      <group><mesh position={[0, 0.15, 0]} castShadow receiveShadow><boxGeometry args={[0.92, 0.3, 0.035]} /><meshStandardMaterial color="#e9e2d0" roughness={0.6} /></mesh><mesh position={[0, 0.15, 0.019]}><planeGeometry args={[0.9, 0.28]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></group>
    </Interactif>
  );
}
export function PosteAppareil({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.2);
  const x = useRef(r.x); x.current = r.x; const calcul = m.calcul && r.x.uretere > 0.5;
  const etat = useRef(m); etat.current = m;
  const titre = useToile((g, w, h) => { g.fillStyle = '#27476f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.4}px system-ui, sans-serif`; g.fillText('Par où passe l’urine ?', w / 2, h * 0.3); g.font = `600 ${h * 0.29}px system-ui, sans-serif`; g.fillStyle = '#d3e3f8'; g.fillText('touche les organes dans l’ordre', w / 2, h * 0.75); }, 'titre-trajet', 860, 130);
  return (
    <>
      <Interactif {...prise('torse-urinaire', { hauteurNom: 3.4 })} position={[-0.92, 0, -0.35]}><Torse m={m} r={r} actions={actions} /></Interactif>
      <Interactif {...prise('traceur-urinaire', { hauteurNom: 0.5 })} position={[-1.95, 0, 0.95]}><Seringue g={g} plein={m.t < 0} /></Interactif>
      <Ecriteau texte={m.t < 0 ? 'avant l’injection' : `${fr(m.t, 0)} min après`} sous={m.calcul ? 'uretère gauche bouché' : ''} fond="#10233f" encre="#ffffff" l={1.2} h={0.32} position={[-0.92, 0, 1.3]} />
      <Interactif {...prise('rein-ouvert', { hauteurNom: 3.5 })} position={[1.56, 0, -0.25]}>
        <group position={[0.14, 2.34, 0.05]} rotation={[0, -0.08, 0]} scale={1.02}><ReinOuvert choisi={m.organe} onPartie={actions.montrer} gonfle={calcul ? 1 : 0} vert={() => ({ ...x.current, uretere: etat.current.calcul ? x.current.uretere : x.current.uretere * 0.9 })} /></group>
        <mesh position={[0.2, 0.75, -0.2]} material={inox()} castShadow><cylinderGeometry args={[0.035, 0.035, 1.5, 18]} /></mesh>
        <mesh position={[0.1, 0.04, 0.1]} castShadow receiveShadow><boxGeometry args={[1.7, 0.08, 0.8]} /><meshPhysicalMaterial color="#3b2a20" roughness={0.45} clearcoat={0.5} /></mesh>
      </Interactif>
      {/* Tableau aimanté : les quatre organes à toucher dans l'ordre du trajet. */}
      <group position={[1.6, 0.08, 0.3]} rotation={[-0.08, 0, 0]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow><boxGeometry args={[2.06, 1.12, 0.05]} /><meshStandardMaterial color="#27476f" roughness={0.6} /></mesh>
        <mesh position={[0, 0.94, 0.027]}><planeGeometry args={[1.98, 0.3]} /><meshBasicMaterial map={titre} toneMapped={false} /></mesh>
        {ORDRE.map((o, i) => { const n = m.trajet.indexOf(o) + 1; return <Etiquette key={o} o={o} n={n} juste={m.trajetVu && r.juste} faux={m.trajetVu && !r.juste} onClick={() => actions.ajouter(o)} position={[-0.49 + (i % 2) * 0.98, 0.4 - Math.floor(i / 2) * 0.35, 0.04]} />; })}
      </group>
    </>
  );
}

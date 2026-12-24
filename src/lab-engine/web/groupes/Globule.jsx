'use client';
// Globule rouge géant dans une goutte de plasma : l'élève pose les antigènes sur le globule et les anticorps dans le plasma.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { ANTI, Melange, PLACES, TEINTE, antigeneEn, picot } from '../svt3d/agglutination';
import { ANGLE_BRAS, geoAnticorps, pointe } from '../svt3d/anticorps';
import { alea, lisse } from '../svt3d/bruit';
import { Bulle, globule } from '../svt3d/loupe';
import { COULEUR, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const [RG, RD] = [0.66, 1.34]; const EA = 0.46; const NA = 14;
const BRAS = new THREE.Vector3(Math.sin(ANGLE_BRAS), Math.cos(ANGLE_BRAS), 0).normalize();
/** Globule, antigènes qui poussent, anticorps qui flottent ou se fixent. Repère de la goutte. */
function Goutte({ c, rh }) {
  const corps = useRef(); const pic = { A: useRef(), B: useRef(), D: useRef() }; const ac = { A: useRef(), B: useRef() }; const tailles = useRef({}); const but = useRef(); but.current = { c, rh };
  const o = useMemo(() => new THREE.Object3D(), []); const v = useMemo(() => ({ p: new THREE.Vector3(), n: new THREE.Vector3(), q: new THREE.Quaternion(), q2: new THREE.Quaternion(), e: new THREE.Euler() }), []);
  const libres = useMemo(() => { const r = alea(21); return ['A', 'B'].map((_, k) => Array.from({ length: NA }, (_x, i) => { const z = 1 - (2 * (i + 0.5)) / NA; const a = i * 2.39996 + k * 1.3; const d = 1.0 + 0.14 * r(); const s = Math.sqrt(1 - z * z); return [Math.cos(a) * s * d, Math.sin(a) * s * d, z * d * 0.82, r() * 6.28, r() * 6.28]; })); }, []);
  useAnime((t, dt) => {
    const b = but.current; const q = Math.min(1, dt * 3.2); const T = tailles.current; corps.current.rotation.set(-0.5 + 0.1 * Math.sin(t * 0.31), 0.45 + 0.42 * Math.sin(t * 0.23), t * 0.12); corps.current.updateMatrix();
    for (const x of ['A', 'B', 'D']) {
      for (let i = 0; i < PLACES.length; i++) { const k = `${x}${i}`; const vu = antigeneEn(i, b.c.ag, b.rh) === x ? 1 : 0; T[k] = (T[k] ?? vu) + (vu - (T[k] ?? vu)) * q; o.position.copy(PLACES[i].p); o.quaternion.copy(PLACES[i].q); o.scale.setScalar(Math.max(1e-4, EA * T[k])); o.updateMatrix(); pic[x].current.setMatrixAt(i, o.matrix); }
      pic[x].current.instanceMatrix.needsUpdate = true;
    }
    ['A', 'B'].forEach((x, k) => {
      const lieux = PLACES.map((_, i) => i).filter((i) => antigeneEn(i, b.c.ag, b.rh) === x); const vu = b.c.ac.includes(x) ? 1 : 0; const kv = `v${x}`; T[kv] = (T[kv] ?? vu) + (vu - (T[kv] ?? vu)) * q; const e = EA * RG; const [px, py] = pointe(1);
      for (let i = 0; i < NA; i++) {
        const [X, Y, Z, a, c2] = libres[k][i]; const w = `f${x}${i}`; const fixe = vu && i < lieux.length ? 1 : 0; T[w] = (T[w] ?? 0) + (fixe - (T[w] ?? 0)) * Math.min(1, dt * 1.7); const s = lisse(0, 1, T[w]);
        o.position.set(X + 0.05 * Math.sin(t * 0.5 + i), Y + 0.05 * Math.cos(t * 0.43 + i), Z); o.quaternion.setFromEuler(v.e.set(0.5 * Math.sin(t * 0.3 + a), 0.6 * Math.sin(t * 0.27 + c2), a + t * 0.12));
        if (s > 0.001) { const l = PLACES[lieux[Math.min(i, lieux.length - 1)] ?? 0]; v.n.set(0, 1, 0).applyQuaternion(l.q).applyQuaternion(corps.current.quaternion); v.p.copy(l.p).multiplyScalar(RG).applyQuaternion(corps.current.quaternion).addScaledVector(v.n, 0.56 * e); v.q.setFromUnitVectors(BRAS, v.n.clone().negate()); v.p.sub(v.n.set(px, py, 0).multiplyScalar(e).applyQuaternion(v.q)); o.position.lerp(v.p, s); o.quaternion.slerp(v.q, s); }
        o.scale.setScalar(Math.max(1e-4, e * T[kv])); o.updateMatrix(); ac[x].current.setMatrixAt(i, o.matrix);
      }
      ac[x].current.instanceMatrix.needsUpdate = true;
    });
  });
  return (
    <group>
      <group ref={corps} scale={RG}>
        <mesh geometry={globule()} castShadow><meshPhysicalMaterial color="#cf2f28" roughness={0.36} clearcoat={0.7} clearcoatRoughness={0.25} /></mesh>
        {['A', 'B', 'D'].map((x) => <instancedMesh key={x} ref={pic[x]} args={[picot(x, true), undefined, PLACES.length]} frustumCulled={false} raycast={() => null} castShadow><meshPhysicalMaterial color={TEINTE[x]} roughness={0.35} clearcoat={0.6} /></instancedMesh>)}
      </group>
      {['A', 'B'].map((x) => <instancedMesh key={x} ref={ac[x]} args={[geoAnticorps(...ANTI[x], true), undefined, NA]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.6} /></instancedMesh>)}
      <mesh renderOrder={5}><sphereGeometry args={[RD, 64, 40]} /><meshPhysicalMaterial color="#f7d873" transparent opacity={0.2} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh>
      <mesh renderOrder={4}><sphereGeometry args={[RD * 0.995, 48, 30]} /><meshBasicMaterial color="#f2c94a" transparent opacity={0.13} side={THREE.BackSide} depthWrite={false} /></mesh>
    </group>
  );
}
// ——— Tableau de commande : cinq interrupteurs, quatre groupes à trouver
const [LT, HT] = [1.86, 1.72];
const CASES = [
  { id: 'agA', x: 0.055, y: 0.135, l: 0.28, t: 'antigène A', c: TEINTE.A }, { id: 'agB', x: 0.36, y: 0.135, l: 0.28, t: 'antigène B', c: TEINTE.B }, { id: 'rh', x: 0.665, y: 0.135, l: 0.28, t: 'antigène D', c: TEINTE.D },
  { id: 'acA', x: 0.055, y: 0.455, l: 0.43, t: 'anti-A', c: TEINTE.A }, { id: 'acB', x: 0.515, y: 0.455, l: 0.43, t: 'anti-B', c: TEINTE.B },
];
const HC = 0.165;
export const etatCases = (m) => ({ agA: m.antigenes.A, agB: m.antigenes.B, rh: m.rhesus, acA: m.anticorps.A, acB: m.anticorps.B });
export function dessinerCommandes(g, W, H, m) {
  g.fillStyle = '#fbfdff'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#7d1712'; g.font = `800 ${H * 0.062}px ${POLICE}`; g.fillText('Sur le globule rouge', W * 0.055, H * 0.075); g.fillStyle = '#8a6100'; g.fillText('Dans le plasma', W * 0.055, H * 0.395); g.fillStyle = '#10233f'; g.fillText('Groupes construits', W * 0.055, H * 0.72);
  const e = etatCases(m); g.textAlign = 'center';
  for (const k of CASES) { const [x, y, l, h] = [W * k.x, H * k.y, W * k.l, H * HC]; g.fillStyle = e[k.id] ? k.c : '#e8edf3'; g.beginPath(); g.roundRect(x, y, l, h, h * 0.28); g.fill(); g.strokeStyle = k.c; g.lineWidth = 5; g.stroke(); g.fillStyle = e[k.id] ? '#fff' : '#53627a'; g.font = `800 ${H * 0.058}px ${POLICE}`; g.fillText(k.t, x + l / 2, y + h * 0.36, l * 0.92); g.font = `700 ${H * 0.045}px ${POLICE}`; g.fillText(e[k.id] ? 'présent' : 'absent', x + l / 2, y + h * 0.74); }
  ['A', 'B', 'AB', 'O'].forEach((x, i) => { const on = m.trouves.includes(x); const l = W * 0.2; const X = W * (0.055 + i * 0.23); g.fillStyle = on ? COULEUR[x] : '#e8edf3'; g.beginPath(); g.roundRect(X, H * 0.785, l, H * 0.155, H * 0.04); g.fill(); g.fillStyle = on ? '#fff' : '#8a97aa'; g.font = `800 ${H * 0.095}px ${POLICE}`; g.fillText(on ? x : '?', X + l / 2, H * 0.868); });
}
export const touche = (u, v) => CASES.find((k) => u >= k.x && u <= k.x + k.l && v >= k.y && v <= k.y + HC)?.id ?? null;
export function PosteGlobule({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { c } = r; const tex = useToile((g, w, h) => dessinerCommandes(g, w, h, m), JSON.stringify([m.antigenes, m.anticorps, m.rhesus, m.trouves]), 1000, Math.round((1000 * HT) / LT));
  const actionner = (id) => ({ agA: () => actions.antigene('A'), agB: () => actions.antigene('B'), rh: actions.rhesus, acA: () => actions.anticorps('A'), acB: () => actions.anticorps('B') })[id]?.();
  return (
    <>
      <Interactif {...prise('hematie-geante', { hauteurNom: 1.55 })} position={[-0.78, 1.86, -0.25]}><Goutte c={c} rh={m.rhesus} /></Interactif>
      <mesh position={[-0.78, 0.42, -0.25]} castShadow receiveShadow><cylinderGeometry args={[0.52, 0.72, 0.3, 48]} /><meshStandardMaterial color="#e6ebf1" metalness={0.5} roughness={0.3} /></mesh><mesh position={[-0.78, 0.14, -0.25]} castShadow receiveShadow><cylinderGeometry args={[0.8, 0.9, 0.28, 48]} /><meshStandardMaterial color="#2b3440" roughness={0.45} metalness={0.4} /></mesh>
      <Interactif {...prise('anticorps-abo', { nom: undefined })} position={[1.55, 2.5, -0.1]} rotation={[-0.06, -0.08, 0]}>
        <mesh castShadow position={[0, 0, -0.045]}><boxGeometry args={[LT + 0.1, HT + 0.1, 0.08]} /><meshStandardMaterial color="#33506f" roughness={0.45} metalness={0.3} /></mesh>
        <mesh position={[0, 0, 0.001]} onClick={(e) => { e.stopPropagation(); actionner(touche(e.uv.x, 1 - e.uv.y)); }}><planeGeometry args={[LT, HT]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      </Interactif>
      <mesh position={[2.35, 0.82, -0.22]} castShadow><cylinderGeometry args={[0.035, 0.035, 1.64, 18]} /><meshStandardMaterial color="#8c98a6" metalness={0.8} roughness={0.3} /></mesh><mesh position={[2.35, 0.03, -0.22]} castShadow><cylinderGeometry args={[0.26, 0.3, 0.06, 36]} /><meshStandardMaterial color="#33506f" metalness={0.3} roughness={0.45} /></mesh>
      <Bulle rayon={0.56} fond="#f3e2ae" position={[1.1, 0.98, 0.1]}><Melange ags={c.ag} rh={m.rhesus} anti={c.ac} mele={c.ac.length > 0} lie={c.auto} n={9} R={0.15} na={14} graine={11} /></Bulle>
      <Ecriteau texte={c.auto ? 'Impossible !' : c.existe ? `Groupe ${c.groupe}` : 'Incomplet'} sous={c.auto ? 'les globules se collent' : c.existe ? 'à valider' : 'il manque un anticorps'} fond={c.auto ? '#f7d5cf' : c.existe ? '#e1f1df' : '#fdf6e3'} l={0.86} h={0.4} position={[2.02, 0.78, 0.35]} rotation={[0, -0.12, 0]} />
    </>
  );
}

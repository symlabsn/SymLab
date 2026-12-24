'use client';
// Double circulation : cœur au centre, poumons au-dessus, trois organes dessous ; une goutte de sang à guider.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { NOM_CIBLE, STATIONS } from '@/lab-engine/models/circulation/modele';
import { useAnime } from '../figures/Objets3D';
import { Halo, Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { matHematie } from '../svt3d/cellules-sang';
import { BLEU, CoeurOuvert, ROUGE, ZONES_COEUR } from '../svt3d/coeur';
import { boyau } from '../svt3d/corps';
import { globule } from '../svt3d/loupe';
import { Cerveau, Intestin, Muscle, Poumons } from '../svt3d/organes';
import { Ecriteau } from '../paillasse/appareils';
import { plastiqueNoir } from '../paillasse/verres';

const V = (p) => new THREE.Vector3(...p);
const courbe = (pts) => new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal');
const [CX, CY, K] = [0, 2.55, 0.105];
/** Point du cœur (cm) dans la scène. */
export const P = ([x, y, z = 0]) => [CX + x * K, CY + (y - 1.6) * K, 0.05 + z * K];
const XO = { cerveau: -1.45, intestin: 0, muscle: 1.45 };
const HP = 4.1;
const TUBES = {
  ap: [[-6.7, 6.5, -1.2]].map(P).concat([[-1.0, 3.35, -0.1], [-0.95, 3.75, 0], [-0.62, 3.95, 0.05]]),
  ap2: [[6.8, 6.6, -0.3]].map(P).concat([[0.95, 3.3, 0], [0.9, 3.65, 0.05], [0.62, 3.85, 0.05]]),
  vp: [[0.5, 3.75, 0.2], [1.25, 3.7, 0.15], [1.4, 3.2, 0.05], [1.2, 2.88, 0]].concat([P([7, 4.9, -0.3])]),
  aorte: [P([4.7, -4.4, -3.1]), [0.55, 1.62, -0.25], [1.2, 1.52, -0.1], [2.25, 1.5, 0], [2.3, 1.2, 0], [2.3, 0.95, 0]],
  vc: [[-2.3, 0.3, 0], [-2.35, 0.8, 0], [-2.3, 1.5, 0], [-1.4, 1.62, -0.05], P([-5, -4.5, -0.6])],
};
const [YA, YV] = [1.42, 0.2];
const BRANCHES = Object.fromEntries(Object.entries(XO).map(([k, x]) => [k, { a: [[x + 0.5, 1.5, 0], [x + 0.52, 1.25, 0.05], [x + 0.4, 1.0, 0.1], [x + 0.18, 0.86, 0.12]], v: [[x - 0.18, 0.72, 0.12], [x - 0.42, 0.6, 0.1], [x - 0.5, 0.42, 0.05], [x - 0.5, YV, 0]] }]));
const tube = (pts, r) => boyau(pts, r, 60, 14);
function Tuyaux() {
  const g = useMemo(() => {
    const rouge = [tube(TUBES.vp, 0.052), tube([P([4.7, -4.4, -3.1]), [0.52, 1.72, -0.25], [0.62, YA + 0.08, -0.12], [1.2, YA + 0.07, 0], [1.97, YA + 0.07, 0]], 0.062), tube([[0.7, YA + 0.07, -0.1], [0, YA + 0.07, 0], [-0.95, YA + 0.07, 0]], 0.055), ...Object.values(BRANCHES).map((b) => tube(b.a, 0.045))];
    const bleu = [tube(TUBES.ap, 0.052), tube(TUBES.ap2, 0.048), tube([[0.95, YV, 0], [-0.5, YV, 0], [-1.9, YV, 0], [-2.25, 0.4, 0], [-2.3, 1.1, 0], [-1.9, 1.6, -0.05], [-1.0, 1.72, -0.08], P([-5, -4.4, -0.6])], 0.062), ...Object.values(BRANCHES).map((b) => tube(b.v, 0.045))];
    return { rouge, bleu };
  }, []);
  const m = useMemo(() => ({ rouge: new THREE.MeshPhysicalMaterial({ color: '#e2483f', roughness: 0.25, clearcoat: 0.8, transparent: true, opacity: 0.5, depthWrite: false }), bleu: new THREE.MeshPhysicalMaterial({ color: '#4f69bd', roughness: 0.25, clearcoat: 0.8, transparent: true, opacity: 0.5, depthWrite: false }) }), []);
  return Object.entries(g).flatMap(([c, l]) => l.map((x, i) => <mesh key={c + i} geometry={x} material={m[c]} castShadow renderOrder={3} />));
}
/** Trajet complet par organe : dix tronçons, chacun va d'une station à la suivante. */
export const TRONCONS = (o) => {
  const b = BRANCHES[o];
  const x = XO[o];
  const versA = x > 0.4 ? [[1.2, YA + 0.07, 0]] : x < -0.4 ? [[0, YA + 0.07, 0], [-0.7, YA + 0.07, 0]] : [];
  return [
    [P([-3.3, 3.8, 1]), P([-2.5, 1.9, 1]), P([-1.5, -0.7, 1])],
    [P([-1.5, -0.7, 1]), P([-0.95, 2, 1]), P([-0.7, 5, 1]), P([-0.35, 5.9, 1.6]), P([1.6, 6.4, 2.2])],
    [P([1.6, 6.4, 2.2]), P([4.6, 6.4, 1]), ...TUBES.ap2, [0.42, HP, 0.35]],
    [[0.42, HP, 0.35], ...TUBES.vp.slice(0, 3)],
    [TUBES.vp[2], TUBES.vp[3], P([7, 4.9, 0.4]), P([3.3, 3.95, 1])],
    [P([3.3, 3.95, 1]), P([2.72, 2.1, 1]), P([2.35, -0.7, 1])],
    [P([2.35, -0.7, 1]), P([1.05, 1.9, 1]), P([0.7, 5.6, 1]), P([1.0, 7.5, 0.8]), P([2.4, 8.6, 0.4])],
    [P([2.4, 8.6, 0.4]), P([4.2, 7.4, -1.4]), P([4.8, 1, -2.2]), P([4.7, -4.4, -2.6]), [0.56, YA + 0.2, -0.1], ...versA, ...b.a, [x, 0.8, 0.4]],
    [[x, 0.8, 0.4], ...b.v, [x - 0.8, YV, 0.02], ...(x > -1 ? [[-1.9, YV, 0]] : []), [-2.27, 0.5, 0], [-2.3, 1.1, 0]],
    [[-2.3, 1.1, 0], [-1.9, 1.6, 0], [-1, 1.72, 0], P([-5, -4.4, 0.4]), P([-4.9, -1, 0.7]), P([-4.4, 2, 1]), P([-3.3, 3.8, 1])],
  ].map(courbe);
};
const RICHE = [false, false, false, true, true, true, true, true, false, false];
/** Globules qui parcourent sans cesse le double circuit, vers les trois organes. */
function Flot({ nombre = 150 }) {
  const refs = [useRef(), useRef()];
  const l = useMemo(() => { const r = alea(4); return Array.from({ length: nombre }, (_, i) => ({ o: i % 3, u: (i / nombre) * 10, a: r() * 6.28, k: r() * 0.024, q: r() * 6 })); }, [nombre]);
  const c = useMemo(() => ['cerveau', 'intestin', 'muscle'].map((o) => TRONCONS(o)), []);
  const o = useMemo(() => new THREE.Object3D(), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  useAnime((t) => {
    l.forEach((b, i) => {
      const s = (b.u + t * 0.32) % 10;
      const q = Math.floor(s);
      // dans le cœur, le sang est montré par le cœur lui-même
      const cache = q === 0 || q === 5 || q === 6 || q === 1;
      c[b.o][q].getPoint(s - q, v);
      const r = s - q > 0.6 && q === 2 ? RICHE[2] : RICHE[q];
      o.position.set(v.x + Math.cos(b.a) * b.k, v.y + Math.sin(b.a) * b.k, v.z);
      o.rotation.set(b.q + t, b.a + t * 0.7, 0);
      [1, 0].forEach((j) => { o.scale.setScalar(!cache && (r ? 1 : 0) === j ? 0.026 : 1e-4); o.updateMatrix(); refs[j].current.setMatrixAt(i, o.matrix); });
    });
    refs.forEach((r) => (r.current.instanceMatrix.needsUpdate = true));
  });
  return [BLEU, ROUGE].map((k, j) => <instancedMesh key={k} ref={refs[j]} args={[globule(), matHematie(k), nombre]} frustumCulled={false} />);
}
/** La goutte suivie : elle glisse d'une station à la suivante et change de couleur dans les capillaires. */
function Goutte({ m }) {
  const ref = useRef();
  const c = useMemo(() => TRONCONS(m.organe), [m.organe]);
  const u = useRef(m.franchies);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.12, clearcoat: 1, emissiveIntensity: 0.5 }), []);
  const k = useMemo(() => [new THREE.Color('#3f63d8'), new THREE.Color('#f02a20')], []);
  const goutte = useMemo(() => new THREE.LatheGeometry([[0, -0.1], [0.055, -0.088], [0.092, -0.045], [0.098, 0], [0.08, 0.05], [0.045, 0.105], [0.015, 0.16], [0, 0.19]].map(([a, b]) => new THREE.Vector2(a, b)), 32), []);
  useAnime((t, dt) => {
    if (m.franchies < u.current - 0.01 || m.franchies - u.current > 1.6 || dt >= 1) u.current = m.franchies;
    u.current = Math.min(m.franchies, u.current + dt * 0.75);
    const f = u.current % 10;
    const q = u.current >= m.franchies ? (m.etape + 9) % 10 : Math.floor(f);
    const s = u.current >= m.franchies ? 1 : f - Math.floor(f);
    c[q].getPointAt(s, ref.current.position);
    ref.current.position.z += 0.12;
    ref.current.scale.setScalar(1.05 + 0.07 * Math.sin(t * 4));
    const etat = RICHE[q] ? 1 : 0;
    const vers = RICHE[(q + 1) % 10] ? 1 : 0;
    mat.color.copy(k[s > 0.8 ? vers : etat]);
    mat.emissive.copy(mat.color);
  });
  return <group ref={ref}><mesh geometry={goutte} material={mat} renderOrder={6} castShadow /><Halo position={[0, -0.02, 0]} rayon={0.17} /></group>;
}
const Zone = ({ c, r, id, actions, m }) => (
  <Interactif nom={STATIONS.find((s) => s.id === id).nom} onSelect={() => actions.guider(id)} actif={STATIONS[m.etape].id === id} halo={false} rayon={r} hauteurNom={r + 0.06} position={c}>
    <mesh><sphereGeometry args={[r, 16, 12]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
  </Interactif>
);
export function Circuit3D({ m, actions }) {
  return (
    <group>
      <mesh position={[0, 0.03, -0.15]} material={plastiqueNoir()} receiveShadow><boxGeometry args={[5.2, 0.06, 1.3]} /></mesh>
      <mesh position={[0, 2.45, -0.55]} receiveShadow><boxGeometry args={[5.2, 4.9, 0.08]} /><meshStandardMaterial color="#eef2f6" roughness={0.6} /></mesh>
      {/* petite circulation en bleu pâle, grande en rose pâle */}
      {[['petite circulation', 3.75, 2.05, '#dfe8fb'], ['grande circulation', 1.2, 2.3, '#fbe4df']].map(([n, y, h, c]) => <mesh key={n} position={[0, y, -0.505]}><planeGeometry args={[5, h]} /><meshStandardMaterial color={c} roughness={0.7} /></mesh>)}
      <Ecriteau texte="petite circulation" l={1.25} h={0.24} position={[-1.8, 3.05, -0.42]} />
      <Ecriteau texte="grande circulation" l={1.25} h={0.24} position={[1.8, 1.9, -0.42]} />
      <Tuyaux />
      <Flot />
      <group position={[CX, CY - 1.6 * K, 0.05]} scale={K}><CoeurOuvert bpm={70} ralenti={0.5} /></group>
      <Poumons position={[0, HP - 0.05, -0.12]} scale={0.95} />
      <Cerveau position={[XO.cerveau, 0.86, -0.02]} rotation={[0.1, 0.75, 0]} scale={0.95} />
      <Intestin position={[XO.intestin, 0.8, 0]} scale={0.78} />
      <Muscle position={[XO.muscle, 0.8, 0]} rotation={[0, 0, 0.12]} scale={0.98} />
      {['od', 'vd', 'og', 'vg'].map((id) => <Zone key={id} id={id} c={P(ZONES_COEUR[id][0])} r={ZONES_COEUR[id][1] * K} actions={actions} m={m} />)}
      <Zone id="aorte" c={P([2.4, 8.6, 0])} r={0.17} actions={actions} m={m} />
      <Zone id="ap" c={P([1.7, 6.35, 1.2])} r={0.11} actions={actions} m={m} />
      <Zone id="vp" c={[1.35, 3.35, 0.1]} r={0.22} actions={actions} m={m} />
      <Zone id="vc" c={[-2.3, 1.05, 0]} r={0.26} actions={actions} m={m} />
      <Interactif nom="Poumons" onSelect={() => actions.guider('poumons')} actif={STATIONS[m.etape].id === 'poumons'} halo={false} hauteurNom={0.7} position={[0, HP, 0.1]}><mesh><boxGeometry args={[1.35, 1.1, 0.5]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh></Interactif>
      {Object.entries(XO).map(([o, x]) => (
        <Interactif key={o} nom={NOM_CIBLE[o]} onSelect={() => actions.versOrgane(o)} actif={m.organe === o} halo={false} hauteurNom={0.55} position={[x, 0.8, 0.1]}><mesh><boxGeometry args={[0.8, 0.95, 0.6]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh></Interactif>
      ))}
      <Goutte m={m} />
    </group>
  );
}

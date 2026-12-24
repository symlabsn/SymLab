'use client';
// Voyage d'un repas : corps transparent, bol alimentaire qui avance, loupe sur les molécules.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ETAPES } from '@/lab-engine/models/digestion/modele';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { CorpsTransparent, PresentoirCorps, anses } from '../svt3d/corps';
import { Bulle } from '../svt3d/loupe';
import { Servi, Assiette } from '../nutrition/aliments3d';
import { useAnime } from '../figures/Objets3D';
import { Molecules } from './Molecules';

const E = 1.22;
const LOUPE = [0.68, 0.98, 0.2];
const R = 0.5;
const V = (p) => new THREE.Vector3(...p);
/** Ligne du tube digestif et position (0 à 1) de chaque étape. */
const trajet = (() => {
  let t = null;
  return () => {
    if (t) return t;
    const debut = [[0.12, 1.09, 0], [0.07, 1.118, 0], [0.03, 1.112, 0], [0.002, 1.09, 0], [-0.008, 1.03, 0], [-0.012, 0.95, -0.002], [-0.006, 0.878, -0.012], [0.004, 0.872, -0.026], [0.016, 0.846, -0.038], [0.022, 0.822, -0.026], [0.012, 0.8, 0.006]].map(V);
    const grele = anses().getPoints(70);
    const fin = [[0.01, 0.7, 0.055], [0.012, 0.74, 0.068], [0.012, 0.79, 0.064], [0.03, 0.805, 0.03], [0.034, 0.798, -0.02], [0.012, 0.805, -0.064], [0.01, 0.74, -0.068], [0.004, 0.69, -0.045], [-0.012, 0.665, -0.005], [-0.014, 0.63, 0]].map(V);
    const pts = [...debut, ...grele, ...fin];
    const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const u = (i) => { const l = c.getLengths(pts.length * 12 - 12); return l[i * 12] / l.at(-1); };
    c.arcLengthDivisions = pts.length * 12 - 12;
    c.updateArcLengths();
    const n = debut.length;
    t = { c, etapes: [0, u(2), u(4), u(8), u(n + 36), u(n + 71 + 4), 0.995] };
    return t;
  };
})();
const ORGANE = [null, null, 'oesophage', 'estomac', 'intestin', 'gros', 'gros'];
const MONDE = (p) => [-p.z * E - 0.36, p.y * E + 0.04, p.x * E];
const FOND = ['#3f5f4a', '#8a4034', '#8a4034', '#7d4a24', '#7a3a3a', '#5c3a26', '#4a3222'];

function Bol3D({ etape, mache }) {
  const ref = useRef();
  const { c, etapes } = trajet();
  const u = useRef(etapes[etape]);
  const lien = useRef();
  const geo = useMemo(() => new THREE.CylinderGeometry(0.0045, 0.0045, 1, 8), []);
  const [a, b, h, d] = useMemo(() => [new THREE.Vector3(), new THREE.Vector3(...LOUPE), new THREE.Vector3(0, 1, 0), new THREE.Vector3()], []);
  useAnime((t, dt) => {
    u.current += (etapes[etape] - u.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 1.8));
    a.set(...MONDE(c.getPointAt(Math.min(0.999, Math.max(0, u.current)))));
    ref.current.position.copy(a);
    ref.current.scale.setScalar((mache ? 1 : 1.35) * (1 + Math.sin(t * 5) * 0.06));
    d.set(LOUPE[0] - R * 0.98, LOUPE[1], 0.24).sub(a);
    lien.current.position.copy(a).addScaledVector(d, 0.5);
    lien.current.scale.set(1, d.length(), 1);
    lien.current.quaternion.setFromUnitVectors(h, d.normalize());
  });
  return (
    <>
      <mesh ref={ref} renderOrder={12}><sphereGeometry args={[0.021, 20, 14]} /><meshBasicMaterial color="#ffd23c" toneMapped={false} depthTest={false} transparent /></mesh>
      <mesh ref={lien} geometry={geo} renderOrder={11}><meshBasicMaterial color="#ffd23c" toneMapped={false} depthTest={false} transparent opacity={0.8} /></mesh>
    </>
  );
}
function Repas({ mange }) {
  return (
    <group>
      <Assiette R={0.15} />
      {!mange && (
        <group position={[0, 0.012, 0]}>
          <group position={[-0.03, 0, 0.02]} scale={1.05}><Servi type="riz" n={1} /></group>
          <group position={[0.05, 0.025, -0.02]} rotation={[0, 0.6, 0]} scale={0.8}><Servi type="poisson" n={1} /></group>
          <group position={[-0.06, 0.035, -0.05]} scale={0.8}><Servi type="carotte" n={1} /></group>
          <group position={[0.075, 0.015, 0.065]} scale={0.8}><Servi type="tomate" n={1} /></group>
        </group>
      )}
    </group>
  );
}
export function Voyage3D({ m, actions, sel }) {
  const e = ETAPES[m.etape];
  return (
    <group>
      <Interactif nom="Corps transparent" onSelect={() => actions.auMateriel('corps-digestif')} actif={sel === 'corps-digestif'} halo={false} hauteurNom={1.7} position={[-0.36, 0, 0]}>
        <PresentoirCorps l={0.86} h={1.68} />
        <CorpsTransparent position={[0, 0.04, 0]} rotation={[0, -Math.PI / 2, 0]} scale={E} organe={ORGANE[m.etape]} />
      </Interactif>
      <Bol3D etape={m.etape} mache={m.mache} />
      <Interactif nom="Loupe sur les molécules" onSelect={() => actions.auMateriel('loupe-molecules')} actif={sel === 'loupe-molecules'} halo={false} hauteurNom={0.7} position={LOUPE}>
        <Bulle rayon={R} fond={FOND[m.etape]}><Molecules etape={m.etape} mache={m.mache} suivie={m.suivie} /></Bulle>
      </Interactif>
      <Etiquette position={[LOUPE[0], LOUPE[1] + R + 0.12, LOUPE[2]]} variante="cu-tag">{e.nom}</Etiquette>
      <Interactif nom="Thiéboudienne" onSelect={() => actions.auMateriel('assiette-repas')} actif={sel === 'assiette-repas'} position={[0.12, 0, 0.42]} rayon={0.17} hauteurNom={0.2}><Repas mange={m.etape > 0} /></Interactif>
    </group>
  );
}

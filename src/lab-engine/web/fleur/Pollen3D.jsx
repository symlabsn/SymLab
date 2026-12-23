'use client';
// Transport du pollen : deux fleurs de flamboyant portées par deux arbres, une fleur de gombo, un
// pinceau que l'élève charge et décharge, un souimanga qui passe d'une fleur à l'autre.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { FondFlou } from '../respiration/decors';
import { Etiquette, Exterieur, Interactif, TEMPS, avecVent, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { feuille, feuilleRonde } from '../svt3d/geometrie';
import { ecorce, feuilleNervures, repeter } from '../svt3d/textures';
import Souimanga from './Oiseau3D';
import { fleurEntiere, fleurGombo, matieres } from './geometrie';

/** Place, orientation et taille des trois fleurs. */
export const PLACES = {
  A: { p: [-1.0, 0.95, 0], r: [0.62, 0.35, 0.1] },
  B: { p: [0.95, 1.05, -0.1], r: [0.66, -0.4, -0.1] },
  C: { p: [-0.08, 0.02, 0.35], r: [0.72, 0.1, 0] },
};
export const cadragePollen = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 5.3 * (etroit ? 1.26 / aspect : Math.max(1, 1.1 / aspect));
  const cible = [d * (etroit ? 0.06 : -0.035), 0.86 - d * (etroit ? 0.12 : 0.07), 0];
  return { position: [cible[0] + d * 0.02, cible[1] + d * 0.13, d], cible };
};
export const LIMITES_POLLEN = { min: 0.7, max: 9, polaire: 1.65 };

/** Foliole de flamboyant : feuille deux fois divisée. Une penne fusionnée, posée en instances. */
export function geoPenne(L = 0.62, n = 20) {
  const gs = [tube([[0, 0, 0], [0, -0.01, L * 0.5], [0, -0.05, L]], 0.006, 0.003, 5, 8)];
  for (let i = 0; i < n; i++)
    for (const s of [1, -1]) {
      const v = (i + 0.7) / n;
      const g = feuille({ longueur: 0.085 * (1 - 0.35 * v), largeur: 0.034, courbure: 0.12, pli: 0.1, segL: 3, segW: 2 });
      g.rotateY(s * 1.35);
      g.translate(0, -0.05 * v * v, v * L);
      gs.push(g);
    }
  const g = mergeSimple(gs);
  const p = g.attributes.position;
  const a = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) a[i] = Math.min(1, p.getZ(i) / L);
  g.setAttribute('aSouple', new THREE.BufferAttribute(a, 1));
  return g;
}
export function Feuillage({ feuilles, teinte = '#4f8a2c' }) {
  const geo = useMemo(() => geoPenne(), []);
  const mat = useMemo(() => avecVent(new THREE.MeshStandardMaterial({ color: teinte, side: THREE.DoubleSide, roughness: 0.6, emissive: '#3c6a14', emissiveIntensity: 0.12 }), 0.05, 'penne'), [teinte]);
  const rachis = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7f9a48', roughness: 0.7 }), []);
  const { liste, tiges } = useMemo(() => {
    const l = [];
    const t = [];
    const o = new THREE.Object3D();
    for (const { p, dir, L = 2.6, tombe = 0.5, graine = 1 } of feuilles) {
      const r = alea(graine);
      const d = new THREE.Vector3(...dir).normalize();
      const pts = [];
      for (let i = 0; i <= 12; i++) {
        const v = i / 12;
        pts.push([p[0] + d.x * L * v, p[1] + d.y * L * v - tombe * v * v, p[2] + d.z * L * v]);
      }
      t.push(tube(pts, 0.018, 0.007, 6, 20));
      const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)));
      for (let i = 0; i < 14; i++)
        for (const s of [1, -1]) {
          const v = 0.16 + (i / 13) * 0.82;
          const a = c.getPoint(v);
          const tan = c.getTangent(v);
          const lat = new THREE.Vector3(-tan.z, 0, tan.x).normalize().multiplyScalar(s);
          o.position.copy(a);
          const cible = a.clone().add(lat).add(tan.clone().multiplyScalar(0.35)).add(new THREE.Vector3(0, -0.18 + (r() - 0.5) * 0.2, 0));
          o.lookAt(cible);
          o.scale.setScalar(Math.sin(Math.PI * (0.14 + v * 0.72)) * 0.95 + 0.12);
          o.updateMatrix();
          l.push(o.matrix.clone());
        }
    }
    return { liste: l, tiges: mergeSimple(t) };
  }, [feuilles]);
  useEffect(() => () => [geo, mat, rachis].forEach((x) => x.dispose()), [geo, mat, rachis]);
  return (
    <>
      <mesh geometry={tiges} material={rachis} castShadow />
      <instancedMesh
        key={liste.length}
        args={[geo, mat, liste.length]}
        castShadow
        receiveShadow
        ref={(m) => {
          if (!m || m.userData.ok) return;
          liste.forEach((x, i) => m.setMatrixAt(i, x));
          m.instanceMatrix.needsUpdate = true;
          m.userData.ok = true;
          m.computeBoundingSphere();
        }}
      />
    </>
  );
}
/** Rameau : tube couvert d'écorce. */
export function Rameau({ points, r0 = 0.07, r1 = 0.03 }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(ecorce('brune'), 1, 3), color: '#fff2dc', roughness: 0.9, emissive: '#8a7458', emissiveIntensity: 0.22 }), []);
  const g = useMemo(() => tube(points, r0, r1, 14, 40), [points, r0, r1]);
  useEffect(() => () => g.dispose(), [g]);
  return <mesh geometry={g} material={mat} castShadow receiveShadow />;
}
/** Boutons de fleurs, ronds et verts, au bout d'un rameau. */
export function Boutons({ places }) {
  const m = matieres();
  const g = useMemo(() => {
    const gs = [];
    for (const [a, b, k = 1] of places) {
      const s = new THREE.SphereGeometry(0.075 * k, 20, 16);
      const p = s.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const an = Math.atan2(p.getZ(i), p.getX(i));
        const q = 1 - 0.05 * Math.abs(Math.sin(an * 2.5)) ** 0.4;
        p.setXYZ(i, p.getX(i) * q, p.getY(i) * 1.3, p.getZ(i) * q);
      }
      s.computeVertexNormals();
      s.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()));
      s.translate(...b);
      gs.push(s, tube([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.02, (a[2] + b[2]) / 2], b], 0.014, 0.012, 8, 10));
    }
    return mergeSimple(gs);
  }, [places]);
  return <mesh geometry={g} material={m.tige} castShadow receiveShadow />;
}

/** Fleur de flamboyant en quelques maillages, étamines comprises ou enlevées. */
export function Flamboyant({ castre = false, fane = 0, fin = true, ...props }) {
  const g = fleurEntiere(fin, fane);
  const m = matieres();
  return (
    <group {...props}>
      <mesh geometry={g.petales} material={m.petale} castShadow receiveShadow />
      <mesh geometry={g.etendard} material={m.etendard} castShadow receiveShadow />
      <mesh geometry={g.calice} material={m.calice} castShadow />
      <mesh geometry={g.calice} material={m.rouge} />
      {!castre && (
        <>
          <mesh geometry={g.filets} material={m.filet} castShadow />
          <mesh geometry={g.antheres} material={m.anthere} castShadow />
        </>
      )}
      <mesh geometry={g.ovaire} material={m.ovaire} />
      <mesh geometry={g.style} material={m.style} castShadow />
      <mesh geometry={g.stigmate} material={m.stigmate} />
    </group>
  );
}
export function Gombo(props) {
  const g = fleurGombo();
  const m = matieres();
  const feuilles = useMemo(() => {
    const t = feuilleNervures();
    return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, color: '#a9d47c', side: THREE.DoubleSide, roughness: 0.65 });
  }, []);
  const limbe = useMemo(() => mergeSimple([[0.5, -0.32, -0.25, 0.5], [-0.55, -0.42, -0.2, 0.46], [0.05, -0.55, -0.5, 0.55]].map(([x, y, z, r], i) => feuilleRonde({ rayon: r, festons: 5, profondeur: 0.36, echancrure: 0.5, ondulation: 0.05 }).rotateY(i * 2).rotateX(0.5).translate(x, y, z))), []);
  const tige = useMemo(() => tube([[0, 0, 0], [0.01, -0.2, -0.06], [0.0, -0.8, -0.2], [0.04, -2.4, -0.3]], 0.03, 0.05, 12, 30), []);
  const fruit = useMemo(() => tube([[0, -0.36, -0.1], [0.13, -0.2, 0.02], [0.17, 0.1, 0.04], [0.15, 0.3, 0.04]], 0.05, 0.006, 5, 24), []);
  return (
    <group {...props}>
      <mesh geometry={g.petales} material={g.matPetale} castShadow receiveShadow />
      <mesh geometry={g.colonne} material={m.stigmate} castShadow />
      <mesh geometry={g.antheres} material={m.stigmate} castShadow />
      <mesh geometry={g.stigmate} material={m.rouge} castShadow />
      <group rotation={[-0.72, 0, 0]}>
        <mesh geometry={tige} material={m.tige} castShadow />
        <mesh geometry={limbe} material={feuilles} castShadow receiveShadow />
        <mesh geometry={fruit} material={m.tige} position={[-0.3, -0.35, 0]} castShadow />
      </group>
    </group>
  );
}

/** Pédoncule vert sous la fleur, qui rejoint le rameau. */
function Pedoncule() {
  const g = useMemo(() => tube([[0, 0.0, 0], [0, -0.14, 0.01], [0.02, -0.3, -0.03], [0.02, -0.52, -0.12]], 0.024, 0.017, 10, 20), []);
  return <mesh geometry={g} material={matieres().tige} castShadow />;
}

const TEINTE = { A: '#f3bd25', B: '#f3bd25', C: '#fff6c4' };
/** Grains collés sur un stigmate : un petit paquet par dépôt. */
function Grains({ de, n = 14, graine = 1, r = 0.0042, rayon = 0.011 }) {
  const ref = useRef();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: TEINTE[de], roughness: 0.8 }), [de]);
  useEffect(() => {
    const o = new THREE.Object3D();
    const al = alea(graine * 7 + 1);
    for (let i = 0; i < n; i++) {
      const a = al() * Math.PI * 2;
      const e = al() * 1.3;
      o.position.set(Math.sin(e) * Math.cos(a) * rayon, Math.cos(e) * rayon * 0.62 + 0.002, Math.sin(e) * Math.sin(a) * rayon);
      o.scale.setScalar(0.8 + al() * 0.5);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [n, graine, rayon]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, n]} material={mat}>
      <sphereGeometry args={[r, 10, 8]} />
    </instancedMesh>
  );
}

/** Pinceau fin : il plane près de la fleur touchée et porte les grains prélevés. */
function Pinceau({ place, charge }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const g = useMemo(() => {
    const poils = new THREE.LatheGeometry([[0, 0], [0.012, 0.02], [0.024, 0.07], [0.024, 0.11], [0.018, 0.14]].map(([x, y]) => new THREE.Vector2(x, y)), 24);
    const p = poils.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const k = 1 + 0.1 * Math.sin(a * 17);
      p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k);
    }
    poils.computeVertexNormals();
    return poils;
  }, []);
  useFrame((_, dt) => {
    const o = ref.current;
    if (!o) return;
    const v = new THREE.Vector3(...place);
    const d = o.position.distanceTo(v);
    if (d < 1e-3 && !anime) return;
    o.position.lerp(v, anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 5) : 1);
    o.rotation.z = -0.75 + (anime ? 0.03 * Math.sin(TEMPS.value * 2.2) : 0);
    if (d > 1e-3) invalidate();
  });
  return (
    <group ref={ref} position={place} rotation={[0.45, 0, -0.75]}>
      <mesh geometry={g} castShadow>
        <meshStandardMaterial color="#5b3a22" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.022, 0.018, 0.14, 24]} />
        <meshStandardMaterial color="#d9dde2" metalness={0.95} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.024, 0.9, 24]} />
        <meshPhysicalMaterial color="#1c5fb0" roughness={0.35} clearcoat={0.8} />
      </mesh>
      {charge && (
        <group position={[0, 0.02, 0]}>
          <Grains key={charge} de={charge} n={46} graine={3} r={0.0058} rayon={0.024} />
        </group>
      )}
    </group>
  );
}

const M4 = new THREE.Matrix4();
/** Point du repère d'une fleur vers la scène. */
export function versScene(f, p) {
  const { p: o, r } = PLACES[f];
  M4.compose(new THREE.Vector3(...o), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(1, 1, 1));
  return new THREE.Vector3(...p).applyMatrix4(M4).toArray();
}
const STIGMATE = { A: [0.004, 0.475, 0], B: [0.004, 0.475, 0], C: [0, 0.225, 0] };
const ANTHERE = { A: [0.13, 0.4, 0.2], B: [-0.13, 0.4, 0.2], C: [0.04, 0.13, 0.05] };
const BRANCHE_A = [[-3.4, 0.05, -0.75], [-2.3, 0.32, -0.6], [-1.6, 0.42, -0.42], [-1.06, 0.62, -0.22]];
const BRANCHE_B = [[3.6, 0.5, -1.0], [2.4, 0.62, -0.75], [1.6, 0.6, -0.5], [1.0, 0.72, -0.32]];
const FEUILLES = [
  { p: [-2.4, 0.32, -0.62], dir: [-0.15, 0.75, -0.4], L: 2.3, tombe: 0.9, graine: 1 },
  { p: [-2.9, 0.15, -0.7], dir: [0.1, -0.6, 0.35], L: 2.0, tombe: 0.5, graine: 2 },
  { p: [2.3, 0.62, -0.78], dir: [0.25, 0.7, -0.35], L: 2.4, tombe: 0.9, graine: 3 },
  { p: [2.9, 0.56, -0.85], dir: [-0.5, -0.55, 0.1], L: 2.1, tombe: 0.6, graine: 4 },
  { p: [1.5, 0.6, -0.6], dir: [-0.5, 0.7, -0.9], L: 2.4, tombe: 0.8, graine: 5 },
  { p: [-1.7, 0.42, -0.6], dir: [0.55, 0.6, -0.9], L: 2.4, tombe: 0.9, graine: 6 },
];
const BOUTONS_A = [[[-1.45, 0.45, -0.38], [-1.62, 0.8, -0.2]], [[-1.35, 0.5, -0.35], [-1.35, 0.92, -0.36], 0.85], [[-1.6, 0.42, -0.42], [-1.88, 0.66, -0.25], 1.1]];
const BOUTONS_B = [[[1.4, 0.62, -0.45], [1.62, 0.98, -0.25]], [[1.5, 0.62, -0.48], [1.9, 0.86, -0.3], 1.1], [[1.25, 0.66, -0.4], [1.3, 1.12, -0.5], 0.8]];

export default function Pollen3D({ f, actions, etroit }) {
  const { anime } = useAmbiance();
  const [vers, setVers] = useState('A');
  const [poudre, setPoudre] = useState(false);
  const dernier = f.depots[f.depots.length - 1];
  // Le pinceau se place au-dessus des anthères quand il se charge, du stigmate quand il dépose.
  useEffect(() => {
    if (f.pinceau) setVers(f.pinceau);
  }, [f.pinceau]);
  useEffect(() => {
    if (dernier?.agent === 'pinceau') setVers(dernier.vers);
  }, [dernier]);
  const place = versScene(vers, f.pinceau === vers ? [ANTHERE[vers][0], ANTHERE[vers][1] + 0.03, ANTHERE[vers][2] + 0.04] : [STIGMATE[vers][0] + 0.02, STIGMATE[vers][1] + 0.03, 0.05]);
  const vol = useMemo(
    () => ({
      repos: { p: [0.02, 1.02, -1.0], cap: -0.45 },
      trajet: [
        { p: [-0.72, 1.13, 0.12], cap: Math.PI - 0.5, tangage: -0.1 },
        { p: [0.6, 1.2, 0.1], cap: 0.45, tangage: -0.1 },
      ],
    }),
    [],
  );
  const total = (x) => f.depots.filter((d) => d.vers === x).length;
  return (
    <>
      <Exterieur soleil={[-0.42, 0.7, 0.62]} etendueOmbres={3.2} cible={[0, 0.6, 0]} intensite={3.7} solVisible={false} horizon={false} />
      <FondFlou nom="jardin" />
      <Rameau points={BRANCHE_A} />
      <Rameau points={BRANCHE_B} />
      <Rameau points={[[2.6, 0.75, -1.9], [1.3, 0.92, -1.35], [0.1, 0.98, -1.0], [-0.55, 1.12, -1.05]]} r0={0.05} r1={0.018} />
      <Boutons places={BOUTONS_A} />
      <Boutons places={BOUTONS_B} />
      <Feuillage feuilles={FEUILLES} />
      {['A', 'B', 'C'].map((x) => {
        const { p, r } = PLACES[x];
        const F = x === 'C' ? Gombo : Flamboyant;
        return (
          <group key={x} position={p} rotation={r}>
            <F />
            {x !== 'C' && <Pedoncule />}
            {f.depots.filter((d) => d.vers === x).map((d, i) => (
              <group key={`${i}${d.de}`} position={STIGMATE[x]}>
                <Grains de={d.de} n={16} graine={i + 2} />
              </group>
            ))}
            <Interactif nom={f.pinceau ? 'Stigmate : déposer' : 'Stigmate'} halo={false} hauteurNom={0.12} position={STIGMATE[x]} onSelect={() => actions.stigmate(x)}>
              <mesh visible={false}>
                <sphereGeometry args={[etroit ? 0.1 : 0.075, 12, 10]} />
              </mesh>
            </Interactif>
            <Interactif nom="Étamines : prendre du pollen" halo={false} hauteurNom={0.2} onSelect={() => actions.prendre(x)}>
              <mesh visible={false} position={[0, x === 'C' ? 0.1 : 0.32, 0]}>
                <cylinderGeometry args={[x === 'C' ? 0.1 : 0.27, 0.06, x === 'C' ? 0.16 : 0.26, 16]} />
              </mesh>
            </Interactif>
            <Etiquette position={x === 'C' ? [0.42, 0.28, 0.1] : [0, 0.74, -0.1]} variante="cu-tag">
              {`${x} · ${x === 'C' ? 'gombo' : 'flamboyant'}${total(x) ? ` · ${total(x)} dépôt${total(x) > 1 ? 's' : ''}` : ''}`}
            </Etiquette>
          </group>
        );
      })}
      <Pinceau place={place} charge={f.pinceau} />
      <Souimanga
        repos={vol.repos}
        trajet={vol.trajet}
        cle={f.depots.filter((d) => d.agent === 'souimanga').length}
        poudre={poudre}
        onEtape={(i) => {
          if (i === 0) setPoudre(true);
          if (i === 2 || !anime) setPoudre(false);
        }}
      />
    </>
  );
}

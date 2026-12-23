'use client';
// Deux lots de dix fleurs sur deux branches : castration, sachet de gaze, pollen apporté à la main,
// visites du souimanga, puis récolte. 1 unité = 10 cm.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FLEURS_LOT } from '@/lab-engine/models/fleur/modele';
import { FondFlou } from '../respiration/decors';
import { Etiquette, Exterieur, Interactif } from '../svt3d/Ambiance';
import { fbm3 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { corps } from '../svt3d/geometrie';
import { peindre } from '../respiration/flux3d';
import Souimanga from './Oiseau3D';
import { Feuillage, Rameau } from './Pollen3D';
import { fleurEntiere, matieres } from './geometrie';

const Y = [1.28, -1.02];
/** Dix fleurs en quinconce, tournées vers l'observateur. */
const PLACES = Array.from({ length: FLEURS_LOT }, (_, i) => {
  const haut = i % 2 === 0;
  const c = Math.floor(i / 2);
  return { x: (c - 2) * 1.06 + (haut ? 0.2 : -0.28), y: haut ? 0.44 : -0.42, z: haut ? -0.1 : 0.14, r: [1.12 + 0.12 * Math.sin(i * 2.1), 0.22 * Math.sin(i * 1.7), 0.5 * Math.sin(i * 3.3)] };
});
/** Ordre dans lequel les fleurs donnent un fruit, pour ne pas les grouper. */
const ORDRE = [3, 8, 0, 5, 6, 1, 9, 2, 7, 4];
const RAMEAU = (y) => [[-3.6, y - 0.22, -0.7], [-1.8, y - 0.02, -0.5], [0.4, y + 0.06, -0.48], [3.5, y - 0.1, -0.52]];
export const cadrageEssai = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 9.6 * (etroit ? 1.42 / aspect : Math.max(1, 1.22 / aspect));
  const cible = [etroit ? 0.75 : -0.3, -d * (etroit ? 0.078 : 0.035), 0];
  return { position: [cible[0] - d * 0.04, cible[1] + d * 0.06, d], cible };
};
export const LIMITES_ESSAI = { min: 1.4, max: 18, polaire: 1.7 };

function Instances({ geo, mat, matrices, ...props }) {
  const ref = useRef();
  useEffect(() => {
    if (!ref.current) return;
    matrices.forEach((m, i) => ref.current.setMatrixAt(i, m));
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [matrices]);
  return matrices.length ? <instancedMesh key={matrices.length} ref={ref} args={[geo, mat, matrices.length]} {...props} /> : null;
}
/** Sachet de gaze : ballon plissé, serré par un lien sur le pédoncule. */
function geoSachet() {
  const g = corps({ points: [[0, -0.2, 0], [0, 0.05, 0], [0, 0.45, 0], [0, 0.86, 0]].map((p) => new THREE.Vector3(...p)), rayons: (t) => { const r = 0.04 + 0.6 * Math.sin(Math.PI * Math.min(1, 0.02 + t * 0.95)) ** 0.62; return [r, r]; }, segments: 40, radial: 60, haut: [0, 0, 1] });
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const a = Math.atan2(z, x);
    const pli = 1 + (0.075 * Math.max(0, 1 - Math.abs(y - 0.05) / 0.5) + 0.012) * Math.sin(a * 15 + fbm3(x * 4, y * 4, z * 4) * 5) + 0.05 * (fbm3(x * 3 + 5, y * 3, z * 3) - 0.5);
    p.setXYZ(i, x * pli, y, z * pli);
  }
  g.computeVertexNormals();
  return g;
}
/** Trame de la gaze : fils croisés, vides entre les fils. */
function texGaze() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = 'rgb(70,70,70)';
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgb(200,200,200)';
  for (let i = 0; i < 64; i += 16) {
    g.fillRect(i, 0, 5, 64);
    g.fillRect(0, i, 64, 5);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(16, 12);
  return t;
}
/** Jeune gousse de cinq semaines, pendue au pédoncule. */
const geoGousse = () =>
  peindre(
    corps({ points: [[0, 0, 0], [0.03, -0.35, 0.02], [0.05, -0.75, 0.03], [0, -1.12, 0.06]].map((p) => new THREE.Vector3(...p)), rayons: (t) => { const k = Math.sin(Math.PI * Math.min(1, 0.05 + t * 0.93)) ** 0.4; return [0.1 * k + 0.004, (0.04 + 0.004 * Math.cos(t * 75)) * k + 0.004]; }, segments: 80, radial: 22, haut: [0, 0, 1] }),
    (x, y, z) => new THREE.Color('#6f9a35').lerp(new THREE.Color('#a6c860'), fbm3(x * 9, y * 5, z * 9)),
  );

function Lot({ i, lot, fruits, choisi, onSelect, communs }) {
  const g = fleurEntiere(false);
  const m = matieres();
  const y = Y[i];
  const { fleurs, porteurs, vides, tiges, etiquettes } = useMemo(() => {
    const o = new THREE.Object3D();
    const poser = (p, r = p.r, s = 1) => {
      o.position.set(p.x, y + p.y, p.z);
      o.rotation.set(...r);
      o.scale.setScalar(s);
      o.updateMatrix();
      return o.matrix.clone();
    };
    const avec = new Set(fruits === null ? [] : ORDRE.slice(0, fruits));
    return {
      fleurs: fruits === null ? PLACES.map((p) => poser(p, p.r, 0.86)) : [],
      porteurs: fruits === null ? [] : PLACES.filter((_, k) => avec.has(k)).map((p, k) => poser(p, [0, 0.4 * Math.sin(k * 5), 0.08 * Math.sin(k * 3)])),
      vides: fruits === null ? [] : PLACES.filter((_, k) => !avec.has(k)).map((p) => poser(p)),
      tiges: mergeSimple(PLACES.map((p) => tube([[p.x * 0.96, y - 0.02, -0.5], [p.x * 0.98, y + p.y * 0.5 - 0.06, -0.3], [p.x, y + p.y - 0.06, p.z - 0.1], [p.x, y + p.y, p.z]], 0.02, 0.016, 7, 12))),
      etiquettes: fruits === null && lot.apport !== 'aucun' ? PLACES.map((p, k) => { o.position.set(p.x + 0.1, y + p.y - 0.42, p.z + 0.3); o.rotation.set(0, 0.2 * Math.sin(k), 0.2 * Math.sin(k * 2)); o.scale.setScalar(1); o.updateMatrix(); return o.matrix.clone(); }) : [],
    };
  }, [y, fruits, lot.apport]);
  useEffect(() => () => tiges.dispose(), [tiges]);
  const ombre = { castShadow: true, receiveShadow: true };
  return (
    <group>
      <Rameau points={communs.rameaux[i]} r0={0.085} r1={0.035} />
      <mesh geometry={tiges} material={m.tige} castShadow />
      <Instances geo={g.petales} mat={m.petale} matrices={fleurs} {...ombre} />
      <Instances geo={g.etendard} mat={m.etendard} matrices={fleurs} {...ombre} />
      <Instances geo={g.calice} mat={m.calice} matrices={fleurs} castShadow />
      <Instances geo={g.calice} mat={m.rouge} matrices={fleurs} />
      {!lot.castre && (
        <>
          <Instances geo={g.filets} mat={m.filet} matrices={fleurs} castShadow />
          <Instances geo={g.antheres} mat={m.anthere} matrices={fleurs} castShadow />
        </>
      )}
      <Instances geo={g.ovaire} mat={m.ovaire} matrices={fleurs} />
      <Instances geo={g.style} mat={m.style} matrices={fleurs} castShadow />
      <Instances geo={communs.bout} mat={lot.apport === 'autre' ? communs.creme : lot.apport === 'meme' ? communs.jaune : m.stigmate} matrices={fleurs} />
      <Instances geo={communs.carton} mat={lot.apport === 'autre' ? communs.creme : communs.jaune} matrices={etiquettes} castShadow />
      <Instances geo={communs.gousse} mat={communs.vert} matrices={porteurs} {...ombre} />
      <Instances geo={communs.moignon} mat={communs.brun} matrices={vides} castShadow />
      {lot.sachet && fruits === null && (
        <>
          <Instances geo={communs.sachet} mat={communs.gaze} matrices={fleurs} renderOrder={5} castShadow />
          <Instances geo={communs.lien} mat={communs.brun} matrices={fleurs} />
        </>
      )}
      <Interactif nom={`Lot ${i + 1}`} halo={false} hauteurNom={0.9} position={[0, y, 0.3]} onSelect={onSelect}>
        <mesh visible={false}>
          <boxGeometry args={[5.8, 1.9, 0.6]} />
        </mesh>
      </Interactif>
      <Etiquette position={[-2.45, y + 1.02, 0.3]} variante={choisi ? 'cu-tag cu-tag--choisi' : 'cu-tag'}>
        {`Lot ${i + 1}${fruits === null ? '' : ` · ${fruits} fruit${fruits > 1 ? 's' : ''}`}`}
      </Etiquette>
    </group>
  );
}

const FEUILLES = [
  { p: [-3.0, 1.1, -0.8], dir: [0.3, 0.75, -0.5], L: 2.8, tombe: 0.9, graine: 1 },
  { p: [2.6, 1.2, -0.8], dir: [0.35, 0.5, -0.4], L: 2.6, tombe: 1.0, graine: 2 },
  { p: [-3.1, -1.2, -0.8], dir: [-0.2, -0.6, -0.2], L: 2.4, tombe: 0.5, graine: 3 },
  { p: [2.7, -1.1, -0.8], dir: [0.55, 0.35, -0.5], L: 2.6, tombe: 0.9, graine: 4 },
  { p: [0.4, -1.05, -0.8], dir: [0.3, -0.75, -0.5], L: 2.6, tombe: 0.4, graine: 5 },
];

export default function Essai3D({ f, actions, choisi = 0, visites = 0 }) {
  const communs = useMemo(() => {
    const gaze = texGaze();
    const g = fleurEntiere(false);
    return {
      rameaux: Y.map(RAMEAU),
      sachet: geoSachet(),
      gousse: geoGousse(),
      lien: new THREE.TorusGeometry(0.06, 0.014, 8, 24).rotateX(Math.PI / 2).translate(0, -0.15, 0),
      moignon: mergeSimple([tube([[0, 0, 0], [0.01, 0.06, 0], [0.03, 0.11, 0.01]], 0.022, 0.014, 8, 8)]),
      carton: new THREE.BoxGeometry(0.2, 0.13, 0.008),
      bout: new THREE.SphereGeometry(0.02, 14, 10).translate(...g.bout),
      gaze: new THREE.MeshStandardMaterial({ color: '#ffffff', alphaMap: gaze, transparent: true, opacity: 0.62, side: THREE.DoubleSide, roughness: 0.95, depthWrite: false }),
      jaune: new THREE.MeshStandardMaterial({ color: '#f5bf1d', roughness: 0.7 }),
      creme: new THREE.MeshStandardMaterial({ color: '#fff3c9', roughness: 0.7 }),
      vert: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, clearcoat: 0.3 }),
      brun: new THREE.MeshStandardMaterial({ color: '#6b4a2b', roughness: 0.9 }),
    };
  }, []);
  useEffect(() => () => Object.values(communs).forEach((x) => x.dispose?.()), [communs]);
  const libres = f.lots.map((l) => !l.sachet);
  const cle = libres.map(Number).join('');
  const trajet = useMemo(
    () =>
      [...cle].flatMap((v, i) =>
        v === '1' ? [2, 7].map((k) => ({ p: [PLACES[k].x - 0.42, Y[i] + PLACES[k].y + 0.2, 0.62], cap: 0.35, tangage: -0.1 })) : [],
      ),
    [cle],
  );
  const repos = useMemo(() => ({ p: [3.08, 1.3, -0.46], cap: Math.PI - 0.35 }), []);
  return (
    <>
      <Exterieur soleil={[-0.4, 0.75, 0.75]} etendueOmbres={5} cible={[0, 0, 0]} intensite={3.5} solVisible={false} horizon={false} />
      <FondFlou nom="jardin" />
      <Feuillage feuilles={FEUILLES} />
      {f.lots.map((lot, i) => (
        <Lot key={i} i={i} lot={lot} fruits={f.recolte ? f.recolte[i].fruits : null} choisi={choisi === i} onSelect={() => actions.choisirLot(i)} communs={communs} />
      ))}
      <Souimanga repos={repos} trajet={trajet.length && !f.recolte ? trajet : null} cle={trajet.length ? visites : 0} />
    </>
  );
}

'use client';
// Le sore géant : 40 sporanges pédicellés sur la face inférieure d'une fronde. Quand l'air sèche, l'anneau
// se redresse et ouvre le sac, puis se détend d'un coup et lance les spores. 1 unité ≈ 0,1 mm.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Suiveur } from '../anatomie/pieces';
import { FondFlou } from '../respiration/decors';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { tube } from '../svt3d/faune';
import { SPORANGES, sporangesOuverts } from '../../models/fougere/modele';
import { anneau, demiCapsule, texCellules } from './geometrie';

export const cadrageSore = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 19 * (etroit ? 1.15 / aspect : Math.max(1, 1.1 / aspect));
  const cible = [etroit ? 1.7 : -0.4, 2.7 - d * (etroit ? 0.11 : 0.045), 0];
  return { position: [cible[0] + d * 0.02, cible[1] + d * 0.42, d * 0.9], cible };
};
export const LIMITES_SORE = { min: 3, max: 40, polaire: 1.5 };

const R = 0.92; // rayon d'une capsule
const NB_SPORES = 14; // spores dessinées par sporange ouvert (sur 64)
/** Place des sporanges : dôme, du bord vers le centre. */
const PLACES = (() => {
  const r = alea(12);
  const l = [];
  for (let i = 0; i < SPORANGES; i++) {
    const k = Math.sqrt((i + 0.5) / SPORANGES);
    const a = i * 2.39996;
    const pente = k * 1.02;
    const h = 2.7 + (r() - 0.5) * 0.7 + 1.1 * (1 - k * k);
    const dir = [Math.sin(pente) * Math.cos(a), Math.cos(pente), Math.sin(pente) * Math.sin(a)];
    const base = [Math.cos(a) * k * 1.25, 0.1, Math.sin(a) * k * 1.25];
    l.push({ base, tete: [base[0] + dir[0] * h * 1.18, base[1] + dir[1] * h, base[2] + dir[2] * h * 1.18], a, tour: r() * 6.28, dir });
  }
  // L'ordre d'ouverture ne suit pas la place : on mélange.
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
})();

/** Épiderme de la fronde, vu de dessous, bombé autour de la nervure. */
function Epiderme() {
  const g = useMemo(() => {
    const t = new THREE.PlaneGeometry(26, 20, 90, 70).rotateX(-Math.PI / 2);
    const p = t.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const z = p.getZ(i);
      p.setY(i, 0.35 * fbm2(x * 0.35, z * 0.35) + 0.75 * Math.exp(-(((z + 4.2 + 0.05 * x) / 0.8) ** 2)) - 0.012 * (x * x + z * z) * 0.6);
    }
    t.computeVertexNormals();
    return t;
  }, []);
  useEffect(() => () => g.dispose(), [g]);
  const tex = useMemo(() => texCellules(), []);
  return (
    <mesh geometry={g} receiveShadow>
      <meshPhysicalMaterial {...tex} color="#c9e29a" roughness={0.45} clearcoat={0.35} clearcoatRoughness={0.4} emissive="#3f6a1a" emissiveIntensity={0.16} />
    </mesh>
  );
}

const O = new THREE.Object3D();
const M = new THREE.Matrix4();
const M2 = new THREE.Matrix4();
const M3 = new THREE.Matrix4();
/** Ouverture affichée (0 à 1) et élan du sporange selon le temps écoulé depuis son ouverture. */
const bascule = (t) => (t < 0 ? 0 : t < 1.6 ? 1.75 * lisse(0, 1.5, t) : t < 1.72 ? 1.75 - 1.35 * ((t - 1.6) / 0.12) : 0.4);

export default function Sore3D({ f, choisi, calque }) {
  const { anime } = useAmbiance();
  const { size, invalidate } = useThree();
  const ouverts = sporangesOuverts(f.airMin);
  const g = useMemo(
    () => ({
      bas: demiCapsule(false),
      haut: demiCapsule(true),
      fixe: anneau(180, 262, 6),
      mobile: anneau(62, 180, 9),
      pied: tube([[0, -1, 0], [0.03, -0.5, 0], [0, 0, 0]], 0.13, 0.17, 10, 10),
      spore: new THREE.IcosahedronGeometry(1, 1),
    }),
    [],
  );
  const m = useMemo(
    () => ({
      paroi: new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.72, roughness: 0.35, clearcoat: 0.6, sheen: 0.4 }),
      anneau: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.7 }),
      pied: new THREE.MeshPhysicalMaterial({ color: '#c8c070', roughness: 0.4, transparent: true, opacity: 0.9 }),
      spore: new THREE.MeshStandardMaterial({ color: '#6a3a14', roughness: 0.75, flatShading: true }),
      goutte: new THREE.MeshPhysicalMaterial({ color: '#e8f6ff', roughness: 0.03, transparent: true, opacity: 0.45, clearcoat: 1 }),
    }),
    [],
  );
  useEffect(() => () => [...Object.values(g), ...Object.values(m)].forEach((x) => x.dispose()), [g, m]);
  const refs = { bas: useRef(), haut: useRef(), fixe: useRef(), mobile: useRef(), pied: useRef(), dedans: useRef(), spores: useRef(), gouttes: useRef() };
  // Instant d'ouverture de chaque sporange ; les sporanges déjà ouverts au chargement ne rejouent rien.
  const naissances = useRef(null);
  const T = useRef(0);
  if (!naissances.current) naissances.current = PLACES.map((_, i) => (i < ouverts ? -100 : null));
  const vols = useMemo(() => {
    const r = alea(31);
    return Array.from({ length: SPORANGES * NB_SPORES }, () => [r() - 0.5, r(), r() - 0.5, 0.75 + r() * 0.9, r()]);
  }, []);
  const orient = useMemo(
    () =>
      PLACES.map((p) => {
        const y = new THREE.Vector3(...p.dir);
        const x = new THREE.Vector3(Math.cos(p.tour), 0.25, Math.sin(p.tour));
        const z = new THREE.Vector3().crossVectors(x, y).normalize();
        x.crossVectors(y, z).normalize();
        return new THREE.Matrix4().makeBasis(x, y, z);
      }),
    [],
  );
  const dernier = useRef('');
  useFrame((_, dt) => {
    if (!refs.bas.current || !refs.spores.current) return;
    const pas = anime ? Math.min(dt, 0.05) * (TEMPS.vitesse ?? 1) : 0;
    T.current += pas;
    let enCours = false;
    let rang = 0;
    naissances.current.forEach((n, i) => {
      if (i < ouverts && n === null) naissances.current[i] = anime ? T.current + 0.12 * rang++ : -100;
      else if (i >= ouverts && n !== null) naissances.current[i] = null;
    });
    PLACES.forEach((p, i) => {
      const n = naissances.current[i];
      const t = n === null ? -1 : T.current - n;
      if (t >= 0 && t < 6) enCours = true;
      const b = bascule(t);
      const rayon = R * (1 + 0.02 * Math.sin(i));
      M.copy(orient[i]).scale(new THREE.Vector3(rayon, rayon, rayon)).setPosition(p.tete[0], p.tete[1], p.tete[2]);
      refs.bas.current.setMatrixAt(i, M);
      refs.fixe.current.setMatrixAt(i, M);
      // Le dessus pivote autour de la charnière, au dos du sac.
      M2.makeTranslation(-1.0, 0, 0).multiply(M3.makeRotationZ(b)).multiply(new THREE.Matrix4().makeTranslation(1.0, 0, 0));
      M3.copy(M).multiply(M2);
      refs.haut.current.setMatrixAt(i, M3);
      refs.mobile.current.setMatrixAt(i, M3);
      // Pied : de la base au bas du sac.
      const bout = new THREE.Vector3(...p.tete).addScaledVector(new THREE.Vector3(...p.dir), -R * 0.95);
      const base = new THREE.Vector3(...p.base);
      const axe = bout.clone().sub(base);
      O.position.copy(bout);
      O.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), axe.clone().normalize());
      O.scale.set(1, axe.length(), 1);
      O.updateMatrix();
      refs.pied.current.setMatrixAt(i, O.matrix);
      for (let k = 0; k < NB_SPORES; k++) {
        const v = vols[i * NB_SPORES + k];
        const j = i * NB_SPORES + k;
        const lance = t < 0 ? -1 : t - 1.62;
        // Encore dans le sac : tas visible à travers la paroi.
        const c = Math.acos(1 - 2 * ((k + 0.5) / NB_SPORES));
        const q = k * 2.4;
        O.position.set(Math.sin(c) * Math.cos(q) * 0.55, Math.cos(c) * 0.5, Math.sin(c) * Math.sin(q) * 0.28).applyMatrix4(M);
        O.rotation.set(v[0] * 6, v[1] * 6, 0);
        let s = 0.17;
        if (lance > 0) {
          const u = lance;
          const dx = p.dir[0] * 1.2 + Math.cos(p.tour) * 0.7 + v[0] * 1.5;
          const dz = p.dir[2] * 1.2 + Math.sin(p.tour) * 0.7 + v[2] * 1.5;
          const frein = (1 - Math.exp(-u * 2.6)) / 2.6;
          O.position.x += dx * 13 * frein * v[3] + u * 0.5;
          O.position.z += dz * 13 * frein * v[3];
          O.position.y += (3 + 9 * v[1]) * frein * v[3] - 0.9 * u;
          if (O.position.y < 0.12) O.position.y = 0.12;
          // Quelques spores restent posées, les autres partent avec l'air.
          s = k < 3 && O.position.y < 0.2 ? 0.17 : 0.17 * (1 - lisse(3.2, 5, u));
        }
        O.scale.setScalar(s);
        O.updateMatrix();
        refs.dedans.current.setMatrixAt(j, O.matrix);
      }
    });
    for (const k of ['bas', 'haut', 'fixe', 'mobile', 'pied', 'dedans']) refs[k].current.instanceMatrix.needsUpdate = true;
    if (enCours && anime) invalidate();
    // Buée : des gouttelettes tant que l'air est humide.
    const cle = String(f.air);
    if (cle !== dernier.current) {
      dernier.current = cle;
      const r = alea(5);
      const nb = 90;
      const kb = lisse(60, 100, f.air);
      for (let i = 0; i < nb; i++) {
        const x = (r() - 0.5) * 17;
        const z = (r() - 0.5) * 11;
        const s = (0.12 + r() * 0.3) * kb;
        O.position.set(x, 0.35 * fbm2(x * 0.35, z * 0.35) - 0.007 * (x * x + z * z) + 0.75 * Math.exp(-(((z + 4.2 + 0.05 * x) / 0.8) ** 2)), z);
        O.rotation.set(0, 0, 0);
        O.scale.set(s + 1e-4, s * 0.7 + 1e-4, s + 1e-4);
        O.updateMatrix();
        refs.gouttes.current.setMatrixAt(i, O.matrix);
      }
      refs.gouttes.current.instanceMatrix.needsUpdate = true;
    }
  });
  const ids = useMemo(() => (ouverts > 0 ? ['sporange', 'anneau', 'spores', 'ouvert'] : ['sporange', 'anneau', 'spores']), [ouverts]);
  const ancre = useCallback(
    (id, oeil, sortie) => {
      // On montre un sac encore fermé (le n° 39 s'ouvre en dernier) et le premier ouvert.
      const devant = PLACES.map((p, i) => [i, p.tete[2] - Math.abs(p.tete[0]) * 0.35]).sort((a, b) => b[1] - a[1]);
      const ferme = devant.find(([i]) => i >= ouverts)?.[0];
      const ouvert = devant.find(([i]) => i < ouverts)?.[0];
      const i = id === 'ouvert' ? ouvert : ferme ?? ouvert;
      if (i === undefined) return false;
      const local = { sporange: [0.6, 0.3, 0.5], anneau: [-1.05, 0.15, 0], spores: [0, -0.3, 0.45], ouvert: [0.2, 0, 0] }[id];
      sortie.set(...local).multiplyScalar(R).applyMatrix4(orient[i]).add(new THREE.Vector3(...PLACES[i].tete));
      return true;
    },
    [ouverts, orient],
  );
  const inst = (k, geo, mat, n, props = {}) => <instancedMesh key={k} ref={refs[k]} args={[geo, mat, n]} frustumCulled={false} {...props} />;
  return (
    <>
      <FondFlou nom="sousbois" y={-4} />
      <hemisphereLight args={['#f4ffe0', '#4a5a30', 1.1]} />
      <directionalLight position={[-7, 13, 8]} intensity={2.7} color="#fff4dc" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-bias={-0.0006} />
      <directionalLight position={[8, 6, -9]} intensity={1.6} color="#d8f0ff" />
      <Epiderme />
      {inst('pied', g.pied, m.pied, SPORANGES, { castShadow: true })}
      {inst('dedans', g.spore, m.spore, SPORANGES * NB_SPORES, { castShadow: true })}
      {inst('fixe', g.fixe, m.anneau, SPORANGES, { castShadow: true })}
      {inst('mobile', g.mobile, m.anneau, SPORANGES, { castShadow: true })}
      {inst('bas', g.bas, m.paroi, SPORANGES, { castShadow: true, renderOrder: 2 })}
      {inst('haut', g.haut, m.paroi, SPORANGES, { castShadow: true, renderOrder: 3 })}
      {inst('gouttes', g.spore, m.goutte, 90, { renderOrder: 1 })}
      <group ref={refs.spores} />
      <Suiveur calque={calque} ancre={ancre} ids={size.width < 600 ? ids.slice(-3) : ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}

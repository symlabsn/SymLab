'use client';
// Quatre grands bocaux : de la terre agitée dans l'eau se dépose, grain par grain, du plus gros au plus
// fin. Les hauteurs viennent du modèle (loi de Stokes). 1 unité = 1 cm.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { HAUTEUR_EAU, composition } from '@/lab-engine/models/sols/modele';
import { ECHANTILLONS } from '@/lab-engine/models/sols/moteur';
import { useLiberer } from '../fougere/pieces';
import { Interactif, Laboratoire, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { mergeSimple } from '../svt3d/faune';
import { bosseler, revolution } from '../svt3d/geometrie';
import { repeter, sol } from '../svt3d/textures';
import { useVerre } from '../svt3d/verrerie';
import { NOM_ECHANTILLON } from './affichage';
import { Chevalet, FondSalle, Graduations } from './pieces';

const R = 1.55;
const X = [-5.55, -1.85, 1.85, 5.55];
const TOTAL = 4 + HAUTEUR_EAU; // dépôts et eau
export const cadrageBocal = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 41 * (etroit ? 0.98 / aspect : 1);
  const cible = [etroit ? d * 0.035 : -0.6, 6.9 - (aspect < 0.9 ? d * 0.09 : 0.9), 0];
  return { position: [cible[0] + d * 0.05, cible[1] + d * 0.16, d * 0.98], cible };
};
export const LIMITES_BOCAL = { min: 6, max: 60, polaire: 1.52 };

/** Débris végétaux qui flottent. */
function geoDebris(n) {
  const r = alea(6);
  const gs = [];
  for (let i = 0; i < n; i++) {
    const a = r() * 6.28;
    const k = Math.sqrt(r()) * (R - 0.35);
    const l = 0.18 + r() * 0.4;
    gs.push(new THREE.CapsuleGeometry(0.035 + r() * 0.04, l, 4, 6).rotateZ(Math.PI / 2 + (r() - 0.5) * 0.3).rotateY(r() * 6).translate(Math.cos(a) * k, (r() - 0.4) * 0.1, Math.sin(a) * k));
  }
  return mergeSimple(gs);
}
/** Eau trouble : plus claire vers le haut. */
function geoTrouble() {
  const g = new THREE.CylinderGeometry(R - 0.08, R - 0.08, 1, 40, 12).translate(0, 0.5, 0);
  const p = g.attributes.position;
  const c = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) c.set([1, 1, 1, 0.55 + 0.45 * (1 - p.getY(i)) ** 0.7], i * 4);
  g.setAttribute('color', new THREE.BufferAttribute(c, 4));
  return g;
}
const FRACTIONS = ['sable', 'limon', 'argile'];

function Bocal({ x, id, c, b, agite, actif, onSelect }) {
  const { anime, qualite } = useAmbiance();
  const { invalidate } = useThree();
  const verre = useVerre({ opacite: 0.1, bord: 0.62 });
  const g = useMemo(
    () => ({
      verre: revolution([[0, 0], [R - 0.12, 0], [R, 0.12], [R, TOTAL + 0.9], [R - 0.3, TOTAL + 1.5], [R - 0.3, TOTAL + 2.1]], 48),
      couche: new THREE.CylinderGeometry(R - 0.07, R - 0.07, 1, 48, 1).translate(0, 0.5, 0),
      dessus: bosseler(new THREE.SphereGeometry(R - 0.08, 40, 16, 0, 6.283, 0, 1.571), 0.02, 2, x).scale(1, 0.07, 1),
      trouble: geoTrouble(),
      eau: new THREE.CylinderGeometry(R - 0.075, R - 0.075, 1, 40).translate(0, 0.5, 0),
      debris: geoDebris(Math.max(2, Math.round(c.humus * 7))),
      grain: new THREE.IcosahedronGeometry(0.055, 0),
    }),
    [x, c.humus],
  );
  useLiberer(g);
  const m = useMemo(
    () => ({
      sable: new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 5, 1.5), color: '#fff3da', roughness: 0.95 }),
      limon: new THREE.MeshStandardMaterial({ ...repeter(sol('savane'), 3, 0.5), color: '#c0a284', roughness: 0.8 }),
      argile: new THREE.MeshStandardMaterial({ ...repeter(sol('boue'), 2, 0.4), roughnessMap: null, color: '#ffd9c2', roughness: 0.45 }),
      trouble: new THREE.MeshStandardMaterial({ color: '#a5794f', vertexColors: true, transparent: true, opacity: 0, roughness: 0.4, depthWrite: false }),
      eau: new THREE.MeshPhysicalMaterial({ color: '#cfe6f2', transparent: true, opacity: 0.26, roughness: 0.05, depthWrite: false }),
      grain: new THREE.MeshStandardMaterial({ color: '#caa271', roughness: 0.9 }),
    }),
    [],
  );
  useLiberer(m);
  const refs = useRef({});
  const v = useRef(null);
  const secousse = useRef(0);
  const avant = useRef(agite);
  useEffect(() => {
    if (agite !== avant.current && anime) secousse.current = 1.3;
    avant.current = agite;
  }, [agite, anime]);
  const pluie = useMemo(() => {
    const r = alea(20 + x);
    return Array.from({ length: qualite === 'haute' ? 170 : 90 }, () => [Math.sqrt(r()) * (R - 0.2), r() * 6.28, r(), 0.5 + r()]);
  }, [x, qualite]);
  const o = useMemo(() => new THREE.Object3D(), []);
  useFrame((_, dt) => {
    const cible = [b.sable / 10, b.limon / 10, b.argile / 10, b.trouble];
    if (!v.current || !anime) v.current = cible;
    let bouge = false;
    v.current = v.current.map((a, i) => {
      const q = a + (cible[i] - a) * (1 - Math.exp(-Math.min(dt, 0.05) * (cible[i] < a - 0.02 && i < 3 ? 7 : 1.7)));
      if (Math.abs(q - cible[i]) < 1e-3) return cible[i];
      bouge = true;
      return q;
    });
    let y = 0.1;
    FRACTIONS.forEach((f, i) => {
      const e = v.current[i];
      const h = refs.current[f];
      h.visible = e > 0.004;
      h.position.y = y;
      h.scale.y = Math.max(0.001, e);
      y += e;
    });
    refs.current.trouble.position.y = refs.current.eau.position.y = y;
    refs.current.trouble.scale.y = refs.current.eau.scale.y = TOTAL - y;
    m.trouble.opacity = Math.min(0.97, v.current[3] * 1.15);
    refs.current.trouble.visible = v.current[3] > 0.01;
    refs.current.debris.position.y = TOTAL - 0.02;
    // Grains qui tombent tant que l'eau est trouble.
    const p = refs.current.pluie;
    p.visible = v.current[3] > 0.02;
    if (p.visible) {
      const n = Math.ceil(pluie.length * Math.min(1, 0.25 + v.current[3]));
      p.count = n;
      const t = anime ? TEMPS.value : 0;
      for (let i = 0; i < n; i++) {
        const [k, a, d, q] = pluie[i];
        const h = (((d - t * 0.09 * q) % 1) + 1) % 1;
        const w = secousse.current > 0 ? t * 9 : 0;
        o.position.set(Math.cos(a + w) * k, y + h * (TOTAL - y), Math.sin(a + w) * k);
        o.scale.setScalar(0.5 + q * 0.7);
        o.rotation.set(t * q, a, 0);
        o.updateMatrix();
        p.setMatrixAt(i, o.matrix);
      }
      p.instanceMatrix.needsUpdate = true;
      if (anime) bouge = true;
    }
    if (secousse.current > 0) {
      secousse.current = Math.max(0, secousse.current - Math.min(dt, 0.05));
      const s = Math.min(1, secousse.current * 3);
      refs.current.tout.rotation.z = Math.sin(TEMPS.value * 26) * 0.16 * s;
      refs.current.tout.position.y = Math.abs(Math.sin(TEMPS.value * 13)) * 0.5 * s;
      bouge = true;
    }
    if (bouge) invalidate();
  });
  const r = (n) => (e) => void (refs.current[n] = e);
  return (
    <Interactif nom={NOM_ECHANTILLON[id]} position={[x, 0, 0]} rayon={R + 0.25} actif={actif} hauteurNom={TOTAL + 2.6} onSelect={onSelect}>
      <group ref={r('tout')}>
        {FRACTIONS.map((f) => (
          <mesh key={f} ref={r(f)} geometry={g.couche} material={m[f]} receiveShadow />
        ))}
        <mesh ref={r('eau')} geometry={g.eau} material={m.eau} renderOrder={3} />
        <mesh ref={r('trouble')} geometry={g.trouble} material={m.trouble} renderOrder={4} />
        <instancedMesh ref={r('pluie')} args={[g.grain, m.grain, pluie.length]} frustumCulled={false} />
        <mesh ref={r('debris')} geometry={g.debris} renderOrder={2}>
          <meshStandardMaterial color="#3a2412" roughness={0.9} />
        </mesh>
        <mesh geometry={g.verre} material={verre} renderOrder={6} />
        <Graduations max={40} h={4} rayon={R + 0.03} position={[0, 2.1, 0]} />
        <mesh position={[0, TOTAL + 2.05, 0]} castShadow>
          <cylinderGeometry args={[R - 0.2, R - 0.2, 0.75, 36]} />
          <meshStandardMaterial color="#c8452f" roughness={0.4} metalness={0.15} />
        </mesh>
      </group>
      <Chevalet texte={NOM_ECHANTILLON[id]} actif={actif} largeur={2.9} hauteur={0.95} position={[0, 0, R + 0.95]} />
    </Interactif>
  );
}
export default function Bocal3D({ s, res, actions }) {
  return (
    <>
      <Laboratoire table={[70, 26]} plateau="bois" etendueOmbres={14} fond={false} />
      <FondSalle echelle={2.6} y={9} />
      {ECHANTILLONS.map((id, i) => (
        <Bocal key={id} x={X[i]} id={id} c={composition(s, id)} b={res.bocaux[id]} agite={s.agite} actif={s.echantillon === id} onSelect={() => actions.echantillon(id)} />
      ))}
    </>
  );
}

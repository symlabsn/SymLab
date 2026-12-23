'use client';
// Gaz qui circulent : billes bleues (dioxygène) vers les organes, billes grises (dioxyde de
// carbone) en sens inverse. Chaque tronçon a ses billes ; un voile clair ou rouge montre le chemin.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { COULEUR_GAZ } from './affichage';

const O = new THREE.Object3D();
const sphere = new THREE.SphereGeometry(1, 14, 10);
/**
 * `troncons` : [{ p: points, sang, sortie, de }] déjà filtrés ; `rayon` : rayon d'une bille ;
 * `vitesse` : longueur parcourue par seconde ; `phase` : souffle (null : écoulement continu) ;
 * `co2` : montre aussi le retour du dioxyde de carbone.
 */
export function Gaz({ troncons, rayon, vitesse, phase = null, co2 = false }) {
  const { anime } = useAmbiance();
  const refs = useRef([]);
  const ecoule = useRef(0);
  const retour = useRef(0);
  const l = useMemo(
    () =>
      troncons.map((t) => {
        const c = new THREE.CatmullRomCurve3(t.p.map((q) => new THREE.Vector3(...q)), false, 'centripetal');
        const L = c.getLength();
        return { ...t, c, L, n: Math.max(1, Math.round(L / (rayon * 8.5))), geo: new THREE.TubeGeometry(c, Math.max(8, t.p.length * 8), rayon * (t.sang ? 0.62 : 0.42), 8, false) };
      }),
    [troncons, rayon],
  );
  useEffect(() => () => l.forEach((t) => t.geo.dispose()), [l]);
  const n = l.reduce((s, t) => s + t.n, 0);
  const m = useMemo(
    () => ({
      o2: new THREE.MeshStandardMaterial({ color: COULEUR_GAZ.o2, emissive: '#0f6fd6', emissiveIntensity: 0.75, roughness: 0.25, transparent: true, depthTest: false }),
      co2: new THREE.MeshStandardMaterial({ color: '#8f96a3', emissive: '#343a45', emissiveIntensity: 0.5, roughness: 0.4, transparent: true, depthTest: false }),
      air: new THREE.MeshBasicMaterial({ color: '#bfe4ff', transparent: true, opacity: 0.28, depthTest: false, depthWrite: false }),
      sang: new THREE.MeshBasicMaterial({ color: '#ff2f2f', transparent: true, opacity: 0.5, depthTest: false, depthWrite: false }),
      sortie: new THREE.MeshBasicMaterial({ color: '#d7dbe2', transparent: true, opacity: 0.24, depthTest: false, depthWrite: false }),
    }),
    [],
  );
  useEffect(() => () => Object.values(m).forEach((x) => x.dispose()), [m]);
  useFrame((_, dt) => {
    const d = anime ? Math.min(dt, 0.1) * rythme() * vitesse : 0;
    // Avec un souffle, le dioxygène avance pendant l'entrée d'air et le dioxyde de carbone pendant la sortie.
    const s = phase ? Math.sin(phase.current * Math.PI * 2) : 1;
    ecoule.current += d * (phase ? Math.max(0.12, s) * 1.6 : 1);
    retour.current += d * (phase ? Math.max(0.12, -s) * 1.6 : 1);
    let k = 0;
    let q = 0;
    for (const t of l) {
      const pas = t.L / t.n;
      for (let i = 0; i < t.n; i++) {
        for (const [ref, sens] of [[refs.current[0], 1], [refs.current[1], -1]]) {
          if (!ref) continue;
          // À la sortie des ouïes l'eau emporte le dioxyde de carbone : même sens que le courant.
          const present = sens > 0 ? !t.sortie : true;
          const v = sens > 0 || t.sortie ? (ecoule.current + i * pas) % t.L : t.L - ((retour.current + (i + 0.5) * pas) % t.L);
          const u = Math.min(1, Math.max(0, v / t.L));
          t.c.getPointAt(u, O.position);
          const bord = Math.min(1, Math.min(u, 1 - u) * 9);
          O.scale.setScalar(present ? rayon * (0.35 + 0.65 * bord) * (sens > 0 ? 1 : 0.86) : 0);
          O.updateMatrix();
          ref.setMatrixAt(sens > 0 ? k : q, O.matrix);
        }
        k++;
        q++;
      }
    }
    refs.current.forEach((r) => r && (r.instanceMatrix.needsUpdate = true));
  });
  if (!n) return null;
  return (
    <>
      {l.map((t, i) => (
        <mesh key={i} geometry={t.geo} material={t.sang ? m.sang : t.sortie ? m.sortie : m.air} renderOrder={8} />
      ))}
      <instancedMesh key={`o${n}`} ref={(r) => (refs.current[0] = r)} args={[sphere, m.o2, n]} renderOrder={10} frustumCulled={false} />
      {co2 && <instancedMesh key={`c${n}`} ref={(r) => (refs.current[1] = r)} args={[sphere, m.co2, n]} renderOrder={9} frustumCulled={false} />}
    </>
  );
}

'use client';
// Êtres vivants des scènes de la fougère : spore, filament, prothalle, jeune fougère, gamètes.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { peindre } from '../respiration/flux3d';
import { useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3, lisse } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { bosseler } from '../svt3d/geometrie';
import { petiteFronde, prothalle, surfaceCoeur, texCellules } from './geometrie';

/** Libère les géométries et matériaux d'un `useMemo`. */
export const useLiberer = (o) => useEffect(() => () => Object.values(o).flat().forEach((x) => x?.dispose?.()), [o]);
/** Valeur qui rejoint sa cible en douceur ; `appliquer(v)` est rappelé à chaque image. */
export function useVers(cible, vitesse, appliquer) {
  const v = useRef(null);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    if (v.current === null || !anime) v.current = cible;
    else {
      v.current += (cible - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * vitesse));
      if (Math.abs(cible - v.current) < 1e-4) v.current = cible;
      else invalidate();
    }
    appliquer(v.current);
  });
}

/** Spore brune à paroi ornée, rayon 1. */
export function Spore(props) {
  const g = useMemo(() => {
    const s = new THREE.IcosahedronGeometry(1, 20);
    const p = s.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const crete = 1 - Math.abs(fbm3(x * 3.4, y * 3.4, z * 3.4, 3)) * 3.4;
      const k = 1 + 0.13 * Math.max(0, crete);
      p.setXYZ(i, x * k * 1.12, y * k * 0.9, z * k * 0.9);
    }
    s.computeVertexNormals();
    return { s: peindre(s, (x, y, z) => new THREE.Color('#5a2f12').lerp(new THREE.Color('#c08040'), lisse(0.95, 1.12, Math.hypot(x / 1.12, y / 0.9, z / 0.9)))) };
  }, []);
  useLiberer(g);
  return (
    <mesh geometry={g.s} castShadow receiveShadow {...props}>
      <meshPhysicalMaterial vertexColors roughness={0.55} clearcoat={0.25} />
    </mesh>
  );
}
/** Filament vert : `n` cellules en file (0,5 de large) à partir de la spore ; long. ≈ n × 0,8. */
export function Filament({ n = 5, ...props }) {
  const g = useMemo(() => {
    const cel = [];
    const chl = [];
    const r = alea(4);
    for (let i = 0; i < n; i++) {
      const [x, y] = [0.5 + i * 0.78, 0.12 + 0.05 * i + 0.012 * i * i];
      const k = 0.42 + 0.03 * i;
      const c = bosseler(new THREE.SphereGeometry(1, 28, 20), 0.03, 2, i + 1);
      c.scale(0.45, k, k).rotateZ(0.07 + 0.02 * i).translate(x, y, 0);
      cel.push(c);
      for (let j = 0; j < 34; j++) {
        const u = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(0.82);
        chl.push(new THREE.SphereGeometry(0.055 + r() * 0.025, 8, 6).scale(1.25, 0.8, 1).translate(x + u.x * 0.42, y + u.y * k, u.z * k));
      }
    }
    const rh = [0, 1].map((i) => tube([[0.1 - i * 0.2, -0.1, 0], [-0.1 - i * 0.3, -0.5, 0.15 - i * 0.4], [0.1 - i * 0.7, -1.1, 0.1 - i * 0.5]], 0.09, 0.05, 10, 24));
    return { cel: mergeSimple(cel), chl: mergeSimple(chl), rh: mergeSimple(rh) };
  }, [n]);
  useLiberer(g);
  return (
    <group {...props}>
      <mesh geometry={g.chl}>
        <meshStandardMaterial color="#2f8a1e" roughness={0.5} emissive="#1c5a10" emissiveIntensity={0.3} />
      </mesh>
      <mesh geometry={g.cel} castShadow renderOrder={2}>
        <meshPhysicalMaterial color="#c4ec9a" transparent opacity={0.42} roughness={0.12} clearcoat={1} depthWrite={false} emissive="#6fae3a" emissiveIntensity={0.18} />
      </mesh>
      <mesh geometry={g.rh}>
        <meshPhysicalMaterial color="#e6d7ae" transparent opacity={0.85} roughness={0.4} />
      </mesh>
      <Spore scale={0.42} position={[-0.05, 0.02, 0]} />
    </group>
  );
}

/** Organes de la face inférieure : archégones près de l'échancrure, anthéridies et rhizoïdes en arrière. */
function geoOrganes() {
  const r = alea(9);
  const arc = [];
  const ant = [];
  const rh = [];
  const sous = (x, z) => {
    const a = Math.atan2(x, z);
    const ro = Math.hypot(x, z);
    // Fraction du rayon du bord : cherche f tel que |surface(a, f)| = ro.
    const q = surfaceCoeur(a, 1);
    return surfaceCoeur(a, Math.min(1, ro / Math.hypot(q[0], q[2])))[1];
  };
  for (let i = 0; i < 9; i++) {
    const [x, z] = [(r() - 0.5) * 0.3, -0.12 + 0.36 * r()];
    const y = sous(x, z) - 0.06;
    arc.push(new THREE.CapsuleGeometry(0.022, 0.06, 6, 12).rotateX(0.35).translate(x, y - 0.035, z), new THREE.SphereGeometry(0.028, 12, 8).translate(x, y - 0.085, z - 0.015));
  }
  for (let i = 0; i < 24; i++) {
    const a = Math.PI + (r() - 0.5) * 2.7;
    const k = 0.3 + 0.38 * r();
    const [x, z] = [Math.sin(a) * k, Math.cos(a) * k];
    ant.push(new THREE.SphereGeometry(0.034, 14, 10).translate(x, sous(x, z) - 0.03, z));
  }
  for (let i = 0; i < 90; i++) {
    const [x, z] = [(r() - 0.5) * 0.42, -0.72 + 0.62 * r()];
    const l = 0.2 + r() * 0.34;
    const y = sous(x, z) - 0.02;
    const [dx, dz] = [(r() - 0.5) * 0.35, (r() - 0.7) * 0.3];
    rh.push(tube([[x, y, z], [x + dx * 0.3, y - l * 0.5, z + dz * 0.3], [x + dx, y - l, z + dz]], 0.007, 0.003, 5, 10));
  }
  const coussin = bosseler(new THREE.SphereGeometry(1, 40, 24), 0.05, 3, 2).scale(0.23, 0.075, 0.56).translate(0, 0.0, -0.18);
  return { arc: mergeSimple(arc), ant: mergeSimple(ant), rh: mergeSimple(rh), coussin };
}
/** Prothalle, demi-largeur 1, échancrure vers +z. `seche` : 0 vivant, 1 brun et recroquevillé. */
export function Prothalle({ forme = 1, seche = 0, organes = true, rayonX = 1, ...props }) {
  const g = useMemo(() => ({ lame: prothalle(forme), ...(organes ? geoOrganes() : {}) }), [forme, organes]);
  useLiberer(g);
  const m = useMemo(
    () => ({
      lame: new THREE.MeshPhysicalMaterial({ ...texCellules(), side: THREE.DoubleSide, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25, transparent: true, opacity: 0.94 }),
      coussin: new THREE.MeshPhysicalMaterial({ ...texCellules(), color: '#b9d480', roughness: 0.45, clearcoat: 0.3 }),
      arc: new THREE.MeshPhysicalMaterial({ color: '#f0e39a', roughness: 0.3, clearcoat: 0.7 }),
      ant: new THREE.MeshPhysicalMaterial({ color: '#e59a3a', roughness: 0.3, clearcoat: 0.7 }),
      rh: new THREE.MeshStandardMaterial({ color: '#c9a56c', roughness: 0.7 }),
    }),
    [],
  );
  useLiberer(m);
  const [vif, brun] = useMemo(() => [new THREE.Color('#ffffff'), new THREE.Color('#a86f3a')], []);
  const grp = useRef();
  useVers(seche, 2, (k) => {
    m.lame.color.copy(vif).lerp(brun, k);
    m.lame.emissive.set('#4d8a1c').multiplyScalar(0.28 * (1 - k));
    if (grp.current) grp.current.scale.set((1 - 0.35 * k) * rayonX, 1 + 1.6 * k, 1 - 0.3 * k);
  });
  return (
    <group {...props}>
      <group ref={grp}>
        <mesh geometry={g.lame} material={m.lame} castShadow receiveShadow />
        {organes && (
          <>
            <mesh geometry={g.coussin} material={m.coussin} castShadow receiveShadow />
            <mesh geometry={g.arc} material={m.arc} castShadow />
            <mesh geometry={g.ant} material={m.ant} castShadow />
            <mesh geometry={g.rh} material={m.rh} />
          </>
        )}
      </group>
    </group>
  );
}
/** Jeune fougère : `n` frondes (1 à 6), hauteur 1, la dernière encore en crosse. */
export function JeuneFougere({ n = 1, racines = true, ...props }) {
  const g = useMemo(() => {
    const gs = [];
    for (let i = 0; i < n; i++) {
      const age = n < 3 ? 0 : Math.min(2, Math.floor(i / 2));
      const h = n === 1 ? 1 : 0.5 + (0.5 * i) / (n - 1);
      gs.push(petiteFronde(age).scale(h, h, h).rotateX(0.12 + 0.12 * (n - i)).rotateY(i * 2.4 + 0.2));
    }
    const ra = [];
    const r = alea(n);
    for (let i = 0; i < 3 + n; i++) {
      const [dx, dz] = [(r() - 0.5) * 0.5, (r() - 0.5) * 0.5];
      ra.push(tube([[0, 0.02, 0], [dx * 0.4, -0.12, dz * 0.4], [dx, -0.34 - r() * 0.1, dz]], 0.012, 0.005, 6, 14));
    }
    return { f: peindre(mergeSimple(gs), (x, y, z) => new THREE.Color('#5f9f2c').lerp(new THREE.Color('#a4d058'), 0.35 + 0.5 * fbm3(x * 6, y * 6, z * 6) + 0.25 * y)), r: mergeSimple(ra) };
  }, [n]);
  useLiberer(g);
  return (
    <group {...props}>
      <mesh geometry={g.f} castShadow receiveShadow>
        <meshPhysicalMaterial vertexColors side={THREE.DoubleSide} roughness={0.42} clearcoat={0.3} emissive="#4f8a1c" emissiveIntensity={0.14} />
      </mesh>
      {racines && (
        <mesh geometry={g.r}>
          <meshStandardMaterial color="#c79c62" roughness={0.7} />
        </mesh>
      )}
    </group>
  );
}

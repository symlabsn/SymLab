'use client';
// Boîte de 64 particules : ressorts vers un réseau (solide), attraction et poids (liquide), vol libre
// et chocs (gaz). Le mouvement illustre l'état ; l'état lui-même vient du modèle.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { N_PARTICULES as N } from '@/lab-engine/models/matiere/modele';
import { fr } from '@/lab-engine/core/atelier';
import { useAmbiance, Interactif } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { Afficheur } from '../lumiere/Recepteurs';
import { inox, plastiqueNoir } from '../paillasse/verres';

const D = 0.36; // diamètre d'une particule
const L = 1.3; // demi-largeur intérieure
const H = 2.6; // hauteur au volume de départ
const B = 0.42; // fond de la boîte
const site = (i) => [((i % 4) - 1.5) * D * 1.03, B + D / 2 + Math.floor(i / 16) * D * 1.03, ((Math.floor(i / 4) % 4) - 1.5) * D * 1.03];

function depart(etat, h) {
  const r = alea(21);
  return Array.from({ length: N }, (_, i) => {
    const s = site(i);
    const gaz = etat === 'gaz';
    return {
      x: gaz ? (r() - 0.5) * 2 * (L - D) : s[0] * (etat === 'liquide' ? 1.5 : 1),
      y: gaz ? B + D / 2 + r() * (h - D) : s[1],
      z: gaz ? (r() - 0.5) * 2 * (L - D) : s[2] * (etat === 'liquide' ? 1.5 : 1),
      vx: (r() - 0.5) * 2,
      vy: (r() - 0.5) * 2,
      vz: (r() - 0.5) * 2,
      s: i,
      f: r() * 6,
    };
  });
}
const gauss = (r) => r() + r() + r() + r() + r() + r() - 3;
export function Boite3D({ m, r, actions, sel }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const piston = useRef();
  const h = useRef(H * m.V);
  const ps = useRef(null);
  const etatPrec = useRef(r.etat);
  const outil = useMemo(() => ({ o: new THREE.Object3D(), r: alea(77), c: new THREE.Color(), a: new THREE.Color('#2f7fd6'), b: new THREE.Color('#e8542a') }), []);
  ps.current ??= depart(r.etat, h.current);
  // Retour au solide : chaque particule prend la place libre la plus proche.
  const ranger = () => {
    const libres = Array.from({ length: N }, (_, i) => i);
    [...ps.current].sort((a, b) => a.y - b.y).forEach((p) => {
      let [k, d] = [0, 1e9];
      libres.forEach((s, j) => {
        const [x, y, z] = site(s);
        const q = (p.x - x) ** 2 + 3 * (p.y - y) ** 2 + (p.z - z) ** 2 + 0.6 * Math.floor(s / 16);
        if (q < d) [k, d] = [j, q];
      });
      p.s = libres.splice(k, 1)[0];
    });
  };
  const dessiner = () => {
    const k = (m.T + 20) / 140;
    outil.c.copy(outil.a).lerp(outil.b, k);
    ps.current.forEach((p, i) => {
      outil.o.position.set(p.x, p.y, p.z);
      outil.o.updateMatrix();
      ref.current.setMatrixAt(i, outil.o.matrix);
    });
    ref.current.material.color.copy(outil.c);
    ref.current.instanceMatrix.needsUpdate = true;
    piston.current.position.y = B + h.current;
  };
  useEffect(() => {
    if (etatPrec.current !== r.etat) {
      etatPrec.current = r.etat;
      if (r.etat === 'solide') ranger();
      if (!anime) ps.current = depart(r.etat, H * m.V);
    }
    if (!anime) h.current = H * m.V;
    dessiner();
  });
  useFrame((_, dt0) => {
    if (!anime) return;
    const v = rythme();
    const total = Math.min(dt0, 0.04);
    h.current += (H * m.V - h.current) * (1 - Math.exp(-total * 3));
    if (v && total > 1e-4) {
      const l = ps.current;
      const n = 3;
      const dt = (total * v) / n;
      const { etat } = r;
      const T = etat === 'solide' ? 0.03 + ((m.T + 20) / 20) * 0.05 : etat === 'liquide' ? 0.22 + (m.T / 100) * 0.35 : 2.4 + (m.T - 100) * 0.03;
      const ga = etat === 'gaz' ? 0.6 : etat === 'liquide' ? 2.2 : 3;
      const bruit = Math.sqrt((2 * ga * T) / dt / 0.5);
      for (let pas = 0; pas < n; pas++) {
        for (const p of l) {
          p.ax = -ga * p.vx + bruit * gauss(outil.r) * 0.7;
          p.ay = -ga * p.vy + bruit * gauss(outil.r) * 0.7 - (etat === 'liquide' ? 11 : 0);
          p.az = -ga * p.vz + bruit * gauss(outil.r) * 0.7;
          if (etat === 'solide') {
            const [x, y, z] = site(p.s);
            p.ax += 60 * (x - p.x);
            p.ay += 60 * (y - p.y);
            p.az += 60 * (z - p.z);
          }
        }
        const porte = etat === 'gaz' ? D : D * 1.7;
        for (let i = 0; i < N; i++)
          for (let j = i + 1; j < N; j++) {
            const [a, b] = [l[i], l[j]];
            const [x, y, z] = [b.x - a.x, b.y - a.y, b.z - a.z];
            const d2 = x * x + y * y + z * z;
            if (d2 > porte * porte || d2 < 1e-9) continue;
            const d = Math.sqrt(d2);
            // répulsion forte au contact, légère attraction juste après
            let f = d < D ? -260 * (D - d) : etat === 'liquide' ? 3.2 * Math.sin(((d - D) / (porte - D)) * Math.PI) : 0;
            if (etat === 'solide') f *= 0.25;
            f /= d;
            a.ax += f * x;
            a.ay += f * y;
            a.az += f * z;
            b.ax -= f * x;
            b.ay -= f * y;
            b.az -= f * z;
          }
        const haut = B + h.current - D / 2;
        for (const p of l) {
          p.vx += p.ax * dt;
          p.vy += p.ay * dt;
          p.vz += p.az * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.z += p.vz * dt;
          const R = L - D / 2;
          if (Math.abs(p.x) > R) { p.x = Math.sign(p.x) * R; p.vx *= -0.95; }
          if (Math.abs(p.z) > R) { p.z = Math.sign(p.z) * R; p.vz *= -0.95; }
          if (p.y < B + D / 2) { p.y = B + D / 2; p.vy = Math.abs(p.vy) * 0.95; }
          if (p.y > haut) { p.y = haut; p.vy = -Math.abs(p.vy) * 0.95; }
        }
      }
    }
    dessiner();
  });
  return (
    <group position={[-0.35, 0, 0]}>
      <Interactif nom="Régulateur de température" onSelect={() => actions.auMateriel('regulateur-temp')} actif={sel === 'regulateur-temp'} rayon={0.4} hauteurNom={0.7} position={[0, 0, 0]} halo={false}>
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.1, 0.38, 3.1]} />
          <meshStandardMaterial color="#dfe4e9" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.4, 0]} receiveShadow>
          <boxGeometry args={[2.75, 0.03, 2.75]} />
          <meshStandardMaterial color="#3a3f47" roughness={0.4} emissive={m.T >= 0 ? '#ff4a1a' : '#2f8fff'} emissiveIntensity={m.T >= 0 ? (m.T / 120) * 0.7 : 0.45} />
        </mesh>
        <Afficheur texte={`${fr(m.T, 0)} °C`} sous={r.etat} l={1.1} position={[2.3, 0, 0.9]} />
      </Interactif>
      <Interactif nom="Boîte de particules" onSelect={() => actions.auMateriel('boite-particules')} actif={sel === 'boite-particules'} rayon={1.6} hauteurNom={3.4} position={[0, 0, 0]} halo={false}>
        <instancedMesh ref={ref} args={[null, null, N]} castShadow frustumCulled={false}>
          <sphereGeometry args={[D / 2, 22, 16]} />
          <meshPhysicalMaterial roughness={0.25} clearcoat={0.7} />
        </instancedMesh>
        <mesh position={[0, B + (H + 0.35) / 2, 0]} renderOrder={6}>
          <boxGeometry args={[2 * L + 0.06, H + 0.35, 2 * L + 0.06]} />
          <meshPhysicalMaterial color="#e6f3fb" transparent opacity={0.1} roughness={0.03} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
        {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x * (L + 0.05), B + (H + 0.35) / 2, z * (L + 0.05)]} material={inox()}>
            <boxGeometry args={[0.05, H + 0.35, 0.05]} />
          </mesh>
        ))}
      </Interactif>
      <group ref={piston}>
        <Interactif nom="Piston" onSelect={() => (m.poste === 'etats' && sel === 'piston-boite' ? actions.pousser() : actions.auMateriel('piston-boite'))} actif={sel === 'piston-boite'} rayon={0.6} hauteurNom={1.5} halo={false}>
          <mesh position={[0, 0.06, 0]} castShadow>
            <boxGeometry args={[2 * L, 0.12, 2 * L]} />
            <meshStandardMaterial color="#9fb0c4" metalness={0.6} roughness={0.35} transparent opacity={0.85} />
          </mesh>
          <mesh position={[0, 0.62, 0]} material={inox()} castShadow>
            <cylinderGeometry args={[0.09, 0.09, 1.05, 20]} />
          </mesh>
          <mesh position={[0, 1.16, 0]} material={plastiqueNoir()} castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.1, 32]} />
          </mesh>
        </Interactif>
      </group>
    </group>
  );
}

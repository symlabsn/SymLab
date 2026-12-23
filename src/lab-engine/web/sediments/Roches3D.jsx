'use client';
// Cinq roches sédimentaires à examiner : loupe, goutte d'acide, pointe en acier, goutte d'eau. La roche
// choisie vient au centre ; chaque test se joue sur elle.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ROCHES, testsDe } from '@/lab-engine/models/sediments/modele';
import { ROCHES as FICHES } from '@/lib/svt/roches';
import { useLiberer } from '../fougere/pieces';
import { Chevalet, FondSalle } from '../sols/pieces';
import { Interactif, Laboratoire, Particules, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, clamp, lisse } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { rocher } from '../svt3d/geometrie';
import { metalBrosse, repeter } from '../svt3d/textures';
import { FlaconCompteGouttes } from '../svt3d/verrerie';
import { geoCoquille, matiere, useMatCoquille } from './matieres';

export const cadrageRoches = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 13 * (etroit ? 1.0 / aspect : 1);
  const cible = [etroit ? 0.3 : 0.1, 0.9 - (aspect < 0.9 ? -d * 0.005 : 0.5), 0];
  return { position: [cible[0] + d * 0.02, cible[1] + d * 0.56, d * 0.83], cible };
};
export const LIMITES_ROCHES = { min: 2, max: 28, polaire: 1.5 };
const MAT = { gres: 'sable', argile: 'argile', calcaire: 'coquilles', craie: 'craie', 'sel-gemme': 'sel' };
const TEINTE = { gres: '#e8b98c', argile: '#a9b0b4', calcaire: '#fff4dc', craie: '#ffffff', 'sel-gemme': '#ffffff' };
const HAUT = 0.98; // hauteur du dessus de l'échantillon

/** Échantillon taillé : bloc aux arêtes cassées, ou amas de cubes pour le sel. */
function geoRoche(id) {
  if (id === 'sel-gemme') {
    const r = alea(8);
    const gs = [new THREE.BoxGeometry(1.5, 0.85, 1.15, 6, 4, 6).translate(0, 0.45, 0)];
    for (let i = 0; i < 26; i++) {
      const e = 0.18 + r() * 0.34;
      const a = r() * 6.28;
      gs.push(new THREE.BoxGeometry(e, e, e).rotateY(r() * 0.4 - 0.2).translate(Math.cos(a) * 0.72, 0.2 + r() * 0.6, Math.sin(a) * 0.55));
    }
    return mergeSimple(gs);
  }
  const k = { gres: 3, argile: 21, calcaire: 14, craie: 33 }[id];
  const g = rocher(1, k, { detail: 5, aplati: 0.8, rugosite: 0.16 });
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    // Dessus presque plat, dessous posé.
    const y = p.getY(i);
    p.setY(i, Math.min(0.62 + (y - 0.62) * 0.18, y) + 0.3);
  }
  g.computeVertexNormals();
  g.scale(0.92, 1, 0.8);
  return g;
}
export function Roche({ id }) {
  const g = useMemo(() => ({ r: geoRoche(id), c: geoCoquille() }), [id]);
  useLiberer(g);
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ ...repeter(matiere(MAT[id]), id === 'gres' ? 0.9 : 0.6), color: TEINTE[id], roughness: 1, clearcoat: id === 'sel-gemme' ? 0.8 : 0, transparent: id === 'sel-gemme', opacity: id === 'sel-gemme' ? 0.93 : 1 }), [id]);
  useEffect(() => () => m.dispose(), [m]);
  const nacre = useMatCoquille();
  return (
    <>
      <mesh geometry={g.r} material={m} castShadow receiveShadow />
      {id === 'calcaire' &&
        [[-0.42, 0.5, 0.74, 0.5, 0.4], [0.3, 0.38, 0.78, 2.4, 0.34], [0.05, 0.72, 0.68, 4, 0.26], [0.62, 0.62, 0.52, 1.2, 0.3], [-0.15, 0.24, 0.8, 5.2, 0.24]].map(([x, y, z, a, e], i) => <mesh key={i} geometry={g.c} material={nacre} position={[x, y, z]} rotation={[-0.35, x * 0.7, a]} scale={e} castShadow />)}
    </>
  );
}
/** Temps écoulé depuis le début du test joué (s). */
function useDepuis(cle) {
  const d = useRef({ cle: null, t: 0 });
  const { anime } = useAmbiance();
  return () => {
    if (d.current.cle !== cle) d.current = { cle, t: TEMPS.value };
    return anime ? TEMPS.value - d.current.t : 9;
  };
}
/** Pipette et goutte : elle descend, lâche une goutte, puis se retire. */
function Goutte({ cle, couleur, onImpact }) {
  const depuis = useDepuis(cle);
  const { invalidate } = useThree();
  const pip = useRef();
  const g = useRef();
  useFrame(() => {
    if (!pip.current) return;
    const t = depuis();
    pip.current.position.y = HAUT + 0.55 + 1.6 * (1 - lisse(0, 0.7, t)) + 1.1 * lisse(1.8, 2.8, t);
    const u = clamp((t - 0.9) / 0.35);
    g.current.visible = t > 0.5 && t < 1.27;
    g.current.position.y = HAUT + 0.5 - 0.5 * u * u;
    g.current.scale.setScalar(0.05 + 0.05 * lisse(0.5, 0.9, t));
    onImpact?.(Math.max(0, t - 1.25));
    if (t < 9) invalidate();
  });
  return (
    <>
      <group ref={pip}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.025, 0.85, 20]} />
          <meshPhysicalMaterial color="#e6f3fa" transparent opacity={0.45} roughness={0.05} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.05, 0.02, 0.5, 16]} />
          <meshPhysicalMaterial color={couleur} transparent opacity={0.8} roughness={0.05} />
        </mesh>
        <mesh position={[0, 1.02, 0]} castShadow>
          <capsuleGeometry args={[0.11, 0.26, 8, 20]} />
          <meshStandardMaterial color="#c8452f" roughness={0.6} />
        </mesh>
      </group>
      <mesh ref={g}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshPhysicalMaterial color={couleur} transparent opacity={0.85} roughness={0.03} clearcoat={1} />
      </mesh>
    </>
  );
}
function TestAcide({ id }) {
  const vive = FICHES[id].effervescence === 'vive';
  const t = useRef(0);
  const tache = useRef();
  return (
    <>
      <Goutte
        cle={`a-${id}`}
        couleur="#eef3c9"
        onImpact={(x) => {
          t.current = x;
          if (tache.current) {
            tache.current.visible = x > 0;
            const r = 0.24 * lisse(0, 0.5, x) + (vive ? 0.12 * lisse(0.3, 3, x) : 0);
            tache.current.scale.set(Math.max(0.01, r), 0.045, Math.max(0.01, r));
          }
        }}
      />
      <mesh ref={tache} position={[0, HAUT - 0.03, 0.1]}>
        <sphereGeometry args={[1, 28, 16]} />
        <meshPhysicalMaterial color="#f4f6d8" transparent opacity={0.75} roughness={0.04} clearcoat={1} />
      </mesh>
      {vive && (
        <>
          <Particules
            nombre={190}
            graine={5}
            taille={0.13}
            couleur="#ffffff"
            opacite={0.95}
            init={(i, p, r) => {
              const [a, k] = [r() * 6.28, Math.sqrt(r()) * 0.34];
              p.x = Math.cos(a) * k;
              p.z = 0.1 + Math.sin(a) * k;
              p.y = t.current > 0.15 ? HAUT : -50;
              p.vy = 0.12 + 0.55 * r() ** 3;
              p.age = 0;
              p.vie = 0.3 + r() * 0.6;
            }}
            maj={(p, dt) => {
              p.age += dt;
              p.y += p.vy * dt;
              return p.age < p.vie && (p.y > -1 || t.current <= 0.15);
            }}
          />
          <Mousse t={t} />
        </>
      )}
    </>
  );
}
/** Mousse blanche qui gonfle là où l'acide attaque le calcaire. */
function Mousse({ t }) {
  const N = 90;
  const ref = useRef();
  const g = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  useEffect(() => () => g.dispose(), [g]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const q = useMemo(() => {
    const r = alea(2);
    return Array.from({ length: N }, () => [r() * 6.28, Math.sqrt(r()) * 0.36, 0.022 + r() * 0.05, r()]);
  }, []);
  useFrame(() => {
    if (!ref.current) return;
    const k = lisse(0.1, 1.2, t.current);
    q.forEach(([a, d, e, f], i) => {
      const v = k * e * (0.75 + 0.35 * Math.sin(TEMPS.value * 5 + f * 30));
      o.position.set(Math.cos(a) * d * k, HAUT + 0.02 + 0.05 * (1 - d / 0.36), 0.1 + Math.sin(a) * d * k);
      o.scale.setScalar(Math.max(0.0001, v));
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[g, undefined, N]} frustumCulled={false}>
      <meshPhysicalMaterial color="#ffffff" roughness={0.12} clearcoat={1} transparent opacity={0.8} />
    </instancedMesh>
  );
}
function TestAcier({ id }) {
  const raye = FICHES[id].rayee;
  const depuis = useDepuis(`p-${id}`);
  const { invalidate } = useThree();
  const metal = useMemo(() => metalBrosse(), []);
  const g = useMemo(() => tube([[-0.5, 0, 0.12], [-0.2, 0.012, 0.16], [0.15, 0.012, 0.1], [0.5, 0, 0.14]], 0.022, 0.012, 8, 60), []);
  useEffect(() => () => g.dispose(), [g]);
  const clou = useRef();
  const trait = useRef();
  useFrame(() => {
    if (!clou.current) return;
    const t = depuis();
    const u = lisse(0.6, 2.4, t);
    clou.current.position.set(-0.5 + u, HAUT + 0.01 + 0.9 * (1 - lisse(0, 0.6, t)) + 0.5 * lisse(2.5, 3.2, t), 0.13);
    trait.current.geometry.setDrawRange(0, Math.floor((g.index.count * u) / 3) * 3);
    if (t < 9) invalidate();
  });
  return (
    <>
      <mesh ref={trait} geometry={g} position={[0, HAUT + 0.005, 0]} scale={[1, 1, raye ? 1.9 : 0.6]}>
        <meshStandardMaterial color={raye ? '#fdfaf2' : '#6d737b'} roughness={raye ? 1 : 0.3} metalness={raye ? 0 : 0.8} />
      </mesh>
      <group ref={clou}>
        <group rotation={[0.25, 0, -0.75]}>
          <mesh position={[0, 0.12, 0]} castShadow>
            <coneGeometry args={[0.05, 0.24, 20]} />
            <meshStandardMaterial {...metal} color="#c9d1da" metalness={0.9} roughness={0.35} />
          </mesh>
          <group rotation={[Math.PI, 0, 0]} position={[0, 0.12, 0]} />
          <mesh position={[0, 0.85, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 1.25, 20]} />
            <meshStandardMaterial {...metal} color="#c9d1da" metalness={0.9} roughness={0.35} />
          </mesh>
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.13, 0.13, 0.06, 24]} />
            <meshStandardMaterial color="#aeb7c2" metalness={0.9} roughness={0.35} />
          </mesh>
        </group>
      </group>
    </>
  );
}
function TestEau({ id }) {
  const tache = useRef();
  const film = useRef();
  // Vitesse à laquelle la goutte disparaît dans la roche ; le sel, lui, se creuse.
  const absorbe = { gres: 1.6, craie: 0.7, calcaire: 4.5, argile: 6, 'sel-gemme': 99 }[id];
  return (
    <>
      <Goutte
        cle={`e-${id}`}
        couleur="#6fbfe6"
        onImpact={(x) => {
          const k = clamp(x / absorbe);
          if (film.current) {
            film.current.visible = x > 0 && k < 1;
            const r = 0.24 * lisse(0, 0.4, x);
            film.current.scale.set(Math.max(0.01, r), Math.max(0.004, 0.06 * (1 - k)), Math.max(0.01, r));
          }
          if (tache.current) {
            tache.current.visible = x > 0.1;
            const r = 0.2 + (id === 'sel-gemme' ? 0.12 : 0.22) * lisse(0.1, Math.min(5, absorbe * 1.5), x);
            tache.current.scale.set(r, r, 1);
          }
        }}
      />
      <mesh ref={tache} rotation={[-Math.PI / 2, 0, 0]} position={[0, HAUT + 0.012, 0.1]}>
        <circleGeometry args={[1, 48]} />
        <meshPhysicalMaterial color={{ gres: '#8a5a32', craie: '#c9c7bb', calcaire: '#b59f73', argile: '#3f464b', 'sel-gemme': '#9fc3d6' }[id]} transparent opacity={0.62} roughness={id === 'argile' ? 0.12 : 0.9} clearcoat={id === 'argile' || id === 'sel-gemme' ? 1 : 0} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
      </mesh>
      <mesh ref={film} position={[0, HAUT, 0.1]}>
        <sphereGeometry args={[1, 28, 16]} />
        <meshPhysicalMaterial color="#8fd0ee" transparent opacity={0.7} roughness={0.03} clearcoat={1} />
      </mesh>
    </>
  );
}
/** Grande loupe : le disque montre la matière de la roche, agrandie. */
function TestLoupe({ id }) {
  const t = useMemo(() => {
    const e = { gres: 0.2, argile: 0.5, calcaire: 0.3, craie: 0.5, 'sel-gemme': 0.3 }[id];
    return repeter(matiere(MAT[id]), e);
  }, [id]);
  const ref = useRef();
  const depuis = useDepuis(`l-${id}`);
  const { invalidate } = useThree();
  useFrame(() => {
    if (!ref.current) return;
    const u = lisse(0, 0.8, depuis());
    ref.current.position.set(0.15 + (1 - u) * 1.6, 1.75 + (1 - u) * 0.6, 0.85);
    if (u < 1) invalidate();
  });
  return (
    <group ref={ref} rotation={[-0.42, 0, 0]}>
      <mesh>
        <circleGeometry args={[0.86, 64]} />
        <meshStandardMaterial {...t} color={TEINTE[id]} roughness={0.9} emissive={TEINTE[id]} emissiveMap={t.map} emissiveIntensity={0.22} />
      </mesh>
      <mesh position={[0, 0, 0.02]} scale={[1, 1, 0.16]}>
        <sphereGeometry args={[0.86, 48, 24, 0, 6.283, 0, 1.571]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.08} roughness={0.02} clearcoat={1} depthWrite={false} />
      </mesh>
      <mesh castShadow>
        <torusGeometry args={[0.9, 0.07, 18, 72]} />
        <meshStandardMaterial color="#c3ccd6" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[1.05, -1.05, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <capsuleGeometry args={[0.1, 1.05, 10, 20]} />
        <meshStandardMaterial color="#20304a" roughness={0.45} />
      </mesh>
    </group>
  );
}
const JEUX = { acide: TestAcide, acier: TestAcier, eau: TestEau, loupe: TestLoupe };
export default function Roches3D({ s, actions, extra }) {
  const autres = ROCHES;
  const Jeu = extra.joue ? JEUX[s.test] : null;
  return (
    <>
      <Laboratoire table={[40, 16]} plateau="resine" etendueOmbres={7} fond={false} />
      <FondSalle echelle={1.4} y={3} />
      {/* Cinq échantillons, au fond. */}
      {autres.map((r, i) => {
        const x = (i - 2) * 1.62 - 0.12;
        const ok = s.origines[r.id] === r.origine;
        return (
          <Interactif key={r.id} nom={r.nom} position={[x, 0, -1.7]} rayon={0.7} actif={s.roche === r.id} surligne={ok ? '#2f9e58' : null} hauteurNom={1.25} onSelect={() => actions.roche(r.id)}>
            <group scale={0.62}>
              <Roche id={r.id} />
            </group>
            <Chevalet texte={`${r.nom.split(' ')[0]} ${testsDe(s, r.id).length}/4`} actif={s.roche === r.id} largeur={1.42} hauteur={0.38} position={[0, 0, 0.8]} />
          </Interactif>
        );
      })}
      <group position={[0, 0, 1.75]} scale={1.08}>
        <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.35, 1.4, 0.05, 64]} />
          <meshStandardMaterial color="#f4f6f8" roughness={0.35} />
        </mesh>
        <group key={s.roche} position={[0, 0.03, 0]}>
          <Roche id={s.roche} />
          {Jeu && <Jeu key={`${s.roche}-${s.test}-${extra.joue}`} id={s.roche} />}
        </group>
      </group>
      <FlaconCompteGouttes etiquette="Acide dilué" position={[-2.3, 0, 1.6]} scale={13} />
      <FlaconCompteGouttes etiquette="Eau" teinte="#9fc9dc" position={[-3.2, 0, 1.1]} scale={13} />
    </>
  );
}

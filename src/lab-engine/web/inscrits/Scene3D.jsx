'use client';
// Arène de lutte : bord de sacs de sable, gradins, deux fanions, caméra du centre et caméra du bord
// dont les champs de vision sont dessinés sur le sable.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { ENIGMES, RAYON } from '@/lab-engine/models/inscrits/modele';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { Trait, une } from '../commun/mesures';
import { matBois } from '../commun/marche';
import { matTissu } from '../commun/tissus';
import { Etiquette, Exterieur, Interactif, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { enduit, repeter, sol } from '../svt3d/textures';
import { fondre } from '../svt3d/village';
import { arcVise, marque } from './figure';

const [BLEU, ORANGE] = ['#2f7de0', '#f07a1f'];
/** Point du plan (x, y) posé sur le sable. */
const P = ([x, y], h = 0) => [x, h, -y];

function Aplat({ pts, couleur, opacite, y }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap((p) => P(p)), 3));
    g.setIndex(pts.slice(2).flatMap((_, i) => [0, i + 1, i + 2]));
    return g;
  }, [pts]);
  return (
    <mesh geometry={geo} position={[0, y, 0]} renderOrder={1}>
      <meshBasicMaterial color={couleur} transparent opacity={opacite} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
function Ligne({ pts, couleur, r = 0.035, y = 0.05 }) {
  return pts.slice(1).map((p, i) => <Trait key={i} a={P(pts[i], y)} b={P(p, y)} r={r} couleur={couleur} />);
}
function Sacs() {
  const { geo, mat, places } = useMemo(() => {
    const g = new THREE.CapsuleGeometry(0.17, 0.42, 5, 12).rotateZ(Math.PI / 2).scale(1, 0.72, 1.05);
    const r = alea(6);
    const n = 52;
    const l = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const R = RAYON + 0.24;
      return new THREE.Matrix4().compose(new THREE.Vector3(Math.cos(a) * R, 0.12, Math.sin(a) * R), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2 - a + (r() - 0.5) * 0.12, 0)), new THREE.Vector3(1, 0.92 + r() * 0.16, 1));
    });
    return { geo: g, mat: new THREE.MeshStandardMaterial({ ...repeter(enduit('#d8c08e'), 1, 1), roughness: 0.95 }), places: l };
  }, []);
  return (
    <instancedMesh
      args={[geo, mat, places.length]}
      castShadow
      receiveShadow
      ref={(o) => {
        if (!o) return;
        places.forEach((M, i) => o.setMatrixAt(i, M));
        o.instanceMatrix.needsUpdate = true;
        o.computeBoundingSphere();
      }}
    />
  );
}
/** Joueurs de sabar au bord de l'arène. */
function Batterie() {
  const geo = une('sabars', () => {
    const l = [];
    for (const [x, z, h, r] of [[0, 0, 1, 0.17], [0.55, 0.12, 0.72, 0.2], [-0.52, 0.1, 0.6, 0.22]]) {
      const profil = [[r * 0.62, 0], [r * 0.7, h * 0.15], [r * 0.72, h * 0.4], [r * 1.02, h * 0.78], [r, h * 0.96]].map((p) => new THREE.Vector2(...p));
      l.push([new THREE.LatheGeometry(profil, 24), '#8a4a22', [x, 0, z]], [new THREE.CylinderGeometry(r, r, 0.03, 24), '#f1e2c4', [x, h * 0.965, z]], [new THREE.TorusGeometry(r * 1.02, 0.018, 6, 24), '#e9e2d2', [x, h * 0.9, z], [Math.PI / 2, 0, 0]]);
      for (let i = 0; i < 7; i++) l.push([new THREE.CylinderGeometry(0.018, 0.012, 0.13, 6), '#d6b27a', [x + Math.cos(i * 0.9) * r * 1.02, h * 0.82, z + Math.sin(i * 0.9) * r * 1.02]]);
    }
    return fondre(l);
  });
  return (
    <group position={[-6.5, 0, 1.6]} rotation={[0, 1.25, 0]}>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial vertexColors roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <Habitant qui="homme" allure={2} pose="puiser" position={[0, 0, -0.55]} rotation={[0, -Math.PI / 2, 0]} />
      <Habitant qui="homme" allure={3} pose="porter" position={[0.85, 0, -0.5]} rotation={[0, -Math.PI / 2, 0]} />
    </group>
  );
}
const PUBLIC = [[-1.05, 0, 'femme', 0], [-0.72, 1, 'homme', 1], [-0.42, 0, 'enfant', 1], [-0.12, 1, 'femme', 2], [0.2, 0, 'homme', 3], [0.5, 1, 'enfant', 0], [0.78, 0, 'femme', 3], [1.08, 1, 'homme', 0], [-0.88, 2, 'homme', 2], [-0.56, 2, 'femme', 1], [-0.27, 0, 'homme', 0], [0.04, 2, 'enfant', 2], [0.34, 2, 'femme', 0], [0.64, 2, 'homme', 1], [0.93, 1, 'enfant', 3], [-1.15, 1, 'enfant', 0]];
function Gradins() {
  const geo = useMemo(() => {
    const l = [];
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < 15; i++) {
        const a = -1.25 + (i * 2.5) / 14;
        const R = 7.1 + k * 0.85;
        l.push([new THREE.BoxGeometry(((R + 0.45) * 2.5) / 14 + 0.05, 0.42 * (k + 1), 0.86), ['#d8cfbd', '#c9bfab', '#d8cfbd'][k], [Math.sin(a) * R, 0.21 * (k + 1), -Math.cos(a) * R], [0, -a, 0]]);
      }
    return fondre(l);
  }, []);
  const { qualite } = useAmbiance();
  return (
    <>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.95} />
      </mesh>
      {PUBLIC.filter((_, i) => qualite === 'haute' || i % 4 !== 3).map(([a, k, qui, allure], i) => (
        <Habitant key={i} qui={qui} allure={allure} pose={i % 3 === 1 ? 'montrer' : 'debout'} detail="loin" position={[Math.sin(a) * (7.1 + k * 0.85), 0.42 * (k + 1), -Math.cos(a) * (7.1 + k * 0.85)]} rotation={[0, -Math.PI / 2 - a, 0]} />
      ))}
      {[-1.42, 1.42].map((a, i) => (
        <group key={a} position={[Math.sin(a) * 8, 0, -Math.cos(a) * 8]} rotation={[0, -a, 0]}>
          {[-1.1, 1.1].map((x) => (
            <mesh key={x} position={[x, 1.2, 0]} material={matBois('fonce')} castShadow>
              <cylinderGeometry args={[0.05, 0.06, 2.4, 10]} />
            </mesh>
          ))}
          <mesh position={[0, 1.75, 0.02]} material={matTissu(i ? 'orange' : 'bleu')} castShadow>
            <planeGeometry args={[2.2, 1.1]} />
          </mesh>
        </group>
      ))}
    </>
  );
}
/** Caméra de reportage sur trépied, tournée vers +x. */
function Camera({ haut = 1.25, couleur }) {
  const geo = une(`cam${haut}${couleur}`, () => {
    const cy = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
    const pied = (a) => { const [dx, dz] = [Math.cos(a) * 0.34, Math.sin(a) * 0.34]; const L = Math.hypot(0.34, haut - 0.1); const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-dx, haut - 0.1, -dz).normalize())); return [cy(0.018, 0.022, L, 8), '#2b2f34', [dx / 2, (haut - 0.1) / 2, dz / 2], [e.x, e.y, e.z]]; };
    return fondre([
      pied(0.4), pied(2.5), pied(4.6),
      [cy(0.05, 0.05, 0.12), '#54595f', [0, haut - 0.06, 0]],
      [new THREE.BoxGeometry(0.46, 0.24, 0.2), '#22262b', [0, haut + 0.13, 0]],
      [new THREE.BoxGeometry(0.47, 0.05, 0.205), couleur, [0, haut + 0.2, 0]],
      [cy(0.075, 0.085, 0.2, 22), '#14171a', [0.32, haut + 0.13, 0], [0, 0, Math.PI / 2]],
      [cy(0.1, 0.08, 0.07, 22), '#3b4046', [0.44, haut + 0.13, 0], [0, 0, Math.PI / 2]],
      [cy(0.064, 0.064, 0.012, 22), '#6fa7d8', [0.478, haut + 0.13, 0], [0, 0, Math.PI / 2]],
      [new THREE.BoxGeometry(0.02, 0.13, 0.17), '#7fc0e8', [-0.2, haut + 0.32, 0.12]],
      [new THREE.TorusGeometry(0.1, 0.014, 6, 16, Math.PI), '#2b2f34', [-0.02, haut + 0.25, 0]],
    ]);
  });
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial vertexColors roughness={0.42} metalness={0.25} />
    </mesh>
  );
}
function Fanion({ couleur }) {
  const geo = une(`fanion${couleur}`, () => fondre([[new THREE.CylinderGeometry(0.035, 0.045, 1.9, 10), '#f3efe6', [0, 0.95, 0]], [new THREE.PlaneGeometry(0.75, 0.5, 6, 1), couleur, [0.4, 1.6, 0]], [new THREE.SphereGeometry(0.06, 12, 10), '#d6a93a', [0, 1.92, 0]], [new THREE.CylinderGeometry(0.24, 0.28, 0.1, 20), '#8a5a2b', [0, 0.05, 0]]]));
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial vertexColors roughness={0.7} side={THREE.DoubleSide} />
    </mesh>
  );
}
const cadrage = (aspect) => {
  const d = Math.max(1, 1.04 / aspect);
  return { position: [0, 12.6 * d, 14 * d], cible: [0, 0, -0.35] };
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const plan = useMemo(() => planHorizontal(0), []);
  const arc = useMemo(() => arcVise(m, r), [m, r]);
  const enigme = m.mode === 'enigme' ? ENIGMES[m.enigme] : null;
  const aM = useMemo(() => marque(r.M, r.A, r.B, 0.95), [r]);
  const aO = useMemo(() => marque([0, 0], r.A, r.B, 0.8, r.centre > 180), [r]);
  const cacheM = m.masque && (!enigme || enigme.cherche === 'M');
  const cacheO = m.masque && enigme?.cherche === 'O';
  const [ex, ey] = [Math.cos((m.m * Math.PI) / 180), Math.sin((m.m * Math.PI) / 180)];
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Arène de lutte vue de haut, avec deux caméras et leurs angles de vue" controles={{ min: 3, max: 42, polaire: 1.45 }} fov={40}>
      <Exterieur soleil={[-0.5, 0.85, 0.35]} etendueOmbres={11} brume={[38, 130]} />
      <Interactif nom="Arène" position={[0, 0, 0]} hauteurNom={0.7} halo={false} actif={sel === 'arene-lutte'} onSelect={() => actions.voir('arene-lutte')}>
        <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} material={une('sable', () => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 3, 3), color: '#f3dcab', roughness: 0.98 }))} receiveShadow>
          <circleGeometry args={[RAYON, 72]} />
        </mesh>
        <Sacs />
      </Interactif>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[RAYON - 0.05, RAYON + 0.01, 96]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <Gradins />
      <Batterie />
      <Aplat pts={[r.M, ...arc]} couleur={ORANGE} opacite={0.26} y={0.026} />
      <Aplat pts={[[0, 0], ...arc]} couleur={BLEU} opacite={0.26} y={0.032} />
      <Ligne pts={arc} couleur="#ffd23a" r={0.07} y={0.07} />
      <Ligne pts={[r.A, r.M, r.B]} couleur={ORANGE} y={0.06} />
      <Ligne pts={[r.A, [0, 0], r.B]} couleur={BLEU} y={0.065} />
      <Ligne pts={aM.pts} couleur={ORANGE} r={0.05} y={0.08} />
      <Ligne pts={aO.pts} couleur={BLEU} r={0.05} y={0.08} />
      <Etiquette position={P(aM.milieu, 0.25)} variante="fg-diagonale">{cacheM ? 'AMB = ?' : `AMB = ${fr(r.inscrit)}°`}</Etiquette>
      <Etiquette position={P(aO.milieu, 0.25)} variante="fg-mesure">{cacheO ? 'AOB = ?' : `${r.centre > 180 ? 'grand angle AOB' : 'AOB'} = ${fr(r.centre)}°`}</Etiquette>
      {enigme?.donne.startsWith('OAB') && <Etiquette position={P([r.A[0] * 0.72 + 0.4, r.A[1] * 0.72 + 0.35], 0.2)} variante="fg-aire">OAB = 35°</Etiquette>}
      {[['A', r.A, '#1f8a4d', 'fg-aire'], ['B', r.B, '#c8281e', 'fg-aire']].map(([n, p, c]) => (
        <Interactif key={n} nom={`Fanion ${n}`} position={P(p)} hauteurNom={2.3} halo={false} actif={sel === 'fanions-arc'} onSelect={() => actions.voir('fanions-arc')}>
          <Fanion couleur={c} />
          <Etiquette position={[0, 0.5, 0.35]} variante="fg-aire">{n}</Etiquette>
        </Interactif>
      ))}
      <Interactif nom="Caméra du centre" position={[0, 0, 0]} hauteurNom={2} halo={false} actif={sel === 'camera-centre'} onSelect={() => actions.voir('camera-centre')}>
        <group rotation={[0, r.haut ? -Math.PI / 2 : Math.PI / 2, 0]}>
          <Camera haut={1.35} couleur={BLEU} />
        </group>
        <Etiquette position={[0.45, 0.3, 0.3]} variante="fg-mesure">O</Etiquette>
      </Interactif>
      <Interactif nom="Caméra du bord" position={P(r.M)} hauteurNom={2} halo={false} actif={sel === 'camera-bord'} onSelect={() => actions.voir('camera-bord')}>
        <Glisser plan={plan} onGlisse={(p) => actions.tourner((Math.atan2(-p.z, p.x) * 180) / Math.PI)} onTouche={() => actions.voir('camera-bord')}>
          <group rotation={[0, aM.direction, 0]}>
            <Camera couleur={ORANGE} />
          </group>
          <mesh position={[0, 0.7, 0]} visible={false}>
            <cylinderGeometry args={[0.6, 0.6, 1.7, 10]} />
          </mesh>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.44, 0.56, 36]} />
            <meshBasicMaterial color="#ffb21c" toneMapped={false} />
          </mesh>
        </Glisser>
        <Etiquette position={[0.5, 0.3, 0.35]} variante="fg-diagonale">M</Etiquette>
      </Interactif>
      <Habitant qui="homme" allure={1} pose="montrer" position={P([r.M[0] + ex * 0.75 - ey * 0.35, r.M[1] + ey * 0.75 + ex * 0.35])} rotation={[0, aM.direction, 0]} />
      <Neem position={[-11, 0, -9]} graine={4} scale={1.4} />
      <Neem position={[11.5, 0, -8]} graine={7} scale={1.5} />
    </SceneSVT>
  );
}

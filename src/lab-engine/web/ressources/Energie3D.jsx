'use client';
// Énergie d'un village pendant 24 heures : panneaux, éoliennes, batterie et groupe électrogène ; le jour et la nuit passent.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { BESOINS, EOLIENNES_MAX, PANNEAUX_MAX, ventHeure } from '@/lab-engine/models/ressources/modele';
import { TEMPS, Exterieur, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { Bosquets } from '../svt3d/diorama';
import { Maison, fondre } from '../svt3d/village';
import { Panache } from '../cadre/pieces';
import { Moniteur, dessinerGraphe } from '../paillasse/appareils';

const bx = (l, h, p) => new THREE.BoxGeometry(l, h, p);
const cy = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const mat = (() => { let m; return () => (m ??= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.08 })); })();
let gPanneau = null;
const panneau = () => (gPanneau ??= fondre([
  [bx(1.0, 0.04, 1.62), '#c7d0d8', [0, 0.86, 0], [0.42, 0, 0]],
  [bx(0.94, 0.045, 1.56), '#122a55', [0, 0.863, 0], [0.42, 0, 0]],
  ...[-0.31, -0.155, 0, 0.155, 0.31].map((x) => [bx(0.012, 0.05, 1.56), '#7f9fd0', [x, 0.866, 0], [0.42, 0, 0]]),
  ...[-0.52, -0.26, 0, 0.26, 0.52].map((z) => [bx(0.94, 0.05, 0.012), '#5b7fbb', [0, 0.866 - z * Math.sin(0.42), z * Math.cos(0.42)], [0.42, 0, 0]]),
  ...[[-0.4, 0.62], [0.4, 0.62], [-0.4, -0.62], [0.4, -0.62]].map(([x, z]) => [cy(0.025, 0.025, z > 0 ? 0.6 : 1.1), '#8a9199', [x, z > 0 ? 0.3 : 0.55, z * 0.9]]),
]));
const PLACES = Array.from({ length: PANNEAUX_MAX }, (_, i) => [2.6 + (i % 6) * 1.12, 2.9 - Math.floor(i / 6) * 2.05]);
let gPales = null;
const pales = () => (gPales ??= (() => {
  const s = new THREE.Shape([[-0.05, 0.12], [0.06, 0.12], [0.16, 0.7], [0.05, 2.35], [-0.02, 2.35], [-0.05, 0.7]].map(([x, y]) => new THREE.Vector2(x, y)));
  return fondre([0, 1, 2].map((i) => [new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: false }), '#fbfcfd', [0, 0, 0], [0.12, 0, -i * 2.0944]]).concat([[new THREE.SphereGeometry(0.17, 20, 14), '#e6ebef', [0, 0, 0.03]]]));
})());
function Eolienne({ v, ...props }) {
  const ref = useRef();
  const a = useRef(0.4);
  const { anime } = useAmbiance();
  useFrame((_, dt) => { if (anime) a.current -= Math.min(dt, 0.05) * v * 7; ref.current.rotation.z = a.current; });
  return (
    <group {...props}>
      <mesh position={[0, 3, 0]} castShadow><cylinderGeometry args={[0.1, 0.2, 6, 28]} /><meshStandardMaterial color="#f1f4f6" roughness={0.4} /></mesh>
      <mesh position={[0, 6.05, -0.05]} castShadow><boxGeometry args={[0.32, 0.34, 0.85]} /><meshStandardMaterial color="#e6ebef" roughness={0.4} /></mesh>
      <group ref={ref} position={[0, 6.05, 0.46]}><mesh geometry={pales()} material={mat()} castShadow /></group>
    </group>
  );
}
const MATS = [[-6.6, -4.6], [-0.4, -6.2], [5.4, -5.2]];
let gGroupe = null;
const groupe = () => (gGroupe ??= fondre([[bx(1.5, 0.8, 0.8), '#d7a320', [0, 0.55, 0]], [bx(1.54, 0.08, 0.84), '#2a2d31', [0, 0.12, 0]], [bx(0.42, 0.44, 0.02), '#23272d', [0.36, 0.58, 0.41]], [bx(0.3, 0.14, 0.03), '#9ad0a5', [-0.34, 0.68, 0.41]], [cy(0.05, 0.05, 0.55), '#4c5157', [0.55, 1.18, -0.2]], ...[0, 1, 2, 3].map((i) => [bx(0.34, 0.025, 0.03), '#6e747b', [0.36, 0.44 + i * 0.09, 0.425]]), [cy(0.27, 0.27, 0.75), '#b8392b', [1.35, 0.38, 0.1]], [cy(0.28, 0.28, 0.03), '#8f2a20', [1.35, 0.5, 0.1]]]));
let gLampe = null;
const lampe = () => (gLampe ??= fondre([[cy(0.04, 0.06, 2.8), '#7d848b', [0, 1.4, 0]], [bx(0.5, 0.05, 0.06), '#7d848b', [0.22, 2.78, 0]]]));
const ARBRES = [[-7.5, -1.6, 3.6, 'baobab'], [7.6, -2.6, 3, 'acacia'], [-2.5, -4.4, 2.8, 'palmier'], [9.6, 1.6, 2.6, 'acacia'], [-9, 2.4, 2.8, 'palmier']].map(([x, z, e, type], i) => ({ type, x, y: 0, z, e, a: i, avant: 1, apres: 1 }));
const MAISONS = [[-5.2, -1.7, 0.25], [-1.4, -2.2, 0], [2.3, -2.6, -0.15]];

function Bilan({ m, r }) {
  const j = r.jour;
  const s = (f) => j.heures.map((h, i) => [i + 0.5, f(h)]);
  const dessiner = (g, l, h) => {
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: 24, pas: 6 }, axeY: { min: 0, max: 8, pas: 2 }, titreX: 'heure', titreY: 'kWh par heure', series: [{ points: BESOINS.map((y, i) => [i + 0.5, y]), couleur: '#ffffff', l: 6 }, { points: s((x) => Math.min(8, x.solaire)), couleur: '#ffd23c', l: 6 }, { points: s((x) => Math.min(8, x.eolien)), couleur: '#58c4ff', l: 6 }, { points: s((x) => x.groupe), couleur: '#ff7a4a', l: 5 }, { points: [[m.heure + 0.5, 0], [m.heure + 0.5, 8]], couleur: '#7ee0a4', l: 3 }] });
    g.font = `800 ${h * 0.055}px system-ui, sans-serif`;
    g.textAlign = 'left';
    [['besoin', '#ffffff'], ['soleil', '#ffd23c'], ['vent', '#58c4ff'], ['groupe', '#ff7a4a']].forEach(([t, c], i) => { g.fillStyle = c; g.fillText(t, l * (0.38 + i * 0.15), h * 0.05); });
  };
  return <Moniteur dessiner={dessiner} cle={`${m.lieu}${m.panneaux}${m.eoliennes}${m.batterie}${m.groupe}${m.heure}`} l={4.6} h={2.6} pied={0.7} />;
}
const SOLEILS = {};
/** Direction du soleil selon l'heure (une par heure, gardée en mémoire). */
const soleilA = (h) => (SOLEILS[h] ??= (() => { const a = ((h + 0.5 - 7) / 12) * Math.PI; return [Math.cos(a) * 0.9, Math.max(0.22, Math.sin(a)), 0.45]; })());
const LUNE = [-0.4, 0.7, 0.5];
export function Energie3D({ m, r, actions, sel }) {
  const nuit = m.heure < 7 || m.heure >= 19;
  const h = r.jour.heures[m.heure];
  const eclaire = nuit && h.manque <= 1e-6;
  const q = (id) => ({ onSelect: () => actions.auMateriel(id), actif: sel === id });
  return (
    <group>
      <Exterieur key={m.lieu} sol={m.lieu === 'cote' ? 'sable' : 'laterite'} nuit={nuit} soleil={nuit ? LUNE : soleilA(m.heure)} etendueOmbres={11} />
      <Interactif nom="Village" {...q('village-besoins')} rayon={4.6} hauteurNom={3.2} halo={false}>
        {MAISONS.map(([x, z, a], i) => <Maison key={i} n={i} nuit={eclaire} position={[x, 0, z]} rotation={[0, a, 0]} />)}
        {[[-3.3, 0.4], [0.7, 0]].map(([x, z]) => (
          <group key={x} position={[x, 0, z]}>
            <mesh geometry={lampe()} material={mat()} castShadow />
            <mesh position={[0.42, 2.74, 0]}><boxGeometry args={[0.24, 0.05, 0.12]} /><meshBasicMaterial color={eclaire ? '#fff2c4' : '#6b6f73'} toneMapped={false} /></mesh>
            <pointLight position={[0.42, 2.6, 0]} color="#ffdc9a" intensity={eclaire ? 14 : 0} distance={7} decay={1.7} />
          </group>
        ))}
      </Interactif>
      <Interactif nom="Panneaux solaires" {...q('panneaux-solaires')} halo={false} hauteurNom={2.2}>
        {PLACES.slice(0, m.panneaux).map(([x, z], i) => <mesh key={i} geometry={panneau()} material={mat()} position={[x, 0, z]} castShadow receiveShadow />)}
      </Interactif>
      <Interactif nom="Éoliennes" {...q('eoliennes-village')} halo={false} hauteurNom={6.8}>
        {MATS.slice(0, EOLIENNES_MAX).map(([x, z], i) => (i < m.eoliennes ? <Eolienne key={i} position={[x, 0, z]} v={ventHeure(m.heure, m.lieu)} /> : null))}
      </Interactif>
      <Interactif nom="Batterie" {...q('batterie-village')} position={[-1.0, 0, 2.3]} rayon={0.9} hauteurNom={1.6}>
        {m.batterie > 0 && (
          <group>
            <mesh position={[0, 0.55, 0]} castShadow receiveShadow><boxGeometry args={[1.1, 1.1, 0.7]} /><meshStandardMaterial color="#e9edf1" roughness={0.45} /></mesh>
            <mesh position={[0, 0.55, 0.355]}><planeGeometry args={[0.8, 0.8]} /><meshStandardMaterial color="#1c2430" /></mesh>
            <mesh position={[0, 0.17 + 0.38 * (h.batterie / m.batterie), 0.36]}><planeGeometry args={[0.72, Math.max(0.01, 0.76 * (h.batterie / m.batterie))]} /><meshBasicMaterial color="#38c172" toneMapped={false} /></mesh>
          </group>
        )}
      </Interactif>
      <Interactif nom="Groupe électrogène" {...q('groupe-electrogene')} position={[-5.4, 0, 2.6]} rayon={1.2} hauteurNom={1.9}>
        <mesh geometry={groupe()} material={mat()} castShadow receiveShadow />
        {h.groupe > 0 && <group position={[0.55, 1.4, -0.2]}><Panache long={1.6} haut={2.4} gros={1.5} depart={0} teintes={['#5d5a58', '#43403f']} /></group>}
      </Interactif>
      <Interactif nom="Tableau de bord" {...q('compteur-energie')} position={[-2.9, 0, 4.4]} rotation={[0, 0.06, 0]} halo={false} hauteurNom={3.6}>
        <group scale={0.62}><Bilan m={m} r={r} /></group>
      </Interactif>
      <Bosquets arbres={ARBRES} />
    </group>
  );
}
export const heureTexte = (h) => `${h} h`;
export const kwh = (x) => `${fr(x, 1)} kWh`;

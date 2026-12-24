'use client';
// Poste « lames » : présentoir dehors, sur la côte ou à l'intérieur du pays, avec balance, aimant et abrasif.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { DUREES, METAUX, corrosion, lames, masseLame, vraie } from '@/lab-engine/models/metaux/modele';
import { fr } from '@/lab-engine/core/atelier';
import { CIEL_MER, NIVEAU_MER, Phare, Rivage } from '../commun/cote';
import { matBois } from '../commun/marche';
import { Ecriteau } from '../paillasse/appareils';
import { BalanceElectronique, PLATEAU } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Exterieur, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { rocher } from '../svt3d/geometrie';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Pirogue } from '../svt3d/vehicules';
import { Maison } from '../svt3d/village';
import { Abrasif, AimantDroit, PENTE, Presentoir } from './Appareils';
import { LameMetal } from './Matieres';
import { prises } from './noms';

/** La table est à 80 cm du sol ; dans la scène, 1 unité vaut 33 cm, et 10 cm sur la table. */
export const K = 0.33;
export const H_TABLE = 2.4;
const ZR = -0.75;
const PAS = 1.14;
const BAL = [1.72, 0, 1.38];
const KB = 0.64;
const REPOS_A = [-2.05, 0.11, 1.35];
const REPOS_G = [-1.12, 0.03, 1.45];
const placeX = (i, n) => (i - (n - 1) / 2) * PAS;
const surRack = (x, d = 1.255, e = 0.19) => [x, 0.06 + d * Math.cos(PENTE) + e * Math.sin(PENTE), ZR - d * Math.sin(PENTE) + e * Math.cos(PENTE)];

/** Une lame : sur le présentoir, ou posée sur la balance quand on la pèse. */
function Lame({ id, m, x, choisie, actions }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const k = useRef(m.pesee === id ? 1 : 0);
  const etat = useMemo(() => corrosion(vraie(id), m.climat, id === 'X' ? 0 : DUREES[m.duree][0]), [id, m.climat, m.duree]);
  const [a, b] = useMemo(() => [new THREE.Vector3(...surRack(x)), new THREE.Vector3(BAL[0], (PLATEAU + 0.03) * KB, BAL[2] - 0.12 * KB)], [x]);
  useFrame((_, dt) => {
    const but = m.pesee === id ? 1 : 0;
    if (k.current !== but) {
      k.current = anime ? THREE.MathUtils.clamp(k.current + Math.sign(but - k.current) * Math.min(dt, 0.08) * 1.1, 0, 1) : but;
      invalidate();
    }
    const u = THREE.MathUtils.smoothstep(k.current, 0, 1);
    ref.current.position.lerpVectors(a, b, u);
    ref.current.position.y += Math.sin(Math.PI * u) * 1.1;
    ref.current.rotation.set(-PENTE - (Math.PI / 2 - PENTE) * u, 0, (u * Math.PI) / 2);
  });
  const nom = id === 'X' ? 'Lame X' : METAUX[id].nom;
  return (
    <group ref={ref}>
      <Interactif nom={nom} halo={false} rayon={0.6} hauteurNom={0.2} actif={choisie} onSelect={() => actions.lame(id)}>
        <LameMetal metal={vraie(id)} etat={etat} peinte={id === 'X'} gratte={(m.essais[id] ?? []).includes('gratter')} />
        {choisie && (
          <mesh position={[0, 0, -0.012]}>
            <boxGeometry args={[1.07, 2.07, 0.01]} />
            <meshBasicMaterial color="#ffb000" toneMapped={false} />
          </mesh>
        )}
      </Interactif>
    </group>
  );
}
function Cote() {
  const ilot = useMemo(() => rocher(1, 5), []);
  return (
    <>
      <Exterieur soleil={[0.5, 0.62, 0.62]} etendueOmbres={4.5} cible={[0, 1.6, 0]} solVisible={false} horizon={false} ciel={CIEL_MER} brume={[60, 240]} />
      <group rotation={[0, Math.PI / 2, 0]}>
        <Rivage bord={9} />
      </group>
      <mesh geometry={ilot} position={[9, NIVEAU_MER - 0.5, -62]} scale={[9, 2.6, 6]}><meshStandardMaterial color="#6f6457" roughness={0.95} /></mesh>
      <Phare h={15} position={[9, 0.7, -62]} />
      <group position={[-3, NIVEAU_MER + 0.1, -44]} rotation={[0, 0.35, 0]} scale={1.1}><Pirogue /></group>
    </>
  );
}
const zoneHerbes = (r) => [(r() - 0.5) * 34, -4 - r() * 15];
function Interieur() {
  return (
    <>
      <Exterieur soleil={[0.5, 0.7, 0.55]} etendueOmbres={5} cible={[0, 1.6, 0]} sol="laterite" />
      <group position={[-9, 0, -20]} scale={3.2}><Baobab /></group>
      <group position={[10.5, 0, -17]} scale={2.6} rotation={[0, -0.5, 0]}><Maison n={1} /></group>
      <group position={[17, 0, -22]} scale={2.8}><Neem /></group>
      <Herbes zone={zoneHerbes} nombre={500} hauteur={[0.3, 0.8]} />
    </>
  );
}
export function PosteLames({ m, r, actions, sel }) {
  const { g, actif } = useGeste(m, 1.7);
  const I = prises(actions, sel);
  const l = lames(m);
  const n = l.length;
  const aimant = useRef();
  const abrasif = useRef();
  const i = Math.max(0, l.indexOf(m.lame));
  const colle = r.lame.essais.includes('aimant') && METAUX[vraie(m.lame)].aimant && m.pesee !== m.lame;
  const surBalance = m.pesee === m.lame;
  useFrame(() => {
    const { nom, u } = g.current;
    // L'aimant va toucher la lame ; il ne reste collé que sur le fer.
    const but = surBalance ? [BAL[0], 0.95, BAL[2] - 0.1] : surRack(placeX(i, n), 1.2, 0.5);
    const k = nom === 'aimant' && u < 1 ? (colle ? THREE.MathUtils.smoothstep(u, 0, 0.5) : plateau(u, 0.4, 0.65)) : colle ? 1 : 0;
    aimant.current.position.set(REPOS_A[0] + (but[0] - REPOS_A[0]) * k, REPOS_A[1] + (but[1] - REPOS_A[1]) * k + Math.sin(Math.PI * k) * 0.4, REPOS_A[2] + (but[2] - REPOS_A[2]) * k);
    aimant.current.rotation.set(surBalance ? (k * Math.PI) / 2 : -PENTE * k, 0.5 * (1 - k) + Math.PI * k, 0);
    // Le bloc abrasif frotte en diagonale.
    const f = nom === 'gratter' && u < 1 ? plateau(u, 0.25, 0.8) : 0;
    const v = Math.sin(u * 26) * 0.24;
    const s = surBalance ? [BAL[0] + v, 0.42, BAL[2] - 0.1 - v] : surRack(placeX(i, n) + v, 1.25 + v * 1.1, 0.25);
    abrasif.current.position.set(REPOS_G[0] + (s[0] - REPOS_G[0]) * f, REPOS_G[1] + (s[1] - REPOS_G[1]) * f, REPOS_G[2] + (s[2] - REPOS_G[2]) * f);
    abrasif.current.rotation.set((surBalance ? 0 : Math.PI / 2 - PENTE) * f, 0.2 + 0.4 * f, 0);
  });
  const L = n * PAS + 0.3;
  return (
    <>
      {m.climat === 'mer' ? <Cote /> : <Interieur />}
      <group position={[0, H_TABLE, 0]} scale={K}>
        <mesh position={[0, -0.14, 0.2]} material={matBois('clair')} castShadow receiveShadow><boxGeometry args={[7.6, 0.28, 4.8]} /></mesh>
        {[[-3.5, -1.9], [3.5, -1.9], [-3.5, 2.3], [3.5, 2.3]].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, -3.75, z]} material={matBois('clair')} castShadow><boxGeometry args={[0.34, 7, 0.34]} /></mesh>
        ))}
        <Interactif {...I('presentoir-air', { rayon: 0.6, hauteurNom: 2.9 })}>
          <group position={[0, 0.06, ZR]} rotation={[-PENTE, 0, 0]}>
            <Presentoir xs={l.map((_, j) => placeX(j, n))} l={L} />
          </group>
        </Interactif>
        {l.map((id, j) => <Lame key={id} id={id} m={m} x={placeX(j, n)} choisie={m.lame === id} actions={actions} />)}
        <Interactif {...I('lames-metaux', { rayon: 0.4, hauteurNom: 0.6, position: [placeX(0, n), 0, 0.05] })}>
          {l.map((id, j) => <Ecriteau key={id} texte={id === 'X' ? 'X' : METAUX[id].symbole} fond={m.lame === id ? '#ffcf3a' : '#fdfbf4'} l={0.62} h={0.34} position={[j * PAS, 0, 0]} />)}
        </Interactif>
        <Interactif {...I('balance-metaux', { position: BAL, rayon: 0.9, hauteurNom: 1.2 })}>
          <group scale={KB}><BalanceElectronique texte={m.pesee && !(actif === 'peser') ? fr(masseLame(m.pesee), 0) : m.pesee ? '- -' : '0'} /></group>
        </Interactif>
        <group ref={aimant} position={REPOS_A}>
          <Interactif {...I('aimant-metaux', { rayon: 0.4, hauteurNom: 0.4 })}><AimantDroit /></Interactif>
        </group>
        <group ref={abrasif} position={REPOS_G}><Abrasif /></group>
        <Ecriteau texte={DUREES[m.duree][1]} sous={m.duree ? 'à l’air libre' : ''} l={1.25} h={0.42} position={[0.1, 0, 1.45]} />
      </group>
    </>
  );
}

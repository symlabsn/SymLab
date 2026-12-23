'use client';
// Lignes du temps : une roue à six places où l'élève range les maquettes du cycle ; la roue tourne
// quand le cycle est complet. Puis les trois cycles à la même échelle de temps.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CYCLES, ESPECES, MELANGE, PHASES, cycleComplet, dureeCycle } from '@/lab-engine/models/reproduction/modele';
import { peindre } from '../respiration/flux3d';
import { Etiquette, Interactif, Laboratoire, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { Criquet } from '../svt3d/especes';
import { mergeSimple, tube } from '../svt3d/faune';
import { Poule } from '../svt3d/savane';
import { bois, repeter, sol } from '../svt3d/textures';
import { COULEUR, NOM, dureeTexte } from './affichage';
import { Bovin, Jeune } from './betes';
import { geoSperme, membrane } from './gametes3d';
import { Doux } from './outils3d';

const RAYON = 1.42;
const angle = (i) => -Math.PI / 2 - (i / 6) * Math.PI * 2;
/** Place n° i sur la roue : la première au fond à gauche, puis dans le sens des aiguilles. */
const surRoue = (i) => [Math.cos(angle(i) + Math.PI * 1.17) * RAYON, 0.2, Math.sin(angle(i) + Math.PI * 1.17) * RAYON * -1];
const surPlateau = (k) => [-2.2 + k * 0.86, 0.06, 2.42];

export const cadrageFrise = (echelle) => (aspect) => {
  const etroit = aspect < 0.95;
  const d = (echelle ? 6.1 : 6.7) * (etroit ? (echelle ? 1.12 : 0.95) / aspect : Math.max(1, 1.1 / aspect));
  const cible = [etroit ? 0 : 0.05, echelle ? 0.3 - d * 0.04 : 0.1, echelle ? 0 : etroit ? 1.7 : 1.35];
  return { position: [cible[0], cible[1] + d * (echelle ? 0.36 : 0.62), cible[2] + d * (echelle ? 0.93 : 0.8)], cible };
};
export const LIMITES_FRISE = { min: 1.4, max: 14, polaire: 1.45 };

// ——— Maquettes ————————————————————————————————————————————————————————————————————————————————————
/** Œuf (longueur 2a), gros bout vers +x ; `coupe` : garder une partie de la coquille. */
function geoOeufMini(a, coupe = null) {
  const g = new THREE.SphereGeometry(1, 48, 32);
  g.rotateZ(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const e = a * 0.755 * (1 + 0.12 * p.getX(i));
    p.setXYZ(i, p.getX(i) * a, p.getY(i) * e, p.getZ(i) * e);
  }
  if (coupe) {
    const t = [];
    const { array } = g.index;
    for (let i = 0; i < array.length; i += 3) {
      const m = [0, 1, 2].map((q) => ['getX', 'getY', 'getZ'].map((f) => p[f](array[i + q]) / a)).reduce((x, y) => x.map((v, q) => v + y[q] / 3), [0, 0, 0]);
      if (coupe(m)) t.push(array[i], array[i + 1], array[i + 2]);
    }
    g.setIndex(t);
  }
  g.computeVertexNormals();
  return peindre(g, (x, y, z) => new THREE.Color('#dba874').lerp(new THREE.Color('#b57c48'), fbm3((x / a) * 9, (y / a) * 9, (z / a) * 9)));
}
const Coquille = ({ a = 0.24, coupe = null, ...props }) => {
  const g = useMemo(() => geoOeufMini(a, coupe), [a, coupe]);
  return (
    <mesh geometry={g} castShadow receiveShadow {...props}>
      <meshStandardMaterial vertexColors roughness={0.65} side={THREE.DoubleSide} />
    </mesh>
  );
};
let nidPartage = null;
function geoNid() {
  if (nidPartage) return nidPartage;
  const r = alea(3);
  const gs = [];
  for (let i = 0; i < 90; i++) {
    const a = r() * 6.28;
    const R = 0.24 + r() * 0.12;
    const da = 0.5 + r() * 0.7;
    const y = 0.02 + r() * 0.09 * (R / 0.3);
    const pts = [0, 0.5, 1].map((t) => [Math.cos(a + da * t) * R, y + (r() - 0.4) * 0.04, Math.sin(a + da * t) * R]);
    const c = new THREE.Color(['#d9bd78', '#c4a159', '#e6d093'][i % 3]);
    gs.push(peindre(tube(pts, 0.006, 0.004, 4, 8), () => c));
  }
  nidPartage = mergeSimple(gs);
  return nidPartage;
}
const Nid = () => (
  <mesh geometry={geoNid()} castShadow receiveShadow>
    <meshStandardMaterial vertexColors roughness={0.9} />
  </mesh>
);
/** Ovule et spermatozoïdes, dans une bulle claire. */
function Rencontre({ espece }) {
  const m = useMemo(() => ({ bulle: membrane('#ffb9c4', { force: 0.55, fond: 0.05 }), ovule: new THREE.MeshPhysicalMaterial({ color: { poule: '#f0a321', vache: '#f0b691', criquet: '#ecc766' }[espece], roughness: 0.25, clearcoat: 1 }), sperme: new THREE.MeshPhysicalMaterial({ color: '#f3f6ff', emissive: '#7a97dc', emissiveIntensity: 0.4 }) }), [espece]);
  const ref = useRef();
  useFrame(() => {
    if (ref.current) ref.current.rotation.z = Math.sin(TEMPS.value * 0.7) * 0.12;
  });
  return (
    <group position={[0, 0.36, 0]}>
      <mesh material={m.ovule} scale={espece === 'criquet' ? [0.23, 0.085, 0.085] : 0.17} rotation={[0, 0, 0.1]} castShadow>
        <sphereGeometry args={[1, 40, 28]} />
      </mesh>
      <group ref={ref}>
        {[2.6, 3.3, 3.9, 2.0].map((a, i) => (
          <mesh key={a} geometry={geoSperme(espece)} material={m.sperme} position={[Math.cos(a) * 0.245, Math.sin(a) * (espece === 'criquet' ? 0.13 : 0.22), 0.06 - i * 0.03]} rotation={[0, 0, a + Math.PI]} scale={0.22} />
        ))}
      </group>
      <mesh material={m.bulle} renderOrder={6}>
        <sphereGeometry args={[0.34, 44, 30]} />
      </mesh>
      <mesh position={[0, -0.345, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 0.05, 30]} />
        <meshStandardMaterial color="#d6dde6" metalness={0.5} roughness={0.35} />
      </mesh>
    </group>
  );
}
/** Coupe d'utérus : poche rose autour du petit. */
function Poche({ nom, k, centre }) {
  const m = useMemo(() => membrane('#ef8f98', { force: 0.62, fond: 0.07 }), []);
  return (
    <group position={[0, 0.35, 0]}>
      <Jeune nom={nom} scale={k} position={centre} />
      <mesh material={m} scale={[0.37, 0.31, 0.27]} renderOrder={6}>
        <sphereGeometry args={[1, 44, 30]} />
      </mesh>
      <mesh position={[0, -0.32, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 0.05, 30]} />
        <meshStandardMaterial color="#d6dde6" metalness={0.5} roughness={0.35} />
      </mesh>
    </group>
  );
}
/** Carré de sable avec sa ponte, vu en coupe. */
function PonteCriquet() {
  const t = useMemo(() => repeter(sol('sable'), 0.5), []);
  const g = useMemo(() => {
    const gs = [];
    for (let i = 0; i < 26; i++) {
      const o = new THREE.SphereGeometry(1, 10, 8);
      o.scale(0.007, 0.026, 0.007);
      o.rotateZ(0.4 * Math.cos(i * 2.4));
      o.translate(-0.13 + Math.cos(i * 2.4) * 0.022, 0.06 + (i / 26) * 0.13, 0.17 + Math.abs(Math.sin(i * 2.4)) * 0.016);
      gs.push(o);
    }
    return mergeSimple(gs);
  }, []);
  return (
    <>
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.66, 0.36, 0.34]} />
        <meshStandardMaterial {...t} color="#d9b98a" roughness={0.95} />
      </mesh>
      <mesh geometry={g} castShadow>
        <meshPhysicalMaterial color="#efbb45" roughness={0.35} clearcoat={0.4} />
      </mesh>
      <Criquet nom="criquet-ponte" position={[-0.02, 0.36, 0.165]} scale={4.4} />
    </>
  );
}
const fendue = (m) => m[0] < 0.1 + 0.08 * Math.sin(Math.atan2(m[2], m[1]) * 7);
const chapeau = (m) => m[0] > 0.14 + 0.08 * Math.sin(Math.atan2(m[2], m[1]) * 7);
const ouverte = (m) => m[2] < 0.25 || Math.hypot(m[0], m[1] * 1.3) > 0.72;
/** Maquette de la carte `id` : tient dans un disque de rayon 0,42 environ. */
function Maquette({ espece, id }) {
  if (id === 'fecondation') return <Rencontre espece={espece} />;
  if (espece === 'poule') {
    if (id === 'ponte')
      return (
        <>
          <Nid />
          <Coquille a={0.2} position={[0, 0.17, 0]} rotation={[0, 0.5, 0.1]} />
        </>
      );
    if (id === 'embryon')
      return (
        <group position={[0, 0.26, 0]}>
          <Coquille a={0.34} coupe={ouverte} />
          <mesh position={[-0.06, -0.06, -0.02]} castShadow>
            <sphereGeometry args={[0.18, 36, 24]} />
            <meshPhysicalMaterial color="#f0a01f" roughness={0.2} clearcoat={1} />
          </mesh>
          <Jeune nom="embryon-poulet" scale={8.6} position={[0, 0.03, 0.16]} />
        </group>
      );
    if (id === 'eclosion')
      return (
        <>
          <Jeune nom="poussin" scale={5.4} position={[0.08, 0, 0]} rotation={[0, -0.4, 0]} vif={1.6} />
          <Coquille a={0.17} coupe={fendue} position={[-0.24, 0.12, 0.12]} rotation={[0.3, 0.7, 0.5]} />
          <Coquille a={0.17} coupe={chapeau} position={[0.02, 0.12, 0.3]} rotation={[0.2, 2.4, -0.4]} />
        </>
      );
    if (id === 'jeune') return <Poule scale={1.15} rotation={[0, -0.35, 0]} />;
    return (
      <>
        <Poule scale={1.25} position={[-0.17, 0, 0.12]} rotation={[0, 0.3, 0]} />
        <Poule nom="coq" scale={1.5} position={[0.2, 0, -0.1]} rotation={[0, Math.PI - 0.5, 0]} />
      </>
    );
  }
  if (espece === 'vache') {
    if (id === 'embryon') return <Poche nom="embryon" k={34} centre={[0, 0.0, 0]} />;
    if (id === 'foetus') return <Poche nom="foetus-veau" k={0.86} centre={[-0.04, -0.05, 0]} />;
    if (id === 'naissance') return <Jeune nom="veau" scale={0.62} rotation={[0, -0.35, 0]} vif={1.4} />;
    if (id === 'tetee') return <Jeune nom="veau" scale={0.86} rotation={[0, -0.35, 0]} vif={1.2} />;
    return (
      <>
        <Bovin sexe="femelle" scale={0.36} position={[-0.1, 0, 0.2]} rotation={[0, 0.25, 0]} />
        <Bovin sexe="male" scale={0.38} position={[0.12, 0, -0.16]} rotation={[0, Math.PI - 0.35, 0]} phase={2} />
      </>
    );
  }
  if (id === 'ponte') return <PonteCriquet />;
  const brin = (
    <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.36, 0.4, 0.1, 40]} />
      <meshStandardMaterial color="#c9a878" roughness={0.95} />
    </mesh>
  );
  if (id === 'larve')
    return (
      <>
        {brin}
        {[[-0.16, 0.05, 0.4], [0.12, 0.14, -0.6], [0.06, -0.16, 2.2]].map(([x, z, a]) => (
          <Criquet key={a} nom="criquet-larve1" scale={4} position={[x, 0.1, z]} rotation={[0, a, 0]} />
        ))}
      </>
    );
  if (id === 'mue')
    return (
      <>
        {brin}
        <Criquet nom="criquet-larve5" scale={8.5} position={[0, 0.1, 0.02]} rotation={[0, -0.35, 0]} />
      </>
    );
  if (id === 'imago')
    return (
      <>
        {brin}
        <Criquet scale={10.5} position={[0.02, 0.1, 0]} rotation={[0, -0.35, 0]} />
      </>
    );
  return (
    <>
      {brin}
      <Criquet nom="criquet-femelle" scale={9.5} position={[-0.02, 0.1, 0.14]} rotation={[0, 0.2, 0]} />
      <Criquet scale={8} position={[0.04, 0.1, -0.13]} rotation={[0, Math.PI - 0.3, 0]} />
    </>
  );
}

function Roue({ r, actions, etroit }) {
  const e = r.espece;
  const cartes = CYCLES[e];
  const place = r.ordre[e];
  const complet = cycleComplet(r, e);
  const tourne = useRef();
  const { anime } = useAmbiance();
  const tex = useMemo(() => repeter(bois('clair'), 3, 3), []);
  const fleches = useMemo(() => {
    const gs = [];
    for (let i = 0; i < 6; i++) {
      const [a, b] = [i + 0.33, i + 0.67].map((x) => surRoue(x));
      const m = surRoue(i + 0.5);
      const g = tube([a, m, b].map(([x, , z]) => [x, 0.215, z]), 0.03, 0.03, 8, 16);
      const pointe = new THREE.ConeGeometry(0.075, 0.16, 18);
      pointe.rotateX(Math.PI / 2);
      const d = new THREE.Vector3(b[0] - m[0], 0, b[2] - m[2]).normalize();
      pointe.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d));
      pointe.translate(b[0], 0.215, b[2]);
      gs.push([g, pointe]);
    }
    return gs.map((l) => mergeSimple(l));
  }, []);
  useFrame((_, dt) => {
    const g = tourne.current;
    if (!g) return;
    if (complet && anime) g.rotation.y += Math.min(dt, 0.05) * 0.16;
    else g.rotation.y += (Math.round(g.rotation.y / (Math.PI * 2)) * Math.PI * 2 - g.rotation.y) * 0.1;
  });
  return (
    <>
      <mesh position={[-0.05, 0.03, 2.47]} castShadow receiveShadow>
        <boxGeometry args={[5.3, 0.06, 0.92]} />
        <meshStandardMaterial {...tex} color="#c89a63" roughness={0.6} />
      </mesh>
      <group ref={tourne}>
        <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.94, 2.0, 0.18, 96]} />
          <meshStandardMaterial {...tex} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.188, 0]} receiveShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.02, 64]} />
          <meshStandardMaterial color="#1b4ea0" roughness={0.5} />
        </mesh>
        {cartes.map((c, i) => {
          const p = surRoue(i);
          return (
            <group key={c.id}>
              <mesh position={[p[0], 0.19, p[2]]} receiveShadow>
                <cylinderGeometry args={[0.45, 0.47, 0.03, 48]} />
                <meshStandardMaterial color={i < place ? '#f7f3ea' : i === place ? '#ffd866' : '#cfc1a8'} roughness={0.6} emissive={i === place ? '#8a6a00' : '#000000'} emissiveIntensity={0.25} />
              </mesh>
              {i < place && (
                <mesh geometry={fleches[(i + 5) % 6]} visible={i > 0 || complet} castShadow>
                  <meshStandardMaterial color="#1f7a3d" roughness={0.45} />
                </mesh>
              )}
              {i >= place && (
                <Etiquette position={[p[0], 0.24, p[2]]} variante="cu-tag">
                  {i + 1}
                </Etiquette>
              )}
            </group>
          );
        })}
        {cartes.slice(0, place).map((c, i) => (
          <Doux key={c.id} position={surRoue(i)} taille={1} vitesse={3} arc={0.35}>
            <Maquette espece={e} id={c.id} />
            <Etiquette position={[0, -0.02, 0.52]} variante="cu-tag cu-tag--choisi" visible={!etroit || complet || i === place - 1}>
              {`${i + 1}. ${c.nom}`}
            </Etiquette>
          </Doux>
        ))}
      </group>
      {MELANGE[e].map((i, k) => {
        const c = cartes[i];
        if (i < place) return null;
        return (
          <Interactif key={c.id} position={surPlateau(k)} rayon={0.4} onSelect={() => actions.carte(c.id)}>
            <group scale={0.84}>
              <Maquette espece={e} id={c.id} />
            </group>
            <Etiquette position={[0, 0, 0.5]} variante="cu-tag rp-nom" visible={!etroit}>
              {c.nom}
            </Etiquette>
          </Interactif>
        );
      })}
    </>
  );
}

const LONG = 3.7;
const echelleJours = LONG / 1015;
/** Les trois cycles à la même échelle : longueur proportionnelle à la durée. */
function Bandes({ r }) {
  const curseur = useRef([]);
  const { anime } = useAmbiance();
  useFrame(() => {
    curseur.current.forEach((g, i) => {
      if (!g) return;
      const d = dureeCycle(ESPECES[i]);
      const t = anime ? (TEMPS.value * 60) % d : d;
      g.position.x = -LONG / 2 + t * echelleJours;
    });
  });
  return (
    <group position={[0, 0, 0]}>
      {ESPECES.map((e, i) => {
        const z = [-1.3, 0, 1.3][i];
        let x = -LONG / 2;
        return (
          <group key={e} position={[0, 0, z]} data-bande={e}>
            {['mere', 'oeuf', 'jeune'].map((p) => {
              const l = PHASES[e][p] * echelleJours;
              if (!l) return null;
              const x0 = x;
              x += l;
              return (
                <mesh key={p} position={[x0 + l / 2, 0.07, 0]} castShadow receiveShadow>
                  <boxGeometry args={[Math.max(0.012, l), 0.14, 0.34]} />
                  <meshStandardMaterial color={COULEUR[p]} roughness={0.4} />
                </mesh>
              );
            })}
            <mesh ref={(g) => (curseur.current[i] = g)} position={[0, 0.22, 0]} castShadow>
              <sphereGeometry args={[0.07, 24, 18]} />
              <meshStandardMaterial color="#0a2257" roughness={0.3} />
            </mesh>
            <group position={[-LONG / 2 + 0.12, 0.14, -0.3]} scale={{ poule: 1.25, vache: 0.34, criquet: 8.5 }[e]}>
              {e === 'poule' ? <Poule /> : e === 'vache' ? <Bovin sexe="femelle" /> : <Criquet nom="criquet-femelle" />}
            </group>
            <Etiquette position={[Math.min(LONG / 2 - 0.7, Math.max(-LONG / 2 + 0.9, x)), 0.14, 0.42]} variante={`cu-tag${r.espece === e ? ' cu-tag--choisi' : ''}`}>
              {`${NOM[e]} : ${dureeTexte(dureeCycle(e))}`}
            </Etiquette>
          </group>
        );
      })}
    </group>
  );
}

export default function Frise3D({ r, actions, etroit }) {
  return (
    <>
      <Laboratoire table={[9, 10]} moderne plateau="verre" soleil={[-0.35, 0.9, 0.45]} etendueOmbres={4.2} />
      {r.echelle ? <Bandes r={r} /> : <Roue key={r.espece} r={r} actions={actions} etroit={etroit} />}
    </>
  );
}

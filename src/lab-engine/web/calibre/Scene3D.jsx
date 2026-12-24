'use client';
// Station de conditionnement : cagette de mangues, balance, casier dont chaque colonne est une
// classe, tableau statistique. Les mangues volent de la cagette à la balance, puis au casier.
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { MAX, MIN, masses, rang, tout } from '@/lab-engine/models/calibre/modele';
import { TableauGraphique } from '../commun/TableauGraphique';
import { Cagette, Etal, Mangue, matBois } from '../commun/marche';
import { Etiquette, Exterieur, Interactif, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { enduit, repeter } from '../svt3d/textures';
import { useEcran } from '../svt3d/verrerie';
import { AXE_X, graphe } from './figure';

const AXE = { ...AXE_X, pas: 100 };

const W = 0.4; // largeur d'une classe de 50 g
const CASIER = [-2.35, 0.78, -1.05];
const TABLE = 0.72;
const LOTC = [-1.42, TABLE + 0.02, 0.72];
const BAL = [0.05, TABLE, 0.72];
const TAILLE = 0.72;

/** Position de chaque mangue : cagette, balance ou casier. */
function places(m) {
  const l = masses(m);
  const rangs = {};
  const parLigne = 2 * (m.amplitude / 50);
  return l.map((v, i) => {
    if (i < m.peses && !(i === m.peses - 1 && !tout(m))) {
      const c = rang(v, m.amplitude);
      const q = (rangs[c] = (rangs[c] ?? -1) + 1);
      return [CASIER[0] + c * (m.amplitude / 50) * W + ((q % parLigne) + 0.5) * (W / 2), CASIER[1] + 0.03 + Math.floor(q / parLigne) * 0.137, CASIER[2]];
    }
    if (i === m.peses - 1) return [BAL[0], BAL[1] + 0.13, BAL[2]];
    const k = i - m.peses;
    return [LOTC[0] + ((k % 6) - 2.5) * 0.165, LOTC[1] + 0.02 + Math.floor(k / 18) * 0.12, LOTC[2] + ((Math.floor(k / 6) % 3) - 1) * 0.17];
  });
}
function Mangues({ m }) {
  const { anime } = useAmbiance();
  const refs = useRef([]);
  const buts = useMemo(() => places(m), [m]);
  const l = masses(m);
  useFrame((_, dt) => {
    buts.forEach((b, i) => {
      const o = refs.current[i];
      if (!o) return;
      const d = Math.hypot(o.position.x - b[0], o.position.z - b[2]);
      if (!anime || !o.userData.la) {
        o.position.set(...b);
        o.userData.la = true;
        return;
      }
      if (d < 0.004 && Math.abs(o.position.y - b[1]) < 0.004) return void o.position.set(...b);
      const k = 1 - Math.exp(-Math.min(dt, 0.05) * (3 + (i % 5) * 0.4));
      o.position.x += (b[0] - o.position.x) * k;
      o.position.z += (b[2] - o.position.z) * k;
      o.position.y += (b[1] + Math.min(0.5, d * 0.45) - o.position.y) * k * 1.4;
    });
  });
  return l.map((v, i) => (
    <group key={`${m.lot}${i}`} ref={(o) => (refs.current[i] = o)}>
      <Mangue scale={TAILLE * (0.78 + (0.3 * (v - MIN)) / (MAX - MIN))} rotation={[0, 0.35 * Math.sin(i * 7), 0]} />
    </group>
  ));
}
function Balance({ masse }) {
  const ecran = useEcran(
    (c, l, h) => {
      c.fillStyle = '#0d1f17';
      c.fillRect(0, 0, l, h);
      c.fillStyle = '#7dffa0';
      c.font = '800 118px "Courier New", monospace';
      c.textAlign = 'right';
      c.textBaseline = 'middle';
      c.fillText(masse === null ? '0 g' : `${masse} g`, l - 24, h / 2 + 6);
    },
    `${masse}`,
    { largeur: 420, hauteur: 150 },
  );
  return (
    <>
      <mesh position={[0, 0.055, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.09, 0.4]} />
        <meshPhysicalMaterial color="#e8ecef" roughness={0.4} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, 0.115, -0.03]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.016, 0.3]} />
        <meshStandardMaterial color="#c9ced3" metalness={0.9} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.06, 0.201]}>
        <planeGeometry args={[0.24, 0.078]} />
        <meshBasicMaterial map={ecran} toneMapped={false} />
      </mesh>
    </>
  );
}
function Casier({ m, r }) {
  const n = 6;
  const pas = m.amplitude / 50;
  const haut = 1.32;
  const axe = useEcran(
    (c, l, h) => {
      c.fillStyle = '#fbf3e2';
      c.fillRect(0, 0, l, h);
      const g = 60;
      for (let i = 0; i <= n; i++) {
        const x = g + (i * (l - 2 * g)) / n;
        const borne = i % pas === 0;
        c.fillStyle = '#12233f';
        c.fillRect(x - 3, 0, 6, borne ? 34 : 18);
        c.font = `800 ${borne ? 52 : 34}px system-ui, sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        if (borne) c.fillText(String(MIN + 50 * i), x, 72);
      }
    },
    `${pas}`,
    { largeur: 1200, hauteur: 110 },
  );
  const L = n * W;
  const marge = (60 / 1200) * (L / (1 - 120 / 1200));
  return (
    <group position={[CASIER[0], CASIER[1], CASIER[2]]}>
      <mesh position={[L / 2, haut / 2, -0.17]} material={mat('fond', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#dfe7e2'), 3, 1.6), roughness: 0.9 }))} receiveShadow>
        <boxGeometry args={[L + 0.05, haut, 0.02]} />
      </mesh>
      <mesh position={[L / 2, -0.02, 0]} material={matBois('fonce')} castShadow receiveShadow>
        <boxGeometry args={[L + 0.08, 0.04, 0.38]} />
      </mesh>
      {Array.from({ length: n + 1 }, (_, i) => i).filter((i) => i % pas === 0).map((i) => (
        <mesh key={i} position={[i * W, haut / 2, 0]} material={matBois('clair')} castShadow receiveShadow>
          <boxGeometry args={[0.02, haut, 0.34]} />
        </mesh>
      ))}
      <mesh position={[L / 2, -0.12, 0.2]}>
        <planeGeometry args={[L + 2 * marge, ((L + 2 * marge) * 110) / 1200]} />
        <meshStandardMaterial map={axe} roughness={0.85} />
      </mesh>
      {[0.08, L - 0.08].map((x) => (
        <mesh key={x} position={[x, -CASIER[1] / 2 - 0.02, 0]} material={matBois('fonce')} castShadow>
          <boxGeometry args={[0.08, CASIER[1] - 0.04, 0.3]} />
        </mesh>
      ))}
      {r.effectifs.map((e, i) => (e ? (
        <Etiquette key={i} position={[(i + 0.5) * W * pas, 0.13 + Math.ceil(e / (2 * pas)) * 0.137, 0.12]} variante={m.trouve.modale === i ? 'fg-aire' : 'fg-mesure'}>{e}</Etiquette>
      ) : null))}
    </group>
  );
}
const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const cadrage = (aspect) => {
  const d = Math.max(0.92, 0.94 / aspect);
  const x = aspect < 0.9 ? 0.05 : 0.02;
  return { position: [x, 2.7 * d, 5.9 * d], cible: [x, 1.35, -0.4] };
};
const POSE = { position: [1.3, 2.5, -1.75], rotation: [-0.05, -0.12, 0] };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const g = graphe(m, r);
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Station de conditionnement de mangues" controles={{ min: 1.4, max: 13, polaire: 1.5 }} fov={40}>
      <Exterieur soleil={[-0.45, 0.8, 0.5]} etendueOmbres={5} brume={[20, 80]} solVisible={false} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={mat('dalle', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#b7b3aa'), 8, 6), roughness: 0.9 }))} receiveShadow>
        <planeGeometry args={[40, 30]} />
      </mesh>
      <mesh position={[0, 2.2, -3.2]} material={mat('mur', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#efe6d2'), 8, 2), roughness: 0.95 }))} receiveShadow>
        <boxGeometry args={[18, 4.4, 0.2]} />
      </mesh>
      <mesh position={[0, 0.5, -3.09]} material={mat('plinthe', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#2f8a5a'), 8, 0.6), roughness: 0.8 }))} receiveShadow>
        <planeGeometry args={[18, 1]} />
      </mesh>
      <Interactif nom="Casier des classes" hauteurNom={2.3} position={[0, 0, 0]} halo={false} actif={sel === 'casier-classes'} onSelect={() => actions.voir('casier-classes')}>
        <Casier m={m} r={r} />
      </Interactif>
      <Etal l={2.75} p={0.86} h={TABLE} toit={0} nappe="vert" position={[-0.72, 0, 0.72]} />
      <Interactif nom="Lot de mangues" position={LOTC} hauteurNom={0.5} halo={false} actif={sel === 'lot-mangues'} onSelect={() => actions.voir('lot-mangues')}>
        <Cagette l={1.08} h={0.2} p={0.6} />
      </Interactif>
      <Interactif nom="Balance" position={BAL} hauteurNom={0.5} halo={false} actif={sel === 'balance-tri'} onSelect={() => actions.voir('balance-tri')}>
        <Balance masse={r.derniere} />
      </Interactif>
      {r.derniere !== null && !r.tout && <Etiquette position={[BAL[0] + 0.45, BAL[1] + 0.32, BAL[2]]} variante="fg-aire">{`${r.derniere} g`}</Etiquette>}
      <Mangues m={m} />
      <TableauGraphique
        monde={POSE}
        axeX={AXE}
        l={1.7}
        h={1.45}
        marge={0.4}
        pieds={1.1}
        titreX="masse (g)"
        {...g}
        onTouche={() => actions.voir('tableau-stat')}
        poignee={g.poignee ? { ...g.poignee, onGlisse: (x) => actions.curseur(x), onTouche: () => actions.voir('tableau-stat') } : null}
      >
        {g.poignee && (
          <Etiquette position={[((m.curseur - MIN) / (MAX - MIN) - 0.5) * 1.7 + (m.curseur > 400 ? -0.5 : 0.5), (g.poignee.y / g.axeY.max - 0.5) * 1.45 - 0.16, 0.15]} variante="fg-aire">{`${fr(Math.round(r.auCurseur * 10) / 10)} sous ${fr(m.curseur)} g`}</Etiquette>
        )}
      </TableauGraphique>
      <Habitant qui="homme" allure={2} pose="puiser" position={[1.45, 0, 0.45]} rotation={[0, 2.9, 0]} />
      {[[2.75, 0, -0.4], [2.75, 0.28, -0.4], [2.75, 0.56, -0.4], [2.72, 0, 0.35], [2.74, 0.28, 0.32]].map((p, i) => (
        <group key={i} position={p} rotation={[0, 0.06 * (i % 3), 0]}>
          <Cagette />
          {i > 1 && [0, 1, 2, 3, 4, 5].map((k) => <Mangue key={k} position={[-0.2 + (k % 3) * 0.2, 0.09, -0.1 + Math.floor(k / 3) * 0.19]} rotation={[0, k, 0]} scale={0.8} />)}
        </group>
      ))}
      <Neem position={[-7, 0, -8]} graine={5} />
    </SceneSVT>
  );
}

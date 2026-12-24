'use client';
// Distillation simple : chauffe-ballon, ballon, réfrigérant, éprouvette, courbe de température.
import { useMemo } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { Interactif, Particules } from '../svt3d/Ambiance';
import { revolution } from '../svt3d/geometrie';
import { Cable, useVerre } from '../svt3d/verrerie';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { Ballon, ChauffeBallon, Filet, Refrigerant, vBallon } from '../paillasse/montages';
import { Eprouvette, Statif, ThermometreVerre } from '../paillasse/verres';

const XB = -1.75;
const YB = 0.78;
const PENTE = 0.36;
const L = 2.15;
/** Bras latéral de la tête de colonne : point de départ du réfrigérant. */
const DEP = [XB + 0.42, YB + 1.88, 0];
const FIN = [DEP[0] + Math.cos(PENTE) * L, DEP[1] - Math.sin(PENTE) * L, 0];

function Tete({ T }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.62 });
  const corps = useMemo(() => revolution([[0.1, 0], [0.105, 0.16], [0.075, 0.24], [0.075, 0.86], [0.1, 0.9]], 32), []);
  const bras = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.05, 0.66, 0), new THREE.Vector3(0.24, 0.61, 0), new THREE.Vector3(0.46, 0.53, 0)]), 20, 0.05, 18), []);
  return (
    <group position={[XB, YB + 1.33, 0]}>
      <mesh geometry={corps} material={verre} renderOrder={7} />
      <mesh geometry={bras} material={verre} renderOrder={7} />
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.075, 0.16, 20]} />
        <meshStandardMaterial color="#8a2f22" roughness={0.8} />
      </mesh>
      <ThermometreVerre T={T} min={0} max={110} l={1.05} chiffre={50} position={[0, 0.56, 0]} />
    </group>
  );
}
export function Distillation3D({ m, r, actions, sel }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.62 });
  const allonge = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.08, 0.03, 0), new THREE.Vector3(0.12, -0.07, 0), new THREE.Vector3(0.2, -0.22, 0), new THREE.Vector3(0.2, -0.4, 0)]), 26, 0.05, 18), []);
  const xE = FIN[0] + 0.2;
  const yE = FIN[1] - 0.4;
  const y = vBallon(m.ballon);
  const pts = m.courbe.map(([t, T]) => [t / 60, T]);
  if (m.t > m.courbe.at(-1)[0]) pts.push([m.t / 60, m.T]);
  const xmax = Math.max(12, Math.ceil(m.t / 60 / 4) * 4);
  return (
    <group>
      <Interactif nom="Ballon et chauffe-ballon" onSelect={() => actions.auMateriel('ballon-chauffe')} actif={sel === 'ballon-chauffe'} rayon={0.8} hauteurNom={0.2} position={[0, 0, 0]} halo={false}>
        {/* élévateur */}
        <mesh position={[XB, 0.06, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.35, 0.1, 1.25]} />
          <meshStandardMaterial color="#9aa3ad" metalness={0.75} roughness={0.35} />
        </mesh>
        {[-0.5, 0.5].map((z) => [0.86, -0.86].map((a) => (
          <mesh key={`${z}${a}`} position={[XB, 0.32, z]} rotation={[0, 0, a * 1.35]} castShadow>
            <boxGeometry args={[0.05, 1.1, 0.04]} />
            <meshStandardMaterial color="#7c868f" metalness={0.8} roughness={0.35} />
          </mesh>
        )))}
        <mesh position={[XB, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.35, 0.06, 1.25]} />
          <meshStandardMaterial color="#9aa3ad" metalness={0.75} roughness={0.35} />
        </mesh>
        <ChauffeBallon marche={m.chauffe} position={[XB, 0.58, 0]} />
        <Ballon v={m.ballon} position={[XB, YB, 0]} couleur={m.contenu === 'pure' ? '#d5edf9' : '#cfe2e6'}>
          {r.bout && m.chauffe && (
            <Particules nombre={70} taille={0.055} couleur="#ffffff" opacite={0.9} graine={9} init={(i, p, x, premier) => { const a = x() * 6.28; const d = Math.sqrt(x()) * 0.24; p.x = Math.cos(a) * d; p.z = Math.sin(a) * d; p.y = premier ? 0.06 + x() * (y - 0.06) : 0.06 + d * 0.3; p.vy = 0.35 + x() * 0.4; }} maj={(p, dt) => { p.y += p.vy * dt; return p.y < y - 0.01; }} />
          )}
          {r.bout && m.chauffe && (
            <Particules nombre={30} taille={0.2} couleur="#ffffff" opacite={0.16} graine={10} init={(i, p, x, premier) => { p.x = (x() - 0.5) * 0.16; p.z = (x() - 0.5) * 0.16; p.y = y + (premier ? x() * 1.4 : 0); p.vy = 0.25 + x() * 0.2; }} maj={(p, dt) => { p.y += p.vy * dt; const k = Math.max(0.2, 1 - Math.max(0, p.y - 0.6) * 2); p.x *= 1 - (1 - k) * 0.12; p.z *= 1 - (1 - k) * 0.12; return p.y < 1.95; }} />
          )}
          {/* sonde de température plongée dans le liquide */}
          <mesh position={[-0.05, 0.86, 0.05]} rotation={[0, 0, 0.03]}>
            <cylinderGeometry args={[0.014, 0.014, 1.5, 10]} />
            <meshStandardMaterial color="#c9ced4" metalness={0.9} roughness={0.25} />
          </mesh>
        </Ballon>
        <Tete T={r.Tvapeur} />
        <Statif h={3.1} bras={[[YB + 1.15, 0.95]]} position={[XB - 1.05, 0, -0.35]} />
        <Cable de={[XB - 0.09, YB + 1.6, 0.05]} vers={[-0.6, 0.1, -1.6]} mou={0.35} rayon={0.018} couleur="#23272d" />
      </Interactif>
      <Interactif nom="Réfrigérant" onSelect={() => actions.auMateriel('refrigerant-eau')} actif={sel === 'refrigerant-eau'} rayon={0.5} hauteurNom={2.9} position={[0, 0, 0]} halo={false}>
        <Refrigerant l={L} eau={m.froid} vapeur={r.bout && m.chauffe} position={DEP} rotation={[0, 0, -PENTE]} />
        <Statif h={2.4} position={[DEP[0] + 1.42, 0, -0.75]} />
        <mesh position={[DEP[0] + 1.42, DEP[1] - 0.542, -0.36]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.62, 12]} />
          <meshStandardMaterial color="#cfd4da" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position={[DEP[0] + 1.42, DEP[1] - 0.535, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <torusGeometry args={[0.15, 0.03, 10, 30]} />
          <meshStandardMaterial color="#8d2f2a" metalness={0.3} roughness={0.5} />
        </mesh>
        {/* tuyaux d'eau : entrée en bas (bleu), sortie en haut (rouge) */}
        <Cable de={[FIN[0] - 0.4, FIN[1] - 0.14, 0]} vers={[1.9, 0.05, -1.7]} mou={0.02} rayon={0.045} couleur="#2f7fd6" />
        <Cable de={[DEP[0] + 0.42, DEP[1] + 0.09, 0]} vers={[-2.9, 0.05, -1.7]} mou={0.02} rayon={0.045} couleur="#c9523f" />
      </Interactif>
      <mesh geometry={allonge} material={verre} position={FIN} renderOrder={7} />
      {r.bout && m.chauffe && m.froid && <Filet h={Math.max(0.1, yE - 0.1 - m.distillat / 100)} debit={0.8} position={[xE, yE, 0]} couleur="#8fcdf0" r={0.022} />}
      {r.bout && m.chauffe && !m.froid && (
        <Particules nombre={60} taille={0.34} couleur="#ffffff" opacite={0.2} graine={12} init={(i, p, x, premier) => { p.k = premier ? x() : 0; p.a = x() * 6.28; p.v = 0.35 + x() * 0.25; p.x = xE; p.y = yE; p.z = 0; }} maj={(p, dt) => { p.k += dt * p.v; p.x = xE + Math.cos(p.a) * p.k * 0.35; p.z = Math.sin(p.a) * p.k * 0.35; p.y = yE - 0.1 * Math.sin(Math.min(1, p.k * 3) * 3.14) + p.k * p.k * 0.9; return p.k < 1; }} />
      )}
      <Interactif nom="Éprouvette du distillat" onSelect={() => actions.auMateriel('eprouvette-distillat')} actif={sel === 'eprouvette-distillat'} rayon={0.45} hauteurNom={1.6} position={[xE, 0, 0]}>
        <Eprouvette vmax={100} v={m.distillat} pas={2} chiffre={20} h={1} rayon={0.19} couleur="#a9d8f2" />
      </Interactif>
      <Ecriteau texte={m.contenu === 'pure' ? 'eau pure' : 'filtrat salé'} sous="100 mL au départ" l={0.85} h={0.32} position={[XB, 0, 1.0]} />
      <Moniteur
        l={2.3}
        h={1.5}
        pied={0.28}
        position={[-0.28, 0, -1.7]}
        cle={`${m.courbe.length}|${fr(m.T, 1)}|${m.contenu}|${xmax}`}
        dessiner={(g, l, h) => {
          dessinerGraphe(g, l, h, { axeX: { min: 0, max: xmax, pas: xmax / 4 }, axeY: { min: 20, max: 120, pas: 20 }, titreX: 'temps (min)', titreY: '°C dans le liquide', series: [{ points: pts, couleur: '#5ad1ff', l: 7 }], reperes: [{ y: 100, texte: '100 °C' }] });
          g.fillStyle = '#ffffff';
          g.font = `800 ${h * 0.13}px system-ui, sans-serif`;
          g.textAlign = 'right';
          g.fillText(`${fr(m.T, 1)} °C`, l * 0.95, h * 0.62);
        }}
      />
    </group>
  );
}

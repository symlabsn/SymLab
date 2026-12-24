'use client';
// Pression artérielle : mesure au bras, artère et veine, habitudes de vie, cinq dossiers.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { AGE_MAX, AGE_MIN, DOSSIERS, HABITUDES, HABS, MALADIES, SEUIL_CAILLOT, retrecissement, vraie } from '@/lab-engine/models/tension/modele';
import { useAnime } from '../figures/Objets3D';
import { Assiette, Servi } from '../nutrition/aliments3d';
import { Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { Depot, Ecoulement, ParoiVaisseau } from '../svt3d/cellules-sang';
import { CoeurOuvert } from '../svt3d/coeur';
import { rocher } from '../svt3d/geometrie';
import { Habitant } from '../svt3d/habitants';
import { Bulle } from '../svt3d/loupe';
import { Banc } from '../svt3d/objets';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { ArtereSousBrassard, Bras, Brassard, Manometre, Ondes, Pouls, Tuyau, ValvuleVeine } from './pieces';

const K = 7.2;
const B = [-2.75, 0.62, 0.55];
const auBras = (x, y, z) => [B[0] + x * K, B[1] + y * K, B[2] + z * K];
function Mesure({ m, r, actions, sel }) {
  const v = vraie(m.personne, m.situation);
  const bat = r.son === 'bat';
  return (
    <group>
      <mesh position={[0.1, 0.13, 0.55]} castShadow receiveShadow><boxGeometry args={[5.9, 0.26, 1.15]} /><meshStandardMaterial color="#d8e4ee" roughness={0.85} /></mesh>
      <group position={B} scale={K}>
        <Bras />
        {/* manche retroussée */}
        <mesh position={[-0.005, 0.006, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.057, 0.063, 0.1, 40]} /><meshStandardMaterial color={{ eleve: '#e8b23a', adulte: '#f1efe8', agee: '#3f7d6b' }[m.personne]} roughness={0.9} side={THREE.DoubleSide} /></mesh>
        <Interactif nom="Brassard" onSelect={() => actions.gonfler()} actif={sel === 'brassard'} halo={false} hauteurNom={0.09} position={[0.155, 0.002, 0]}><Brassard pression={m.pression} /></Interactif>
        <Interactif nom="Pavillon du stéthoscope" onSelect={() => actions.ecouter()} actif={sel === 'stethoscope'} halo={false} hauteurNom={0.05} position={[0.305, 0.036, 0.004]}>
          <mesh material={inox()} castShadow><cylinderGeometry args={[0.021, 0.0225, 0.012, 40]} /></mesh>
          <mesh position={[0, 0.009, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.008, 0.012, 0.01, 24]} /></mesh>
          <group scale={0.14}><Ondes bat={bat} bpm={v.bpm} /></group>
        </Interactif>
      </group>
      <Tuyau pts={[auBras(0.31, 0.055, 0.01), auBras(0.35, 0.11, 0.06), auBras(0.42, 0.02, 0.17), [0.9, 0.1, 2.35], [2.1, 0.09, 2.1], [2.6, 0.09, 1.5]]} r={0.055} couleur="#1b5e4a" />
      {[0.22, -0.22].map((z) => <Tuyau key={z} pts={[[2.6, 0.09, 1.5], [2.85, 0.1, 1.45 + z * 0.8], [3.3, 0.12, 1.4 + z], [3.5, 0.16, 1.4 + z * 0.55]]} r={0.035} couleur="#9aa6b3" />)}
      <Tuyau pts={[auBras(0.17, -0.03, 0.05), [-1.4, 0.32, 1.35], [-1.1, 0.09, 1.95], [-0.35, 0.12, 2.0]]} r={0.05} />
      <Tuyau pts={[auBras(0.13, 0.02, -0.055), [-1.7, 0.6, -0.25], [-1.35, 0.35, -0.8], [-1.2, 0.8, -1.25], [-1.2, 1.35, -1.25]]} r={0.05} />
      <Interactif nom="Poire" onSelect={() => actions.gonfler()} actif={sel === 'poire'} halo={false} hauteurNom={0.35} position={[0.05, 0.24, 2.0]}><Poire p={m.pression} /></Interactif>
      <Interactif nom="Manomètre" onSelect={() => actions.auMateriel('manometre')} actif={sel === 'manometre'} halo={false} hauteurNom={1.05} position={[-1.2, 2.35, -1.25]}>
        <Manometre pression={m.pression} bat={bat} bpm={v.bpm} R={0.85} />
        <mesh position={[0, -1.6, -0.05]} material={inox()} castShadow><cylinderGeometry args={[0.05, 0.05, 1.5, 16]} /></mesh>
        <mesh position={[0, -2.3, -0.05]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.42, 0.48, 0.1, 40]} /></mesh>
      </Interactif>
      <Interactif nom="Artère sous le brassard" onSelect={() => actions.auMateriel('loupe-artere')} actif={sel === 'loupe-artere'} halo={false} hauteurNom={1.2} position={[1.45, 2.45, -0.95]}>
        <Bulle rayon={1.05} fond="#8b2f29"><ArtereSousBrassard pression={m.pression} max={v.max} min={v.min} bpm={v.bpm} /></Bulle>
        <mesh position={[0, -1.7, -0.2]} material={inox()} castShadow><cylinderGeometry args={[0.04, 0.04, 1.4, 14]} /></mesh>
      </Interactif>
    </group>
  );
}
function Poire({ p }) {
  const ref = useRef();
  const coup = useRef({ p, t: 9 });
  useAnime((_, dt) => { const c = coup.current; if (p > c.p + 0.5) c.t = 0; c.p = p; c.t += dt; const s = c.t < 0.5 ? 1 - 0.3 * Math.sin((c.t / 0.5) * Math.PI) : 1; ref.current.scale.set(1, s, s); });
  return (
    <group>
      <group ref={ref}><mesh rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.23, 0.3, 14, 32]} /><meshPhysicalMaterial color="#1c1f24" roughness={0.5} clearcoat={0.35} /></mesh></group>
      <mesh position={[-0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow><cylinderGeometry args={[0.07, 0.09, 0.14, 20]} /></mesh>
    </group>
  );
}
function Vaisseaux({ m, actions, sel }) {
  const muscle = useRef();
  const t0 = useRef(0);
  useAnime((_, dt) => { t0.current += dt >= 1 ? 0 : dt; const k = m.muscle ? 0.5 + 0.5 * Math.sin(t0.current * 3) : 0; muscle.current.scale.set(1 - 0.06 * k, 1 + 0.28 * k, 1 + 0.15 * k); });
  const ouvre = () => (m.muscle ? 0.25 + 0.75 * Math.max(0, Math.sin(t0.current * 3)) : 0.18);
  const large = !m.valvules && !m.muscle ? 1.14 : !m.valvules ? 1.08 : 1;
  return (
    <group position={[-0.1, 0, 0.1]}>
      <Interactif nom="Artère" onSelect={() => actions.auMateriel('artere-ouverte')} actif={sel === 'artere-ouverte'} halo={false} hauteurNom={0.95} position={[0, 3.05, -0.35]}>
        <Pouls force={0.13}>
          <ParoiVaisseau l={5.8} r={0.5} ep={0.3} couleurs={['#f3b0a2', '#c4443b', '#ead0b0']} ouverture={2} />
          <Ecoulement l={5.7} r={0.47} nombre={56} blancs={['lymphocyte']} plaquettes={6} vitesse={0.7} pouls={1.6} couleur="#e2332a" taille={0.13} />
        </Pouls>
      </Interactif>
      <Interactif nom="Veine" onSelect={() => actions.auMateriel('veine-ouverte')} actif={sel === 'veine-ouverte'} halo={false} hauteurNom={0.95} position={[0, 1.45, 0.05]}>
        <group scale={[1, large, large]}>
          <ParoiVaisseau l={5.8} r={0.66} ep={0.08} couleurs={['#d8a0a8', '#b06a7c', '#c9b0b8']} ouverture={2} />
          <Ecoulement key={`${m.valvules}`} l={5.7} r={0.62} nombre={!m.valvules ? 84 : 60} blancs={['polynucleaire']} plaquettes={6} vitesse={(m.muscle ? -0.62 : -0.14) * (m.valvules ? 1 : 0.18)} couleur="#a3202a" taille={0.13} graine={9} />
          {[-1.4, 1.1].map((x) => <ValvuleVeine key={x} r={0.65} ouvre={ouvre} position={[x, 0, 0]} abimee={!m.valvules} />)}
        </group>
      </Interactif>
      <Interactif nom="Muscle du mollet" onSelect={() => actions.muscle()} actif={m.muscle} halo={false} hauteurNom={0.6} position={[0, 0.42, -0.1]}>
        <mesh ref={muscle} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow><capsuleGeometry args={[0.32, 4.4, 12, 40]} /><meshPhysicalMaterial color="#a8322b" roughness={0.45} clearcoat={0.4} /></mesh>
      </Interactif>
      <Ecriteau texte="vers les organes" l={1.3} h={0.24} position={[0.9, 3.86, 0.1]} />
      <Ecriteau texte="vers le cœur" l={1.1} h={0.24} position={[-2.2, 0, 1.0]} />
    </group>
  );
}
const bosse = (x) => Math.exp(-((x / 0.95) ** 2));
export const lumiere = (serre, r) => (x) => r * Math.sqrt(1 - (Math.min(94, serre) / 100) * bosse(x));
function Sale() {
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.16, 0.2, 0.5, 32]} /><meshPhysicalMaterial color="#f2f6f8" transparent opacity={0.75} roughness={0.1} clearcoat={1} /></mesh>
      <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.15, 0.18, 0.3, 32]} /><meshStandardMaterial color="#ffffff" roughness={1} /></mesh>
      <mesh position={[0, 0.6, 0]} material={inox()} castShadow><sphereGeometry args={[0.165, 28, 14, 0, 7, 0, 1.6]} /></mesh>
      {[[0.34, 0.08], [0.42, -0.12], [0.36, 0.25]].map(([x, z], i) => <mesh key={i} position={[x, 0.075, z]} rotation={[0, i, 0]} castShadow><boxGeometry args={[0.15, 0.15, 0.15]} /><meshStandardMaterial color={['#c9973a', '#e0b356', '#b9852c'][i]} roughness={0.7} /></mesh>)}
    </group>
  );
}
function Friture() {
  const g = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ p: [Math.sin(i * 2.4) * 0.25 * Math.sqrt((i % 11) / 11), 0.08 + Math.floor(i / 8) * 0.06, Math.cos(i * 2.4) * 0.25 * Math.sqrt((i % 11) / 11)], r: [0.12 * Math.sin(i), i * 1.3, 0.15 * Math.cos(i * 3)] })), []);
  return (
    <group>
      <group scale={4}><Assiette R={0.115} /></group>
      {g.map((x, i) => <mesh key={i} position={x.p} rotation={x.r} castShadow><boxGeometry args={[0.36, 0.055, 0.055]} /><meshPhysicalMaterial color={i % 3 ? '#e8b545' : '#d8982c'} roughness={0.5} clearcoat={0.3} /></mesh>)}
      <group position={[-0.5, 0, -0.25]} scale={3}><Servi type="huile" n={1} /></group>
    </group>
  );
}
function Tabac() {
  const tex = useToile((g, l, h) => { g.fillStyle = '#c9ccd1'; g.fillRect(0, 0, l, h); g.fillStyle = '#23272d'; g.fillRect(0, h * 0.55, l, h * 0.45); g.fillStyle = '#ffffff'; g.font = `800 ${h * 0.12}px system-ui, sans-serif`; g.textAlign = 'center'; g.fillText('FUMER', l / 2, h * 0.72); g.fillText('TUE', l / 2, h * 0.88); }, 'paquet', 256, 384);
  return (
    <group>
      <mesh position={[-0.15, 0.3, 0]} rotation={[-0.08, 0.3, 0]} castShadow><boxGeometry args={[0.4, 0.6, 0.17]} /><meshStandardMaterial map={tex} roughness={0.5} /></mesh>
      <mesh position={[0.35, 0.05, 0.12]} castShadow><cylinderGeometry args={[0.24, 0.2, 0.1, 36]} /><meshPhysicalMaterial color="#7fa7b8" roughness={0.15} clearcoat={1} /></mesh>
      <group position={[0.42, 0.14, 0.14]} rotation={[0, 0.4, 0.22]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.03, 0.03, 0.34, 16]} /><meshStandardMaterial color="#fbfbf8" roughness={0.8} /></mesh>
        <mesh position={[0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.031, 0.031, 0.12, 16]} /><meshStandardMaterial color="#d6913f" roughness={0.8} /></mesh>
        <mesh position={[-0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.029, 0.026, 0.04, 16]} /><meshStandardMaterial color="#5b5650" emissive="#ff5a1f" emissiveIntensity={0.7} /></mesh>
      </group>
    </group>
  );
}
function Canape() {
  const m = <meshStandardMaterial color="#6d7f58" roughness={0.95} />;
  return (
    <group>
      {[[0, 0.16, 0, 1, 0.2, 0.5], [0, 0.42, -0.24, 1, 0.46, 0.14], [-0.5, 0.26, 0, 0.14, 0.36, 0.52], [0.5, 0.26, 0, 0.14, 0.36, 0.52], [-0.22, 0.29, 0.03, 0.42, 0.1, 0.44], [0.22, 0.29, 0.03, 0.42, 0.1, 0.44]].map(([x, y, z, a, b, c], i) => <mesh key={i} position={[x, y, z]} castShadow receiveShadow><boxGeometry args={[a, b, c]} />{m}</mesh>)}
      <mesh position={[0.2, 0.36, 0.08]} rotation={[0, 0.5, 0]} material={plastiqueNoir()}><boxGeometry args={[0.08, 0.03, 0.24]} /></mesh>
    </group>
  );
}
function PesePersonne({ lourd }) {
  const tex = useToile((g, l, h) => { g.fillStyle = '#0c2a1b'; g.fillRect(0, 0, l, h); g.fillStyle = '#7ef0a8'; g.font = `800 ${h * 0.7}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lourd ? '98 kg' : '68 kg', l / 2, h * 0.54); }, `pese${lourd}`, 256, 96);
  return (
    <group rotation={[0.3, 0, 0]} position={[0, 0.12, 0]}>
      <mesh castShadow receiveShadow><boxGeometry args={[0.8, 0.08, 0.72]} /><meshPhysicalMaterial color="#e9eef3" roughness={0.2} clearcoat={0.9} /></mesh>
      <mesh position={[0, 0.043, -0.2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.46, 0.17]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      {[-0.18, 0.18].map((x) => <mesh key={x} position={[x, 0.043, 0.12]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.6, 1.3, 1]}><circleGeometry args={[0.16, 28]} /><meshStandardMaterial color="#b9c4cf" roughness={0.7} /></mesh>)}
    </group>
  );
}
const OBJETS = { sel: Sale, graisses: Friture, tabac: Tabac, sedentaire: Canape, surpoids: PesePersonne };
const COURT = { sel: 'sel', graisses: 'fritures', tabac: 'tabac', sedentaire: 'sans sport', surpoids: 'surpoids' };
function Caillot({ position, r }) {
  const g = useMemo(() => rocher(1, 5, { aplati: 1, detail: 3, rugosite: 0.25 }), []);
  return <mesh geometry={g} position={position} scale={[r * 1.25, r, r]} castShadow><meshPhysicalMaterial color="#6d1016" roughness={0.5} clearcoat={0.4} /></mesh>;
}
/** Zone du muscle du cœur privée de sang. */
const Infarctus = () => <mesh position={[3.55, -1.6, 0.25]} rotation={[0, 0, 0.12]} scale={[0.75, 1.5, 0.35]} castShadow><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color="#3d2a3a" roughness={0.7} /></mesh>;
function Habitudes({ m, r, actions, sel }) {
  const rayon = useMemo(() => lumiere(r.serre, 0.62), [r.serre]);
  const vit = m.caillot ? 0.015 : 0.5 * Math.max(0.12, r.debit / 100);
  const dessiner = (g, l, h) => {
    const pts = (hab, fin) => Array.from({ length: fin - AGE_MIN + 1 }, (_, i) => [AGE_MIN + i, retrecissement(AGE_MIN + i, hab)]);
    dessinerGraphe(g, l, h, { axeX: { min: 20, max: 80, pas: 10 }, axeY: { min: 0, max: 100, pas: 25 }, titreX: 'âge (ans)', titreY: 'artère bouchée (%)', series: [{ points: pts([], AGE_MAX), couleur: '#7ee0a4', l: 5 }, { points: [[20, SEUIL_CAILLOT], [80, SEUIL_CAILLOT]], couleur: '#ff8a6b', l: 3 }, { points: pts(m.habitudes, m.age), couleur: '#ffd166', l: 10 }] });
  };
  return (
    <group position={[-0.1, 0, 0]}>
      <Interactif nom="Artère du cœur, ouverte" onSelect={() => actions.auMateriel('artere-coeur')} actif={sel === 'artere-coeur'} halo={false} hauteurNom={0.95} position={[-0.95, 1.75, 0]}>
        <ParoiVaisseau l={4.3} r={0.62} ep={0.17} couleurs={['#f3b0a2', '#c4443b', '#ead0b0']} ouverture={2} />
        {r.serre > 1 && <Depot l={4.3} r={0.62} rayon={rayon} ouverture={2} />}
        <Ecoulement l={4.25} r={0.6} rayon={rayon} nombre={56} blancs={['lymphocyte']} plaquettes={14} vitesse={vit} pouls={m.caillot ? 0 : 1} taille={0.13} bouchon={m.caillot ? 0.25 : 0} />
        {m.caillot && <Caillot position={[0, 0.02, 0.05]} r={rayon(0) * 0.95 + 0.1} />}
        {[-1.7, 1.7].map((x) => <mesh key={x} position={[x, -1.2, -0.1]} material={inox()} castShadow><boxGeometry args={[0.16, 0.95, 0.5]} /></mesh>)}
      </Interactif>
      <Interactif nom="Cœur nourri par cette artère" onSelect={() => actions.auMateriel('artere-coeur')} halo={false} hauteurNom={1.1} position={[2.15, 1.8, -0.3]}>
        <group scale={0.115}><CoeurOuvert bpm={70} ralenti={m.caillot ? 0.45 : 1} />{m.caillot && <Infarctus />}</group>
        <mesh position={[0.1, -1.7, -0.35]} material={inox()} castShadow><cylinderGeometry args={[0.035, 0.3, 0.3, 24]} /></mesh>
        <mesh position={[0.1, -0.9, -0.42]} material={inox()} castShadow><cylinderGeometry args={[0.035, 0.035, 1.6, 12]} /></mesh>
      </Interactif>
      {HABS.map((h, i) => {
        const O = OBJETS[h];
        const oui = m.habitudes.includes(h);
        return (
          <Interactif key={h} nom={oui ? HABITUDES[h].nom : HABITUDES[h].bien} onSelect={() => actions.habitude(h)} actif={oui} rayon={0.55} hauteurNom={0.95} position={[-2.5 + i * 1.18, 0, 1.55]}>
            <group scale={oui ? 1 : 0.86} position={[0, 0, oui ? 0 : -0.1]}><O lourd={oui} /></group>
            <Ecriteau texte={COURT[h]} sous={oui ? 'oui' : 'non'} l={0.72} h={0.36} position={[0, 0, 0.55]} />
          </Interactif>
        );
      })}
      <Interactif nom="Écran de l’artère" onSelect={() => actions.auMateriel('ecran-age')} actif={sel === 'ecran-age'} halo={false} hauteurNom={2.4} position={[0.35, 0, -2.1]}><Moniteur dessiner={dessiner} cle={`${m.age}${m.habitudes}`} l={3.1} h={1.8} pied={2.95} /></Interactif>
    </group>
  );
}
const GENS = [['homme', 1], ['femme', 2], ['homme', 3], ['femme', 4], ['homme', 0]];
function LoupeDossier({ id }) {
  if (id === 'p3') return <group scale={0.115} position={[-0.05, -0.12, -0.05]}><CoeurOuvert bpm={60} ralenti={0.6} /><Infarctus /></group>;
  if (id === 'p5')
    return (
      <group rotation={[0, 0, 0.2]}>
        <ParoiVaisseau l={2.05} r={0.42} ep={0.05} couleurs={['#d8a0a8', '#b06a7c', '#c9b0b8']} ouverture={2} />
        <Ecoulement l={2} r={0.39} nombre={34} blancs={[]} plaquettes={4} vitesse={0.02} couleur="#a3202a" taille={0.095} bouchon={0.35} />
        <Caillot position={[0.05, 0, 0]} r={0.36} />
      </group>
    );
  const s = id === 'p4' ? 62 : 0;
  const r = id === 'p2' ? 0.27 : 0.36;
  const ray = (x) => r * Math.sqrt(1 - (s / 100) * Math.exp(-((x / 0.7) ** 2)));
  return (
    <Pouls force={{ p1: 0.42, p2: 0.05, p4: 0 }[id]} bpm={id === 'p2' ? 58 : 78} rotation={[0, 0, 0.2]}>
      <ParoiVaisseau l={2.05} r={r} ep={id === 'p4' ? 0.2 : 0.11} couleurs={['#f3b0a2', '#c4443b', '#ead0b0']} ouverture={2} />
      {s > 0 && <Depot l={2.05} r={r} rayon={ray} ouverture={2} />}
      <Ecoulement key={id} l={2} r={r * 0.95} rayon={s ? ray : null} nombre={id === 'p2' ? 16 : 34} blancs={[]} plaquettes={4} vitesse={id === 'p1' ? 0.6 : 0.22} pouls={id === 'p1' ? 1.4 : 0.4} taille={0.09} />
    </Pouls>
  );
}
function Dossiers({ m, actions, sel }) {
  const d = DOSSIERS[m.dossier];
  const rep = m.reponses[d.id];
  const [qui, allure] = GENS[m.dossier];
  const dessiner = (g, l, h) => {
    g.fillStyle = '#0d1b2e';
    g.fillRect(0, 0, l, h);
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const ligne = (t, y, c, k, w = 700) => { g.fillStyle = c; g.font = `${w} ${h * k}px system-ui, sans-serif`; g.fillText(t, l * 0.05, h * y, l * 0.9); };
    ligne(d.qui, 0.12, '#7ee0a4', 0.1, 800);
    ligne(`tension : ${fr(d.max, 1)} / ${fr(d.min, 1)} cmHg`, 0.29, '#ffd166', 0.092, 800);
    const mots = d.signes.split(' ');
    const l1 = [];
    while (mots.length && [...l1, mots[0]].join(' ').length < 30) l1.push(mots.shift());
    ligne(l1.join(' '), 0.45, '#ffffff', 0.075);
    if (mots.length) ligne(mots.join(' '), 0.55, '#ffffff', 0.075);
    ligne(`loupe : ${d.loupe}`, 0.7, '#9fc0ee', 0.062);
    ligne(rep ? `ta réponse : ${MALADIES[rep].nom}` : 'ta réponse : ?', 0.87, rep ? (rep === d.maladie ? '#7ee0a4' : '#ff8a6b') : '#7f94b3', 0.08, 800);
  };
  return (
    <group position={[-0.1, 0, 0]}>
      <Interactif nom={d.qui} onSelect={() => actions.dossierSuivant()} actif={sel === 'patient-assis'} halo={false} hauteurNom={2.75} position={[-1.85, 0, 0.35]} rotation={[0, -0.95, 0]}>
        <group scale={2}><Banc longueur={0.8} rotation={[0, Math.PI / 2, 0]} position={[-0.02, 0, 0]} /><Habitant key={d.id} qui={qui} allure={allure} pose="las" detail="proche" /></group>
      </Interactif>
      <Interactif nom="Loupe sur le vaisseau" onSelect={() => actions.auMateriel('loupe-dossier')} actif={sel === 'loupe-dossier'} halo={false} hauteurNom={1.25} position={[0.35, 1.42, 0.5]}>
        <Bulle rayon={1.05} fond="#7d3a34"><LoupeDossier key={d.id} id={d.id} /></Bulle>
        <mesh position={[0, -1.3, -0.2]} material={inox()} castShadow><cylinderGeometry args={[0.04, 0.35, 0.5, 24]} /></mesh>
      </Interactif>
      <Interactif nom="Dossier du patient" onSelect={() => actions.auMateriel('loupe-dossier')} halo={false} hauteurNom={2.4} position={[1.25, 0, -1.9]}><Moniteur dessiner={dessiner} cle={`${d.id}${rep}`} l={3.4} h={2} pied={2.6} /></Interactif>
    </group>
  );
}
const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  mesure: (a) => ({ position: [a < 1 ? 0 : -0.1, 3.7, e(a, 10.2, 8.2)], cible: [a < 1 ? 0 : -0.1, a < 1 ? 1.1 : 1.35, 0] }),
  vaisseaux: (a) => ({ position: [-0.1, 3.1, e(a, 11, 8.8)], cible: [-0.1, a < 1 ? 1.4 : 1.75, 0] }),
  habitudes: (a) => ({ position: [-0.1, 4, e(a, 11.2, 9.8)], cible: [-0.1, a < 1 ? 1.2 : 1.85, 0] }),
  dossiers: (a) => ({ position: [-0.1, 2.7, e(a, 9.8, 8.6)], cible: [-0.1, a < 1 ? 1.2 : 1.65, 0] }),
};
const NOMS = { mesure: 'Bras, brassard, manomètre et loupe sur l’artère', vaisseaux: 'Artère et veine ouvertes', habitudes: 'Artère du cœur et habitudes de vie', dossiers: 'Patient, loupe et dossier' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const p = { m, r, actions, sel };
  return (
    <SceneSVT api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={{ min: 1.4, max: 18, polaire: 1.55 }} distanceVise={3.8}>
      <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.8} soleil={[-0.45, 0.8, 0.55]} />
      {m.poste === 'mesure' && <Mesure {...p} />}
      {m.poste === 'vaisseaux' && <Vaisseaux {...p} />}
      {m.poste === 'habitudes' && <Habitudes {...p} />}
      {m.poste === 'dossiers' && <Dossiers {...p} />}
    </SceneSVT>
  );
}

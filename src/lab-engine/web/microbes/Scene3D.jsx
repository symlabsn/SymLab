'use client';
// Microbes : observer et classer, voies d'entrée, culture selon la température, plaie infectée, protections.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { GROUPES, HEURES_CULTURE, HEURES_PLAIE, ISSUES, IST, MICROBES, MODES, N0, OBJETS, PROTECTIONS, SITUATIONS, dureeDivision, microbe, plaie, population } from '@/lab-engine/models/microbes/modele';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Exterieur, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, lisse } from '../svt3d/bruit';
import { Ecoulement, Leucocyte, ParoiVaisseau } from '../svt3d/cellules-sang';
import { CorpsTransparent } from '../svt3d/corps';
import { Herbes, Neem } from '../svt3d/flore';
import { bosseler } from '../svt3d/geometrie';
import { Habitant } from '../svt3d/habitants';
import { Bulle } from '../svt3d/loupe';
import { ModeleMicrobe } from '../svt3d/microbes';
import { Microscope } from '../svt3d/microscope';
import { Anophele } from '../svt3d/moustiques';
import { Cailloux, Eau } from '../svt3d/objets';
import { bois, repeter } from '../svt3d/textures';
import { FlaconCompteGouttes } from '../svt3d/verrerie';
import { Maison, Natte } from '../svt3d/village';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { Flacon, inox, useToile } from '../paillasse/verres';

const cap = (t) => t[0].toUpperCase() + t.slice(1);
const planche = (x, y) => <meshStandardMaterial {...repeter(bois('clair'), x, y)} roughness={0.8} />;
const teinte = (ok) => (ok === undefined ? '#fdfbf4' : ok ? '#dff5e5' : '#fde0d8');
const Pastille = ({ ok, ...p }) => <mesh {...p}><sphereGeometry args={[0.07, 16, 12]} /><meshStandardMaterial color={ok ? '#2fbf6b' : '#e2572b'} emissive={ok ? '#2fbf6b' : '#e2572b'} emissiveIntensity={0.5} /></mesh>;
/** Nuée d'objets identiques : `poser(o, t, i)` règle chaque copie. */
function Copies({ n, geo, poser, children }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t, dt) => { for (let i = 0; i < n; i++) { poser(o, t, i, dt); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); } ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[geo, undefined, n]} frustumCulled={false}>{children}</instancedMesh>;
}

// ——— Observer
const FONDS = { paramecie: '#7fb59b', amibe: '#93a878', lactobacille: '#b9c0d8', staphylocoque: '#b7a489', tetanos: '#c2a7b6', levure: '#8fa6c0', moisissure: '#41566e', grippe: '#1d2740' };
const FIOLES = { paramecie: '#b9b469', amibe: '#8a7a4c', lactobacille: '#f7f3e6', staphylocoque: '#e6cf7a', tetanos: '#8a4f2c', levure: '#e2c79a', moisissure: '#6fa08a', grippe: '#d4e8f5' };
function Observer({ m, actions, sel }) {
  const x = microbe(m.microbe);
  const rep = m.groupes[x.id];
  const electron = x.id === 'grippe';
  return (
    <group position={[-0.55, 0, 0]}>
      <group position={[-3.05, 0, 0.35]} rotation={[0, 0.5, 0]} scale={8.4}><Microscope vis={56} objectif={40} prep="eau" nomPrep={x.lieu} lampe={70} /></group>
      <Interactif nom={cap(x.nom)} onSelect={() => actions.auMateriel('loupe-microbes')} actif={sel === 'loupe-microbes'} halo={false} hauteurNom={2} position={[0.35, 2.5, -0.2]}>
        <Bulle key={x.id} rayon={1.75} fond={FONDS[x.id]}><ModeleMicrobe id={x.id} scale={0.86} /></Bulle>
      </Interactif>
      <mesh position={[0.35, 0.3, -0.45]} castShadow><cylinderGeometry args={[0.09, 0.3, 0.7, 24]} /><meshStandardMaterial color="#d9dee6" metalness={0.6} roughness={0.3} /></mesh>
      <Ecriteau texte={rep ? cap(x.nom) : 'Microbe à classer'} sous={rep ? (rep === x.groupe ? `juste : ${GROUPES[rep]}` : `pas ${rep === 'bacterie' ? 'une bactérie' : `un ${GROUPES[rep]}`}`) : `taille : ${x.taille}`} fond={teinte(rep ? rep === x.groupe : undefined)} l={2.2} h={0.58} position={[0.35, 0.02, 1.05]} />
      {electron && <Ecriteau texte="microscope électronique" l={1.7} h={0.26} position={[0.35, 4.32, -0.1]} />}
      <group position={[3.95, 0, -0.25]}>
        <mesh position={[0, 2.35, -0.42]} castShadow receiveShadow><boxGeometry args={[2.3, 4.7, 0.06]} />{planche(1, 2)}</mesh>
        {[-1.15, 0, 1.15].map((a) => <mesh key={a} position={[a, 2.35, 0]} castShadow><boxGeometry args={[0.06, 4.7, 0.84]} />{planche(0.4, 2)}</mesh>)}
        {[0.1, 1.24, 2.38, 3.52, 4.68].map((y) => <mesh key={y} position={[0, y, 0]} castShadow receiveShadow><boxGeometry args={[2.36, 0.06, 0.86]} />{planche(1.2, 0.4)}</mesh>)}
        {MICROBES.map((q, i) => (
          <Interactif key={q.id} nom={cap(q.lieu)} onSelect={() => actions.microbe(q.id)} actif={m.microbe === q.id} halo={false} hauteurNom={0.95} position={[i % 2 ? 0.57 : -0.57, 3.55 - Math.floor(i / 2) * 1.14, 0.05]}>
            <Flacon couleur={FIOLES[q.id]} niveau={0.6} r={0.25} h={0.62} position={[0, 0, -0.02]} />
            <Ecriteau texte={q.lieu.replace('pus d’un ', '').replace('gouttelettes de ', '').replace('terre et clou rouillé', 'clou rouillé')} l={0.92} h={0.2} position={[0, 0.06, 0.32]} />
            <mesh position={[0, 0.5, 0.05]}><boxGeometry args={[1, 1, 0.7]} /><meshBasicMaterial color="#ffd166" transparent opacity={m.microbe === q.id ? 0.16 : 0.001} depthWrite={false} /></mesh>
            {m.groupes[q.id] && <Pastille ok={m.groupes[q.id] === q.groupe} position={[0.4, 0.9, 0.32]} />}
          </Interactif>
        ))}
      </group>
    </group>
  );
}

// ——— Entrer dans le corps
const BOULE = new THREE.SphereGeometry(1, 12, 9);
function Eternuement() {
  const l = useMemo(() => { const r = alea(6); return Array.from({ length: 90 }, () => [r(), (r() - 0.5) * 0.55, (r() - 0.5) * 0.7, 0.003 + r() * 0.006]); }, []);
  return <Copies n={90} geo={BOULE} poser={(o, t, i) => { const [a, y, z, s] = l[i]; const u = (t * 0.35 + a * 0.45) % 1.3; const k = Math.min(1, u); const d = 1 - (1 - k) ** 2.2; o.position.set(-0.62 + d * 0.95, 1.5 + y * d - 0.3 * k * k, z * d * 0.75); o.scale.setScalar(u > 1 ? 1e-4 : s * (1 - k * 0.3)); }}><meshPhysicalMaterial color="#cfeaff" roughness={0.1} clearcoat={1} emissive="#8fd0ff" emissiveIntensity={0.25} /></Copies>;
}
/** Mouches qui tournent autour d'un plat. */
function Mouches({ n = 9 }) {
  const corps = useRef([]);
  useAnime((t) => corps.current.forEach((g, i) => { if (!g) return; const a = t * (1.5 + (i % 3) * 0.5) + i * 1.9; const pose = i < 4; const R = pose ? 0.09 : 0.16 + 0.05 * (i % 4); g.position.set(Math.cos(pose ? i * 1.7 : a) * R, pose ? 0.055 : 0.16 + 0.05 * Math.sin(t * 3 + i), Math.sin(pose ? i * 1.7 : a) * R); g.rotation.y = -(pose ? i + Math.sin(t * 0.7 + i) * 0.3 : a) - Math.PI / 2; }));
  return Array.from({ length: n }, (_, i) => (
    <group key={i} ref={(g) => { corps.current[i] = g; }}>
      <mesh scale={[0.007, 0.006, 0.013]} geometry={BOULE}><meshPhysicalMaterial color="#1d2a33" roughness={0.25} clearcoat={1} /></mesh>
      <mesh position={[0, 0.001, 0.014]} scale={0.0062} geometry={BOULE}><meshStandardMaterial color="#8c2b1c" /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.007, 0.006, -0.008]} rotation={[-Math.PI / 2, 0, s * 0.45]} scale={[0.5, 1, 1]}><circleGeometry args={[0.013, 14]} /><meshStandardMaterial color="#e8f2fa" transparent opacity={0.6} side={THREE.DoubleSide} /></mesh>)}
    </group>
  ));
}
const Clou = (p) => <group {...p}><mesh position={[0, 0.02, 0]} castShadow receiveShadow><boxGeometry args={[0.5, 0.035, 0.13]} /><meshStandardMaterial {...repeter(bois('gris'), 0.6, 0.2)} roughness={0.9} /></mesh>{[[-0.05, 0.02], [0.14, -0.02]].map(([x, z], i) => <mesh key={i} position={[x, 0.075, z]} rotation={[0.12, 0, i * 0.2 - 0.1]} castShadow><coneGeometry args={[0.0055, 0.085, 10]} /><meshStandardMaterial color="#8a4a26" metalness={0.5} roughness={0.7} /></mesh>)}</group>;
const Plat = () => <group><mesh position={[0, 0.02, 0]} castShadow receiveShadow><cylinderGeometry args={[0.17, 0.12, 0.045, 40]} /><meshPhysicalMaterial color="#e9eef4" roughness={0.25} clearcoat={0.9} /></mesh><mesh position={[0, 0.035, 0]} scale={[0.145, 0.03, 0.145]} geometry={BOULE} castShadow><meshStandardMaterial color="#d98f3c" roughness={0.75} /></mesh>{[0, 1.8, 3.9].map((a) => <mesh key={a} position={[Math.cos(a) * 0.06, 0.066, Math.sin(a) * 0.06]} scale={[0.035, 0.018, 0.024]} geometry={BOULE} castShadow><meshStandardMaterial color="#6d3b1e" roughness={0.6} /></mesh>)}</group>;
const DECORS = {
  eternue: () => <><group position={[-0.78, 0, 0]}><Habitant qui="homme" allure={2} teint={2} detail="proche" /></group><group position={[0.42, 0, 0]} rotation={[0, Math.PI, 0]}><Habitant qui="enfant" allure={1} teint={1} taille={1.24} phase={2} detail="proche" /></group><Eternuement /></>,
  clou: () => <><group position={[-0.32, 0, 0]} rotation={[0, -0.35, 0]}><Habitant qui="enfant" allure={2} teint={3} taille={1.24} pose="debout" detail="proche" /></group><Clou position={[0.14, 0, 0.2]} rotation={[0, 0.5, 0]} scale={1.7} /><Clou position={[-0.62, 0, 0.5]} rotation={[0, -0.6, 0]} /></>,
  mare: () => <><Eau rayon={0.62} couleur="#5b6a3c" position={[0.18, 0.012, 0.25]} /><group position={[-0.72, 0, 0]} rotation={[0, -0.3, 0]}><Habitant qui="enfant" allure={1} teint={0} taille={1.24} pose="boire" detail="proche" /></group><Herbes zone={(a) => { const b = a() * 6.28; return [0.18 + Math.cos(b) * (0.64 + a() * 0.15), 0.25 + Math.sin(b) * (0.5 + a() * 0.12)]; }} nombre={90} hauteur={[0.06, 0.2]} largeur={0.008} /></>,
  moustique: () => <><Natte position={[-0.25, 0.01, 0.1]} /><group position={[-0.95, 0.02, 0.1]}><Habitant qui="femme" allure={1} teint={2} pose="couche" detail="proche" /></group><Anophele pose="posee" plein={0.6} scale={1.2} position={[-0.3, 0.27, 0.2]} rotation={[0, 0.5, 0]} /></>,
  rapport: () => <><group position={[-0.62, 0, 0]} rotation={[0, -0.25, 0]}><Habitant qui="homme" allure={1} teint={1} detail="proche" /></group><group position={[0.16, 0, 0]} rotation={[0, Math.PI + 0.25, 0]}><Habitant qui="femme" allure={3} teint={3} phase={2} detail="proche" /></group></>,
  mouches: () => <><group position={[-0.62, 0, 0]} rotation={[0, -0.2, 0]}><Habitant qui="enfant" allure={3} teint={1} taille={1.24} pose="manger" detail="proche" /></group><group position={[0.1, 0, 0.1]}><mesh position={[0, 0.17, 0]} castShadow receiveShadow><cylinderGeometry args={[0.28, 0.24, 0.34, 32]} />{planche(0.6, 0.4)}</mesh><group position={[0, 0.34, 0]} scale={1.4}><Plat /><Mouches /></group></group></>,
};
const PORTES = { peau: [[0.06, 0.05, -0.1], [0.05, 0.6, -0.235]], respiratoire: [[0.135, 1.145, 0]], digestive: [[0.13, 1.105, 0]], genitale: [[0.09, 0.56, 0]] };
function Porte({ position, ok }) {
  const ref = useRef();
  useAnime((t) => ref.current.scale.setScalar(1 + 0.25 * Math.sin(t * 4)));
  const c = ok ? '#2fbf6b' : '#ff5a2b';
  return <group position={position}><mesh scale={0.016} geometry={BOULE}><meshBasicMaterial color={c} depthTest={false} transparent toneMapped={false} /></mesh><mesh ref={ref} rotation={[0, 0.35, 0]}><torusGeometry args={[0.04, 0.006, 10, 30]} /><meshBasicMaterial color={c} depthTest={false} transparent toneMapped={false} /></mesh></group>;
}
const ORGANE = { respiratoire: 'poumons', digestive: 'intestin' };
function Entrer({ m, actions, sel }) {
  const s = SITUATIONS[m.situation];
  const [voie, mode] = [m.voies[s.id], m.modes[s.id]];
  const D = DECORS[s.id];
  const tableau = useToile((g, l, h) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, l, h); g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillStyle = '#1553c1'; g.fillRect(0, 0, l, h * 0.14); g.fillStyle = '#fff'; g.font = `800 ${h * 0.065}px system-ui, sans-serif`; g.fillText('Infections sexuellement transmissibles', l * 0.03, h * 0.075, l * 0.94);
    const X = [0.03, 0.2, 0.37, 0.72];
    g.fillStyle = '#5b6b82'; g.font = `700 ${h * 0.043}px system-ui, sans-serif`; ['maladie', 'microbe', 'signes', 'agir'].forEach((t, i) => g.fillText(t, l * X[i], h * 0.19));
    const couper = (t, max) => { const o = []; let c = ''; for (const w of t.split(' ')) { if (g.measureText(`${c} ${w}`).width > max && c) { o.push(c); c = w; } else c = c ? `${c} ${w}` : w; } return [...o, c]; };
    IST.forEach((x, i) => { const y = h * (0.31 + i * 0.155); g.fillStyle = i % 2 ? '#fffaf0' : '#eaf1fb'; g.fillRect(l * 0.015, y - h * 0.077, l * 0.97, h * 0.154); [x.nom, x.microbe, x.signes, x.agir].forEach((t, k) => { g.fillStyle = k ? '#16203a' : '#8b2f38'; g.font = `${k ? 600 : 800} ${h * 0.043}px system-ui, sans-serif`; const L = couper(t, l * ([0.16, 0.16, 0.34, 0.26][k])); L.forEach((q, j) => g.fillText(q, l * X[k], y + (j - (L.length - 1) / 2) * h * 0.05)); }); });
    g.fillStyle = '#14532d'; g.font = `800 ${h * 0.05}px system-ui, sans-serif`; g.fillText('Éviter : abstinence, fidélité après un test, préservatif', l * 0.03, h * 0.94, l * 0.94);
  }, 'tableau-ist', 1200, 760);
  return (
    <group>
      <Maison n={1} position={[-3.4, 0, -6.4]} rotation={[0, 0.4, 0]} /><Neem position={[3.4, 0, -6]} scale={0.85} />
      <Herbes zone={(a) => [(a() - 0.5) * 12, -4 - a() * 2.4]} nombre={260} /><Cailloux zone={(a) => [(a() - 0.5) * 5, (a() - 0.4) * 3]} nombre={40} taille={[0.006, 0.02]} />
      {m.ist ? (
        <Interactif nom="Tableau des IST" onSelect={() => actions.tableauIst()} actif={sel === 'panneau-ist'} halo={false} hauteurNom={1.9} position={[-0.25, 0, 0]}>
          {[-0.95, 0.95].map((x) => <mesh key={x} position={[x, 0.85, -0.04]} castShadow><boxGeometry args={[0.06, 1.7, 0.06]} />{planche(0.3, 1.5)}</mesh>)}
          <mesh position={[0, 1.05, 0]} castShadow><boxGeometry args={[2.02, 1.3, 0.04]} />{planche(1.5, 1)}</mesh><mesh position={[0, 1.05, 0.024]}><planeGeometry args={[1.94, 1.229]} /><meshStandardMaterial map={tableau} roughness={0.85} /></mesh>
        </Interactif>
      ) : <group key={s.id}><D /></group>}
      <Interactif nom="Corps et portes d’entrée" onSelect={() => actions.auMateriel('mannequin-entrees')} actif={sel === 'mannequin-entrees'} halo={false} hauteurNom={1.55} position={[1.28, 0, 0]}>
        <mesh position={[0.02, 0.82, -0.36]} rotation={[0, -0.2, 0]} castShadow><boxGeometry args={[0.86, 1.6, 0.03]} /><meshStandardMaterial color="#1c3557" roughness={0.5} /></mesh>
        <mesh position={[0, 0.045, 0]} castShadow receiveShadow><cylinderGeometry args={[0.36, 0.4, 0.09, 44]} /><meshStandardMaterial color="#22354f" roughness={0.4} /></mesh>
        <group position={[0, 0.09, 0]} rotation={[0, -0.95, 0]} scale={1.15}><CorpsTransparent organe={ORGANE[voie] ?? null} />{!m.ist && voie && PORTES[voie].map((p, i) => <Porte key={i} position={p} ok={voie === s.voie} />)}</group>
      </Interactif>
      <Ecriteau texte={m.ist ? 'Tableau des IST' : s.texte} sous={m.ist ? 'touche-le pour revenir' : voie && mode ? `${MODES[mode]}${mode === s.mode && voie === s.voie ? ` : ${s.maladie}` : ' : à revoir'}` : 'par où ? avec un intermédiaire ?'} fond={m.ist ? '#fdfbf4' : teinte(voie && mode ? voie === s.voie && mode === s.mode : undefined)} l={1.75} h={0.27} position={[-0.25, 0.02, 1.02]} rotation={[-0.95, 0, 0]} />
    </group>
  );
}

// ——— Culture
const COLONIES = Array.from({ length: N0 }, (_, i) => { const a = i * 2.4; const d = 0.36 * Math.sqrt(i + 0.4); return [Math.cos(a) * d, Math.sin(a) * d, 0.85 + ((i * 7) % 5) * 0.08]; });
const BATON = (() => { const g = new THREE.CapsuleGeometry(0.075, 0.24, 6, 14); return g; })();
/** Descendants d'une seule bactérie : 1, 2, 4… jusqu'à 64 visibles. */
function Division({ m }) {
  const vu = useRef(1);
  const places = useMemo(() => Array.from({ length: 64 }, (_, i) => { const a = i * 2.39996; const d = 0.115 * Math.sqrt(i + 0.3) * 1.02; return [Math.cos(a) * d, Math.sin(a) * d, (i * 2.1) % 3.14]; }), []);
  const mort = m.temperature >= 60 && m.heure >= 0.5;
  const n = mort ? 1 : Math.min(64, population(m.temperature, m.heure) / N0);
  return (
    <Copies n={64} geo={BATON} poser={(o, t, i, dt) => {
      if (i === 0) vu.current += (n - vu.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 5));
      const [x, y, a] = places[i];
      const k = lisse(0, 1, vu.current - i + 0.02);
      o.position.set(x + (mort ? 0 : Math.sin(t + i) * 0.006), y, 0); o.rotation.set(0, 0, a + (mort ? 0 : Math.sin(t * 0.8 + i) * 0.1)); o.scale.setScalar(Math.max(1e-4, k * (mort ? 0.8 : 1)));
    }}><meshPhysicalMaterial color={mort ? '#8a8f98' : '#5fae5a'} roughness={0.35} clearcoat={0.8} /></Copies>
  );
}
function unite(v) { return v > 2e6 ? [1e6, 'millions de bactéries'] : v > 2e4 ? [1e3, 'milliers de bactéries'] : [1, 'bactéries']; }
const rond = (v) => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 4, 5, 8, 10].find((k) => k * p >= v) * p; };
function Culture({ m, r, actions, sel }) {
  const d = dureeDivision(m.temperature);
  const N = Math.max(1, r.bacteries);
  const k = m.temperature >= 60 ? 0 : Math.log2(N / N0) / 20;
  const chaud = m.temperature >= 60;
  const dessiner = (g, l, h) => {
    const [u, nom] = unite(N);
    const max = Math.max(20, rond((N * 1.05) / u));
    const pts = [];
    for (let i = 0; i <= 200; i++) { const x = (m.heure * i) / 200; const y = population(m.temperature, x) / u; if (pts.length && pts.at(-1)[1] !== y) pts.push([x, pts.at(-1)[1]]); pts.push([x, y]); }
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: HEURES_CULTURE, pas: 2 }, axeY: { min: 0, max, pas: max / 4 }, titreX: 'temps (h)', titreY: nom, series: [{ couleur: '#ffd166', points: pts }] });
    g.fillStyle = '#7ee0a4'; g.textAlign = 'right'; g.font = `800 ${h * 0.075}px system-ui, sans-serif`; g.fillText(`${m.temperature} °C`, l * 0.95, h * 0.1);
  };
  const bilan = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#e8f1fb'; g.font = `800 ${h * 0.1}px system-ui, sans-serif`; g.fillText('Après 10 heures', l * 0.06, h * 0.1);
    [4, 20, 30, 37, 45, 70].forEach((T, i) => { const y = h * (0.26 + i * 0.13); g.fillStyle = T === m.temperature ? '#ffd166' : '#a9bdd6'; g.font = `700 ${h * 0.085}px system-ui, sans-serif`; g.textAlign = 'left'; g.fillText(`${T} °C`, l * 0.06, y); g.textAlign = 'right'; g.fillText(m.essais.includes(T) ? fr(population(T, 10), 0) : '?', l * 0.94, y); });
  };
  return (
    <group position={[-0.4, 0, 0]}>
      <Interactif nom="Étuve à température réglable" onSelect={() => actions.auMateriel('etuve-culture')} actif={sel === 'etuve-culture'} halo={false} hauteurNom={2.6} position={[-3.35, 0, -0.5]} rotation={[0, 0.35, 0]}>
        {[[0, 0.1, 0, 2.1, 0.2, 1.5], [0, 2.3, 0, 2.1, 0.2, 1.5], [-0.97, 1.2, 0, 0.16, 2.1, 1.5], [0.97, 1.2, 0, 0.16, 2.1, 1.5], [0, 1.2, -0.68, 1.9, 2.1, 0.14]].map(([x, y, z, a, b, c], i) => <mesh key={i} position={[x, y, z]} castShadow receiveShadow><boxGeometry args={[a, b, c]} /><meshPhysicalMaterial color="#eef1f5" roughness={0.35} clearcoat={0.5} /></mesh>)}
        {[0.75, 1.3].map((y) => <mesh key={y} position={[0, y, 0]} material={inox()} castShadow><boxGeometry args={[1.8, 0.03, 1.2]} /></mesh>)}
        <mesh position={[0, 1.75, -0.58]}><planeGeometry args={[1.8, 0.9]} /><meshBasicMaterial color={new THREE.Color('#4a6fa8').lerp(new THREE.Color('#ff7a2e'), Math.min(1, m.temperature / 60))} transparent opacity={0.75} /></mesh>
        {[[-0.45, 0.77], [0.4, 0.77], [0, 1.32]].map(([x, y]) => <mesh key={x} position={[x, y + 0.05, 0.1]} castShadow><cylinderGeometry args={[0.32, 0.32, 0.09, 36]} /><meshPhysicalMaterial color="#f0dcae" roughness={0.25} clearcoat={1} transparent opacity={0.85} /></mesh>)}
        <mesh position={[0, 1.2, 0.73]}><boxGeometry args={[1.8, 2, 0.03]} /><meshPhysicalMaterial color="#dff0fb" transparent opacity={0.16} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh>
        <Ecriteau texte={`${m.temperature} °C`} l={0.9} h={0.3} fond="#0d1b2e" encre={chaud ? '#ff8a5c' : '#7ee0a4'} position={[0, 0.02, 0.78]} />
      </Interactif>
      <Interactif nom="Boîte de culture" onSelect={() => actions.auMateriel('boite-culture')} actif={sel === 'boite-culture'} halo={false} hauteurNom={0.8} position={[-0.45, 0.62, 1.35]} rotation={[0.62, 0, 0]}>
        <mesh castShadow receiveShadow><cylinderGeometry args={[1.35, 1.35, 0.1, 72]} /><meshPhysicalMaterial color="#efd9a4" roughness={0.3} clearcoat={0.8} /></mesh>
        <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[1.42, 1.42, 0.24, 72, 1, true]} /><meshPhysicalMaterial color="#e8f4fb" transparent opacity={0.35} roughness={0.05} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
        {k > 0.02 && COLONIES.map(([x, z, s], i) => <mesh key={i} position={[x, 0.05, z]} scale={[s * (0.02 + 0.2 * k ** 1.4), 0.07 * k, s * (0.02 + 0.2 * k ** 1.4)]} castShadow><sphereGeometry args={[1, 28, 14]} /><meshPhysicalMaterial color="#fbfaf0" roughness={0.3} clearcoat={0.9} /></mesh>)}
      </Interactif>
      <mesh position={[-0.45, 0.2, 0.5]} rotation={[0.62, 0, 0]} castShadow><boxGeometry args={[1.2, 0.9, 0.1]} />{planche(0.6, 0.4)}</mesh>
      <group position={[-0.45, 3.05, -0.4]}><Bulle rayon={1.15} fond="#d6c391"><Division m={m} /></Bulle></group>
      <Ecriteau texte="une bactérie et ses descendants" sous={chaud ? (m.heure >= 0.5 ? 'tuées par la chaleur' : 'la chaleur monte') : d ? `une division toutes les ${d} minutes` : 'trop froid : pas de division'} l={2.1} h={0.42} position={[-0.45, 1.42, -0.1]} />
      <Interactif nom="Courbe de la culture" onSelect={() => actions.auMateriel('courbe-culture')} actif={sel === 'courbe-culture'} halo={false} hauteurNom={2} position={[3.35, 0, -0.9]} rotation={[0, -0.28, 0]}><Moniteur dessiner={dessiner} cle={`${m.temperature}${Math.round(m.heure * 20)}`} l={3.4} h={2.1} pied={2.35} /></Interactif>
      <Moniteur dessiner={bilan} cle={`${m.essais.join()}${m.temperature}`} l={1.8} h={1.4} pied={0.12} position={[-3.45, 2.42, -0.6]} rotation={[0, 0.3, 0]} />
    </group>
  );
}

// ——— Plaie
const [L2, H1, FOND] = [2.65, 3.1, 0.75];
const relief = (x) => 0.035 * Math.sin(x * 5.3) + 0.025 * Math.sin(x * 11 + 1);
/** Tranche de peau : épiderme, derme, graisse ; une entaille en V au milieu. */
function Peau({ rouge = 0 }) {
  const [epi, derme, gras, boules] = useMemo(() => {
    const ext = (pts, z = 1.9) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }); g.translate(0, 0, -z / 2); return g; };
    const cote = (s) => { const haut = []; const bas = []; for (let i = 0; i <= 24; i++) { const x = s * (0.62 + ((L2 - 0.62) * i) / 24); haut.push([x, H1 + relief(x) + 0.12 * Math.exp(-(((Math.abs(x) - 0.75) / 0.35) ** 2))]); bas.unshift([x - s * (i ? 0 : 0.1), H1 - 0.3 + 0.05 * Math.sin(x * 7)]); } return ext([...haut, ...bas]); };
    const d = [[-L2, FOND], [L2, FOND]];
    for (let i = 24; i >= 0; i--) { const x = 0.52 + ((L2 - 0.52) * i) / 24; d.push([x, H1 - 0.32 + 0.05 * Math.sin(x * 7)]); }
    d.push([0.3, H1 - 0.85], [0.08, H1 - 1.12], [-0.12, H1 - 1.08], [-0.32, H1 - 0.8]);
    for (let i = 0; i <= 24; i++) { const x = -0.52 - ((L2 - 0.52) * i) / 24; d.push([x, H1 - 0.32 + 0.05 * Math.sin(x * 7)]); }
    const r = alea(4);
    return [[cote(-1), cote(1)], ext(d), ext([[-L2, 0.05], [L2, 0.05], [L2, FOND - 0.04], [-L2, FOND - 0.04]], 1.86), Array.from({ length: 46 }, (_, i) => [-L2 + 0.2 + (i % 23) * 0.223, 0.2 + Math.floor(i / 23) * 0.3 + r() * 0.06, 0.93, 0.14 + r() * 0.03])];
  }, []);
  const poils = useMemo(() => [-2.2, -1.5, 1.4, 2.1], []);
  return (
    <group>
      {epi.map((g, i) => <mesh key={i} geometry={g} castShadow receiveShadow><meshPhysicalMaterial color="#8a5a3d" roughness={0.6} /></mesh>)}
      <mesh geometry={derme} castShadow receiveShadow><meshPhysicalMaterial color={new THREE.Color('#e8a595').lerp(new THREE.Color('#d8503f'), rouge * 0.75)} roughness={0.55} clearcoat={0.25} /></mesh>
      <mesh geometry={gras} castShadow receiveShadow><meshPhysicalMaterial color="#e3b95c" roughness={0.55} /></mesh>
      {boules.map(([x, y, z, s], i) => <mesh key={i} position={[x, y, z]} scale={[s, s, 0.08]} geometry={BOULE}><meshPhysicalMaterial color="#f3cf72" roughness={0.35} clearcoat={0.6} /></mesh>)}
      {poils.map((x) => <mesh key={x} position={[x + 0.12, H1 + 0.12, 0.7]} rotation={[0, 0, -0.35]} castShadow><cylinderGeometry args={[0.012, 0.022, 1.1, 8]} /><meshStandardMaterial color="#1d1512" /></mesh>)}
    </group>
  );
}
const VMAX = 150;
const COQUE = new THREE.SphereGeometry(0.062, 14, 10);
const BACILLE = new THREE.CapsuleGeometry(0.036, 0.12, 5, 10);
const CRISTAL = new THREE.OctahedronGeometry(0.05, 0);
/** Emplacements des microbes : d'abord au fond de l'entaille, puis dans le derme autour. */
const NICHES = (() => { const r = alea(21); return Array.from({ length: VMAX }, (_, i) => { const u = i / VMAX; const a = i * 2.39996; const R = 0.16 + 1.12 * Math.sqrt(u); return [Math.cos(a) * R * 1.12, 2.28 + Math.sin(a) * R * 0.52 - 0.1 * u, 1.02 + r() * 0.16, r() * 6.28]; }).filter(([x, y]) => y < 2.95 - 0.1 * Math.abs(x)); })();
function Germes({ m, r }) {
  const etat = useRef({ n: 0 });
  const geo = m.germe === 'tetanos' ? BACILLE : COQUE;
  return (
    <Copies key={m.germe} n={NICHES.length} geo={geo} poser={(o, t, i, dt) => {
      if (i === 0) etat.current.n += (r.microbesPlaie - etat.current.n) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 6));
      const [x, y, z, w] = NICHES[i];
      const vit = lisse(0, 1, etat.current.n - i * (VMAX / NICHES.length) + 0.4);
      o.position.set(x + Math.sin(t * 1.1 + w) * 0.018, y + Math.cos(t + w) * 0.018, z); o.rotation.set(0, 0, w + Math.sin(t * 0.7 + w) * 0.3); o.scale.setScalar(Math.max(1e-4, vit));
    }}><meshPhysicalMaterial color={m.germe === 'tetanos' ? '#a03f86' : '#f2b01e'} roughness={0.35} clearcoat={0.8} emissive={m.germe === 'tetanos' ? '#5c1c4b' : '#8a5a00'} emissiveIntensity={0.35} /></Copies>
  );
}
/** Globules blancs : ils sortent du vaisseau, rejoignent la plaie et avalent des microbes. */
function Phagocytes({ m, r }) {
  const l = useRef([]);
  const part = useRef(0);
  const N = 9;
  const buts = useMemo(() => Array.from({ length: N }, (_, i) => { const a = i * 2.4 + 0.5; const R = 0.2 + 0.32 * Math.sqrt(i); return [Math.cos(a) * R * 1.15, 2.2 + Math.sin(a) * R * 0.5]; }), []);
  useAnime((t, dt) => {
    part.current += (r.globules - part.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 4));
    l.current.forEach((g, i) => {
      if (!g) return;
      const u = lisse(i / N, (i + 1.6) / N, part.current * 1.17);
      const [bx, by] = buts[i];
      const x0 = -2.2 + i * 0.5;
      g.position.set(x0 + (bx - x0) * u + Math.sin(t * 0.9 + i) * 0.07 * u, 1.28 + (by - 1.28) * u + Math.cos(t * 0.8 + i * 2) * 0.05 * u, 1.2 + 0.12 * (i % 2));
      g.scale.setScalar(Math.max(1e-4, 0.235 * lisse(0, 0.15, u)));
      g.children[1].visible = u > 0.7;
    });
  });
  return Array.from({ length: N }, (_, i) => <group key={i} ref={(g) => { l.current[i] = g; }}><Leucocyte type="polynucleaire" rotation={[0, 0, i]} /><group>{[0, 2.1, 4.2].map((a) => <mesh key={a} position={[Math.cos(a + i) * 0.5, Math.sin(a + i) * 0.5, 0.55]} geometry={m.germe === 'tetanos' ? BACILLE : COQUE} scale={3.2}><meshStandardMaterial color={m.germe === 'tetanos' ? '#a03f86' : '#f2b01e'} /></mesh>)}</group></group>);
}
/** Ce qui passe dans le sang : microbes (septicémie) ou toxine (toxémie). */
function DansLeSang({ m, r }) {
  const l = useMemo(() => { const g = alea(8); return Array.from({ length: 60 }, () => [g(), g(), g()]); }, []);
  const tox = m.germe === 'tetanos';
  const part = tox ? Math.min(1, r.toxine / 0.9) : r.sang;
  return (
    <Copies key={m.germe} n={60} geo={tox ? CRISTAL : COQUE} poser={(o, t, i) => {
      const [a, b, c] = l[i];
      const vu = b < part ? 1 : 0;
      const u = (a + t * 0.11) % 1;
      const descend = lisse(0, 0.35, u);
      const x = (c - 0.5) * 1.3 + Math.max(0, u - 0.35) * 4.6;
      o.position.set(x, 2.05 - descend * 0.86 + (b - 0.5) * 0.3 + (b * 7 % 1 - 0.5) * 0.3, 1.18 + 0.1 * c); o.rotation.set(t + i, t * 0.8, 0); o.scale.setScalar(Math.max(1e-4, vu * Math.min(1, u * 9, (1 - u) * 9) * (tox ? 1.15 : 1)));
    }}><meshStandardMaterial color={tox ? '#8d35ff' : '#f2b01e'} emissive={tox ? '#6a14e0' : '#8a5a00'} emissiveIntensity={0.7} /></Copies>
  );
}
function Plaie({ m, r, actions, sel }) {
  const soigne = m.soin !== null && m.temps >= m.soin;
  const dessiner = (g, l, h) => {
    const pts = [];
    for (let i = 0; i <= 96; i++) { const t = (m.temps * i) / 96; const p = plaie(m.germe, m.defenses, m.soin, t); pts.push([t, p]); }
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: HEURES_PLAIE, pas: 4 }, axeY: { min: 0, max: 160, pas: 40 }, titreX: 'temps après la blessure (h)', titreY: 'millions de microbes', series: [{ couleur: '#9fe0ff', points: pts.map(([t, p]) => [t, p.globules * 100]) }, { couleur: '#ffd166', points: pts.map(([t, p]) => [t, p.microbes]) }] });
    g.textAlign = 'right'; g.font = `800 ${h * 0.06}px system-ui, sans-serif`; g.fillStyle = '#ffd166'; g.fillText('microbes', l * 0.95, h * 0.1); g.fillStyle = '#9fe0ff'; g.fillText('globules blancs (%)', l * 0.95, h * 0.18, l * 0.4);
  };
  const grave = r.issue === 'septicemie' || r.issue === 'toxemie';
  return (
    <group position={[-0.95, 0, 0]}>
      <Interactif nom="Peau coupée au niveau de la plaie" onSelect={() => actions.auMateriel('coupe-plaie')} actif={sel === 'coupe-plaie'} halo={false} hauteurNom={3.8}>
        <Peau rouge={Math.min(1, r.microbesPlaie / 90)} />
        <group position={[0, 1.18, 0.98]} scale={0.4}><ParoiVaisseau l={13.2} r={0.95} ep={0.2} /><Ecoulement l={13.2} r={0.9} nombre={85} taille={0.21} vitesse={1.1} blancs={[]} plaquettes={8} /></group>
        <Germes m={m} r={r} /><Phagocytes m={m} r={r} /><DansLeSang m={m} r={r} />
        {soigne && <mesh position={[0, 2.62, 0.35]} scale={[0.62, 0.42, 0.75]} geometry={BOULE}><meshPhysicalMaterial color="#8a4412" transparent opacity={0.42} roughness={0.1} clearcoat={1} depthWrite={false} /></mesh>}
      </Interactif>
      <Interactif nom="Antiseptique" onSelect={() => actions.soigner()} actif={sel === 'flacon-antiseptique'} halo={false} hauteurNom={1.3} position={[3.15, 0, 1.15]}><FlaconCompteGouttes etiquette="Solution iodée" scale={9.5} /></Interactif>
      <Ecriteau texte={m.germe === 'tetanos' ? 'bacille du tétanos' : 'staphylocoque'} sous="un point : un million de microbes" l={1.75} h={0.42} position={[-1.55, 0, 1.35]} />
      <Ecriteau texte={m.temps ? cap(ISSUES[r.issue].split(' : ')[0]) : 'Plaie toute fraîche'} sous={m.temps ? (ISSUES[r.issue].split(' : ')[1] ?? `${fr(r.microbesPlaie, 1)} millions de microbes`) : 'un million de microbes'} fond={grave ? '#fde0d8' : r.issue === 'guerison' ? '#dff5e5' : '#fdfbf4'} l={2.1} h={0.42} position={[0.55, 0, 1.35]} />
      <Interactif nom="Courbe de l’infection" onSelect={() => actions.auMateriel('courbe-plaie')} actif={sel === 'courbe-plaie'} halo={false} hauteurNom={2} position={[4.35, 0, -1]} rotation={[0, -0.28, 0]}><Moniteur dessiner={dessiner} cle={`${m.germe}${m.defenses}${m.soin}${Math.round(m.temps * 6)}`} l={3.2} h={2.1} pied={2.1} /></Interactif>
    </group>
  );
}

// ——— Protections
const cylindre = (a, b, h, n = 28) => <cylinderGeometry args={[a, b, h, n]} />;
const Gant = ({ s = 1, ...p }) => (
  <group {...p} scale={[s, 1, 1]}>
    <mesh position={[0, 0.28, 0]} scale={[0.17, 0.2, 0.07]} geometry={BOULE} castShadow><meshPhysicalMaterial color="#5fb0e8" roughness={0.45} clearcoat={0.4} /></mesh>
    <mesh position={[0, 0.07, 0]} castShadow>{cylindre(0.12, 0.15, 0.2)}<meshPhysicalMaterial color="#5fb0e8" roughness={0.45} clearcoat={0.4} /></mesh>
    {[[-0.115, 0.5, 0.14, 0.2], [-0.04, 0.55, 0.04, 0.24], [0.04, 0.54, -0.04, 0.22], [0.115, 0.48, -0.14, 0.17], [-0.2, 0.32, 0.75, 0.14]].map(([x, y, a, l], i) => <mesh key={i} position={[x, y, 0]} rotation={[0, 0, a]} castShadow><capsuleGeometry args={[0.036, l, 8, 14]} /><meshPhysicalMaterial color="#5fb0e8" roughness={0.45} clearcoat={0.4} /></mesh>)}
  </group>
);
const CIL = (() => { const g = new THREE.CylinderGeometry(0.006, 0.012, 0.2, 6); g.translate(0, 0.1, 0); return g; })();
const Cils = () => (
  <group>
    {Array.from({ length: 6 }, (_, i) => <group key={i} position={[-0.35 + i * 0.14, 0.17, 0]}><mesh castShadow><boxGeometry args={[0.13, 0.32, 0.36]} /><meshPhysicalMaterial color="#eaa3a0" roughness={0.4} clearcoat={0.5} /></mesh><mesh position={[0, -0.04, 0.17]} scale={[0.04, 0.06, 0.03]} geometry={BOULE}><meshStandardMaterial color="#7d3f8c" /></mesh></group>)}
    <Copies n={108} geo={CIL} poser={(o, t, i) => { const [x, z] = [-0.4 + (i % 18) * 0.047, -0.14 + Math.floor(i / 18) * 0.056]; o.position.set(x, 0.33, z); o.rotation.set(0, 0, -0.45 * Math.sin(t * 5 - x * 9)); o.scale.setScalar(1); }}><meshStandardMaterial color="#ffd9cf" roughness={0.5} /></Copies>
    <mesh position={[0, 0.56, 0]}><boxGeometry args={[0.9, 0.07, 0.36]} /><meshPhysicalMaterial color="#b7d98a" transparent opacity={0.5} roughness={0.05} clearcoat={1} /></mesh>
    <Copies n={7} geo={BOULE} poser={(o, t, i) => { o.position.set(-0.42 + ((i / 7 + t * 0.06) % 1) * 0.84, 0.58, -0.1 + (i % 3) * 0.1); o.rotation.set(0, 0, 0); o.scale.setScalar(0.024); }}><meshStandardMaterial color="#f2b01e" /></Copies>
  </group>
);
function Masque() {
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(0.86, 0.5, 40, 40); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y] = [p.getX(i), p.getY(i)]; p.setZ(i, 0.22 * Math.cos(x * 3.3) * (1 - 0.7 * (y / 0.25) ** 2 * 0.4) + 0.012 * Math.sin(y * 62)); } g.computeVertexNormals(); return g; }, []);
  return <group position={[0, 0.38, -0.08]} rotation={[-0.2, 0, 0]}><mesh geometry={geo} castShadow><meshStandardMaterial color="#8fcbe6" roughness={0.9} side={THREE.DoubleSide} /></mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.42, 0, 0.0]} rotation={[0, s * 1.2, 0]} scale={[0.7, 1, 1]}><torusGeometry args={[0.2, 0.01, 8, 40]} /><meshStandardMaterial color="#fff" /></mesh>)}</group>;
}
function Oeil() {
  const l = useRef([]);
  useAnime((t) => l.current.forEach((g, i) => { if (!g) return; const u = (t * 0.3 + i / 3) % 1; g.position.y = 0.3 - u * 0.24; g.scale.setScalar(0.04 * Math.min(1, u * 5, (1 - u) * 6 + 0.01)); }));
  return (
    <group>
      <mesh position={[0, 0.42, 0]} geometry={BOULE} scale={[0.27, 0.25, 0.22]} castShadow><meshPhysicalMaterial color="#fbfaf6" roughness={0.12} clearcoat={1} /></mesh><mesh position={[0, 0.42, 0.185]} geometry={BOULE} scale={[0.11, 0.11, 0.045]}><meshPhysicalMaterial color="#4b2a16" roughness={0.1} clearcoat={1} /></mesh><mesh position={[0, 0.42, 0.222]} geometry={BOULE} scale={[0.05, 0.05, 0.02]}><meshStandardMaterial color="#080808" roughness={0.1} /></mesh>
      {[[0.6, 0, Math.PI, 1], [0.24, Math.PI, Math.PI, 1]].map(([y, a], i) => <mesh key={i} position={[0, 0.42 + (y - 0.42) * 0.18, 0.02]} rotation={[0, 0, a]} castShadow><torusGeometry args={[0.31, 0.085, 14, 40, Math.PI]} /><meshStandardMaterial color="#8a5a3d" roughness={0.65} /></mesh>)}
      {[-0.16, 0, 0.15].map((x, i) => <group key={x} ref={(g) => { l.current[i] = g; }} position={[x, 0.2, 0.29]}><mesh geometry={BOULE} scale={[0.8, 1.2, 0.8]}><meshPhysicalMaterial color="#bfe4ff" roughness={0.03} clearcoat={1} transparent opacity={0.85} /></mesh></group>)}
    </group>
  );
}
const COUCHE = bosseler(new THREE.BoxGeometry(0.85, 0.14, 0.5, 24, 4, 16), 0.012, 7, 3);
const Autoclave = () => <group><mesh position={[0, 0.3, 0]} material={inox()} castShadow>{cylindre(0.33, 0.33, 0.52, 44)}</mesh><mesh position={[0, 0.58, 0]} material={inox()} castShadow>{cylindre(0.3, 0.36, 0.07, 44)}</mesh><mesh position={[0, 0.63, 0]} scale={[0.3, 0.09, 0.3]} geometry={BOULE} material={inox()} />{[0, 1.57, 3.14, 4.71].map((a) => <mesh key={a} position={[Math.cos(a + 0.6) * 0.35, 0.56, Math.sin(a + 0.6) * 0.35]} castShadow>{cylindre(0.025, 0.025, 0.14, 12)}<meshStandardMaterial color="#22262c" /></mesh>)}<mesh position={[0, 0.76, 0]} rotation={[1.1, 0, 0]}>{cylindre(0.09, 0.09, 0.03, 28)}<meshStandardMaterial color="#fff" /></mesh><mesh position={[0.02, 0.785, 0.04]} rotation={[-0.45, 0, -0.7]}><boxGeometry args={[0.008, 0.07, 0.004]} /><meshStandardMaterial color="#d32f2f" /></mesh></group>;
const MODELES = {
  autoclave: Autoclave,
  alcool: () => <Flacon etiquette="alcool" sous="70°" couleur="#eaf6ff" niveau={0.75} r={0.23} h={0.6} />,
  peau: () => <group><mesh position={[0, 0.54, 0]} geometry={COUCHE} castShadow><meshStandardMaterial color="#8a5a3d" roughness={0.6} /></mesh><mesh position={[0, 0.34, 0]} castShadow><boxGeometry args={[0.84, 0.28, 0.49]} /><meshPhysicalMaterial color="#e8a595" roughness={0.5} /></mesh><mesh position={[0, 0.12, 0]} castShadow><boxGeometry args={[0.84, 0.18, 0.49]} /><meshPhysicalMaterial color="#f0c866" roughness={0.5} /></mesh></group>,
  gants: () => <group rotation={[-0.12, 0, 0]}><Gant position={[-0.2, 0, 0]} rotation={[0, 0, 0.12]} /><Gant position={[0.22, 0, 0.03]} rotation={[0, 0, -0.12]} s={-1} /></group>,
  larmes: Oeil,
  iode: () => <FlaconCompteGouttes etiquette="Solution iodée" scale={7} />,
  cils: Cils,
  masque: Masque,
};
const BACS = Object.keys(PROTECTIONS);
const TEINTE_BAC = { naturelle: '#3f9d6c', asepsie: '#2f6fd0', antisepsie: '#c0742a' };
function Proteger({ m, actions, sel }) {
  const rang = (id) => OBJETS.filter((x) => m.bacs[x.id] === m.bacs[id]).findIndex((x) => x.id === id);
  const taille = (b) => Math.max(1, OBJETS.filter((x) => m.bacs[x.id] === b).length);
  return (
    <group position={[-0.35, 0, 0]}>
      <mesh position={[0, 1.55, -1.95]} castShadow receiveShadow><boxGeometry args={[6.2, 3.3, 0.08]} />{planche(3, 1.6)}</mesh>
      {[0.32, 1.72].map((y) => <mesh key={y} position={[0, y, -1.5]} castShadow receiveShadow><boxGeometry args={[6.2, 0.07, 0.95]} />{planche(3, 0.5)}</mesh>)}
      <Interactif nom="Trois bacs" onSelect={() => actions.auMateriel('bacs-protection')} actif={sel === 'bacs-protection'} halo={false} hauteurNom={1}>
        {BACS.map((b, i) => (
          <group key={b} position={[(i - 1) * 2.55, 0, 1.1]} onClick={(e) => { e.stopPropagation(); actions.ranger(b); }}>
            <mesh position={[0, 0.05, 0]} castShadow receiveShadow><boxGeometry args={[2.35, 0.1, 1.35]} /><meshPhysicalMaterial color={TEINTE_BAC[b]} roughness={0.45} clearcoat={0.4} /></mesh>
            {[[0, 0.68, 2.35, 0.06], [0, -0.68, 2.35, 0.06], [1.17, 0, 0.06, 1.35], [-1.17, 0, 0.06, 1.35]].map(([x, z, a, c], k) => <mesh key={k} position={[x, 0.17, z]} castShadow><boxGeometry args={[a, 0.24, c]} /><meshPhysicalMaterial color={TEINTE_BAC[b]} roughness={0.45} clearcoat={0.4} /></mesh>)}
            <Ecriteau texte={PROTECTIONS[b].split(' : ')[0]} sous={PROTECTIONS[b].split(' : ')[1] ?? 'du corps'} l={2.1} h={0.42} position={[0, 0.02, 0.74]} />
          </group>
        ))}
      </Interactif>
      {OBJETS.map((x, i) => {
        const b = m.bacs[x.id];
        const n = b ? taille(b) : 1;
        const p = b ? [(BACS.indexOf(b) - 1) * 2.55 + (rang(x.id) - (n - 1) / 2) * Math.min(0.78, 2 / n), 0.1, 1.0] : [-2.3 + (i % 4) * 1.53, i < 4 ? 1.76 : 0.36, -1.45];
        const M = MODELES[x.id];
        return (
          <Interactif key={x.id} nom={cap(x.nom)} onSelect={() => actions.objetProtection(x.id)} actif={m.objet === x.id} halo={false} hauteurNom={1} position={p}>
            <group scale={b ? Math.min(0.95, 2.35 / n) : 1.25}><M /><mesh position={[0, 0.42, 0]}><boxGeometry args={[0.95, 0.9, 0.7]} /><meshBasicMaterial color="#ffd166" transparent opacity={m.objet === x.id ? 0.2 : 0.001} depthWrite={false} /></mesh></group>
            {b && <Pastille ok={b === x.bac} position={[0, 0.95, 0.1]} />}
            {!b && <Ecriteau texte={x.nom.replace('cils et mucus du nez', 'cils et mucus')} l={1.2} h={0.2} position={[0, -0.17, 0.48]} />}
          </Interactif>
        );
      })}
    </group>
  );
}

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  observer: (a) => ({ position: [a < 1 ? 0.3 : 0.35, 2.9, e(a, 13.4, 11.6)], cible: [a < 1 ? 0.3 : 0.35, a < 1 ? 1.5 : 2.05, 0] }),
  entrer: (a) => ({ position: [a < 1 ? 0.3 : 0.4, 1.5, e(a, 4.9, 3.9)], cible: [a < 1 ? 0.3 : 0.4, a < 1 ? 0.65 : 0.82, 0] }),
  culture: (a) => ({ position: [a < 1 ? 0 : 0.1, 3.6, e(a, 14.6, 12.4)], cible: [a < 1 ? 0 : 0.1, a < 1 ? 1.3 : 1.7, 0] }),
  plaie: (a) => ({ position: [a < 1 ? 0.2 : 0.65, 3.2, e(a, 14.2, 12)], cible: [a < 1 ? 0.2 : 0.65, a < 1 ? 1.4 : 1.8, 0] }),
  proteger: (a) => ({ position: [a < 1 ? 0 : 0, 4.4, e(a, 13.6, 11.8)], cible: [a < 1 ? 0 : 0, a < 1 ? 0.4 : 0.55, 0] }),
};
const NOMS = { observer: 'Microscope, loupe géante et étagère des prélèvements', entrer: 'Situation de contagion et corps transparent', culture: 'Culture de bactéries dans une étuve', plaie: 'Peau coupée au niveau d’une plaie infectée', proteger: 'Barrières naturelles, asepsie et antisepsie' };
const VUES = { observer: Observer, entrer: Entrer, culture: Culture, plaie: Plaie, proteger: Proteger };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = VUES[m.poste];
  const dehors = m.poste === 'entrer';
  return (
    <SceneSVT key={dehors ? 'dehors' : 'labo'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={dehors ? { min: 1, max: 10, polaire: 1.54 } : { min: 1.4, max: 18, polaire: 1.55 }} distanceVise={dehors ? 1.8 : 3.8}>
      {dehors ? <Exterieur etendueOmbres={3.4} soleil={[-0.45, 0.66, 0.6]} /> : <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.8} soleil={[-0.45, 0.8, 0.55]} />}
      <V m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

'use client';
// Puberté : croissance d'une fille et d'un garçon, organes, expériences d'ablation, cycle sexuel.
import { useThree } from '@react-three/fiber';
import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { AGE_FIN, BETES, CHANGEMENTS, ORGANES, SEMAINES, caractere, corpsJaune, follicule, jourDuCycle, jourFin, jourOvulation, muqueuse, taille, temperature } from '@/lab-engine/models/puberte/modele';
import { useAnime } from '../figures/Objets3D';
import { Exterieur, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Ecoulement, ParoiVaisseau } from '../svt3d/cellules-sang';
import { Cloture } from '../svt3d/ferme';
import { Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Bulle } from '../svt3d/loupe';
import { Cailloux } from '../svt3d/objets';
import { AppareilFeminin, AppareilMasculin, Ovule, ZONES_FEMININ, ZONES_MASCULIN } from '../svt3d/reproducteurs';
import { Poule, Souris } from '../svt3d/savane';
import { DEFERENT, EPIDIDYME } from '../svt3d/sculpture/anatomie/reproduction-trajets';
import { courbe } from '../svt3d/sculpture/anatomie/outils';
import { bois, repeter, sol } from '../svt3d/textures';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';

const [ROSE, BLEU] = ['#ff8fb8', '#6db4ff'];
/** Personne qui grandit : enfant, puis adulte jeune ; la taille affichée suit la courbe. */
function Jeune({ sexe, age, x }) {
  const cm = taille(sexe, age);
  const grand = age >= (sexe === 'fille' ? 12 : 14);
  const [qui, H] = grand ? (sexe === 'fille' ? ['femme', 1.66] : ['homme', 1.77]) : ['enfant', 1.26];
  return <group position={[x, 0, 0.15]} rotation={[0, -Math.PI / 2, 0]}><Habitant key={qui} qui={qui} allure={sexe === 'fille' ? (grand ? 0 : 5) : 1} teint={sexe === 'fille' ? 1 : 3} taille={cm / 100 / H} detail="proche" phase={x} /></group>;
}
function Toise({ m, r }) {
  const tex = useToile((g, l, h) => { g.fillStyle = '#f4e8cf'; g.fillRect(0, 0, l, h); for (let c = 0; c <= 200; c += 2) { const y = h - (c / 200) * h; const k = c % 10 === 0; g.strokeStyle = '#5b3a1c'; g.lineWidth = k ? 5 : 2; for (const [a, b] of [[0, k ? 0.3 : 0.16], [1, k ? 0.7 : 0.84]]) { g.beginPath(); g.moveTo(l * a, y); g.lineTo(l * b, y); g.stroke(); } if (k && c) { g.fillStyle = '#23323f'; g.font = `800 ${l * 0.2}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${c}`, l / 2, y + (c === 200 ? l * 0.12 : 0)); } } }, 'toise', 256, 1536);
  return (
    <group position={[0, 0, -0.12]}>
      <mesh position={[0, 1.02, -0.03]} castShadow receiveShadow><boxGeometry args={[0.34, 2.06, 0.05]} /><meshStandardMaterial {...repeter(bois('clair'), 0.3, 1.6)} roughness={0.8} /></mesh>
      <mesh position={[0, 1, 0]}><planeGeometry args={[0.28, 2]} /><meshStandardMaterial map={tex} roughness={0.8} /></mesh>
      <mesh position={[0, 0.02, 0.2]} castShadow receiveShadow><boxGeometry args={[1.9, 0.04, 0.75]} /><meshStandardMaterial {...repeter(bois('gris'), 1.4, 0.5)} roughness={0.85} /></mesh>
      {[['fille', -1, r.fille, ROSE], ['garcon', 1, r.garcon, BLEU]].map(([s, k, cm, c]) => <mesh key={s} position={[k * 0.36, cm / 100 + 0.055, 0.12]} castShadow><boxGeometry args={[0.62, 0.025, 0.26]} /><meshStandardMaterial color={c} roughness={0.5} /></mesh>)}
      <Ecriteau texte={`${fr(m.age, 0)} ans`} l={0.42} h={0.17} position={[0, 0.04, 0.6]} />
    </group>
  );
}
function Tableau({ m, position, rotation }) {
  const cle = JSON.stringify([m.classement, m.carte]);
  const tex = useToile((g, l, h) => {
    g.fillStyle = '#1f3d33'; g.fillRect(0, 0, l, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    [['fille', 'Fille'], ['garcon', 'Garçon'], ['deux', 'Les deux']].forEach(([q, t], i) => {
      const x = l * (i + 0.5) / 3;
      g.fillStyle = [ROSE, BLEU, '#ffe08a'][i]; g.font = `800 ${h * 0.09}px system-ui, sans-serif`; g.fillText(t, x, h * 0.08);
      if (i) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo((l * i) / 3, h * 0.03); g.lineTo((l * i) / 3, h * 0.78); g.stroke(); }
      CHANGEMENTS.filter((c) => m.classement[c.id] === q).forEach((c, j) => { const y = h * (0.2 + j * 0.115); const ok = c.qui === q; g.fillStyle = ok ? '#f6fff8' : '#ffd2c4'; g.fillRect(x - l * 0.145, y - h * 0.045, l * 0.29, h * 0.09); g.fillStyle = ok ? '#14532d' : '#9a2b10'; g.font = `700 ${h * 0.055}px system-ui, sans-serif`; g.fillText(`${c.court}${ok ? '' : ' ?'}`, x, y + 2, l * 0.27); });
    });
    const c = CHANGEMENTS[m.carte];
    g.fillStyle = '#fffaf0'; g.fillRect(l * 0.04, h * 0.82, l * 0.92, h * 0.14);
    g.fillStyle = '#10233f'; g.font = `800 ${h * 0.066}px system-ui, sans-serif`; g.fillText(c ? `Carte : ${c.texte}` : 'Toutes les cartes sont posées', l / 2, h * 0.895, l * 0.88);
  }, cle, 1024, 700);
  return (
    <group position={position} rotation={rotation}>
      {[-0.8, 0.8].map((x) => <mesh key={x} position={[x, 0.9, -0.05]} castShadow><boxGeometry args={[0.06, 1.8, 0.06]} /><meshStandardMaterial {...repeter(bois('gris'), 0.3, 1.5)} roughness={0.9} /></mesh>)}
      <mesh position={[0, 1.25, 0]} castShadow><boxGeometry args={[1.95, 1.36, 0.05]} /><meshStandardMaterial {...repeter(bois('clair'), 1.5, 1)} roughness={0.8} /></mesh>
      <mesh position={[0, 1.25, 0.028]}><planeGeometry args={[1.85, 1.265]} /><meshStandardMaterial map={tex} roughness={0.85} /></mesh>
    </group>
  );
}
function Croissance({ m, r, actions, sel }) {
  const etroit = useThree((s) => s.size.width < s.size.height);
  const dessiner = (g, l, h) => dessinerGraphe(g, l, h, { axeX: { min: 9, max: 17, pas: 2 }, axeY: { min: 120, max: 180, pas: 20 }, titreX: 'âge (ans)', titreY: 'taille (cm)', series: ['fille', 'garcon'].map((s, i) => ({ couleur: [ROSE, BLEU][i], points: Array.from({ length: Math.round((m.age - 9) * 4) + 1 }, (_, k) => [9 + k / 4, taille(s, 9 + k / 4)]) })) });
  return (
    <group>
      <Interactif nom="Toise" onSelect={() => actions.age(m.age >= AGE_FIN ? 9 : m.age + 1)} actif={sel === 'toise'} halo={false} hauteurNom={2.2} position={[etroit ? 0 : -0.72, 0, 0]}>
        <Toise m={m} r={r} />
        <Jeune sexe="fille" age={m.age} x={-0.48} />
        <Jeune sexe="garcon" age={m.age} x={0.48} />
      </Interactif>
      <Interactif nom="Courbe de taille" onSelect={() => actions.auMateriel('courbe-taille')} actif={sel === 'courbe-taille'} halo={false} hauteurNom={2} position={etroit ? [-1.05, 0, -1.7] : [0.62, 0, -0.95]} rotation={[0, etroit ? 0.15 : -0.08, 0]}><Moniteur dessiner={dessiner} cle={`${m.age}`} l={1.35} h={0.95} pied={0.95} /></Interactif>
      <Interactif nom="Tableau des changements" onSelect={() => actions.auMateriel('tableau-puberte')} actif={sel === 'tableau-puberte'} halo={false} hauteurNom={2.1} position={etroit ? [1.0, 0, -1.7] : [2.2, 0, -0.75]} rotation={[0, etroit ? -0.15 : -0.38, 0]}><Tableau m={m} /></Interactif>
      <Neem position={[-3.6, 0, -4.6]} graine={6} />
      <Neem position={[4.2, 0, -5.4]} graine={3} />
      <Herbes zone={(a) => [(a() - 0.5) * 9, -2.3 - a() * 3]} nombre={260} hauteur={[0.08, 0.26]} graine={5} largeur={0.01} />
      <Cailloux zone={(a) => [(a() - 0.5) * 6, (a() - 0.45) * 4]} nombre={60} taille={[0.006, 0.022]} />
    </group>
  );
}

// ——— Organes
const sortie = [[0.5, 1.2, 0.15], [0, 0.2, 0.2], [0, -2, 0.2], [0, -4.5, 0.2], [0, -7.2, 0.2]];
const voieM = courbe([[3.4, -5.4, 0.2], [3.5, -4.2, 0.2], ...EPIDIDYME.slice(1), ...DEFERENT.slice(1).map(([x, y, z]) => [x, y, z + 0.35]), ...sortie]);
function Voyageurs() {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => { for (let i = 0; i < 26; i++) { const u = (i / 26 + t * 0.05) % 1; const p = voieM.pos(u); const d = voieM.dir(u); o.position.set(p[0] + Math.sin(t * 6 + i) * 0.05, p[1], p[2] + 0.28); o.rotation.set(0, 0, Math.atan2(d[1], d[0])); o.scale.set(0.2, 0.1, 0.1); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); } ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[undefined, undefined, 26]} frustumCulled={false} renderOrder={4}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#fffbe6" emissive="#9fd0ff" emissiveIntensity={0.55} /></instancedMesh>;
}
function OvuleVoyage() {
  const ref = useRef();
  const pos = useRef(0);
  const t0 = useRef(null);
  useAnime((t) => { t0.current ??= t; pos.current = ((t - t0.current) * 0.12) % 1; ref.current?.position.set(...voieF.pos(pos.current)); });
  return <group ref={ref}><Ovule t={0} r={0.24} position={[0, 0, 0.12]} /></group>;
}
const voieF = courbe([[5.3, 0.95, 0.4], [5.9, 1.5, 0.5], [5.95, 2.2, 0.2], [6.5, 2.8, 0.15], [6.3, 3.75, 0.1], [5.2, 4.5, 0.1], [3.9, 4.65, 0.1], [2.7, 4.35, 0.1], [1.7, 3.95, 0.1], [0.5, 3.5, 0.1]]);
export function Support({ l = 4.6, h = 5.1 }) {
  return (
    <>
      <mesh position={[0, h / 2 + 0.12, -0.75]} castShadow receiveShadow><boxGeometry args={[l, h, 0.08]} /><meshStandardMaterial color="#1b2f55" roughness={0.75} /></mesh>
      <mesh position={[0, 0.07, -0.35]} castShadow receiveShadow><boxGeometry args={[l + 0.2, 0.14, 1.5]} /><meshStandardMaterial {...repeter(bois('clair'), 3, 0.8)} roughness={0.7} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * l * 0.46, h / 2, -0.7]} material={inox()} castShadow><cylinderGeometry args={[0.05, 0.05, h, 14]} /></mesh>)}
    </>
  );
}
/** Zones invisibles à toucher, regroupées par organe. */
export function Zones({ zones, noms, choisi, trouves = [], onSelect, etiquettes }) {
  return Object.entries(zones).map(([id, l]) => (
    <Interactif key={id} nom={noms[id]} onSelect={() => onSelect(id)} actif={choisi === id} halo={false} hauteurNom={etiquettes?.[id]?.[1] ?? l[0][1]} position={etiquettes?.[id]?.[0] ?? l[0][0]}>
      {l.map(([c, r], i) => { const o = etiquettes?.[id]?.[0] ?? l[0][0]; return <mesh key={i} position={[c[0] - o[0], c[1] - o[1], c[2] - o[2]]}><sphereGeometry args={[r, 14, 10]} /><meshBasicMaterial color={trouves.includes(id) ? '#7ee0a4' : '#ffd166'} transparent opacity={choisi === id ? 0.26 : 0.001} depthWrite={false} /></mesh>; })}
    </Interactif>
  ));
}
const NOMS_ORG = Object.fromEntries(ORGANES.map((o) => [o.id, o.nom]));
function Organes({ m, actions }) {
  const f = m.appareil === 'feminin';
  const q = ORGANES.filter((o) => !m.trouves.includes(o.id));
  const dessiner = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h);
    g.textAlign = 'left'; g.textBaseline = 'middle';
    const o = ORGANES.find((x) => x.id === m.organe);
    const ligne = (t, y, c, k, w = 700) => { g.fillStyle = c; g.font = `${w} ${h * k}px system-ui, sans-serif`; const mots = t.split(' '); let li = ''; for (const z of mots) { if (g.measureText(`${li} ${z}`).width > l * 0.9) { g.fillText(li, l * 0.05, h * y); y += k * 1.2; li = z; } else li = li ? `${li} ${z}` : z; } g.fillText(li, l * 0.05, h * y); };
    ligne(o ? o.nom : 'Touche un organe', 0.11, '#ffd166', 0.1, 800);
    if (o) ligne(o.role, 0.25, '#ffffff', 0.075);
    ligne(q.length ? 'À trouver :' : 'Tout est trouvé, bravo !', 0.56, '#7ee0a4', 0.075, 800);
    if (q.length) ligne(q[0].question, 0.68, '#cfe2ff', 0.075);
  };
  const s = 0.37;
  return (
    <group position={[-0.55, 0, 0]}>
      <Support l={5.4} h={5.4} />
      <group position={f ? [0, 3.25, 0] : [0, 2.95, 0.02]} scale={s}>
        {f ? <AppareilFeminin grand={14} mm={5} /> : <AppareilMasculin />}
        <Zones zones={f ? ZONES_FEMININ : ZONES_MASCULIN} noms={NOMS_ORG} choisi={m.organe} trouves={m.trouves} onSelect={actions.toucher} />
        {m.trajet && (f ? <OvuleVoyage /> : <Voyageurs />)}
      </group>
      <Ecriteau texte={f ? 'appareil féminin' : 'appareil masculin'} sous="modèle ouvert, vu de face" l={1.9} h={0.42} position={[-1.7, 0.14, 0.5]} />
      <Interactif nom="Écran des rôles" onSelect={() => actions.auMateriel('ecran-roles')} halo={false} hauteurNom={2.4} position={[3.9, 0, -0.45]} rotation={[0, -0.28, 0]}><Moniteur dessiner={dessiner} cle={`${m.organe}${m.trouves}`} l={2.3} h={1.9} pied={2.15} /></Interactif>
    </group>
  );
}

// ——— Ablation
const { smoothstep } = THREE.MathUtils;
/** Coq dont la crête et les barbillons rapetissent : `k` de 0 (crête réduite) à 1 (normale) ; `vif` : il chante. */
function CoqMesure({ k, vif, ...props }) {
  const mod = useRef(null);
  const gorge = useRef(0);
  const vu = useRef(k);
  const recu = useCallback((x) => {
    if (!x) { mod.current = null; return; }
    const p = x.peaux[0].mesh;
    const g = new THREE.BufferGeometry();
    for (const n of Object.keys(p.geometry.attributes)) g.setAttribute(n, n === 'position' ? p.geometry.attributes.position.clone() : p.geometry.attributes[n]);
    g.setIndex(p.geometry.index);
    g.boundingSphere = p.geometry.boundingSphere;
    p.geometry = g;
    const [pos, col] = [g.attributes.position, g.attributes.color];
    const l = [];
    for (let i = 0; i < pos.count; i++) { const [a, b, c] = [pos.getX(i), pos.getY(i), pos.getZ(i)]; const [r, v] = [col.getX(i), col.getY(i)]; if (a < 0.095 || r < 0.09 || v > r * 0.45) continue; const cr = smoothstep(b, 0.384, 0.4); const ba = 1 - smoothstep(b, 0.335, 0.346); if (cr + ba > 0.01) l.push([i, a, b, c, cr, ba]); }
    mod.current = { x, pos, l };
    vu.current = -1;
  }, []);
  useAnime((t, dt) => {
    const M = mod.current;
    if (!M) return;
    if (Math.abs(vu.current - k) > 0.002) { vu.current = k; for (const [i, a, b, c, cr, ba] of M.l) { const q = 1 - k; M.pos.setXYZ(i, a + (0.139 - a) * 0.4 * q * cr, b + (0.386 - b) * 0.86 * q * cr + (0.345 - b) * 0.75 * q * ba, c); } M.pos.needsUpdate = true; }
    const chante = vif ? smoothstep(Math.sin(t * 0.8), 0.72, 0.9) : 0;
    gorge.current += (chante - gorge.current) * (dt >= 1 ? 1 : Math.min(1, dt * 6));
    const { corps, cou, tete, bec } = M.x.os;
    corps.rotation.z = (vif ? 0.1 : -0.06) + gorge.current * 0.22;
    cou.rotation.z += gorge.current * 0.25 - (vif ? 0 : 0.12);
    tete.rotation.z += gorge.current * 0.35;
    if (bec) bec.rotation.z = 0;
  });
  return <group {...props}><Poule nom="coq" onModele={recu} /></group>;
}
/** Hormones dans un vaisseau : grains jaunes portés par le sang. */
function Hormones({ part }) {
  const ref = useRef();
  const l = useMemo(() => { const r = alea(4); return Array.from({ length: 26 }, () => [r(), r(), r(), r()]); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => { l.forEach(([a, b, c, d], i) => { o.position.set((((a + t * 0.09) % 1) - 0.5) * 2, (b - 0.5) * 0.62, 0.14 + 0.2 * c); o.scale.setScalar(i / 26 < part ? 0.032 + 0.018 * d : 0.0001); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[undefined, undefined, 26]} frustumCulled={false}><octahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#ffd43b" emissive="#ffb300" emissiveIntensity={0.7} /></instancedMesh>;
}
const LoupeSang = ({ part, ...props }) => (
  <group {...props}>
    <Bulle rayon={0.78} fond="#7d3a34"><ParoiVaisseau l={2.05} r={0.42} ep={0.06} ouverture={2} /><Ecoulement l={2} r={0.38} nombre={20} blancs={[]} plaquettes={0} vitesse={0.18} taille={0.1} /><Hormones part={part} /></Bulle>
    <mesh position={[0, -1.35, -0.2]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, 1.1, 12]} /></mesh>
  </group>
);
/** Utérus de souris (deux cornes), largeur en mm. */
function UterusSouris({ mm }) {
  const geo = useMemo(() => { const c = [1, -1].map((s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, -0.75, 0], [0, -0.35, 0], [s * 0.28, 0.05, 0], [s * 0.62, 0.35, 0], [s * 0.72, 0.62, 0]].map((p) => new THREE.Vector3(...p))), 50, mm * 0.052, 18, false)); return c; }, [mm]);
  return <group position={[0, 0.08, 0.05]}>{geo.map((g, i) => <mesh key={i} geometry={g} castShadow><meshPhysicalMaterial color="#d4766c" roughness={0.4} clearcoat={0.7} /></mesh>)}</group>;
}
function Case({ m, traite, x, z, actions, sel }) {
  const b = BETES[m.bete];
  const t = traite ? m.traitement : 'temoin';
  const v = caractere(m.bete, t, m.semaine);
  const k = (v - b.reduit) / (b.normal - b.reduit);
  const part = t === 'ablation' ? Math.max(0, 1 - m.semaine) : 0.75;
  const id = traite ? 'animal-opere' : 'animal-temoin';
  const nom = !traite || m.traitement === 'temoin' ? 'témoin' : { ablation: 'ablation', greffe: 'greffe', hormone: 'injections' }[t];
  return (
    <group position={[x, 0, z]}>
      <Interactif nom={traite ? 'Animal opéré' : 'Animal témoin'} onSelect={() => actions.auMateriel(id)} actif={sel === id} halo={false} hauteurNom={2.4}>
        {m.bete === 'coq' ? <CoqMesure key={id} k={k} vif={t !== 'ablation' || m.semaine < 2} position={[-0.35, 0.06, 0.15]} scale={4.5} /> : <Souris position={[-0.35, 0.06, 0.5]} rotation={[0, 0.35, 0]} scale={21} />}
      </Interactif>
      {m.bete === 'souris' && <group position={[-0.65, 2.35, -0.6]}><Bulle rayon={0.72} fond="#7b3f55"><UterusSouris mm={v} /></Bulle><mesh position={[0, -1.4, -0.2]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, 1.4, 12]} /></mesh></group>}
      <Interactif nom="Hormones dans le sang" onSelect={() => actions.auMateriel('loupe-hormone')} actif={sel === 'loupe-hormone'} halo={false} hauteurNom={0.95} position={[1.12, m.bete === 'coq' ? 2.6 : 2.35, -0.6]}><LoupeSang part={part} /></Interactif>
      <Ecriteau texte={nom} sous={`${m.bete === 'coq' ? 'crête' : 'utérus'} ${fr(v, 1)} ${b.unite}`} l={1.5} h={0.46} position={[-0.1, 0, 2.15]} />
      {t === 'greffe' && m.bete === 'coq' && <mesh position={[0.02, 1.32, 0.5]}><sphereGeometry args={[0.1, 18, 12]} /><meshPhysicalMaterial color="#f3d6b6" emissive="#ffb870" emissiveIntensity={0.25} roughness={0.4} clearcoat={0.6} /></mesh>}
      {t === 'hormone' && <Seringue position={[0.95, 0.2, 0.95]} rotation={[0, 0.5, 0]} />}
    </group>
  );
}
const Seringue = (p) => (
  <group {...p}>
    <mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.09, 0.09, 0.6, 24]} /><meshPhysicalMaterial color="#eaf4ff" transparent opacity={0.45} roughness={0.1} clearcoat={1} depthWrite={false} /></mesh>
    <mesh position={[0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.075, 0.075, 0.38, 20]} /><meshStandardMaterial color="#ffd43b" /></mesh>
    <mesh position={[-0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={plastiqueNoir()}><cylinderGeometry args={[0.025, 0.025, 0.36, 12]} /></mesh>
    <mesh position={[-0.6, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={plastiqueNoir()}><cylinderGeometry args={[0.09, 0.09, 0.03, 20]} /></mesh>
    <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()}><cylinderGeometry args={[0.008, 0.008, 0.42, 8]} /></mesh>
  </group>
);
function Ablation({ m, actions, sel }) {
  const b = BETES[m.bete];
  const sable = useMemo(() => repeter(sol('sable'), 2.2, 1.2), []);
  const dessiner = (g, l, h) => {
    const pts = (t) => Array.from({ length: Math.round(m.semaine * 4) + 1 }, (_, i) => [i / 4, caractere(m.bete, t, i / 4)]);
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: SEMAINES, pas: 2 }, axeY: { min: 0, max: m.bete === 'coq' ? 8 : 4, pas: m.bete === 'coq' ? 2 : 1 }, titreX: 'semaines', titreY: `${m.bete === 'coq' ? 'crête' : 'utérus'} (${b.unite})`, series: [{ couleur: '#7ee0a4', points: pts('temoin') }, { couleur: '#ffd166', points: pts(m.traitement).map(([x, y]) => [x, y - (m.traitement === 'ablation' ? 0 : b.normal * 0.02)]) }] });
  };
  return (
    <group position={[0, 0, 0.2]}>
      <mesh position={[0, 0.02, 0.1]} receiveShadow castShadow><boxGeometry args={[7, 0.08, 3.6]} /><meshStandardMaterial {...sable} roughness={0.95} /></mesh>
      <group position={[0, 0.04, 0.1]} scale={2}><Cloture largeur={3.5} profondeur={1.8} hauteur={0.42} /></group>
      <mesh position={[0, 0.45, 0.1]} castShadow><boxGeometry args={[0.06, 0.8, 3.4]} /><meshStandardMaterial {...repeter(bois('gris'), 2, 0.4)} roughness={0.9} /></mesh>
      <Case m={m} x={-1.75} z={0.1} actions={actions} sel={sel} />
      <Case m={m} traite x={1.75} z={0.1} actions={actions} sel={sel} />
      <Interactif nom="Écran des mesures" onSelect={() => actions.auMateriel('ecran-ablation')} halo={false} hauteurNom={2} position={[0.45, 0, -2.7]}><Moniteur dessiner={dessiner} cle={`${m.bete}${m.traitement}${m.semaine.toFixed(1)}`} l={2.6} h={1.6} pied={3.3} /></Interactif>
    </group>
  );
}

// ——— Cycle
function Cycle({ m, r, actions, sel }) {
  const o = r.ovulation;
  const j = jourDuCycle(m.jour, m.duree, m.enceinte);
  const [g2, cj, mu] = [follicule(m.jour, m.duree, m.enceinte), corpsJaune(m.jour, m.duree, m.enceinte), muqueuse(m.jour, m.duree, m.enceinte)];
  const route = (j - o) / 5;
  const cle = `${m.jour.toFixed(1)}${m.duree}${m.enceinte}${m.marque}`;
  const N = jourFin(m.duree);
  const dessiner = (g, l, h) => {
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: 40, pas: 5 }, axeY: { min: 36, max: 37.6, pas: 0.4 }, titreX: 'jours', titreY: 'température au réveil (°C)', series: [{ couleur: '#ffd166', points: Array.from({ length: Math.floor(m.jour) }, (_, i) => [i + 1, temperature(i + 1, m.duree, m.enceinte)]) }] });
    const X = (x) => l * 0.115 + (x / 40) * (l - l * 0.145);
    for (let i = 1; i <= Math.min(N, Math.floor(m.jour)); i++) { const c = jourDuCycle(i, m.duree, m.enceinte); if (c <= 5) { g.fillStyle = '#ff5c6c'; g.fillRect(X(i - 1), h * 0.8, X(1) - X(0), h * 0.05); } }
    if (m.marque) { g.strokeStyle = m.marque === o ? '#7ee0a4' : '#ff8a6b'; g.lineWidth = 6; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(X(m.marque), h * 0.14); g.lineTo(X(m.marque), h * 0.86); g.stroke(); g.setLineDash([]); }
  };
  const force = j < 6 ? (j < 5.5 ? 0.9 : 0.4) : 0;
  return (
    <group position={[-0.35, 0, 0]}>
      <Support l={4.9} h={4.5} />
      <group position={[0, 2.62, -0.08]} scale={0.335}>
        <AppareilFeminin grand={g2} jaune={cj} mm={mu} regles={force} />
        {j >= o && route <= 1 && <Ovule t={Math.max(0, route)} r={0.24} />}
        <Zones zones={{ ovaire: ZONES_FEMININ.ovaire.slice(0, 1), uterus: ZONES_FEMININ.uterus }} noms={{ ovaire: 'Ovaire', uterus: 'Muqueuse de l’utérus' }} choisi={sel === 'ovaire-cycle' ? 'ovaire' : sel === 'uterus-cycle' ? 'uterus' : null} onSelect={(id) => actions.auMateriel(id === 'ovaire' ? 'ovaire-cycle' : 'uterus-cycle')} />
      </group>
      <Interactif nom="Température au réveil" onSelect={() => actions.auMateriel('thermometre-cycle')} actif={sel === 'thermometre-cycle'} halo={false} hauteurNom={2.2} position={[3.85, 0, -0.6]} rotation={[0, -0.25, 0]}><Moniteur dessiner={dessiner} cle={cle} l={2.75} h={1.9} pied={2.1} /></Interactif>
      <Thermometre position={[2.95, 0.09, 1.25]} t={r.temperature} />
      <Ecriteau texte={m.jour > m.duree && !m.enceinte ? `jour ${Math.floor(j)} du cycle suivant` : `jour ${Math.floor(m.jour)}`} sous={{ regles: 'règles', avant: 'avant l’ovulation', ovulation: 'ovulation', apres: 'après l’ovulation', grossesse: 'pas de règles' }[r.phase]} l={2.1} h={0.5} position={[-1.3, 0.14, 0.5]} />
    </group>
  );
}
function Thermometre({ t, ...props }) {
  const l = ((t - 35.5) / 2.5) * 0.9;
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.075, 1.3, 10, 24]} /><meshPhysicalMaterial color="#f4faff" roughness={0.1} clearcoat={1} transparent opacity={0.6} depthWrite={false} /></mesh>
      <mesh position={[-0.35 + l / 2, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.026, 0.026, l + 0.35, 14]} /><meshStandardMaterial color="#d3201c" /></mesh>
      <mesh position={[-0.62, 0, 0]}><sphereGeometry args={[0.07, 18, 14]} /><meshStandardMaterial color="#d3201c" /></mesh>
    </group>
  );
}
const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  croissance: (a) => ({ position: [a < 1 ? 0 : 0.55, 1.6, e(a, 6.2, 4.3)], cible: [a < 1 ? 0 : 0.55, a < 1 ? 0.75 : 0.85, -0.2] }),
  organes: (a) => ({ position: [a < 1 ? -0.55 : 0.75, 3, e(a, 12.6, 10.4)], cible: [a < 1 ? -0.55 : 0.75, a < 1 ? 1.9 : 2.3, 0] }),
  ablation: (a) => ({ position: [0, 3.4, e(a, 12, 11)], cible: [0, a < 1 ? 1.2 : 1.75, 0] }),
  cycle: (a) => ({ position: [a < 1 ? 0.6 : 1.0, 2.9, e(a, 11.8, 9.6)], cible: [a < 1 ? 0.6 : 1.0, a < 1 ? 1.5 : 1.95, 0] }),
};
const NOMS = { croissance: 'Une fille et un garçon grandissent devant une toise', organes: 'Modèle ouvert d’un appareil reproducteur', ablation: 'Animal témoin et animal opéré', cycle: 'Ovaire, utérus et température au cours du cycle' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const p = { m, r, actions, sel };
  const dehors = m.poste === 'croissance';
  return (
    <SceneSVT key={dehors ? 'cour' : 'labo'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={dehors ? { min: 1, max: 9, polaire: 1.54 } : { min: 1.4, max: 18, polaire: 1.55 }} distanceVise={dehors ? 1.6 : 3.8}>
      {dehors ? <Exterieur etendueOmbres={3.6} soleil={[-0.45, 0.66, 0.6]} /> : <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.8} soleil={[-0.45, 0.8, 0.55]} />}
      {dehors && <Croissance {...p} />}
      {m.poste === 'organes' && <Organes {...p} />}
      {m.poste === 'ablation' && <Ablation {...p} />}
      {m.poste === 'cycle' && <Cycle {...p} />}
    </SceneSVT>
  );
}

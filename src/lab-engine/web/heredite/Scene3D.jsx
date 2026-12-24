'use client';
// Hérédité : caractères à classer, famille testée au PTC, transfert de noyau, caryotypes, loterie des naissances.
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { BACS, CARACTERES, DOSSIERS, FAMILLE, NAISSANCES_MAX, ROBES, A_RANGER, compter, enfant, personne, sensible } from '@/lab-engine/models/heredite/modele';
import { useAnime } from '../figures/Objets3D';
import { Exterieur, Halo, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, lisse } from '../svt3d/bruit';
import { Chromosome, fondreChromosomes, matChromosome } from '../svt3d/chromosomes';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { bosseler } from '../svt3d/geometrie';
import { Cailloux } from '../svt3d/objets';
import { membrane } from '../reproduction/gametes3d';
import { Souris } from '../svt3d/savane';
import { bois, repeter } from '../svt3d/textures';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { useToile } from '../paillasse/verres';

const [VERT, ORANGE] = ['#2fbf6b', '#f07b2a'];
const planche = (x, y) => <meshStandardMaterial {...repeter(bois('clair'), x, y)} roughness={0.8} />;

// ——— Caractères
const COLONNES = Object.keys(BACS);
function Caracteres({ m, actions, sel }) {
  const tex = useToile((g, l, h) => {
    g.fillStyle = '#1f3d33'; g.fillRect(0, 0, l, h); g.textAlign = 'center'; g.textBaseline = 'middle';
    [['Toute l’espèce', '#9fe0ff'], ['Ma famille', '#ffe08a'], ['Ma vie', '#ffb3a0']].forEach(([t, c], i) => {
      const x = (l * (i + 0.5)) / 3;
      g.fillStyle = c; g.font = `800 ${h * 0.085}px system-ui, sans-serif`; g.fillText(t, x, h * 0.08, l * 0.29);
      if (i) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo((l * i) / 3, h * 0.03); g.lineTo((l * i) / 3, h * 0.78); g.stroke(); }
      CARACTERES.filter((q) => m.classement[q.id] === COLONNES[i]).forEach((q, j) => { const y = h * (0.2 + j * 0.115); const ok = q.bac === COLONNES[i]; g.fillStyle = ok ? '#f6fff8' : '#ffd2c4'; g.fillRect(x - l * 0.15, y - h * 0.045, l * 0.3, h * 0.09); g.fillStyle = ok ? '#14532d' : '#9a2b10'; g.font = `700 ${h * 0.052}px system-ui, sans-serif`; g.fillText(`${q.court}${ok ? '' : ' ?'}`, x, y + 2, l * 0.28); });
    });
    const c = CARACTERES[m.carte];
    g.fillStyle = '#fffaf0'; g.fillRect(l * 0.04, h * 0.82, l * 0.92, h * 0.14); g.fillStyle = '#10233f'; g.font = `800 ${h * 0.07}px system-ui, sans-serif`; g.fillText(c ? `Carte : ${c.court}` : 'Toutes les cartes sont posées', l / 2, h * 0.895, l * 0.88);
  }, JSON.stringify([m.classement, m.carte]), 1024, 700);
  return (
    <group>
      <Baobab position={[-4.4, 0, -7]} scale={0.8} /><Neem position={[4.6, 0, -6]} scale={0.8} />
      <Herbes zone={(a) => [(a() - 0.5) * 12, -3 - a() * 3]} nombre={300} hauteur={[0.08, 0.26]} largeur={0.01} /><Cailloux zone={(a) => [(a() - 0.5) * 6, (a() - 0.45) * 4]} nombre={50} taille={[0.006, 0.022]} />
      <Interactif nom="Tableau des caractères" onSelect={() => actions.auMateriel('tableau-caracteres')} actif={sel === 'tableau-caracteres'} halo={false} hauteurNom={2.1} position={[0.35, 0, -0.35]}>
        {[-0.85, 0.85].map((x) => <mesh key={x} position={[x, 0.95, -0.05]} castShadow><boxGeometry args={[0.06, 1.9, 0.06]} />{planche(0.3, 1.5)}</mesh>)}
        <mesh position={[0, 1.27, 0]} castShadow><boxGeometry args={[2.1, 1.46, 0.05]} />{planche(1.5, 1)}</mesh>
        <mesh position={[0, 1.27, 0.028]}><planeGeometry args={[2, 1.367]} /><meshStandardMaterial map={tex} roughness={0.85} /></mesh>
        {COLONNES.map((b, i) => <mesh key={b} position={[(i - 1) * 0.667, 1.38, 0.04]} onClick={(e) => { e.stopPropagation(); actions.classer(b); }}><planeGeometry args={[0.65, 1.14]} /><meshBasicMaterial transparent opacity={0.001} depthWrite={false} /></mesh>)}
      </Interactif>
      <group position={[-1.18, 0, 0.1]} rotation={[0, -0.9, 0]}><Habitant qui="homme" allure={3} teint={1} detail="proche" /></group>
      <group position={[-0.86, 0, 0.62]} rotation={[0, -1.1, 0]}><Habitant qui="enfant" allure={3} teint={1} detail="proche" phase={2} /></group>
    </group>
  );
}

// ——— Famille
const MARCHES = { 1: [2.0, -2.7], 2: [1.0, -1.35], 3: [0.0, 0] };
const Trait = ({ de, a, y, z, vertical = false }) => <mesh position={vertical ? [de, (a + y) / 2, z] : [(de + a) / 2, y, z]} castShadow><boxGeometry args={vertical ? [0.05, Math.abs(a - y), 0.03] : [Math.abs(a - de) + 0.05, 0.05, 0.03]} /><meshStandardMaterial color="#1553c1" roughness={0.5} /></mesh>;
/** Traits de parenté : du couple (haut) vers ses enfants (bas), dessinés sur la contremarche. */
function Lien({ parents, enfants }) {
  const [p, q] = parents.map(personne);
  const [yh, zh] = MARCHES[p.gen];
  const e = enfants.map(personne);
  const yb = MARCHES[e[0].gen][0];
  const z = zh + 0.72;
  const mil = (p.x + q.x) / 2;
  const xs = e.map((k) => k.x);
  return <group><Trait de={p.x} a={q.x} y={yh + 0.02} z={z - 0.06} /><Trait vertical de={mil} a={yh} y={yb + 0.42} z={z} /><Trait de={Math.min(mil, ...xs)} a={Math.max(mil, ...xs)} y={yb + 0.42} z={z} />{xs.map((x) => <Trait key={x} vertical de={x} a={yb + 0.42} y={yb} z={z} />)}</group>;
}
function Famille({ m, actions, sel }) {
  return (
    <group position={[0, 0, 0.6]}>
      <Neem position={[-7, 0, -6]} /><Neem position={[7.4, 0, -7]} scale={0.9} />
      <Herbes zone={(a) => [(a() - 0.5) * 18, -5 - a() * 3]} nombre={320} /><Cailloux zone={(a) => [(a() - 0.5) * 9, 0.6 + a() * 2.4]} nombre={40} taille={[0.01, 0.03]} />
      <mesh position={[0, 1, -2.72]} castShadow receiveShadow><boxGeometry args={[8.4, 2, 1.3]} />{planche(4, 1)}</mesh>
      <mesh position={[0, 0.5, -1.38]} castShadow receiveShadow><boxGeometry args={[8.4, 1, 1.4]} />{planche(4, 0.6)}</mesh>
      <Lien parents={['ibra', 'coumba']} enfants={['aminata', 'sokhna', 'ousmane']} /><Lien parents={['malick', 'aminata']} enfants={['fatim', 'cheikh']} /><Lien parents={['ousmane', 'ndeye']} enfants={['baye', 'astou', 'pape']} />
      {FAMILLE.map((p, i) => {
        const [y, z] = MARCHES[p.gen];
        const t = m.testes.includes(p.id);
        const s = sensible(p.versions);
        return (
          <Interactif key={p.id} nom={p.nom} onSelect={() => actions.tester(p.id)} actif={m.choisie === p.id} halo={false} hauteurNom={p.gen === 3 ? 1.5 : 1.85} position={[p.x, y, z - 0.1]}>
            <group rotation={[0, -Math.PI / 2, 0]}><Habitant qui={p.gen === 3 ? 'enfant' : p.sexe === 'f' ? 'femme' : 'homme'} allure={i} teint={i} pose={m.choisie === p.id ? 'boire' : 'debout'} phase={i} taille={p.gen === 3 ? 0.95 + 0.06 * (i % 3) : 1} detail="loin" /></group>
            <mesh position={[0, 0.012, 0]} receiveShadow><cylinderGeometry args={[0.36, 0.36, 0.024, 36]} /><meshStandardMaterial color={t ? (s ? VERT : ORANGE) : '#b9c2cd'} roughness={0.5} /></mesh>
            {m.choisie === p.id && <Halo rayon={0.44} actif />}
            <Ecriteau texte={p.nom} l={0.72} h={0.21} fond={t ? (s ? '#d9f7e3' : '#ffe0cc') : '#fdfbf4'} position={[0, 0.02, 0.5]} />
          </Interactif>
        );
      })}
      <Interactif nom="Papier au PTC" onSelect={() => actions.auMateriel('papier-ptc')} actif={sel === 'papier-ptc'} halo={false} hauteurNom={1.1} position={[-0.55, 0, 0.35]}>
        <mesh position={[0, 0.3, 0]} castShadow><boxGeometry args={[0.7, 0.6, 0.45]} />{planche(0.6, 0.5)}</mesh>
        {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-0.2 + (i % 5) * 0.1, 0.61 + i * 0.004, -0.05 + (i % 3) * 0.05]} rotation={[-Math.PI / 2, 0, i * 0.5]} castShadow><planeGeometry args={[0.09, 0.26]} /><meshStandardMaterial color="#fffdf2" side={THREE.DoubleSide} /></mesh>)}
        <Ecriteau texte="papier PTC" l={0.62} h={0.18} position={[0, 0.3, 0.24]} />
      </Interactif>
    </group>
  );
}

// ——— Transfert de noyau
const TEINTE = { grise: { cyto: '#7f9cc6', noyau: '#42536e' }, blanche: { cyto: '#f2bf86', noyau: '#e07a3a' } };
const verre = () => <meshPhysicalMaterial color="#dff0fb" transparent opacity={0.42} roughness={0.05} clearcoat={1} depthWrite={false} />;
function Cellule({ robe, noyau, creux = 0, ...props }) {
  const geo = useMemo(() => bosseler(new THREE.SphereGeometry(1, 56, 40), 0.03, 2.2, robe === 'grise' ? 3 : 8), [robe]);
  const zone = useMemo(() => membrane('#ffd9e6', { force: 0.9, fond: 0.05 }), []);
  const grains = useMemo(() => { const r = alea(robe === 'grise' ? 5 : 11); return Array.from({ length: 60 }, () => { const a = r() * 6.28; const b = Math.acos(2 * r() - 1); const d = 0.55 + 0.35 * r(); return [Math.sin(b) * Math.cos(a) * d, Math.cos(b) * d, Math.sin(b) * Math.sin(a) * d, 0.025 + 0.03 * r()]; }); }, [robe]);
  return (
    <group {...props}>
      <mesh geometry={geo} scale={[0.94, 0.94 - creux * 0.04, 0.94]} castShadow><meshPhysicalMaterial color={TEINTE[robe].cyto} transparent opacity={0.74} roughness={0.35} clearcoat={0.8} depthWrite={false} /></mesh>
      {grains.map(([x, y, z, s], i) => <mesh key={i} position={[x, y, z]} scale={s}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color={TEINTE[robe].cyto} roughness={0.5} /></mesh>)}
      <mesh material={zone} scale={1.14}><sphereGeometry args={[1, 56, 36]} /></mesh>
      {noyau && <Noyau robe={noyau} position={[0.1, 0.05, 0.12]} />}
    </group>
  );
}
const Noyau = ({ robe, ...props }) => (
  <group {...props}>
    <mesh><sphereGeometry args={[0.32, 32, 22]} /><meshPhysicalMaterial color={TEINTE[robe].noyau} roughness={0.35} clearcoat={0.7} emissive={TEINTE[robe].noyau} emissiveIntensity={0.25} transparent opacity={0.88} /></mesh>
    <mesh position={[0.08, 0.06, 0.2]}><sphereGeometry args={[0.1, 18, 12]} /><meshStandardMaterial color="#2b1a3d" /></mesh>
  </group>
);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function chemin(points, u) { for (let i = 1; i < points.length; i++) if (u <= points[i][0]) { const [t0, p0] = points[i - 1]; const [t1, p1] = points[i]; return mix(p0, p1, lisse(0, 1, (u - t0) / (t1 - t0 || 1))); } return points.at(-1)[1]; }
const [REC, DON] = [[-0.55, 2.75, 0], [2.55, 2.75, 0]];
const pres = ([x, y, z]) => [x + 0.38, y + 0.05, z + 0.12];
const REPOS = [1.0, 4.1, 0.4];
/** Pointe de la micropipette au cours du transfert (avance de 0 à 3). */
const pointe = (a) => chemin([[0, REPOS], [0.35, pres(REC)], [0.55, pres(REC)], [0.9, [0.9, 3.9, 0.5]], [1, REPOS], [1.35, pres(DON)], [1.6, pres(DON)], [2, [1.4, 3.6, 0.4]], [2.45, pres(REC)], [2.7, pres(REC)], [3, REPOS]], Math.min(3, a));
function Transfert({ m, r, actions, sel }) {
  const cyto = m.noyau === 'blanche' ? 'grise' : 'blanche';
  const a = m.avance;
  const p = pointe(a);
  const porte = a > 0.5 && a < 0.92 ? cyto : a > 1.55 && a < 2.65 ? m.noyau : null;
  const nRec = a < 0.5 ? cyto : a >= 2.65 ? m.noyau : null;
  const nDon = a < 1.55 ? m.noyau : null;
  const nes = lisse(3.55, 3.9, a);
  const cel = a < 3.12 ? 1 : a < 3.3 ? 2 : 4;
  const bouge = lisse(3.4, 3.6, a);
  return (
    <group position={[-0.35, 0, 0]}>
      <Interactif nom="Cellule-œuf qui reçoit" onSelect={() => actions.auMateriel('cellule-receveuse')} actif={sel === 'cellule-receveuse'} halo={false} hauteurNom={1.25} position={mix(REC, [-3.2, 1, 0.4], bouge)}>
        <group scale={1 - 0.94 * bouge}>
          {cel === 1 ? <Cellule robe={cyto} noyau={nRec} creux={a > 0.5 && a < 2.65 ? 1 : 0} /> : (cel === 2 ? [[-0.42, 0, 0.66], [0.42, 0, 0.66]] : [[-0.42, -0.42, 0.56], [0.42, -0.42, 0.56], [-0.42, 0.42, 0.56], [0.42, 0.42, 0.56]]).map(([x, y, s]) => <Cellule key={`${x}${y}`} robe={cyto} noyau={m.noyau} position={[x, y, 0]} scale={s} />)}
        </group>
      </Interactif>
      <mesh position={[REC[0] - 1.95, REC[1], 0]} rotation={[0, 0, Math.PI / 2]} visible={a < 3.35}><cylinderGeometry args={[0.24, 0.24, 1.7, 28, 1, true]} />{verre()}</mesh>
      <Interactif nom="Cellule-œuf qui donne son noyau" onSelect={() => actions.auMateriel('cellule-donneuse')} actif={sel === 'cellule-donneuse'} halo={false} hauteurNom={1.25} position={DON}><Cellule robe={m.noyau} noyau={nDon} creux={nDon ? 0 : 1} /></Interactif>
      <Interactif nom="Micropipette" onSelect={() => actions.auMateriel('micropipette')} actif={sel === 'micropipette'} halo={false} hauteurNom={1.5} position={p}>
        <group rotation={[0.25, 0, -0.72]}>
          <mesh position={[0, 0.62, 0]}><cylinderGeometry args={[0.16, 0.1, 1.2, 24, 1, true]} />{verre()}</mesh><mesh position={[0, 2.0, 0]}><cylinderGeometry args={[0.16, 0.16, 1.6, 24, 1, true]} />{verre()}</mesh>
          <mesh position={[0, 3.0, 0]} castShadow><cylinderGeometry args={[0.2, 0.2, 0.5, 24]} /><meshStandardMaterial color="#1553c1" roughness={0.4} /></mesh>
        </group>
        {porte && <Noyau robe={porte} scale={0.62} position={[0.12, 0.16, 0]} />}
      </Interactif>
      {[[REC[0], cyto, 'cytoplasme'], [DON[0], m.noyau, 'noyau']].map(([x, robe, t]) => (
        <group key={t} position={[x, 0, 0.5]}>
          <mesh position={[0, 0.3, 0]} castShadow receiveShadow><boxGeometry args={[1.9, 0.6, 1.1]} />{planche(1, 0.5)}</mesh>
          <Souris robe={robe} position={[0.15, 0.6, 0]} rotation={[0, 0.35, 0]} scale={13} />
          <Ecriteau texte={`souris ${robe}`} sous={`donne le ${t}`} l={1.5} h={0.42} position={[0, 0.08, 0.6]} />
        </group>
      ))}
      <Interactif nom="Mère porteuse et petit" onSelect={() => actions.auMateriel('cage-naissance')} actif={sel === 'cage-naissance'} halo={false} hauteurNom={1.6} position={[-3.1, 0, 0.7]}>
        <mesh position={[0, 0.05, 0]} castShadow receiveShadow><boxGeometry args={[2.3, 0.1, 1.9]} /><meshStandardMaterial color="#d8c08c" roughness={0.95} /></mesh>
        <mesh position={[0, 0.55, 0]}><boxGeometry args={[2.3, 1, 1.9]} />{verre()}</mesh>
        <Souris robe="grise" position={[0.1, 0.1, -0.25]} rotation={[0, 0.3, 0]} scale={13} />
        {nes > 0 && <Souris robe={r.petit ?? m.noyau} position={[0.2, 0.1, 0.55]} rotation={[0, 0.1, 0]} scale={6.5 * nes} />}
        <Ecriteau texte={r.petit ? `petit ${ROBES[r.petit]}` : 'mère porteuse'} l={1.5} h={0.34} position={[0, 0, 1.15]} />
      </Interactif>
    </group>
  );
}

// ——— Caryotype
const RANGS = [['1', '2', '3', '4', '5'], ['6', '7', '8', '9', '10', '11', '12'], ['13', '14', '15', '16', '17', '18'], ['19', '20', '21', '22', 'XY']];
const BAS = [3.55, 2.5, 1.62, 0.88];
const CASES = Object.fromEntries(RANGS.flatMap((l, i) => l.map((n, j) => [n, [(j - (l.length - 1) / 2) * (i === 1 ? 0.82 : 0.96), BAS[i]]])));
const ECH = 0.86;
const ecart = (k, n) => (k - (n - 1) / 2) * 0.27;
function Caryotype({ m, r, actions, sel }) {
  const d = DOSSIERS[m.dossier];
  const cle = `${m.dossier}${m.ranges.join()}`;
  const fixe = useMemo(() => {
    const l = [];
    for (const [n, [x, y]] of Object.entries(CASES)) {
      const ids = n === 'XY' ? [...d.sexe] : Array(n === d.tri ? 3 : 2).fill(n);
      ids.forEach((id, k) => { if (k === 1 && A_RANGER.includes(n) && !m.ranges.includes(n)) return; l.push([id, x + ecart(k, ids.length), y, 0.06, ECH]); });
    }
    return fondreChromosomes(l);
  }, [cle]);
  const tex = useToile((g, l, h) => {
    g.fillStyle = '#f7fbff'; g.fillRect(0, 0, l, h); g.textAlign = 'center'; g.textBaseline = 'middle';
    const P = (x, y) => [l / 2 + (x / 6.3) * l, h * (1 - (y - 0.45) / 4.2)];
    for (const [n, [x, y]] of Object.entries(CASES)) { const [px, py] = P(x, y); g.strokeStyle = '#9db0c6'; g.lineWidth = 3; g.beginPath(); g.moveTo(px - l * 0.05, py + 4); g.lineTo(px + l * 0.05, py + 4); g.stroke(); g.fillStyle = '#16203a'; g.font = `800 ${h * 0.034}px system-ui, sans-serif`; g.fillText(n === 'XY' ? 'X Y' : n, px, py + h * 0.03); }
  }, 'planche-caryo', 1260, 840);
  const reste = A_RANGER.filter((n) => !m.ranges.includes(n));
  return (
    <group position={[-0.1, 0, 0]}>
      <Interactif nom="Planche du caryotype" onSelect={() => actions.auMateriel('planche-caryotype')} actif={sel === 'planche-caryotype'} halo={false} hauteurNom={4.8}>
        <mesh position={[0, 2.55, -0.08]} castShadow><boxGeometry args={[6.5, 4.4, 0.12]} /><meshStandardMaterial color="#27405f" roughness={0.5} /></mesh>
        <mesh position={[0, 2.55, -0.015]}><planeGeometry args={[6.3, 4.2]} /><meshStandardMaterial map={tex} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.35} roughness={0.7} /></mesh>
        {fixe && <mesh geometry={fixe} material={matChromosome()} castShadow />}
        {A_RANGER.map((n) => <mesh key={n} position={[CASES[n][0], CASES[n][1] + 0.4, 0.03]} onClick={(ev) => { ev.stopPropagation(); actions.poser(n); }}><planeGeometry args={[0.8, 0.95]} /><meshBasicMaterial color="#ffd166" transparent opacity={m.pris && !m.ranges.includes(n) ? 0.3 : 0.001} depthWrite={false} /></mesh>)}
      </Interactif>
      {[-2.6, 2.6].map((x) => <mesh key={x} position={[x, 0.18, -0.1]} castShadow><boxGeometry args={[0.2, 0.36, 1]} /><meshStandardMaterial color="#27405f" /></mesh>)}
      <Interactif nom="Chromosomes à ranger" onSelect={() => actions.prendre()} actif={sel === 'chromosomes-vrac'} halo={false} hauteurNom={0.6} position={[-1.35, 0, 1.9]}>
        <mesh position={[0, 0.05, 0]} castShadow receiveShadow><boxGeometry args={[2.7, 0.1, 1.15]} /><meshStandardMaterial color="#e9f1f7" roughness={0.5} /></mesh>
        {reste.map((n) => { const k = A_RANGER.indexOf(n); return <group key={n} position={[-1.05 + k * 0.52, m.pris === n ? 0.35 : 0.13, 0.42]} rotation={[m.pris === n ? -0.6 : -Math.PI / 2 + 0.1, 0, (k % 2 ? 0.15 : -0.12)]} onClick={(ev) => { ev.stopPropagation(); actions.prendre(n); }}><Chromosome id={n} scale={0.95} /><mesh position={[0, 0.4, 0]}><boxGeometry args={[0.45, 0.95, 0.2]} /><meshBasicMaterial color="#ffd166" transparent opacity={m.pris === n ? 0.25 : 0.001} depthWrite={false} /></mesh></group>; })}
        {!reste.length && <Ecriteau texte="tout est rangé" l={1.6} h={0.36} position={[0, 0.1, 0]} />}
      </Interactif>
      <Ecriteau texte={d.nom} sous={m.verdicts[m.dossier] ? (m.verdicts[m.dossier] === d.reponse ? 'conclusion juste' : 'à revoir') : m.ranges.length < A_RANGER.length ? 'à compter' : `${r.nombre} chromosomes`} l={1.4} h={0.42} position={[0.95, 0, 2.1]} fond={m.verdicts[m.dossier] ? (m.verdicts[m.dossier] === d.reponse ? '#dff5e5' : '#fde0d8') : '#fdfbf4'} />
    </group>
  );
}

// ——— Loterie
const VERSIONS = { S: ['#d9f7e3', '#1c8f4d'], s: ['#ffe5d2', '#d9601a'] };
const PORTE = { f: ['X', 'X'], h: ['X', 'Y'] };
function CelluleParent({ sexe, tire, nom, ...props }) {
  const mem = useMemo(() => membrane(sexe === 'f' ? '#ffb7cf' : '#a9ccff', { force: 0.9, fond: 0.12 }), [sexe]);
  return (
    <group {...props}>
      <mesh material={mem}><sphereGeometry args={[1.05, 48, 32]} /></mesh>
      {['S', 's'].map((v, i) => <Chromosome key={v} id="7" teintes={VERSIONS[v]} position={[-0.62 + i * 0.36, -0.4 + (tire?.v === v ? 0.12 : 0), 0.1]} scale={0.9} />)}
      {PORTE[sexe].map((c, i) => <Chromosome key={i} id={c} position={[0.24 + i * 0.36, -0.36 + (tire && (sexe === 'f' ? i === 0 : c === tire.c) ? 0.12 : 0), 0.1]} scale={0.9} />)}
      <Ecriteau texte={nom} sous="sent le PTC, version cachée" l={2} h={0.46} position={[0, -1.72, 0.4]} />
    </group>
  );
}
function Enfants({ n }) {
  const refs = { f: useRef(), h: useRef(), t: useRef() };
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    const k = { f: 0, h: 0 };
    for (let i = 0; i < n; i++) {
      const e = enfant(i);
      const [x, z] = [((i % 20) - 9.5) * 0.31, (Math.floor(i / 20) - 4.5) * 0.31];
      const s = e.mere === 'S' || e.pere === 'S';
      o.position.set(x, 0.13, z); o.scale.setScalar(1); o.updateMatrix(); refs[e.sexe].current.setMatrixAt(k[e.sexe], o.matrix); refs[e.sexe].current.setColorAt(k[e.sexe], c.set(s ? VERT : ORANGE)); k[e.sexe] += 1;
      o.position.y = 0.31; o.updateMatrix(); refs.t.current.setMatrixAt(i, o.matrix);
    }
    refs.f.current.count = k.f; refs.h.current.count = k.h; refs.t.current.count = n;
    for (const q of Object.values(refs)) { q.current.instanceMatrix.needsUpdate = true; if (q.current.instanceColor) q.current.instanceColor.needsUpdate = true; }
  }, [n]);
  return (
    <>
      <instancedMesh ref={refs.f} args={[undefined, undefined, NAISSANCES_MAX]} castShadow frustumCulled={false}><coneGeometry args={[0.115, 0.28, 18]} /><meshPhysicalMaterial roughness={0.4} clearcoat={0.5} /></instancedMesh>
      <instancedMesh ref={refs.h} args={[undefined, undefined, NAISSANCES_MAX]} castShadow frustumCulled={false}><cylinderGeometry args={[0.07, 0.07, 0.26, 16]} /><meshPhysicalMaterial roughness={0.4} clearcoat={0.5} /></instancedMesh>
      <instancedMesh ref={refs.t} args={[undefined, undefined, NAISSANCES_MAX]} castShadow frustumCulled={false}><sphereGeometry args={[0.06, 14, 10]} /><meshStandardMaterial color="#7a4c33" roughness={0.5} /></instancedMesh>
    </>
  );
}
function Loterie({ m, r, actions, sel }) {
  const n = m.naissances;
  const e = n ? enfant(n - 1) : null;
  const oeuf = useRef();
  useAnime((t) => { oeuf.current.rotation.y = Math.sin(t * 0.8) * 0.25; });
  const dessiner = (g, l, h) => {
    const pts = (f) => Array.from({ length: Math.min(60, n) }, (_, i) => { const k = Math.max(1, Math.round(((i + 1) / Math.min(60, n)) * n)); return [k, (100 * f(compter(k))) / k]; });
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: NAISSANCES_MAX, pas: 50 }, axeY: { min: 0, max: 100, pas: 25 }, titreX: 'naissances', titreY: 'pour 100 naissances', series: n ? [{ couleur: '#ff9ec4', points: pts((c) => c.filles) }, { couleur: '#ffa35c', points: pts((c) => c.sans) }] : [] });
    g.textAlign = 'right'; g.font = `800 ${h * 0.06}px system-ui, sans-serif`; g.fillStyle = '#ff9ec4'; g.fillText('filles', l * 0.95, h * 0.1); g.fillStyle = '#ffa35c'; g.fillText('ne sentent pas', l * 0.95, h * 0.18);
  };
  return (
    <group position={[-0.35, 0, 0]}>
      <Interactif nom="Cellule de la mère" onSelect={() => actions.auMateriel('cellules-parents')} actif={sel === 'cellules-parents'} halo={false} hauteurNom={1.2} position={[-2.6, 3.25, -1.4]}><CelluleParent sexe="f" nom="Ndèye" tire={e && { v: e.mere }} /></Interactif>
      <Interactif nom="Cellule du père" onSelect={() => actions.auMateriel('cellules-parents')} actif={sel === 'cellules-parents'} halo={false} hauteurNom={1.2} position={[1.5, 3.25, -1.4]}><CelluleParent sexe="h" nom="Ousmane" tire={e && { v: e.pere, c: e.sexe === 'f' ? 'X' : 'Y' }} /></Interactif>
      <group ref={oeuf} position={[-0.55, 2.55, -0.9]}>
        <mesh><sphereGeometry args={[0.78, 40, 28]} /><meshPhysicalMaterial color={e ? '#fff2d6' : '#dde5ee'} transparent opacity={0.28} roughness={0.15} clearcoat={1} depthWrite={false} /></mesh>
        {e && <><Chromosome id="7" teintes={VERSIONS[e.mere]} position={[-0.42, -0.3, 0.1]} scale={0.68} /><Chromosome id="7" teintes={VERSIONS[e.pere]} position={[-0.15, -0.3, 0.1]} scale={0.68} /><Chromosome id="X" position={[0.14, -0.28, 0.1]} scale={0.68} /><Chromosome id={e.sexe === 'f' ? 'X' : 'Y'} position={[0.42, -0.28, 0.1]} scale={0.68} /></>}
      </group>
      <Ecriteau texte={e ? (e.sexe === 'f' ? 'fille' : 'garçon') : 'cellule-œuf'} sous={e ? (e.mere === 'S' || e.pere === 'S' ? 'sent le PTC' : 'ne sent pas') : 'pas encore'} l={1.25} h={0.42} position={[-0.55, 1.26, -0.6]} />
      <Interactif nom="Plateau des naissances" onSelect={() => actions.naitre()} actif={sel === 'plateau-naissances'} halo={false} hauteurNom={0.7} position={[-0.6, 0.15, 1.5]} rotation={[0.22, 0, 0]}>
        <mesh position={[0, -0.05, 0]} castShadow receiveShadow><boxGeometry args={[6.6, 0.1, 3.4]} />{planche(2.4, 1.2)}</mesh><Enfants n={n} />
      </Interactif>
      <Interactif nom="Courbes des naissances" onSelect={() => actions.auMateriel('courbes-naissances')} actif={sel === 'courbes-naissances'} halo={false} hauteurNom={2} position={[4.4, 0, -1.4]} rotation={[0, -0.28, 0]}><Moniteur dessiner={dessiner} cle={`${n}`} l={2.9} h={2} pied={2.1} /></Interactif>
    </group>
  );
}
const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  caracteres: (a) => ({ position: [a < 1 ? 0 : 0.1, 1.55, e(a, 4.6, 3.2)], cible: [a < 1 ? 0 : 0.1, a < 1 ? 0.75 : 0.92, -0.2] }),
  famille: (a) => ({ position: [a < 1 ? 0 : 0, 3.8, e(a, 11.6, 11.6)], cible: [a < 1 ? 0 : 0, a < 1 ? 1.1 : 1.5, -0.8] }),
  noyau: (a) => ({ position: [a < 1 ? 0 : -0.75, 3.2, e(a, 13.8, 13.6)], cible: [a < 1 ? 0 : -0.75, a < 1 ? 1.4 : 1.95, 0] }),
  caryotype: (a) => ({ position: [a < 1 ? 0 : 0, 3.2, e(a, 12.6, 11.6)], cible: [a < 1 ? 0 : 0, a < 1 ? 1.5 : 2, 0] }),
  loterie: (a) => ({ position: [a < 1 ? 0 : 0.35, 4.4, e(a, 14.6, 11.8)], cible: [a < 1 ? 0 : 0.35, a < 1 ? 1.2 : 1.85, 0] }),
};
const NOMS = { caracteres: 'Tableau des caractères', famille: 'Famille sur trois marches, une par génération', noyau: 'Transfert de noyau entre deux cellules-œufs', caryotype: 'Planche de chromosomes rangés par paires', loterie: 'Cellules des parents et enfants nés' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = { caracteres: Caracteres, famille: Famille, noyau: Transfert, caryotype: Caryotype, loterie: Loterie }[m.poste];
  const dehors = m.poste === 'caracteres' || m.poste === 'famille';
  return (
    <SceneSVT key={dehors ? m.poste : 'labo'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={dehors ? { min: 1, max: 18, polaire: 1.54 } : { min: 1.4, max: 18, polaire: 1.55 }} distanceVise={dehors ? 1.8 : 3.8}>
      {dehors ? <Exterieur etendueOmbres={m.poste === 'famille' ? 6 : 3.4} soleil={[-0.45, 0.66, 0.6]} /> : <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.8} soleil={[-0.45, 0.8, 0.55]} />}
      <V m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

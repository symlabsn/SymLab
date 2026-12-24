'use client';
// Digestion en tubes : chaque tube dans son bain (glace, 37 °C ou eau bouillante), puis les tests en godets.
import { useMemo } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { DUREE, NOM_ALIMENT, NOM_ENZYME, NOM_ETAT, SERIES, fehling, iode } from '@/lab-engine/models/digestion/modele';
import { useAnime } from '../figures/Objets3D';
import { Interactif, Particules } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { rocher, revolution } from '../svt3d/geometrie';
import { TubeEssai } from '../svt3d/verrerie';
import { Ecriteau, Moniteur, geoCube, materiauGlace } from '../paillasse/appareils';
import { Flacon, GrandBecher, inox } from '../paillasse/verres';

const X = (i, n) => (i - (n - 1) / 2) * 1.02;
const [RT, HT] = [0.125, 1.35];
const lerpHex = (a, b, k) => `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;

function Contenu({ t }) {
  const h = 0.72;
  const gouttes = useMemo(() => { const r = alea(5); return Array.from({ length: 130 }, () => [Math.sqrt(r()) * (RT - 0.02), r() * 6.283, r() * h * 0.9 + 0.1, 0.006 + r() * 0.012]); }, []);
  const roc = useMemo(() => rocher(0.075, 4, { aplati: 0.9 }), []);
  const cyl = (y0, y1, couleur, opacite, cle) => <mesh key={cle} position={[0, (y0 + y1) / 2, 0]} renderOrder={3}><cylinderGeometry args={[RT - 0.008, y0 < 0.1 ? RT * 0.75 : RT - 0.008, y1 - y0, 28]} /><meshPhysicalMaterial color={couleur} transparent opacity={opacite} roughness={0.15} depthWrite={false} /></mesh>;
  if (t.aliment === 'huile') {
    const fin = t.bile;
    const reste = 1 - t.x;
    return (
      <>
        {cyl(0.05, h, fin ? lerpHex('#d9e2ea', '#efe3a0', 0.4 + reste * 0.6) : '#d3e8f3', fin ? 0.5 + reste * 0.35 : 0.42, 'eau')}
        {!fin && reste > 0.05 && cyl(h, h + 0.2 * reste, '#e8b81c', 0.86, 'huile')}
        {fin && gouttes.slice(0, Math.round(130 * reste)).map(([d, a, y, s], i) => <mesh key={i} position={[Math.cos(a) * d, y, Math.sin(a) * d]}><sphereGeometry args={[s, 8, 6]} /><meshStandardMaterial color="#e8b81c" roughness={0.2} /></mesh>)}
      </>
    );
  }
  const trouble = t.aliment === 'albumine' ? 1 - t.x : (1 - t.x) * 0.6;
  return (
    <>
      {cyl(0.05, h, lerpHex('#cfe6f2', '#ffffff', trouble), t.entier ? 0.4 : 0.42 + trouble * 0.56, 'l')}
      {t.entier && <mesh geometry={roc} position={[0, 0.16, 0]} scale={Math.max(0.05, Math.cbrt(1 - t.x))} renderOrder={2}><meshStandardMaterial color={t.aliment === 'amidon' ? '#e3c58e' : '#fbfaf4'} roughness={0.9} /></mesh>}
    </>
  );
}
function Bain({ T, chaud }) {
  const cubes = useMemo(() => { const r = alea(12); return Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 6.283 + r() * 0.3; return { p: [Math.cos(a) * 0.27, 0.6 + r() * 0.1, Math.sin(a) * 0.27], q: [r() * 3, r() * 3, r() * 3], s: 0.13 + r() * 0.04 }; }); }, []);
  return (
    <>
      <GrandBecher rayon={0.4} h={0.86} niveau={0.82} bec={false} couleur={T === 0 ? '#bfe2f5' : T === 37 ? '#d5e9f0' : '#e3eef2'} opacite={0.2} />
      {T === 0 && cubes.map((c, i) => <mesh key={i} geometry={geoCube()} material={materiauGlace()} position={c.p} rotation={c.q} scale={c.s} renderOrder={4} />)}
      {T === 100 && (
        <>
          <Particules nombre={46} taille={0.05} couleur="#ffffff" opacite={0.8} graine={3} init={(i, p, r, premier) => { const a = r() * 6.283; const d = 0.17 + r() * 0.19; p.x = Math.cos(a) * d; p.z = Math.sin(a) * d; p.y = premier ? r() * 0.6 : 0.04; p.v = 0.4 + r() * 0.5; }} maj={(p, dt) => { p.y += p.v * dt; return p.y < 0.62; }} />
          <Particules nombre={22} taille={0.34} couleur="#ffffff" opacite={0.16} graine={8} init={(i, p, r, premier) => { p.x = (r() - 0.5) * 0.5; p.z = (r() - 0.5) * 0.5; p.y = premier ? 0.7 + r() * 0.8 : 0.7; p.v = 0.3 + r() * 0.2; }} maj={(p, dt) => { p.y += p.v * dt; return p.y < 1.6; }} />
        </>
      )}
      <mesh position={[0, -0.1, 0]} receiveShadow castShadow><cylinderGeometry args={[0.45, 0.47, 0.2, 40]} /><meshStandardMaterial color={T === 100 ? '#33363b' : '#dfe4e8'} roughness={0.5} metalness={0.15} /></mesh>
      {T > 0 && <mesh position={[0, 0.004, 0]}><cylinderGeometry args={[0.41, 0.41, 0.012, 40]} /><meshStandardMaterial color="#2a1a14" emissive={T === 100 ? '#ff4a14' : '#ff8a3c'} emissiveIntensity={(T === 100 ? 0.9 : 0.18) * (chaud ? 1 : 0.6)} /></mesh>}
    </>
  );
}
/** Plaque à godets : une goutte prélevée dans chaque tube, avec son réactif. */
function Godet({ couleur, plein }) {
  const geo = useMemo(() => revolution([[0, 0.02], [0.1, 0.03], [0.15, 0.08], [0.17, 0.1], [0.2, 0.1], [0.2, 0]], 40), []);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow><meshPhysicalMaterial color="#fbfbf8" roughness={0.2} clearcoat={0.8} side={THREE.DoubleSide} /></mesh>
      {plein && <mesh position={[0, 0.072, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.138, 36]} /><meshPhysicalMaterial color={couleur} roughness={0.08} clearcoat={1} /></mesh>}
    </group>
  );
}
function Tableau({ m }) {
  const dessiner = (g, l, h) => {
    g.fillStyle = '#0d1b2e';
    g.fillRect(0, 0, l, h);
    const n = m.tubes.length;
    const col = [0.03, 0.09, 0.42, 0.72, 0.84];
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.font = `800 ${h * 0.07}px system-ui, sans-serif`;
    g.fillStyle = '#7ee0a4';
    g.fillText(`${SERIES[m.serie].nom} : ${fr(m.minutes, 0)} min sur ${DUREE}`, l * 0.03, h * 0.08);
    g.font = `700 ${h * 0.052}px system-ui, sans-serif`;
    g.fillStyle = '#9fb4d0';
    ['', 'aliment', 'enzyme', 'bain', 'aspect'].forEach((t, i) => g.fillText(t, l * (i === 3 ? 0.66 : i === 4 ? 0.77 : col[i]), h * 0.19));
    const y = (i) => h * (0.3 + (i * 0.66) / Math.max(n, 4));
    m.tubes.forEach((t, i) => {
      if (i === m.choisi) { g.fillStyle = '#1d3a63'; g.fillRect(l * 0.015, y(i) - h * 0.065, l * 0.97, h * 0.13); }
      g.fillStyle = '#ffd166';
      g.font = `800 ${h * 0.065}px system-ui, sans-serif`;
      g.fillText(`${i + 1}`, l * 0.03, y(i));
      g.fillStyle = '#ffffff';
      g.font = `600 ${h * 0.052}px system-ui, sans-serif`;
      const e = [NOM_ENZYME[t.enzyme], NOM_ETAT[t.etat].split(' ')[0], t.acide && '+ acide', t.bile && '+ bile'].filter(Boolean).join(' ');
      g.fillText(`${NOM_ALIMENT[t.aliment]}${t.entier ? ' (morceau)' : ''}`, l * 0.09, y(i), l * 0.31);
      g.fillText(e, l * 0.42, y(i), l * 0.23);
      g.fillText(`${t.T} °C`, l * 0.66, y(i));
      g.fillText(m.minutes > 0 ? { limpide: 'limpide' }[aspectCourt(t)] ?? aspectCourt(t) : 'départ', l * 0.77, y(i), l * 0.21);
    });
  };
  return <Moniteur dessiner={dessiner} cle={JSON.stringify([m.tubes.map((t) => [t.aliment, t.enzyme, t.etat, t.T, t.acide, t.bile, t.entier, aspectCourt(t)]), Math.round(m.minutes), m.choisi, m.serie])} l={3.9} h={1.75} pied={1.15} />;
}
const aspectCourt = (t) => (t.aliment === 'albumine' ? (t.x > 0.9 ? 'limpide' : t.x > 0.3 ? 'moins trouble' : 'trouble') : t.aliment === 'huile' ? (t.x > 0.9 ? 'digérée' : t.bile ? 'dispersée' : 'en surface') : 'à tester');
function Agite({ marche, children }) {
  const ref = useMemo(() => ({ g: null }), []);
  useAnime((t) => { if (ref.g) ref.g.rotation.z = marche ? Math.sin(t * 7) * 0.035 : 0; });
  return <group ref={(g) => { ref.g = g; }}>{children}</group>;
}
export function Tubes3D({ m, actions, sel }) {
  const n = m.tubes.length;
  return (
    <group>
      <Interactif nom="Tableau des tubes" onSelect={() => actions.auMateriel('tableau-tubes')} actif={sel === 'tableau-tubes'} halo={false} hauteurNom={3.1} position={[0.25, 0, -2.1]}><Tableau m={m} /></Interactif>
      <mesh position={[0, 0.02, 0.98]} material={inox()} receiveShadow><boxGeometry args={[5.4, 0.04, 1.02]} /></mesh>
      {m.tubes.map((t, i) => (
        <group key={i} position={[X(i, n), 0, 0]}>
          <Interactif nom={`Tube ${i + 1}`} onSelect={() => actions.tube(i)} actif={m.choisi === i} rayon={0.42} hauteurNom={1.75} position={[0, 0.2, 0]}>
            <Bain T={t.T} chaud />
            <Agite marche={m.marche}><group position={[0, 0.1, 0]}><TubeEssai rayon={RT} hauteur={HT} remplissage={0.001} /><Contenu t={t} /></group></Agite>
          </Interactif>
          <Ecriteau texte={`${i + 1}`} sous={`${t.T} °C`} l={0.42} h={0.3} position={[0, 0, 0.46]} />
          <Interactif nom="Eau iodée" onSelect={() => actions.auMateriel('eau-iodee-digestion')} rayon={0.22} hauteurNom={0.35} position={[0, 0.04, 0.8]} halo={false}><Godet plein={m.iode} couleur={iode(t) ? '#16123f' : '#d9902a'} /></Interactif>
          <Interactif nom="Liqueur de Fehling chaude" onSelect={() => actions.auMateriel('liqueur-fehling-dig')} rayon={0.22} hauteurNom={0.35} position={[0, 0.04, 1.24]} halo={false}><Godet plein={m.fehling} couleur={fehling(t) ? '#c2431d' : '#2f7fe0'} /></Interactif>
        </group>
      ))}
      <Interactif nom="Eau iodée" onSelect={actions.iode} actif={sel === 'eau-iodee-digestion'} rayon={0.26} hauteurNom={1} position={[-2.75, 0, -0.85]}><Flacon etiquette="eau iodée" couleur="#7a3c0c" r={0.23} h={0.72} /></Interactif>
      <Interactif nom="Liqueur de Fehling" onSelect={actions.fehling} actif={sel === 'liqueur-fehling-dig'} rayon={0.26} hauteurNom={1} position={[-2.15, 0, -1.05]}><Flacon etiquette="Fehling" couleur="#1f5fc8" r={0.23} h={0.72} /></Interactif>
      <Interactif nom="Enzymes et bile" onSelect={() => actions.auMateriel('enzymes-digestives')} actif={sel === 'enzymes-digestives'} rayon={0.5} hauteurNom={0.95} position={[2.55, 0, -0.95]}>
        {[['amylase', '#bfe3c4', -0.42], ['pepsine', '#d9c4ee', 0], ['bile', '#8c9a2a', 0.42]].map(([e, c, x]) => <Flacon key={e} etiquette={e} couleur={c} r={0.18} h={0.6} position={[x, 0, Math.abs(x) * 0.4]} />)}
      </Interactif>
    </group>
  );
}

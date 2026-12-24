'use client';
// Décantation et filtration d'une eau boueuse, puis ampoule à décanter. 1 unité = 10 cm.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useAmbiance, Interactif, Particules } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { doux } from '../commun/progres';
import { Ecriteau } from '../paillasse/appareils';
import { Liquide, GrandBecher, Statif } from '../paillasse/verres';
import { AmpouleDecanter, Anneau, Entonnoir, Filet } from '../paillasse/montages';

const V_MAX = 300;
const mel = (a, b, k) => `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;

/** Grains de terre en suspension, qui tombent quand l'eau repose. */
function Terre({ repos, h, r = 0.33 }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const g = useMemo(() => {
    const x = alea(31);
    return Array.from({ length: 220 }, () => [x() * Math.PI * 2, Math.sqrt(x()) * r, x(), 0.007 + x() ** 2 * 0.014, x()]);
  }, [r]);
  useEffect(() => {
    g.forEach(([a, d, y, s, k], i) => {
      // les gros grains tombent les premiers
      const chute = Math.min(1, repos * (0.9 + (s / 0.021) * 1.4));
      o.position.set(Math.cos(a) * d, 0.05 + 0.05 * k + y * h * (1 - chute), Math.sin(a) * d);
      o.rotation.set(k * 6, a, 0);
      o.scale.set(s, s * 0.75, s);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [repos, h, g, o]);
  return (
    <instancedMesh ref={ref} args={[null, null, 220]} frustumCulled={false} renderOrder={2}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#5f3b1f" roughness={1} />
    </instancedMesh>
  );
}

/** Statif et anneau : la tige est à 1,1 unité de l'axe, dans la direction `angle` (0 = derrière). */
function Potence({ h, y, r, angle }) {
  const [x, z] = [-Math.sin(angle) * 1.1, -Math.cos(angle) * 1.1];
  return (
    <group>
      <Statif h={h} position={[x, 0, z]} />
      <group rotation={[0, angle, 0]} position={[0, y, 0]}>
        <Anneau r={r} l={1.1 - r} />
        <mesh position={[0, 0, -1.1]} castShadow>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#8d2f2a" roughness={0.5} metalness={0.3} />
        </mesh>
      </group>
    </group>
  );
}
const POSE = [-1.35, 0, 0.35];
const VERSE = [-0.62, 2.62, 0.05];
/** Bécher d'eau boueuse : il se soulève, se penche au-dessus de l'entonnoir, puis revient se poser. */
function BecherBoueux({ m }) {
  const { anime } = useAmbiance();
  const g = useRef();
  const k = useRef(m.verse ? 1 : 0);
  const [vide, setVide] = useState(m.verse);
  const [enCours, setEnCours] = useState(false);
  useEffect(() => {
    if (!m.verse) {
      k.current = 0;
      setVide(false);
      g.current?.position.set(...POSE);
      g.current?.rotation.set(0, 0, 0);
    } else if (!anime) setVide(true);
  }, [m.verse, anime]);
  useFrame(({ invalidate }, dt) => {
    if (!m.verse || k.current >= 1) return;
    k.current = Math.min(1, k.current + Math.min(dt, 0.05) / 3);
    const x = k.current;
    const aller = doux(Math.min(1, x / 0.28)) * (1 - doux(Math.max(0, (x - 0.76) / 0.24)));
    const penche = doux(Math.min(1, Math.max(0, (x - 0.24) / 0.3))) * (1 - doux(Math.min(1, Math.max(0, (x - 0.66) / 0.14))));
    g.current.position.set(...POSE.map((a, i) => a + (VERSE[i] - a) * (i === 1 ? Math.min(1, aller * 1.25) : aller)));
    g.current.rotation.z = -1.35 * penche;
    if (x > 0.4 && !vide) setVide(true);
    setEnCours(x > 0.38 && x < 0.66);
    invalidate();
  });
  const v = vide ? (m.colmate ? 0 : 20) : 200;
  const jet = m.verse && enCours;
  const h = (v / V_MAX) * 0.95 * 0.86;
  const clair = Math.min(1, m.repos * 1.1);
  return (
    <>
    {jet && <Filet h={0.75} debit={1} r={0.045} position={[0.36, 2.5, 0.04]} couleur={m.colmate ? '#a87b4d' : '#d9d3bb'} />}
    <group ref={g} position={POSE}>
      <GrandBecher rayon={0.36} h={0.95} vmax={V_MAX} niveau={v / V_MAX} couleur={mel('#9a6a3c', '#dccb9f', clair)} opacite={0.86 - 0.42 * clair}>
        {v > 0 && <Liquide rayon={0.34} h={0.02 + 0.045 * m.repos} y={0.021} couleur="#6b4122" opacite={0.96} menisque={0.004} />}
        {v > 0 && <Terre repos={vide ? 1 : m.repos} h={h - 0.08} />}
      </GrandBecher>
    </group>
    </>
  );
}
/** Volume réellement tombé dans l'entonnoir : il attend que le bécher soit penché. */
function useArrivee(verse, ms = 1300) {
  const [ok, setOk] = useState(verse);
  const { anime } = useAmbiance();
  useEffect(() => {
    if (!verse) return setOk(false), undefined;
    if (!anime) return setOk(true), undefined;
    const t = setTimeout(() => setOk(true), ms);
    return () => clearTimeout(t);
  }, [verse, ms, anime]);
  return ok;
}
export function Filtration3D({ m, actions, sel }) {
  const plein = useArrivee(m.verse);
  const f = plein ? m.aFiltrer : 0;
  const depot = m.colmate && plein ? 0.35 + 0.65 * (1 - m.aFiltrer / 200) : plein ? 0.12 : 0;
  return (
    <group>
      <Interactif nom="Eau, terre et sel" onSelect={() => actions.auMateriel('becher-boueux')} actif={sel === 'becher-boueux'} rayon={0.55} hauteurNom={1.25} position={[0, 0, 0]} halo={false}>
        <BecherBoueux m={m} />
      </Interactif>
      <Ecriteau texte="eau + terre + sel" sous="200 mL" l={0.95} h={0.32} position={[-1.35, 0, 1.0]} />
      <Interactif nom="Entonnoir et papier filtre" onSelect={() => actions.auMateriel('entonnoir-filtre')} actif={sel === 'entonnoir-filtre'} rayon={0.6} hauteurNom={2.9} position={[0.35, 0, 0]}>
        <Potence h={2.7} y={1.68} r={0.38} angle={-0.95} />
        <Entonnoir position={[0, 0.72, 0]} v={f} depot={depot} couleur={m.colmate ? '#a87b4d' : '#d9d3bb'} />
        {plein && m.aFiltrer > 0 && <Filet h={0.68 - m.filtrat * 0.0024} debit={m.colmate ? 0.3 : 0.8} position={[0, 0.72, 0]} couleur="#bfe0f2" />}
        <GrandBecher rayon={0.36} h={0.95} vmax={V_MAX} niveau={(plein ? m.filtrat : 0) / V_MAX} couleur="#b4def5" opacite={0.55} />
      </Interactif>
      <Ecriteau texte="filtrat" sous="ce qui traverse le filtre" l={0.95} h={0.32} position={[0.35, 0, 0.82]} />
      {/* baguette de verre */}
      <mesh position={[-0.02, 2.55, 0.02]} rotation={[0, 0, -0.42]} visible={m.verse}>
        <cylinderGeometry args={[0.025, 0.025, 1.5, 12]} />
        <meshPhysicalMaterial color="#e8f4fa" transparent opacity={0.45} roughness={0.05} clearcoat={1} />
      </mesh>
    </group>
  );
}

export function Ampoule3D({ m, actions, sel }) {
  const debit = m.robinet && m.bas + m.haut > 0.05 ? (m.robinet === 2 ? 1 : 0.7) : 0;
  const passe = m.bas > 0.05 ? (m.agite > 0.1 ? '#a9b06a' : '#2f7fd6') : '#e8bf2c';
  const k = 0.95 * 0.86;
  const hE = (m.recuEau / 150) * k;
  const hH = (m.recuHuile / 150) * k;
  return (
    <Interactif nom="Ampoule à décanter" onSelect={() => actions.auMateriel('ampoule-decanter')} actif={sel === 'ampoule-decanter'} rayon={0.6} hauteurNom={3.9} position={[-0.35, 0, 0]}>
      <Potence h={3.2} y={2.1} r={0.255} angle={0.95} />
      <AmpouleDecanter position={[0, 1.02, 0]} bas={m.bas} haut={m.haut} agite={m.agite} robinet={m.robinet} bouchon={m.agite > 0.95} onRobinet={(e) => (e.stopPropagation(), actions.robinet())} />
      <Filet h={0.98 - hE - hH} debit={debit} position={[0, 1.02, 0]} couleur={passe} r={0.018} />
      <GrandBecher rayon={0.26} h={0.95} vmax={150} niveau={0} couleur="#2f7fd6">
        <Liquide rayon={0.246} h={hE} y={0.02} couleur="#2f7fd6" opacite={0.62} menisque={0.02} />
        {hH > 0.002 && <Liquide rayon={0.246} h={hH} y={0.02 + hE} couleur="#e8bf2c" opacite={0.7} menisque={0.02} />}
      </GrandBecher>
      {m.recuHuile > 0.05 && m.recuHuile < 8 && (
        <Particules nombre={18} taille={0.06} couleur="#e8bf2c" opacite={0.95} graine={4} init={(i, p, r) => { const a = r() * 6.28; const d = Math.sqrt(r()) * 0.2; p.x = Math.cos(a) * d; p.z = Math.sin(a) * d; p.y = 0.03 + hE; }} maj={() => true} />
      )}
      <Ecriteau texte="eau colorée et huile" sous="60 mL et 40 mL" l={1.1} h={0.34} position={[0, 0, 0.75]} />
    </Interactif>
  );
}

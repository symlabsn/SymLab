'use client';
// Deux tubes de sang : l'un avec anticoagulant (sédimentation), l'autre sans (caillot et sérum).
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { DOSSIERS, HEURES_MAX, chute, prise, serum } from '@/lab-engine/models/sang/modele';
import { useAnime } from '../figures/Objets3D';
import { Interactif } from '../svt3d/Ambiance';
import { TubeEssai } from '../svt3d/verrerie';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';

const [R, H, S] = [0.27, 2.5, 2.05];
/** Colonne de liquides superposés : [couleur, hauteur, opacité] du bas vers le haut, hauteurs animées. */
function Colonne({ couches }) {
  const refs = useRef([]);
  const vu = useRef(couches.map((c) => c[1]));
  useAnime((_, dt) => {
    const q = dt >= 1 ? 1 : 1 - Math.exp(-dt * 3);
    let y = 0.09;
    couches.forEach(([, h], i) => {
      vu.current[i] += (h - vu.current[i]) * q;
      const m = refs.current[i];
      const v = Math.max(1e-4, vu.current[i]);
      m.scale.set(1, v, 1);
      m.position.y = y + v / 2;
      m.visible = v > 0.004;
      y += v;
    });
  });
  return couches.map(([c, , o], i) => (
    <mesh key={i} ref={(m) => (refs.current[i] = m)} renderOrder={3}>
      <cylinderGeometry args={[R - 0.014, R - 0.014, 1, 40]} />
      <meshPhysicalMaterial color={c} roughness={0.12} clearcoat={0.6} transparent={o < 1} opacity={o} depthWrite={o === 1} />
    </mesh>
  ));
}
const fondRond = (c) => <mesh position={[0, 0.27, 0]} scale={[1, 0.72, 1]}><sphereGeometry args={[R - 0.014, 36, 16, 0, 6.2832, Math.PI / 2, Math.PI / 2]} /><meshPhysicalMaterial color={c} roughness={0.12} clearcoat={0.6} /></mesh>;
function Caillot({ h }) {
  const ref = useRef();
  const g = useMemo(() => {
    const x = new THREE.LatheGeometry([[0, -1], [0.62, -0.97], [0.9, -0.84], [1, -0.55], [0.95, 0], [0.99, 0.5], [0.93, 0.86], [0.7, 0.97], [0, 0.93]].map(([a, b]) => new THREE.Vector2(a, b)), 40);
    const q = x.attributes.position;
    for (let i = 0; i < q.count; i++) { const [a, b, c] = [q.getX(i), q.getY(i), q.getZ(i)]; const k = 1 - 0.09 * (0.5 + 0.5 * Math.sin(Math.atan2(c, a) * 3 + b * 4)); q.setXYZ(i, a * k, b + 0.02 * Math.sin(a * 6 + c * 5), c * k); }
    x.computeVertexNormals();
    return x;
  }, []);
  const k = useRef(serum(h));
  useAnime((_, dt) => {
    k.current += (serum(h) - k.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 3));
    const v = k.current;
    ref.current.scale.set((R - 0.015) * (1 - v * 0.3), (S / 2) * (1 - v * 0.72), (R - 0.015) * (1 - v * 0.3));
    ref.current.position.y = 0.09 + (S / 2) * (1 - v * 0.5);
  });
  return <mesh ref={ref} geometry={g} renderOrder={2}><meshPhysicalMaterial color="#7c1016" roughness={0.35} clearcoat={0.6} /></mesh>;
}
function Portoir() {
  const mat = <meshStandardMaterial color="#e9edf1" roughness={0.45} />;
  return (
    <group>
      {[0.06, 1.28].map((y) => <mesh key={y} position={[0, y, 0]} castShadow receiveShadow><boxGeometry args={[2.9, 0.1, 0.92]} />{mat}</mesh>)}
      {[-1.4, 1.4].map((x) => <mesh key={x} position={[x, 0.68, 0]} castShadow><boxGeometry args={[0.1, 1.3, 0.92]} />{mat}</mesh>)}
      {[-0.72, 0.72].map((x) => <mesh key={x} position={[x, 1.335, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[R, R + 0.06, 40]} /><meshStandardMaterial color="#9aa6b3" /></mesh>)}
    </group>
  );
}
export function TubesSang3D({ m, r, actions, sel }) {
  const a = r.analyse;
  const c = chute(m.heures);
  const pris = prise(m.heures) >= 1;
  const depot = 1 - (1 - a.hematocrite - a.blancs) * c;
  const dessiner = (g, l, h) => {
    const pts = (f) => Array.from({ length: Math.floor(m.heures * 2) + 1 }, (_, i) => [i / 2, f(i / 2) * 100]);
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: HEURES_MAX, pas: 6 }, axeY: { min: 0, max: 100, pas: 25 }, titreX: 'heures', titreY: '% du tube', series: [{ points: pts((t) => chute(t) * (1 - a.hematocrite - a.blancs)), couleur: '#ffd87a', l: 8 }, { points: pts(serum), couleur: '#ff9d6b', l: 8 }] });
    g.font = `800 ${h * 0.06}px system-ui, sans-serif`;
    g.textAlign = 'left';
    [['plasma', '#ffd87a', 0.5], ['sérum', '#ff9d6b', 0.72]].forEach(([t, k, x]) => { g.fillStyle = k; g.fillText(t, l * x, h * 0.05); });
  };
  return (
    <group>
      <group position={[-0.1, 0, 0]}>
        <Portoir />
        <Interactif nom="Tube avec anticoagulant" onSelect={() => actions.auMateriel('tube-sedimentation')} actif={sel === 'tube-sedimentation'} rayon={0.4} hauteurNom={2.8} position={[-0.72, 0.1, 0]}>
          <TubeEssai rayon={R} hauteur={H} remplissage={0.001} />
          <group key={m.patient}>
            {fondRond(c > 0.02 ? '#8e1119' : '#b3141f')}
            <Colonne couches={[[c > 0.02 ? '#8e1119' : '#b3141f', S * (depot - a.blancs * (c > 0.3 ? 1 : 0)) - 0.0, 1], ['#efe6d8', S * a.blancs * (c > 0.3 ? 1 : 0), 1], ['#f0cf6a', S * (1 - depot), 0.55]]} />
          </group>
        </Interactif>
        <Interactif nom="Tube sans anticoagulant" onSelect={() => actions.auMateriel('tube-coagulation')} actif={sel === 'tube-coagulation'} rayon={0.4} hauteurNom={2.8} position={[0.72, 0.1, 0]}>
          <TubeEssai rayon={R} hauteur={H} remplissage={0.001} />
          {pris ? (<><Caillot key={`${m.patient}`} h={m.heures} /><mesh position={[0, 0.09 + S / 2, 0]} renderOrder={3}><cylinderGeometry args={[R - 0.014, R - 0.014, S, 40]} /><meshPhysicalMaterial color="#eec25a" transparent opacity={0.42} roughness={0.12} depthWrite={false} /></mesh></>) : (<>{fondRond('#b3141f')}<mesh position={[0, 0.09 + S / 2, 0]} renderOrder={3}><cylinderGeometry args={[R - 0.014, R - 0.014, S, 40]} /><meshPhysicalMaterial color="#b3141f" roughness={0.12} clearcoat={0.6} /></mesh></>)}
        </Interactif>
        <Ecriteau texte="avec anticoagulant" l={1.25} h={0.27} position={[-0.72, 0, 0.72]} />
        <Ecriteau texte="sans anticoagulant" l={1.25} h={0.27} position={[0.72, 0, 0.72]} />
      </group>
      <Interactif nom="Écran des tubes" onSelect={() => actions.auMateriel('tube-sedimentation')} halo={false} hauteurNom={2.6} position={[0.5, 0, -2]}><Moniteur dessiner={dessiner} cle={`${m.patient}${m.heures}`} l={3.1} h={1.8} pied={1.5} /></Interactif>
      <Ecriteau texte={`patient ${m.patient}`} sous={`${fr(m.heures, 1)} h`} l={0.85} h={0.42} position={[-2.2, 0, 0.35]} rotation={[0, 0.3, 0]} />
    </group>
  );
}
export const signesDe = (p) => DOSSIERS[p].signes;

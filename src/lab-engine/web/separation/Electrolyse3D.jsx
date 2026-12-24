'use client';
// Électrolyse de l'eau : cuve, deux tubes gradués retournés, générateur, et tests des gaz.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TUBE } from '@/lab-engine/models/separation/modele';
import { useAmbiance, Interactif, Particules } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { doux } from '../commun/progres';
import { revolution } from '../svt3d/geometrie';
import { Cable, useVerre } from '../svt3d/verrerie';
import { Ecriteau } from '../paillasse/appareils';
import { Flamme, Liquide, inox, plastiqueNoir, useToile } from '../paillasse/verres';

const R = 0.085; // 1 unité de long contient à peu près 20 mL : rayon intérieur 8 mm
const H = 1;
const XT = { h2: -0.36, o2: 0.36 };
const Y0 = 0.42; // ouverture du tube, sous l'eau
/** Tube gradué retourné : le gaz pousse l'eau vers le bas. `v` en mL, zéro en haut. */
function TubeRetourne({ v, plein = true }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.65 });
  const geo = useMemo(() => revolution([[R + 0.012, 0], [R + 0.02, 0.01], [R + 0.012, 0.03], [R + 0.012, H + 0.1], [R * 0.75, H + 0.155], [0.001, H + 0.18]], 32), []);
  const eau = useRef();
  const x = useRef(v);
  const poser = () => {
    const h = Math.max(0.001, H + 0.1 - (x.current / TUBE) * H);
    eau.current.scale.y = h;
    eau.current.position.y = h / 2;
    eau.current.visible = plein;
  };
  useEffect(poser);
  useFrame(({ invalidate }, dt) => {
    if (Math.abs(v - x.current) < 0.01) return;
    x.current += (v - x.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 6));
    poser();
    invalidate();
  });
  const tex = useToile(
    (g, l, h) => {
      g.strokeStyle = g.fillStyle = '#10233f';
      for (let i = 0; i <= TUBE; i++) {
        const y = (i / TUBE) * h;
        g.lineWidth = i % 5 ? 4 : 8;
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(l * (i % 5 ? 0.24 : 0.42), y);
        g.stroke();
        if (i % 5 === 0) {
          g.font = `800 ${l * 0.3}px system-ui, sans-serif`;
          g.textBaseline = 'middle';
          g.fillText(String(i), l * 0.5, Math.min(h - l * 0.14, Math.max(l * 0.14, y)));
        }
      }
    },
    'tube',
    256,
    1200,
  );
  return (
    <group>
      <mesh geometry={geo} material={verre} renderOrder={7} />
      <mesh ref={eau} renderOrder={3}>
        <cylinderGeometry args={[R, R, 1, 28]} />
        <meshPhysicalMaterial color="#8fc8ea" transparent opacity={0.62} roughness={0.05} clearcoat={1} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.1 + H / 2, 0]} renderOrder={8}>
        <cylinderGeometry args={[R + 0.016, R + 0.016, H, 32, 1, true, -0.85, 1.7]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}
function Bulles({ n, r = R * 0.8, y0, y1, taille = 0.05 }) {
  return (
    <Particules nombre={n} taille={taille} couleur="#ffffff" opacite={0.95} graine={n} init={(i, p, x, premier) => { const a = x() * 6.28; const d = Math.sqrt(x()) * r; p.x = Math.cos(a) * d; p.z = Math.sin(a) * d; p.y = premier ? y0 + x() * (y1 - y0) : y0; p.v = 0.3 + x() * 0.25; }} maj={(p, dt) => { p.y += p.v * dt; return p.y < y1; }} />
  );
}
/** Générateur continu : afficheur et bornes + et −. */
function Generateur({ marche, ...props }) {
  const tex = useToile(
    (g, l, h) => {
      g.fillStyle = '#10160f';
      g.fillRect(0, 0, l, h);
      g.fillStyle = marche ? '#6dff8a' : '#2f4a35';
      g.font = `800 ${h * 0.66}px "DejaVu Sans Mono", Menlo, monospace`;
      g.textAlign = 'right';
      g.textBaseline = 'middle';
      g.fillText(marche ? '12,0 V' : '0,0 V', l * 0.94, h * 0.54);
    },
    String(marche),
    400,
    130,
  );
  return (
    <group {...props}>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.35, 0.8, 0.9]} />
        <meshStandardMaterial color="#2d5f9e" roughness={0.45} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.42, 0.455]}>
        <boxGeometry args={[1.27, 0.72, 0.02]} />
        <meshStandardMaterial color="#e6eaee" roughness={0.5} />
      </mesh>
      <mesh position={[-0.18, 0.6, 0.468]}>
        <planeGeometry args={[0.76, 0.25]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0.43, 0.6, 0.48]} rotation={[marche ? -0.25 : 0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.16, 0.22, 0.06]} />
        <meshStandardMaterial color={marche ? '#ff5a3c' : '#6d2a22'} emissive={marche ? '#ff3a1c' : '#000'} emissiveIntensity={marche ? 0.8 : 0} roughness={0.5} />
      </mesh>
      {[[-0.32, '#23272d'], [0.32, '#c0392b']].map(([x, c]) => (
        <mesh key={x} position={[x, 0.24, 0.5]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.08, 0.1, 20]} />
          <meshStandardMaterial color={c} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}
/** Test d'un gaz : le tube est présenté à l'horizontale, la flamme ou la bûchette s'approche. */
function TestGaz({ test }) {
  const { anime } = useAmbiance();
  const t = useRef(anime ? 0 : 0.8);
  const outil = useRef();
  const eclair = useRef();
  const braise = useRef();
  const flamme = useRef();
  const { tube, outil: o } = test;
  const boum = tube === 'h2' && o === 'flamme';
  const rallume = tube === 'o2' && o === 'buchette';
  useFrame(({ invalidate }, dt) => {
    if (t.current < 1 && anime) t.current = Math.min(1, t.current + (Math.min(dt, 0.05) * rythme()) / 3.2);
    const k = t.current;
    const a = doux(Math.min(1, k / 0.45));
    outil.current.position.set(1.15 - 0.82 * a, 0.02, 0);
    const e = boum && k > 0.45 && k < 0.62 ? Math.sin(((k - 0.45) / 0.17) * Math.PI) : 0;
    eclair.current.scale.setScalar(0.001 + e * 0.42);
    if (braise.current) braise.current.emissiveIntensity = 1.6 + 0.4 * Math.sin(k * 90);
    if (flamme.current) flamme.current.visible = o === 'flamme' ? !(boum && k > 0.56) : rallume && k > 0.47;
    if (flamme.current && tube === 'o2' && o === 'flamme') flamme.current.scale.setScalar(k > 0.45 ? 1.5 : 1);
    if (k < 1) invalidate();
  });
  return (
    <group position={[0.62, 1.42, 0.35]}>
      <group rotation={[0, 0, -Math.PI / 2]} position={[-1.0, 0, 0]}>
        <TubeRetourneVide />
      </group>
      <mesh ref={eclair} position={[0.3, 0, 0]}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshBasicMaterial color="#ffd27a" transparent opacity={0.75} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <group ref={outil}>
        <mesh position={[0.42, 0.02, 0]} rotation={[0, 0, Math.PI / 2 - 0.12]} castShadow>
          <boxGeometry args={[0.045, 0.85, 0.03]} />
          <meshStandardMaterial color="#d9b27a" roughness={0.9} />
        </mesh>
        <mesh position={[0.02, -0.03, 0]}>
          <sphereGeometry args={[0.032, 14, 10]} />
          <meshStandardMaterial ref={braise} color="#3a1a10" emissive="#ff4d14" emissiveIntensity={1.8} />
        </mesh>
        <group ref={flamme}>
          <Flamme h={0.34} lumiere={0} position={[0.02, -0.02, 0]} />
        </group>
      </group>
    </group>
  );
}
function TubeRetourneVide() {
  return (
    <group rotation={[0, 0, Math.PI]} position={[0, 1.2, 0]}>
      <TubeRetourne v={TUBE} plein={false} />
    </group>
  );
}
export function Electrolyse3D({ m, actions, sel, test }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.6 });
  const cuve = useMemo(() => revolution([[0, 0.02], [0.68, 0.015], [0.74, 0.04], [0.75, 0.1], [0.75, 0.78], [0.78, 0.8]], 64), []);
  return (
    <group>
      <Interactif nom="Cuve à électrolyse" onSelect={() => actions.auMateriel('cuve-electrolyse')} actif={sel === 'cuve-electrolyse'} rayon={0.85} hauteurNom={1.0} position={[-0.7, 0, 0]}>
        <mesh geometry={cuve} material={verre} renderOrder={6} />
        <Liquide rayon={0.735} h={0.56} y={0.05} couleur="#a9d8f2" opacite={0.46} menisque={0.02} />
        {Object.entries(XT).map(([g, x]) => (
          <group key={g} position={[x, 0, 0]}>
            <mesh position={[0, 0.06, 0]}>
              <cylinderGeometry args={[0.09, 0.1, 0.06, 20]} />
              <meshStandardMaterial color="#2b2f36" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.3, 0]} material={inox()} castShadow>
              <cylinderGeometry args={[0.028, 0.028, 0.5, 14]} />
            </mesh>
            {m.courant && <Bulles n={g === 'h2' ? 90 : 45} y0={0.3} y1={Y0 + H + 0.08 - (m[g] / TUBE) * H} />}
          </group>
        ))}
      </Interactif>
      <Interactif nom="Tubes gradués" onSelect={() => actions.auMateriel('tubes-gaz')} actif={sel === 'tubes-gaz'} rayon={0.5} hauteurNom={1.85} position={[-0.7, 0, 0]} halo={false}>
        {Object.entries(XT).map(([g, x]) => (
          <group key={g} position={[x, Y0, 0]}>
            <TubeRetourne v={m[g]} />
          </group>
        ))}
        {/* support des tubes */}
        <mesh position={[0, 1.02, -0.12]} castShadow>
          <boxGeometry args={[1.05, 0.07, 0.08]} />
          <meshStandardMaterial color="#8d2f2a" roughness={0.5} />
        </mesh>
        {Object.values(XT).map((x) => (
          <mesh key={x} position={[x, 1.02, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[R + 0.045, 0.02, 10, 30]} />
            <meshStandardMaterial color="#8d2f2a" roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 0.95, -0.95]} material={inox()} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 1.9, 16]} />
        </mesh>
        <mesh position={[0, 1.02, -0.54]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.82, 12]} />
        </mesh>
        <mesh position={[0, 0.05, -0.95]} material={plastiqueNoir()} castShadow>
          <boxGeometry args={[0.9, 0.1, 0.5]} />
        </mesh>
      </Interactif>
      <group onClick={(e) => (e.stopPropagation(), actions.courant())}>
        <Generateur marche={m.courant} position={[1.35, 0, -0.75]} />
      </group>
      <Cable de={[1.03, 0.24, -0.2]} vers={[-1.06, 0.06, 0.06]} mou={0.02} rayon={0.028} couleur="#23272d" />
      <Cable de={[1.67, 0.24, -0.2]} vers={[-0.34, 0.06, 0.08]} mou={0.02} rayon={0.028} couleur="#c0392b" />
      <Ecriteau texte="borne −" l={0.55} h={0.22} position={[-1.1, 0, 0.88]} />
      <Ecriteau texte="borne +" l={0.55} h={0.22} position={[-0.3, 0, 0.88]} encre="#c0392b" />
      {test && m.h2 > 0 && <TestGaz key={test.n} test={test} />}
    </group>
  );
}

'use client';
// Paillasse de la combustion : bec sous un entonnoir, tube en U de sulfate anhydre, eau de chaux, détecteur de CO.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { GAZ, brute, equationCombustion } from '@/lab-engine/models/hydrocarbures/modele';
import { TubeChaux, Tuyau } from '../acides/Verrerie';
import { Bulles, Ecran } from '../paillasse/ecran';
import { Ecriteau } from '../paillasse/appareils';
import { Flamme, Statif, inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useGeste, useLisse } from '../solutions/Verrerie';
import { Interactif, Laboratoire, Particules, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';
import { BouteilleGaz, SORTIE, Souple } from './Gaz';
import { prises } from './noms';

const XB = -0.98;
const YB = 0.82;
const XU = [-0.2, 0.22];
const XC = 0.88;
/** Bec : socle, cheminée et virole dont les trous s'ouvrent avec l'air. */
function Bec({ ouverture }) {
  const pied = useMemo(() => revolution([[0, 0], [0.3, 0], [0.32, 0.03], [0.28, 0.07], [0.12, 0.12], [0.07, 0.2], [0, 0.2]], 48), []);
  const k = useLisse(ouverture, 5);
  return (
    <group>
      <mesh geometry={pied} castShadow receiveShadow><meshStandardMaterial color="#39424e" roughness={0.45} metalness={0.5} /></mesh>
      <mesh position={[0, 0.5, 0]} castShadow><cylinderGeometry args={[0.062, 0.062, 0.64, 28]} /><meshStandardMaterial color="#c9a04a" metalness={0.85} roughness={0.28} /></mesh>
      <mesh position={[0, 0.8, 0]} castShadow><cylinderGeometry args={[0.076, 0.066, 0.05, 28]} /><meshStandardMaterial color="#b98d3b" metalness={0.85} roughness={0.3} /></mesh>
      <group position={[0, 0.3, 0]} rotation={[0, -0.5, 0]}>
        <mesh castShadow><cylinderGeometry args={[0.095, 0.095, 0.17, 32]} /><meshStandardMaterial color="#8e98a5" metalness={0.8} roughness={0.35} /></mesh>
        {[0, 1, 2, 3].map((i) => <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}><mesh position={[0, 0, 0.0935]} scale={[Math.max(0.06, k), 1, 1]}><planeGeometry args={[0.075, 0.09]} /><meshBasicMaterial color="#0d1116" /></mesh></group>)}
      </group>
      <mesh position={[-0.16, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.03, 0.03, 0.2, 14]} /><meshStandardMaterial color="#c9a04a" metalness={0.85} roughness={0.3} /></mesh>
    </group>
  );
}
function EntonnoirRetourne({ noirci }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.75 });
  const geo = useMemo(() => revolution([[0.46, 0], [0.47, 0], [0.45, 0.06], [0.06, 0.46], [0.045, 0.52], [0.045, 0.78], [0.032, 0.78], [0.032, 0.52], [0.045, 0.45], [0.435, 0.05]], 56), []);
  const dedans = useMemo(() => revolution([[0.42, 0.06], [0.05, 0.44], [0.03, 0.52], [0.03, 0.72]], 48), []);
  const k = useLisse(noirci, 1.2);
  return (
    <group>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
      {k > 0.005 && <mesh geometry={dedans} renderOrder={5}><meshStandardMaterial color="#0c0b0a" roughness={1} transparent opacity={Math.min(0.93, 0.15 + 0.95 * k)} side={THREE.DoubleSide} depthWrite={k > 0.6} /></mesh>}
    </group>
  );
}
/** Tube en U : la poudre blanche bleuit du côté où arrive l'eau. */
function TubeU({ bleu }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.75 });
  const R = (XU[1] - XU[0]) / 2;
  const { tube, poudre, n } = useMemo(() => {
    const chemin = (haut) => {
      const p = [];
      for (let i = 0; i <= 10; i++) p.push(new THREE.Vector3(-R, haut - ((haut - 0.62) * i) / 10, 0));
      for (let i = 1; i < 16; i++) { const a = Math.PI + (i / 16) * Math.PI; p.push(new THREE.Vector3(Math.cos(a) * R, 0.62 + Math.sin(a) * R, 0)); }
      for (let i = 0; i <= 10; i++) p.push(new THREE.Vector3(R, 0.62 + ((haut - 0.62) * i) / 10, 0));
      return new THREE.CatmullRomCurve3(p);
    };
    const tube = new THREE.TubeGeometry(chemin(1.2), 120, 0.092, 28);
    const n = 90;
    const poudre = new THREE.TubeGeometry(chemin(0.92), n, 0.078, 22);
    const x = alea(4);
    const q = poudre.attributes.position;
    for (let i = 0; i < q.count; i++) q.setXYZ(i, q.getX(i) + (x() - 0.5) * 0.008, q.getY(i) + (x() - 0.5) * 0.008, q.getZ(i) + (x() - 0.5) * 0.008);
    poudre.computeVertexNormals();
    poudre.setAttribute('color', new THREE.BufferAttribute(new Float32Array(q.count * 3).fill(1), 3));
    return { tube, poudre, n };
  }, [R]);
  const k = useLisse(bleu, 1.1);
  useEffect(() => {
    const c = poudre.attributes.color;
    const [a, b] = [new THREE.Color('#f4f3ee'), new THREE.Color('#1c66d8')];
    const t = new THREE.Color();
    for (let i = 0; i < c.count; i++) {
      const u = Math.floor(i / 23) / n;
      t.copy(a).lerp(b, 1 - THREE.MathUtils.smoothstep(u, k * 1.15 - 0.16, k * 1.15));
      c.setXYZ(i, t.r, t.g, t.b);
    }
    c.needsUpdate = true;
  }, [k, poudre, n]);
  return (
    <group position={[(XU[0] + XU[1]) / 2, 0, 0]}>
      <mesh geometry={poudre} castShadow><meshStandardMaterial vertexColors roughness={0.95} /></mesh>
      {[[-R, 0.915], [R, 0.915]].map(([x, y], i) => <mesh key={x} position={[x, y, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.077, 22]} /><meshStandardMaterial color={k > (i ? 0.98 : 0.05) ? '#1c66d8' : '#f4f3ee'} roughness={0.95} /></mesh>)}
      <mesh geometry={tube} material={verre} renderOrder={6} castShadow />
      {[-R, R].map((x) => <mesh key={x} position={[x, 1.2, 0]} castShadow><cylinderGeometry args={[0.1, 0.085, 0.13, 24]} /><meshStandardMaterial color="#c9723a" roughness={0.8} /></mesh>)}
    </group>
  );
}
export function DetecteurCO({ ppm, ...props }) {
  const alerte = ppm > 30;
  const led = useRef();
  const { anime } = useAmbiance();
  const t = useRef(0);
  const tex = useToile((g, l, h) => {
    g.fillStyle = alerte ? '#a81e16' : '#15603a';
    g.fillRect(0, 0, l, h);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `800 ${h * 0.24}px system-ui`;
    g.fillText(alerte ? 'ALERTE CO' : 'CO : RIEN', l / 2, h * 0.27, l * 0.92);
    g.font = `800 ${h * 0.38}px ui-monospace, monospace`;
    g.fillText(`${fr(ppm, 0)} ppm`, l / 2, h * 0.68, l * 0.92);
  }, `${ppm}`, 400, 240);
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05);
    led.current.emissiveIntensity = alerte ? (Math.sin(t.current * 9) > 0 ? 2.6 : 0.2) : 0.7;
  });
  return (
    <group {...props}>
      <mesh position={[0, 0.03, 0]} material={plastiqueNoir()} castShadow receiveShadow><cylinderGeometry args={[0.16, 0.2, 0.06, 30]} /></mesh>
      <mesh position={[0, 0.17, 0]} material={inox()} castShadow><cylinderGeometry args={[0.02, 0.02, 0.26, 10]} /></mesh>
      <mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[0.66, 0.5, 0.12]} /><meshPhysicalMaterial color="#f4f6f8" roughness={0.35} clearcoat={0.5} /></mesh>
      <mesh position={[0, 0.46, 0.0615]}><planeGeometry args={[0.56, 0.336]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh position={[0, 0.69, 0.06]}><sphereGeometry args={[0.03, 18, 12]} /><meshStandardMaterial ref={led} color={alerte ? '#ff3a20' : '#2fd070'} emissive={alerte ? '#ff3a20' : '#2fd070'} /></mesh>
    </group>
  );
}
/** Petite pompe qui aspire les gaz à travers les tubes. */
function Pompe({ marche }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame((_, dt) => { if (anime && marche) ref.current.rotation.z -= Math.min(dt, 0.05) * rythme() * 5; });
  return (
    <group>
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow><boxGeometry args={[0.5, 0.4, 0.36]} /><meshPhysicalMaterial color="#3f6f9f" roughness={0.4} clearcoat={0.4} /></mesh>
      <mesh position={[0, 0.2, 0.185]} rotation={[Math.PI / 2, 0, 0]} material={inox()}><cylinderGeometry args={[0.13, 0.13, 0.03, 32]} /></mesh>
      <group ref={ref} position={[0, 0.2, 0.205]}>{[0, 1, 2].map((i) => <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}><boxGeometry args={[0.22, 0.03, 0.012]} /><meshStandardMaterial color="#e8ecef" roughness={0.4} /></mesh>)}</group>
      <mesh position={[-0.12, 0.45, 0]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, 0.12, 14]} /></mesh>
    </group>
  );
}
export function PosteCombustion({ m, r, actions, sel }) {
  const { actif } = useGeste(m, 2.4);
  const I = prises(actions, sel);
  const b = r.combustion;
  const { n, h, nom } = GAZ[m.gaz];
  const suie = b.parMole.suie > 0;
  const feu = m.allume;
  const vif = feu && actif === 'bruler';
  const taille = useLisse(feu ? 1 : 0.001, 5);
  return (
    <>
      <Laboratoire table={[14, 6.8]} soleil={[-0.42, 0.85, 0.4]} etendueOmbres={4} />
      <mesh position={[XB - 0.05, 0.95, -0.55]} castShadow receiveShadow><boxGeometry args={[1.35, 1.9, 0.04]} /><meshStandardMaterial color="#1e2733" roughness={0.95} /></mesh>
      <mesh position={[0.35, 0.72, -0.42]} castShadow receiveShadow><boxGeometry args={[1.55, 1.44, 0.03]} /><meshStandardMaterial color="#33465f" roughness={0.95} /></mesh>
      <Interactif {...I('bec-gaz', { rayon: 0.42, hauteurNom: 1.05, position: [XB, 0, 0.1] })}>
        <Bec ouverture={(m.air - 1) / 9} />
      </Interactif>
      {taille > 0.02 && (
        <group position={[XB, YB, 0.1]}>
          {b.complete ? (
            <>
              <Flamme h={0.56 * taille} bleu lumiere={0.7} />
              <Flamme h={0.27 * taille} couleur="#35c7ff" coeur="#e6fbff" lumiere={0} position={[0, 0.005, 0]} />
            </>
          ) : (
            <>
              <Flamme h={(0.6 + 0.16 * Math.min(1, b.parMole.suie)) * taille} couleur="#ff7a14" coeur="#ffd873" lumiere={1.5} />
              <Flamme h={0.2 * taille} bleu lumiere={0} />
            </>
          )}
          {feu && suie && (
            <Particules nombre={vif ? 90 : 45} taille={0.05} couleur="#0b0a09" opacite={0.7} graine={7}
              init={(i, p, x, premier) => Object.assign(p, { x: (x() - 0.5) * 0.12, z: (x() - 0.5) * 0.12, y: 0.4 + (premier ? x() * 0.7 : 0), v: 0.45 + x() * 0.5, w: (x() - 0.5) * 0.35 })}
              maj={(p, dt) => { p.y += p.v * dt; p.x += p.w * dt; return p.y < 1.32; }} />
          )}
        </group>
      )}
      <group position={[XB, 1.42, 0.1]}><EntonnoirRetourne noirci={feu ? b.noirci : 0} /></group>
      <Statif h={2.55} bras={[[2.06, 0.5]]} socle={[0.7, 0.55]} position={[XB, 0, -0.42]} rotation={[0, -Math.PI / 2, 0]} />
      <Tuyau points={[[XB, 2.14, 0.1], [XB, 2.28, 0.1], [XB + 0.2, 2.38, 0.08], [-0.45, 2.24, 0.03], [XU[0], 1.75, 0], [XU[0], 1.22, 0]]} r={0.032} />
      <Interactif {...I('sulfate-hc', { rayon: 0.35, hauteurNom: 1.45, position: [0, 0, 0] })}><TubeU bleu={feu ? Math.min(1, b.eau / 9) : 0} /></Interactif>
      <Ecriteau texte="sulfate anhydre" l={0.62} h={0.19} position={[0.01, 0, 0.32]} />
      <Tuyau points={[[XU[1], 1.22, 0], [XU[1], 1.42, 0], [0.42, 1.55, 0], [0.7, 1.52, 0], [XC - 0.03, 1.3, 0], [XC - 0.03, 0.8, 0], [XC - 0.03, 0.24, 0]]} r={0.028} />
      <Interactif {...I('chaux-hc', { rayon: 0.28, hauteurNom: 1.35, position: [XC, 0.06, 0] })}>
        <TubeChaux trouble={feu ? b.trouble : 0} />
        {feu && <Bulles force={vif ? 0.5 : 0.18} y={0.7} bas={0.16} rayon={0.06} dense={0.5} taille={0.04} />}
      </Interactif>
      <Ecriteau texte="eau de chaux" l={0.56} h={0.19} position={[XC + 0.02, 0, 0.34]} />
      <group position={[1.45, 0, -0.45]}><Pompe marche={feu} /></group>
      <Tuyau points={[[XC + 0.07, 1.12, -0.02], [XC + 0.1, 1.35, -0.05], [1.08, 1.36, -0.12], [1.17, 1.1, -0.2], [1.22, 0.75, -0.3], [1.33, 0.5, -0.45]]} r={0.026} />
      <Interactif {...I('detecteur-co-hc', { rayon: 0.4, hauteurNom: 1, position: [1.5, 0.4, -0.45], rotation: [0, -0.18, 0] })}><DetecteurCO ppm={feu ? b.ppm : 0} /></Interactif>
      <group position={[XB - 0.92, 0, -0.25]} scale={0.82}><BouteilleGaz texte={brute(n, h)} sous={nom.toLowerCase()} ouvert={feu} couleur={{ methane: '#8a6fb0', propane: '#3f8f5f', butane: '#d9772b', acetylene: '#a8423a' }[m.gaz]} /></group>
      <Souple points={[[XB - 0.92 + SORTIE[0] * 0.82, SORTIE[1] * 0.82, -0.22], [XB - 0.55, 0.72, 0.05], [XB - 0.48, 0.3, 0.25], [XB - 0.42, 0.12, 0.2], [XB - 0.25, 0.15, 0.1]]} r={0.028} />
      <Ecran titre={equationCombustion(n, h).texte} lignes={[['durée', `${m.tB} min`], ['CO₂', `${fr(b.co2, 1)} L`], ['eau', `${fr(b.eau, 1)} g`], ['CO', `${fr(b.co, 1)} L`]]} position={[0.82, 0, -1.1]} l={1.55} h={0.86} y={2.0} />
    </>
  );
}

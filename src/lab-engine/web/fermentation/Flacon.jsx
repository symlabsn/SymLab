'use client';
// Flacon de levures : gaz recueilli à travers l'eau de chaux, pompe à air, bandelettes de test, et une levure vue de près
// avec les molécules qui entrent et qui sortent. 1 unité = 10 cm ; le ballon est à l'échelle du volume de gaz.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { VITESSE } from '@/lab-engine/models/fermentation/modele';
import { Erlenmeyer, TubeChaux, Tuyau } from '../acides/Verrerie';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { Bulles } from '../paillasse/ecran';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Bulle } from '../svt3d/loupe';
import { TEINTE_TEST, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const E = 1.18; // taille de l'erlenmeyer
const SURFACE = 0.5;
/** Rayon du ballon (dm) pour un volume en litres. */
const rayonBallon = (V) => Math.cbrt((3 * V) / (4 * Math.PI));

/** Plaque thermostatée : la température voulue est affichée sur sa façade. */
export function PlaqueThermostat({ T, l = 1.25, ...props }) {
  const tex = useToile((g, w, h) => { g.fillStyle = '#10151c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff7a45'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${h * 0.78}px "DejaVu Sans Mono", Menlo, monospace`; g.fillText(`${T} °C`, w / 2, h * 0.55); }, `${T}`, 360, 120);
  return (
    <group {...props}>
      <mesh position={[0, 0.13, 0]} castShadow receiveShadow><boxGeometry args={[l, 0.26, l]} /><meshPhysicalMaterial color="#eef1f4" roughness={0.42} clearcoat={0.3} /></mesh>
      <mesh position={[0, 0.275, 0]} receiveShadow castShadow><cylinderGeometry args={[l * 0.44, l * 0.45, 0.03, 56]} /><meshStandardMaterial color="#3a3f46" roughness={0.35} metalness={0.3} /></mesh>
      <mesh position={[-0.17, 0.13, l / 2 + 0.003]}><planeGeometry args={[0.6, 0.18]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh position={[0.36, 0.13, l / 2 + 0.03]} rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.075, 0.085, 0.07, 30]} /></mesh>
    </group>
  );
}
/** Mousse de gaz à la surface : des bulles serrées, plus hautes quand les levures travaillent vite. */
function Mousse({ k, y }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const v = useRef(k);
  const l = useMemo(() => { const h = alea(8); return Array.from({ length: 190 }, () => { const d = Math.sqrt(h()); const a = h() * 6.28; return [Math.cos(a) * d, Math.sin(a) * d, 0.018 + h() ** 2 * 0.036, h(), h() * 6.28]; }); }, []);
  useAnime((t, dt) => { v.current += (k - v.current) * Math.min(1, dt * 1.5); const q = v.current; l.forEach(([x, z, s, e, w], i) => { const R = 0.285 - e * q * 0.05; o.position.set(x * R, y + e * q * 0.13 * (1 - 0.5 * (x * x + z * z)), z * R); o.scale.setScalar(Math.max(1e-4, s * Math.min(1, q * 2.2) * (1 + 0.12 * Math.sin(t * 1.7 + w)))); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; ref.current.visible = q > 0.02; });
  return <instancedMesh ref={ref} args={[undefined, undefined, 190]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 12, 9]} /><meshPhysicalMaterial color="#fffaf0" roughness={0.18} clearcoat={1} transparent opacity={0.72} depthWrite={false} /></instancedMesh>;
}
/** Ballon de baudruche : flasque quand il est vide, en goutte quand il se remplit. */
function Ballon({ V, ...props }) {
  const ref = useRef(); const x = useRef(V);
  const geo = useMemo(() => { const p = [[0.0001, 0], [0.12, 0]]; for (let i = 0; i <= 44; i++) { const a = -Math.PI / 2 + (i / 44) * Math.PI; const r = Math.cos(a); const y = Math.sin(a); p.push([Math.max(0.0001, r * (1 - 0.16 * Math.max(0, -y))) + 0.09 * Math.exp(-(((y + 1) / 0.12) ** 2)), 1.2 + y * 1.12]); } return new THREE.LatheGeometry(p.map(([a, b]) => new THREE.Vector2(a, b)), 48); }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useAnime((t, dt) => { x.current += (V - x.current) * Math.min(1, dt * 5); const r = Math.max(0.07, rayonBallon(x.current)); const mou = Math.exp(-x.current * 30); ref.current.scale.set(r * (1 - 0.45 * mou), r * (1 + 0.5 * mou), r * (1 - 0.7 * mou)); ref.current.rotation.z = 0.05 * Math.sin(t * 0.9) + 1.5 * mou; });
  return (
    <group {...props}>
      <group ref={ref}><mesh geometry={geo} castShadow><meshPhysicalMaterial color="#e2452f" roughness={0.22} clearcoat={0.9} transparent opacity={0.9} side={THREE.DoubleSide} /></mesh></group>
      <mesh position={[0, 0, 0]} castShadow><cylinderGeometry args={[0.05, 0.05, 0.12, 20]} /><meshStandardMaterial color="#b52f1d" roughness={0.6} /></mesh>
    </group>
  );
}
/** Pompe d'aquarium : boîtier vert, évents, tuyau. */
function Pompe({ marche }) {
  const ref = useRef();
  useAnime((t) => { ref.current.position.x = marche ? Math.sin(t * 60) * 0.004 : 0; });
  return (
    <group ref={ref}>
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow><capsuleGeometry args={[0.15, 0.3, 10, 28]} /><meshPhysicalMaterial color="#2d8f63" roughness={0.35} clearcoat={0.7} /></mesh>
      <mesh position={[0, 0.03, 0]} material={plastiqueNoir()} receiveShadow><boxGeometry args={[0.4, 0.05, 0.36]} /></mesh>
      {[-0.06, 0, 0.06].map((y) => <mesh key={y} position={[0, 0.2 + y, 0.147]} material={plastiqueNoir()}><boxGeometry args={[0.16, 0.018, 0.02]} /></mesh>)}
      <mesh position={[0, 0.42, 0.08]}><sphereGeometry args={[0.022, 14, 10]} /><meshStandardMaterial color={marche ? '#ffd23a' : '#5a5f45'} emissive={marche ? '#ffb000' : '#000'} emissiveIntensity={1.4} /></mesh>
    </group>
  );
}
/** Bandelettes : un tampon réactif change de couleur ; pendant le test, la bandelette plonge dans le flacon. */
function Bandelettes({ m, g }) {
  const refs = useRef({});
  useAnime(() => ['glucose', 'alcool'].forEach((q, i) => { const b = refs.current[q]; if (!b) return; const u = g.current.nom === `test-${q}` ? plateau(g.current.u, 0.35, 0.65) : 0; b.position.set((i - 0.5) * 0.7 + u * (-2.42 - (i - 0.5) * 0.7), 0.44 + u * 1.32, -0.1 - u * 0.77); b.rotation.set(-0.3 * (1 - u), 0, 0); }));
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[1.5, 0.06, 0.66]} /><meshStandardMaterial color="#f2f5f8" roughness={0.5} /></mesh>
      {['glucose', 'alcool'].map((q) => { const s = m.tests[q] ? (m.tests[q].plus ? '+' : '-') : ''; return (
        <group key={q} ref={(x) => { refs.current[q] = x; }}>
          <mesh castShadow><boxGeometry args={[0.13, 0.5, 0.012]} /><meshStandardMaterial color="#ffffff" roughness={0.7} /></mesh>
          <mesh position={[0, -0.17, 0.008]}><boxGeometry args={[0.12, 0.13, 0.012]} /><meshStandardMaterial color={TEINTE_TEST[q][s]} roughness={0.9} /></mesh>
        </group>
      ); })}
      {['glucose', 'alcool'].map((q, i) => <Ecriteau key={q} texte={q} sous={m.tests[q] ? (m.tests[q].plus ? 'présent' : 'absent') : 'à tester'} l={0.62} h={0.2} fond={m.tests[q] ? (m.tests[q].plus ? '#d9f2de' : '#fde6de') : '#fdfbf4'} position={[(i - 0.5) * 0.7, 0.05, 0.26]} />)}
    </group>
  );
}

// ——— Une levure vue de près
const SPH = new THREE.SphereGeometry(1, 16, 12);
/** Molécules : `n` par type, qui entrent ou sortent de la cellule. Les nombres suivent l'équation du bilan (3 glucoses). */
function Flux({ n, couleur, taille, sens, vitesse, graine }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const ph = useRef(0);
  const l = useMemo(() => { const h = alea(graine); return Array.from({ length: n }, (_, i) => [(i / n) * 6.283 + h() * 0.5, h(), (h() - 0.5) * 0.3]); }, [n, graine]);
  useAnime((t, dt) => {
    ph.current += Math.min(dt, 0.05) * vitesse * 0.32;
    l.forEach(([a, p, z], i) => { const u = vitesse > 0.001 ? (p + ph.current) % 1 : p; const d = sens > 0 ? 0.98 - u * 0.72 : 0.26 + u * 0.72; const bord = Math.min(1, Math.min(u, 1 - u) * 7); const vis = vitesse > 0.001 ? bord : sens > 0 && d > 0.55 ? 1 : 0; const b = a + 0.14 * Math.sin(t * 0.8 + i * 2); o.position.set(Math.cos(b) * d, Math.sin(b) * d, 0.12 + z * d); o.scale.setScalar(Math.max(1e-4, taille * vis)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh key={n} ref={ref} args={[SPH, undefined, n]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial color={couleur} roughness={0.25} clearcoat={0.9} emissive={couleur} emissiveIntensity={0.25} /></instancedMesh>;
}
export const MOLECULES = { sansAir: [['glucose', '#2f6fd0', 3, 1, 0.075], ['alcool', '#e2702a', 6, -1, 0.055], ['gaz carbonique', '#e8edf2', 6, -1, 0.05]], air: [['glucose', '#2f6fd0', 3, 1, 0.075], ['dioxygène', '#e23b3b', 18, 1, 0.038], ['gaz carbonique', '#e8edf2', 18, -1, 0.044], ['eau', '#6cc7f2', 18, -1, 0.034]] };
export function LevureVivante({ morte = false, energie = 0, bourgeon = 0.5 }) {
  const lueur = useRef(); const b = useRef();
  useAnime((t) => { if (lueur.current) lueur.current.emissiveIntensity = energie * (0.75 + 0.25 * Math.sin(t * 5)); if (b.current) b.current.scale.setScalar(bourgeon * (morte ? 1 : 1 + 0.05 * Math.sin(t * 1.4))); });
  const peau = morte ? '#b9b2a2' : '#f0d79c';
  return (
    <group>
      <mesh scale={[0.86, 1.05, 0.8]} renderOrder={4}><sphereGeometry args={[1, 48, 36]} /><meshPhysicalMaterial color={peau} roughness={0.25} clearcoat={0.9} transparent opacity={morte ? 0.78 : 0.42} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      <mesh scale={[0.89, 1.08, 0.7]} position={[0, 0, -0.1]}><sphereGeometry args={[1, 40, 28]} /><meshStandardMaterial color={morte ? '#8e8878' : '#c9a55e'} roughness={0.6} side={THREE.BackSide} /></mesh>
      <group position={[0.6, 0.98, 0]} rotation={[0, 0, -0.5]}><group ref={b}><mesh scale={[0.55, 0.62, 0.5]}><sphereGeometry args={[1, 32, 24]} /><meshPhysicalMaterial color={peau} roughness={0.3} clearcoat={0.8} transparent opacity={0.82} /></mesh></group></group>
      <mesh position={[0.24, 0.42, 0.1]} scale={0.27}><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color="#7d3f8c" roughness={0.35} clearcoat={0.7} /></mesh>
      <mesh position={[-0.16, -0.36, 0.05]} scale={[0.42, 0.38, 0.32]} renderOrder={3}><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color="#ffffff" roughness={0.1} clearcoat={1} transparent opacity={0.5} depthWrite={false} /></mesh>
      <mesh position={[-0.3, 0.26, 0.2]} rotation={[0, 0, 0.7]} scale={[0.1, 0.24, 0.1]}><sphereGeometry args={[1, 22, 16]} /><meshStandardMaterial ref={lueur} color="#e27a3a" emissive="#ff7a1a" roughness={0.5} /></mesh>
      <mesh position={[0.4, -0.14, 0.24]} rotation={[0, 0, -0.5]} scale={[0.09, 0.2, 0.09]}><sphereGeometry args={[1, 22, 16]} /><meshStandardMaterial color="#e27a3a" emissive="#ff7a1a" emissiveIntensity={energie * 0.8} roughness={0.5} /></mesh>
    </group>
  );
}
export function dessinerLegende(g, W, H, titre, l) {
  g.fillStyle = '#fdfbf4'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#10233f'; g.font = `800 ${H * 0.19}px ${POLICE}`; g.fillText(titre, W * 0.03, H * 0.16, W * 0.94);
  g.font = `700 ${H * 0.15}px ${POLICE}`;
  l.forEach(([nom, c, , sens], i) => { const [x, y] = [W * (0.02 + (i % 2) * 0.51), H * (0.46 + Math.floor(i / 2) * 0.32)]; g.fillStyle = c; g.strokeStyle = '#5b6675'; g.lineWidth = 3; g.beginPath(); g.arc(x + H * 0.06, y, H * 0.08, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#10233f'; g.fillText(`${nom} ${sens > 0 ? '(entre)' : '(sort)'}`, x + H * 0.18, y, W * 0.42); });
}
function LoupeLevure({ m, r }) {
  const mode = m.air ? 'air' : 'sansAir'; const l = MOLECULES[mode]; const vit = r.f.fini || m.tf === 0 ? (m.tf === 0 && r.f.vitesse > 0 ? 0.35 : 0) : r.f.vitesse / VITESSE[mode];
  const morte = m.levures === 'tuees' || m.T >= 47;
  const titre = m.levures === 'aucune' ? 'Aucune levure dans l’eau' : morte ? 'Levure morte : aucun échange' : vit === 0 ? (m.glucose ? 'Plus de glucose : elle s’arrête' : 'Pas de glucose : aucun échange') : m.air ? 'Elle respire' : 'Elle fermente';
  const tex = useToile((g, w, h) => dessinerLegende(g, w, h, titre, l), `${titre}${mode}`, 720, 260);
  const glu = m.glucose && !r.f.fini;
  return (
    <group position={[1.62, 1.68, -0.35]} rotation={[0, -0.16, 0]}>
      <Bulle rayon={0.8} fond="#274b63">
        {m.levures !== 'aucune' && <group scale={0.46} position={[0, -0.02, 0]}><LevureVivante morte={morte} energie={Math.min(2.2, vit * (m.air ? 2.2 : 0.5))} /></group>}
        {l.map(([nom, c, n, sens, s], i) => (nom === 'glucose' ? glu : m.levures === 'vivantes' && !morte && vit > 0) && <Flux key={`${mode}${nom}`} n={n} couleur={c} taille={s} sens={sens} vitesse={vit} graine={i + 3} />)}
      </Bulle>
      <mesh position={[0, -1.08, 0.12]} rotation={[-0.1, 0, 0]} castShadow><boxGeometry args={[1.62, 0.59, 0.03]} /><meshStandardMaterial color="#fdfbf4" roughness={0.7} /></mesh>
      <mesh position={[0, -1.08, 0.14]} rotation={[-0.1, 0, 0]}><planeGeometry args={[1.58, 0.57]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh position={[0, -1.3, -0.3]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, 0.62, 14]} /></mesh>
    </group>
  );
}

export function PosteFlacon({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.4);
  const levures = m.levures !== 'aucune'; const morte = m.levures === 'tuees' || (m.T >= 47 && levures);
  const actif = m.tf > 0 && !r.f.fini ? r.f.vitesse : 0;
  const depot = morte ? Math.min(1, m.tf / 3) : 0;
  const couleur = !levures ? '#d9ecf5' : morte ? '#e6dcc0' : '#ead8a6';
  const F = [-1.3, 0.29, -0.15];
  return (
    <>
      <Interactif {...prise('flacon-levures', { hauteurNom: 2 })}>
        <PlaqueThermostat T={m.T} position={[F[0], 0, F[2]]} />
        <Erlenmeyer position={F} scale={E} y={SURFACE} couleur={couleur} opacite={!levures ? 0.35 : morte ? 0.78 - 0.4 * depot : 0.86} bouche>
          <Mousse k={actif > 0 ? 0.4 + 0.6 * Math.min(1, actif) : 0} y={SURFACE} />
          {depot > 0 && <mesh position={[0, 0.02 + 0.03 * depot, 0]}><cylinderGeometry args={[0.4, 0.4, 0.05 * depot + 0.001, 48]} /><meshStandardMaterial color="#cbb98a" roughness={1} /></mesh>}
        </Erlenmeyer>
        <group position={F} scale={E}><Bulles force={m.air ? 0.75 : Math.min(1, actif) * 0.6} y={SURFACE} rayon={m.air ? 0.12 : 0.34} bas={m.air ? 0.07 : 0.04} taille={m.air ? 0.05 : 0.03} dense={m.air || actif > 0 ? 1 : 0} /></group>
        <Ecriteau texte={{ vivantes: 'levures vivantes', tuees: 'levures bouillies', aucune: 'sans levures' }[m.levures]} sous={m.glucose ? 'eau + 2 g de glucose' : 'eau, sans glucose'} l={1.12} h={0.3} position={[F[0], 0, 0.72]} />
      </Interactif>
      <Interactif {...prise('pompe-bulles', { hauteurNom: 0.75 })} position={[-2.05, 0, 0.62]}><Pompe marche={m.air} /></Interactif>
      {m.air && <Tuyau points={[[-2.05, 0.42, 0.55], [-2.1, 1.3, 0.3], [-1.75, 1.95, -0.02], [-1.38, 1.85, -0.15], [-1.37, 1.4, -0.15], [-1.37, 0.4, -0.15]]} r={0.022} />}
      {m.air && <mesh position={[-1.37, 0.37, -0.15]}><cylinderGeometry args={[0.055, 0.055, 0.07, 20]} /><meshStandardMaterial color="#5a7fc0" roughness={0.9} /></mesh>}
      <Interactif {...prise('chaux-ballon', { hauteurNom: 2.35 })}>
        <Tuyau points={[[-1.22, 1.5, -0.15], [-1.2, 1.78, -0.15], [-0.75, 1.92, -0.12], [-0.3, 1.72, -0.1], [-0.27, 1.2, -0.1], [-0.27, 0.22, -0.1]]} r={0.024} />
        <group position={[-0.2, 0.06, -0.1]}><TubeChaux trouble={r.f.trouble} scale={1.05} />{actif > 0 || m.air ? <Bulles force={0.14} y={0.72} rayon={0.05} bas={0.12} taille={0.03} graine={4} /> : null}
          <mesh position={[0, 1.15, 0]} castShadow><cylinderGeometry args={[0.15, 0.125, 0.14, 24]} /><meshStandardMaterial color="#c9723a" roughness={0.8} /></mesh>
        </group>
        <Tuyau points={[[-0.13, 1.12, -0.1], [-0.11, 1.3, -0.1], [0.05, 1.36, -0.1], [0.22, 1.36, -0.1], [0.26, 1.46, -0.1]]} r={0.022} />
        {!m.air && <group position={[0.26, 1.5, -0.1]}><Ballon V={r.f.co2} /></group>}
        <Ecriteau texte="eau de chaux" sous={r.f.trouble > 0.5 ? 'trouble : gaz carbonique' : r.f.trouble > 0.02 ? 'se trouble' : 'limpide'} l={0.86} h={0.27} position={[-0.1, 0, 0.42]} />
      </Interactif>
      <Interactif {...prise('bandelettes-levures', { hauteurNom: 0.7 })} position={[1.12, 0, 0.72]}><Bandelettes m={m} g={g} /></Interactif>
      <Interactif nom="Une levure, grossie 10 000 fois" halo={false} hauteurNom={2.75} onSelect={() => actions.voir('flacon-levures')}><LoupeLevure m={m} r={r} /></Interactif>
    </>
  );
}

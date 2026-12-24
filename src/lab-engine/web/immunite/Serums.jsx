'use client';
// Sérums et antigènes : flacons, plaque à huit puits, goutte géante où les microbes s'agglutinent, modèle clé-serrure.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LISTE_SERUMS, MICROBES, SERUMS, agglutine, melange } from '@/lab-engine/models/immunite/modele';
import { CompteGouttes } from '../acides/Verrerie';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { Flacon, inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { ANGLE_BRAS, Anticorps, geoAnticorps, geoAntigene, pointe } from '../svt3d/anticorps';
import { alea, lisse } from '../svt3d/bruit';
import { Bulle } from '../svt3d/loupe';
import { ANTICORPS, COULEUR, COURT_SERUM, TEINTE_SERUM, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const CORPS = { X: '#c9d6e6', Y: '#efd9c6' };

// ——— Goutte géante : seize microbes, dispersés ou en amas
const NM = 16; const PAS = 0.285; const RM = 0.098;
const DISPERSES = [[-0.74, 0.32], [-0.36, 0.7], [0.06, 0.5], [0.42, 0.72], [0.78, 0.36], [-0.48, 0.2], [0.36, 0.22], [-0.86, -0.1], [-0.12, 0.08], [0.68, -0.08], [-0.52, -0.3], [0.26, -0.24], [0.76, -0.46], [-0.16, -0.5], [-0.6, -0.68], [0.34, -0.72]];
const AMAS = [[-0.42, 0.34, 6], [0.45, 0.2, 5], [-0.05, -0.52, 5]].flatMap(([x, y, n]) => [[0, 0], [1, 0], [0.5, 0.87], [-0.5, 0.87], [-1, 0], [-0.5, -0.87]].slice(0, n).map(([a, b]) => [x + a * PAS, y + b * PAS]));
/** Paires de microbes voisins dans un amas : un anticorps par paire. */
const LIENS = (() => { const l = []; for (let i = 0; i < NM; i++) for (let j = i + 1; j < NM; j++) if (Math.hypot(AMAS[i][0] - AMAS[j][0], AMAS[i][1] - AMAS[j][1]) < PAS * 1.1) l.push([i, j]); return l; })();
const NA = 30;
function Goutte({ m, amas }) {
  const corps = useRef(); const picots = useRef(); const ac = useRef(); const k = useRef({ mele: amas === null ? 0 : 1, lie: amas ? 1 : 0, cle: '' }); const o = useMemo(() => new THREE.Object3D(), []);
  const [type, lourde, legere] = ANTICORPS[m.serum]; const v = useRef({}); v.current = { amas };
  const picot = useMemo(() => { const g = geoAntigene(m.microbe).clone(); g.rotateZ(Math.PI); g.translate(0, 0.55, 0); g.scale(0.17, 0.17, 0.17); return g; }, [m.microbe]);
  const flottants = useMemo(() => { const r = alea(3); return Array.from({ length: NA }, () => [r() * 1.7 - 0.85, r() * 1.7 - 0.85, r() * 6.28, r()]); }, []);
  const NP = 9; const pos = useMemo(() => Array.from({ length: NM }, () => new THREE.Vector3()), []);
  useAnime((t, dt) => {
    const c = `${m.serum}${m.microbe}`; const x = k.current; const but = v.current.amas; if (x.cle !== c) { x.cle = c; x.mele = but === null ? 0 : 1; x.lie = but ? 1 : 0; }
    x.mele += ((but === null ? 0 : 1) - x.mele) * Math.min(1, dt * 1.6); x.lie += ((but ? 1 : 0) * lisse(0.35, 0.8, x.mele) - x.lie) * Math.min(1, dt * 1.5);
    for (let i = 0; i < NM; i++) {
      const [a, b] = [DISPERSES[i], AMAS[i]]; const w = 1 - x.lie; pos[i].set(a[0] * w + b[0] * x.lie + 0.045 * w * Math.sin(t * 0.9 + i * 2), a[1] * w + b[1] * x.lie + 0.045 * w * Math.cos(t * 0.8 + i), 0.02 * Math.sin(i * 3));
      const s = 0.15 * w * Math.sin(t * 0.5 + i); o.position.copy(pos[i]); o.rotation.set(0, 0, s); o.scale.setScalar(RM); o.updateMatrix(); corps.current.setMatrixAt(i, o.matrix);
      for (let q = 0; q < NP; q++) { const u = (q / NP) * 6.283 + i + s; o.position.set(pos[i].x + Math.cos(u) * (RM - 0.012), pos[i].y + Math.sin(u) * (RM - 0.012), pos[i].z + 0.02); o.rotation.set(0, 0, u - Math.PI / 2); o.scale.setScalar(1); o.updateMatrix(); picots.current.setMatrixAt(i * NP + q, o.matrix); }
    }
    for (let i = 0; i < NA; i++) {
      const [fx, fy, fr, fw] = flottants[i]; const lien = LIENS[i]; const e = 0.115; const vu = lisse(fw * 0.4, fw * 0.4 + 0.25, x.mele); const tombe = 1 - lisse(0, 0.6, x.mele);
      let [X, Y, A] = [fx * 0.92 + 0.06 * Math.sin(t * 0.7 + i), fy * 0.92 + 0.06 * Math.cos(t * 0.6 + i) + tombe * 0.6, fr + 0.4 * Math.sin(t * 0.4 + i)];
      if (lien && x.lie > 0.001) { const [p, q] = [pos[lien[0]], pos[lien[1]]]; const an = Math.atan2(q.y - p.y, q.x - p.x); const c2 = lisse(0.3, 1, x.lie); X += ((p.x + q.x) / 2 + Math.sin(an) * 0.075 - X) * c2; Y += ((p.y + q.y) / 2 - Math.cos(an) * 0.075 - Y) * c2; A += (an - A) * c2; }
      const dedans = Math.hypot(X, Y) < 0.95 ? 1 : 0; o.position.set(X, Y, 0.1); o.rotation.set(0, 0, A); o.scale.setScalar(Math.max(1e-4, e * vu * dedans)); o.updateMatrix(); ac.current.setMatrixAt(i, o.matrix);
    }
    corps.current.instanceMatrix.needsUpdate = picots.current.instanceMatrix.needsUpdate = ac.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      <instancedMesh ref={corps} args={[undefined, undefined, NM]} frustumCulled={false} castShadow><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color={CORPS[m.microbe]} roughness={0.4} clearcoat={0.6} /></instancedMesh>
      <instancedMesh key={m.microbe} ref={picots} args={[picot, undefined, NM * NP]} frustumCulled={false}><meshPhysicalMaterial color={COULEUR[m.microbe]} roughness={0.35} clearcoat={0.6} /></instancedMesh>
      <instancedMesh key={m.serum} ref={ac} args={[geoAnticorps(type, lourde, legere), undefined, NA]} frustumCulled={false}><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.6} /></instancedMesh>
    </group>
  );
}
// ——— Clé et serrure
const POSE = [-1, 1].map((s) => pointe(s));
function CleSerrure({ m, amas }) {
  const refs = useRef([]); const [type, lourde, legere] = ANTICORPS[m.serum]; const juste = agglutine(m.serum, m.microbe); const d = useRef(0.55);
  useAnime((t, dt) => {
    // Avant le mélange, l'antigène reste à distance ; ensuite il s'emboîte, ou bute contre la pointe et repart.
    const but = amas === null ? 0.42 + 0.05 * Math.sin(t * 1.4) : juste ? 0 : 0.27 + 0.16 * Math.abs(Math.sin(t * 1.6)); d.current += (but - d.current) * Math.min(1, dt * 4);
    refs.current.forEach((g, i) => { if (!g) return; const s = i ? 1 : -1; const [x, y] = POSE[i]; g.position.set(x + s * Math.sin(ANGLE_BRAS) * d.current, y + Math.cos(ANGLE_BRAS) * d.current, 0); });
  });
  const antigene = useMemo(() => geoAntigene(m.microbe, true), [m.microbe]);
  return (
    <group>
      <Anticorps type={type} lourde={lourde} legere={legere} />
      {[0, 1].map((i) => (
        <group key={i} ref={(g) => { refs.current[i] = g; }} rotation={[0, 0, (i ? -1 : 1) * ANGLE_BRAS]}>
          <mesh geometry={antigene} castShadow><meshPhysicalMaterial color={COULEUR[m.microbe]} roughness={0.35} clearcoat={0.7} /></mesh>
          <mesh position={[0, 0.8, 0]} castShadow><sphereGeometry args={[0.31, 40, 28]} /><meshPhysicalMaterial color={CORPS[m.microbe]} roughness={0.4} clearcoat={0.6} /></mesh>
          {[-1.15, 1.15, 2.3, -2.3].map((a) => <mesh key={a} geometry={antigene} position={[Math.sin(a) * 0.78, 0.8 - Math.cos(a) * 0.78, 0]} rotation={[0, 0, a]}><meshPhysicalMaterial color={COULEUR[m.microbe]} roughness={0.35} clearcoat={0.7} /></mesh>)}
        </group>
      ))}
    </group>
  );
}
// ——— Plaque : X en haut, Y en bas, un sérum par colonne
export const PUITS = LISTE_SERUMS.flatMap((s, i) => MICROBES.map((x, j) => ({ s, x, u: 0.2 + i * 0.218, v: 0.39 + j * 0.38 })));
export function dessinerPlaque(g, W, H, m) {
  g.fillStyle = '#fbfcfd'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle';
  LISTE_SERUMS.forEach((s, i) => { g.fillStyle = TEINTE_SERUM[s]; g.font = `800 ${H * 0.085}px ${POLICE}`; g.fillText(COURT_SERUM[s], W * (0.2 + i * 0.218), H * 0.1, W * 0.2); });
  MICROBES.forEach((x, j) => { g.fillStyle = COULEUR[x]; g.font = `800 ${H * 0.13}px ${POLICE}`; g.fillText(x, W * 0.05, H * (0.39 + j * 0.38)); });
  PUITS.forEach(({ s, x, u, v }, n) => {
    const [X, Y, R] = [W * u, H * v, H * 0.155]; const on = m.serum === s && m.microbe === x; const fait = melange(m, s, x);
    g.fillStyle = '#dfe7ef'; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); g.fillStyle = fait ? '#f8eec6' : '#eef3f7'; g.beginPath(); g.arc(X, Y, R * 0.88, 0, 7); g.fill();
    if (fait) { const r = alea(n + 5); const c = agglutine(s, x); g.fillStyle = COULEUR[x]; const q = c ? 13 : 130; for (let i = 0; i < q; i++) { const d = Math.sqrt(r()) * R * 0.76; const a = r() * 6.28; if (c) for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(X + Math.cos(a) * d + (r() - 0.5) * R * 0.24, Y + Math.sin(a) * d + (r() - 0.5) * R * 0.24, R * 0.05, 0, 7); g.fill(); } else { g.beginPath(); g.arc(X + Math.cos(a) * d, Y + Math.sin(a) * d, R * 0.022, 0, 7); g.fill(); } } }
    if (on) { g.strokeStyle = '#1553c1'; g.lineWidth = H * 0.018; g.beginPath(); g.arc(X, Y, R * 1.08, 0, 7); g.stroke(); }
  });
}
const [LP, HP] = [2.35, 1.22]; const MARCHE = 0.4;
function Plaque({ m, g, actions }) {
  const tex = useToile((c, w, h) => dessinerPlaque(c, w, h, m), `${m.serum}${m.microbe}${m.melanges.join()}`, 1100, Math.round((1100 * HP) / LP)); const goutte = useRef(); const p = PUITS.find((q) => q.s === m.serum && q.x === m.microbe); const [px, py] = [(p.u - 0.5) * LP, (0.5 - p.v) * HP];
  useAnime(() => { const on = g.current.nom === 'melanger' && g.current.u < 1; const u = on ? plateau(g.current.u, 0.25, 0.72) : 0; const q = goutte.current; q.position.set(px * u + 1.55 * (1 - u), py * u - 0.35 * (1 - u), 0.12 + 0.2 * u); q.rotation.set(Math.PI / 2 - 0.35 * u, 0, 0); });
  return (
    <group rotation={[-0.92, 0, 0]}>
      <mesh castShadow receiveShadow><boxGeometry args={[LP + 0.06, HP + 0.06, 0.07]} /><meshPhysicalMaterial color="#ffffff" roughness={0.25} clearcoat={0.8} /></mesh>
      <mesh position={[0, 0, 0.037]} receiveShadow><planeGeometry args={[LP, HP]} /><meshPhysicalMaterial map={tex} roughness={0.35} clearcoat={0.5} /></mesh>
      {PUITS.map(({ s, x, u, v }) => <group key={`${s}${x}`} position={[(u - 0.5) * LP, (0.5 - v) * HP, 0.045]} onClick={(e) => { e.stopPropagation(); actions.puits(s, x); }}><mesh><torusGeometry args={[HP * 0.15, 0.016, 10, 44]} /><meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={1} /></mesh>{melange(m, s, x) && <mesh scale={[1, 1, 0.3]} raycast={() => null}><sphereGeometry args={[HP * 0.13, 28, 16]} /><meshPhysicalMaterial color="#fff6d2" roughness={0.04} clearcoat={1} transparent opacity={0.22} depthWrite={false} /></mesh>}</group>)}
      <group ref={goutte}><CompteGouttes scale={1.1} /></group>
    </group>
  );
}
export function PosteSerums({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.4);
  return (
    <>
      <Interactif nom="Goutte agrandie" halo={false} hauteurNom={3.6} onSelect={() => actions.voir('plaque-serums')}>
        <group position={[-0.62, 2.5, -0.7]}><Bulle rayon={1.02} fond="#dcebf5"><Goutte m={m} amas={r.amas} /></Bulle></group>
        <mesh position={[-0.62, 0.66, -0.95]} material={inox()} castShadow><cylinderGeometry args={[0.045, 0.045, 1.32, 20]} /></mesh><mesh position={[-0.62, 0.04, -0.95]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.5, 0.55, 0.08, 40]} /></mesh>
      </Interactif>
      <Interactif {...prise('anticorps-geant', { hauteurNom: 3.6 })} position={[1.62, 0, -0.4]}>
        <group position={[0, 1.72, 0]} scale={0.66}><CleSerrure m={m} amas={r.amas} /></group>
        <mesh position={[0, 0.55, -0.02]} material={inox()} castShadow><cylinderGeometry args={[0.035, 0.035, 1.1, 18]} /></mesh><mesh position={[0, 0.04, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.42, 0.46, 0.08, 40]} /></mesh>
        <Ecriteau texte={r.amas === null ? 'pas encore mélangés' : r.amas ? 'les formes s’emboîtent' : 'les formes ne vont pas'} fond={r.amas === null ? '#fdfbf4' : r.amas ? '#d6f3dd' : '#fbdfd6'} l={1.5} h={0.27} position={[0, 0.5, 0.16]} />
      </Interactif>
      <Interactif {...prise('serums-souris', { hauteurNom: 1.2, nom: undefined })}>
        <mesh position={[-0.68, MARCHE / 2, -0.02]} castShadow receiveShadow><boxGeometry args={[2.72, MARCHE, 0.56]} /><meshPhysicalMaterial color="#e9eef3" roughness={0.4} clearcoat={0.3} /></mesh>
        {LISTE_SERUMS.map((k, i) => <Interactif key={k} nom={SERUMS[k].nom} halo={false} hauteurNom={0.95} onSelect={() => actions.serum(k)} position={[-1.72 + i * 0.47, MARCHE + (m.serum === k ? 0.07 : 0), -0.02]}><Flacon etiquette={COURT_SERUM[k]} sous="sérum" couleur="#f1c95a" bouchon={TEINTE_SERUM[k]} r={0.2} h={0.66} />{m.serum === k && <mesh position={[0, -0.05, 0]} castShadow><cylinderGeometry args={[0.22, 0.23, 0.08, 40]} /><meshStandardMaterial color="#1553c1" roughness={0.4} /></mesh>}</Interactif>)}
        {MICROBES.map((k, i) => <Interactif key={k} nom={`Microbe ${k}`} halo={false} hauteurNom={0.95} onSelect={() => actions.microbe(k)} position={[0.24 + i * 0.4, MARCHE + (m.microbe === k ? 0.07 : 0), -0.02]}><Flacon etiquette={k} sous="microbe" couleur={COULEUR[k]} bouchon="#ffffff" niveau={0.5} r={0.17} h={0.56} />{m.microbe === k && <mesh position={[0, -0.05, 0]} castShadow><cylinderGeometry args={[0.19, 0.2, 0.08, 40]} /><meshStandardMaterial color="#1553c1" roughness={0.4} /></mesh>}</Interactif>)}
      </Interactif>
      <Interactif {...prise('plaque-serums', { hauteurNom: 1.1 })} position={[-0.86, 0.42, 1.22]} scale={0.88}><Plaque m={m} g={g} actions={actions} /></Interactif>
    </>
  );
}

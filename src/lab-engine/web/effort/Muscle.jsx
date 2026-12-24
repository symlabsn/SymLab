'use client';
// Sang du muscle : bras anatomique au travail, artère et veine avec leurs seringues, deux loupes sur le sang, analyseur.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { ACTIVITES, sang } from '@/lab-engine/models/effort/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox } from '../paillasse/verres';
import { useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { BrasAnatomique } from '../svt3d/bras';
import { alea } from '../svt3d/bruit';
import { matHematie } from '../svt3d/cellules-sang';
import { boyau } from '../svt3d/corps';
import { Bulle, globule } from '../svt3d/loupe';
import { Flottants, Seringue } from '../svt3d/soins';
import { geoGlucose, geoCO2, geoO2 } from './molecules';
import { TEINTE, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const EPAULE = [-0.98, 3.0, 0];
export const LIGNES_SANG = [['O2', 'dioxygène', 'mL', TEINTE.O2], ['CO2', 'dioxyde de carbone', 'mL', TEINTE.CO2], ['glucose', 'glucose', 'mg', TEINTE.glucose]];
/** Tableau de l'analyseur : artère, veine, et ce que le muscle échange en une minute. */
export function dessinerAnalyse(g, W, H, m, r) {
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; const a = m.activite; const fait = (v) => m.dosages.includes(`${a}-${v}`);
  g.fillStyle = '#8fc2ff'; g.font = `800 ${H * 0.085}px ${POLICE}`; g.textAlign = 'left'; g.fillText(`Muscle : ${ACTIVITES[a].nom}`, W * 0.035, H * 0.085); g.textAlign = 'right'; g.font = `600 ${H * 0.062}px ${POLICE}`; g.fillText(`${ACTIVITES[a].debit} mL de sang/min`, W * 0.965, H * 0.085);
  const X = [0.455, 0.615, 0.85].map((x) => W * x); g.textAlign = 'center'; g.fillStyle = '#dbe8fb'; g.font = `700 ${H * 0.068}px ${POLICE}`; ['artère', 'veine', 'le muscle'].forEach((t, i) => g.fillText(t, X[i], H * 0.215));
  g.font = `600 ${H * 0.054}px ${POLICE}`; g.fillStyle = '#9fb4d0'; g.fillText('pour 100 mL de sang', W * 0.535, H * 0.29); g.fillText('en une minute', X[2], H * 0.29);
  LIGNES_SANG.forEach(([k, nom, u, c], i) => {
    const y = H * (0.43 + i * 0.2); g.fillStyle = i % 2 ? 'rgba(255,255,255,.03)' : 'rgba(255,255,255,.08)'; g.fillRect(W * 0.02, y - H * 0.09, W * 0.96, H * 0.18); g.textAlign = 'left'; g.fillStyle = c; g.font = `700 ${H * 0.068}px ${POLICE}`; g.fillText(nom, W * 0.035, y, W * 0.34);
    g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = `800 ${H * 0.078}px ${POLICE}`; ['artere', 'veine'].forEach((v, j) => g.fillText(fait(v) ? `${sang(a, v)[k]} ${u}` : '…', X[j], y));
    g.fillStyle = r.complet ? '#ffd76a' : '#5f7494'; g.font = `800 ${H * 0.072}px ${POLICE}`; g.fillText(r.complet ? `${k === 'CO2' ? 'rejette' : 'prend'} ${fr(r.echanges[k], 1)} ${u}` : '…', X[2], y, W * 0.26);
  });
}
/** Vaisseau transparent où défilent des globules rouges. `n` globules, vitesse en longueurs de vaisseau par seconde. */
function Vaisseau({ pts, r = 0.06, couleur, globules, n = 9, vitesse }) {
  const [courbe, tube] = useMemo(() => [new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), boyau(pts, r, 90, 20)], [pts, r]);
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const x = useRef(0); const but = useRef(); but.current = vitesse; const l = useMemo(() => { const q = alea(Math.round(r * 1000) + n); return Array.from({ length: n }, () => [q() * 6, (q() - 0.5) * r * 0.7, (q() - 0.5) * r * 0.7]); }, [n, r]);
  useAnime((_, dt) => { x.current = (x.current + Math.min(dt, 0.1) * but.current) % 1; l.forEach(([a, dx, dz], i) => { const u = (i / n + x.current) % 1; courbe.getPoint(u, o.position); o.position.x += dx; o.position.z += dz; o.rotation.set(a + x.current * 5, a * 2, a); o.scale.setScalar(r * 0.62 * Math.min(1, u * 14, (1 - u) * 14) + 1e-4); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <><mesh geometry={tube} renderOrder={6}><meshPhysicalMaterial color={couleur} transparent opacity={0.5} roughness={0.2} clearcoat={0.8} depthWrite={false} side={THREE.DoubleSide} /></mesh><instancedMesh ref={ref} args={[globule(), matHematie(globules), n]} frustumCulled={false} raycast={() => null} /></>;
}
const [EX, EY] = EPAULE; const Z = 0.36;
const ARTERE = [[EX - 0.62, EY + 0.28, Z + 0.12], [EX - 0.38, EY + 0.05, Z + 0.1], [EX - 0.18, EY - 0.22, Z + 0.02], [EX + 0.02, EY - 0.42, Z]];
const VEINE = [[EX + 0.24, EY - 0.86, Z], [EX + 0.5, EY - 0.62, Z + 0.02], [EX + 0.62, EY - 0.24, Z + 0.1], [EX + 0.78, EY + 0.2, Z + 0.12]];
/** Points de prélèvement, à la surface des vaisseaux. */
const PORT_A = [EX - 0.38, EY + 0.09, Z + 0.15]; const PORT_V = [EX + 0.63, EY - 0.2, Z + 0.15];
const CAPILLAIRES = [-0.16, -0.08, 0, 0.08, 0.16].map((k, i) => [[EX + 0.02, EY - 0.42, Z], [EX + 0.06 + k * 0.7, EY - 0.56, Z + 0.04 + 0.02 * (i % 2)], [EX + 0.12 + k * 1.1, EY - 0.68 + 0.04 * Math.sin(i * 2), Z + 0.05], [EX + 0.2 + k * 0.5, EY - 0.8, Z + 0.03], [EX + 0.24, EY - 0.86, Z]]);
function Capillaires({ vitesse }) {
  const geos = useMemo(() => CAPILLAIRES.map((p) => { const g = boyau(p, 0.02, 40, 12); const q = g.attributes.position; const col = new Float32Array(q.count * 3); const [a, b, c] = [new THREE.Color('#d62a24'), new THREE.Color('#4a5fae'), new THREE.Color()]; for (let i = 0; i < q.count; i++) { c.copy(a).lerp(b, THREE.MathUtils.smoothstep(EY - 0.42 - q.getY(i), 0.08, 0.38)); col.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g; }), []);
  return <>{geos.map((g, i) => <mesh key={i} geometry={g} renderOrder={6}><meshPhysicalMaterial vertexColors roughness={0.3} clearcoat={0.7} /></mesh>)}<group>{CAPILLAIRES.slice(1, 4).map((p, i) => <Vaisseau key={i} pts={p} r={0.026} couleur="#c98a9a" globules="#c22b28" n={4} vitesse={vitesse * 1.4} />)}</group></>;
}
/** Seringue piquée dans un vaisseau : elle se remplit à chaque prélèvement. */
function Prise({ vaisseau, m, plein, couleur, ...props }) {
  const { g } = useGeste(m, 1.6); const niveau = useRef(plein ? 1 : 0); const actif = m.geste === 'prelever' && m.dose?.v === vaisseau;
  useAnime(() => { niveau.current = actif ? Math.min(1, g.current.u / 0.8) : plein ? 1 : 0; });
  return <group {...props}><Seringue plein={niveau} couleur={couleur} /></group>;
}
/** Loupe sur 100 mL de sang : globules, dioxygène, dioxyde de carbone et glucose en proportion des analyses. */
function LoupeSang({ s, veine, position }) {
  return (
    <Bulle rayon={0.5} fond="#f6dfb4" position={position}>
      <Flottants geo={globule()} nombre={7} max={7} taille={0.14} couleur={veine && s.O2 < 12 ? '#7c1a28' : veine ? '#94202a' : '#b8262a'} graine={veine ? 9 : 5} z={-0.12} />
      <Flottants geo={geoO2()} nombre={s.O2} max={20} taille={0.068} graine={14} z={0.12} vitesse={1.2} /><Flottants geo={geoCO2()} nombre={Math.round((s.CO2 - 40) / 1.5)} max={16} taille={0.05} graine={veine ? 23 : 27} z={0.17} /><Flottants geo={geoGlucose()} nombre={Math.round((s.glucose - 72) / 2)} max={9} taille={0.07} graine={veine ? 33 : 39} z={0.06} />
    </Bulle>
  );
}
export function PosteMuscle({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const A = ACTIVITES[m.activite]; const w = { repos: 0.09, leger: 0.3, intense: 0.75 }[m.activite]; const fait = (v) => m.dosages.includes(`${m.activite}-${v}`); const sombre = m.activite === 'repos' ? '#8c2430' : '#5e1626';
  return (
    <>
      <group position={[-1.78, 0, -0.35]}><mesh position={[0, 0.04, 0]} material={inox()} castShadow receiveShadow><cylinderGeometry args={[0.42, 0.46, 0.08, 44]} /></mesh><mesh position={[0, 1.7, 0]} material={inox()} castShadow><cylinderGeometry args={[0.045, 0.045, 3.3, 22]} /></mesh><mesh position={[0.4, 3.12, 0.17]} rotation={[0, -0.42, Math.PI / 2]} material={inox()} castShadow><cylinderGeometry args={[0.04, 0.04, 0.95, 20]} /></mesh></group>
      <group position={[-0.98, 2.88, 0]} rotation={[0, -0.42, 0]} scale={0.92}><group position={[-EX, -EY, 0]}>
        <Interactif {...prise('bras-muscle', { nom: `Bras anatomique, ${A.nom}`, hauteurNom: 0.55 })} position={EPAULE}><mesh position={[0, 0.06, 0]} castShadow><sphereGeometry args={[0.17, 36, 24]} /><meshPhysicalMaterial color="#dfe5ea" metalness={0.6} roughness={0.25} /></mesh><BrasAnatomique flexions={A.flexions} /></Interactif>
        <Vaisseau pts={ARTERE} couleur="#e0564e" globules="#d62a24" n={10} vitesse={w} /><Vaisseau pts={VEINE} couleur="#6d82cf" globules={sombre} n={10} vitesse={w} /><Capillaires vitesse={w} />
        {[['artere', PORT_A, 0.72, '#d62a24', 'Prélever dans l’artère'], ['veine', PORT_V, -0.72, sombre, 'Prélever dans la veine']].map(([v, p, a, c, nom]) => (
          <Interactif key={v} {...prise('seringues-sang', { nom, hauteurNom: 0.95, onSelect: () => actions.prelever(v) })} position={p}><group rotation={[0.3, 0, a]}><Prise vaisseau={v} m={m} plein={fait(v)} couleur={c} position={[0, 0.52, 0]} scale={1.15} /></group></Interactif>
        ))}
      </group></group>
      <LoupeSang s={sang(m.activite, 'artere')} position={[1.02, 2.8, -0.75]} /><LoupeSang s={sang(m.activite, 'veine')} veine position={[2.12, 2.8, -0.75]} />
      <Ecriteau texte="artère" sous="sang qui entre dans le muscle" l={1.02} h={0.32} fond="#fbe3e0" position={[1.02, 1.8, -0.65]} /><Ecriteau texte="veine" sous="sang qui sort du muscle" l={1.02} h={0.32} fond="#e3e8f8" position={[2.12, 1.8, -0.65]} />
      <Interactif {...prise('analyseur-sang', { hauteurNom: 1.75 })} position={[1.46, 0, 0.25]}><Moniteur dessiner={(c, W, H) => dessinerAnalyse(c, W, H, m, r)} cle={JSON.stringify([m.activite, m.dosages])} l={1.98} h={1.14} pied={0.3} /></Interactif>
    </>
  );
}

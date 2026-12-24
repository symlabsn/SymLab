'use client';
// Le néphron déroulé, en relief sur un panneau : glomérule et capsule, tube, vaisseau. Chaque bille suit le modèle : elle quitte le
// tube à l'endroit où elle est réabsorbée, puis repart avec le sang.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { FILTRE_JOUR, PROFILS, UREE_JOUR, lieu, teinteUrine, tube } from '@/lab-engine/models/rein/modele';
import { direV } from '@/lab-engine/models/rein/moteur';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { inox, useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { matHematie } from '../svt3d/cellules-sang';
import { boyau } from '../svt3d/corps';
import { globule } from '../svt3d/loupe';
import { useVerre } from '../svt3d/verrerie';
import { COULEUR, NOM, PORTIONS, couleurUrine, plusProche, pointTube, prises, rayonTube } from './noms';

const POLICE = 'system-ui, sans-serif';
const Y0 = 1.92; // milieu du panneau
const GLO = new THREE.Vector3(-1.62, 1.28, 0.02);
const v3 = (l) => l.map((p) => new THREE.Vector3(...p));
/** Vaisseau : il arrive, forme le glomérule (pelote), ressort et longe le tube. */
const ARRIVE = new THREE.CatmullRomCurve3(v3([[-2.38, 1.74, 0.06], [-2.1, 1.66, 0.08], [-1.84, 1.5, 0.06], [-1.72, 1.4, 0.05]]));
const PELOTE = Array.from({ length: 90 }, (_, i) => { const t = (i / 89) * Math.PI * 2; const [a, b] = [t * 5 + 0.4, t * 7 + 1.1]; const r = 0.235; return new THREE.Vector3(GLO.x + r * Math.cos(a) * (0.72 + 0.28 * Math.cos(b)), GLO.y + r * Math.sin(b) * 0.98, GLO.z + r * Math.sin(a) * (0.72 + 0.28 * Math.cos(b))); });
const LONGE = (() => { const p = v3([[-1.74, 1.18, 0.05], [-1.86, 1.0, 0.04], [-1.6, 0.82, -0.08]]); const q = new THREE.Vector3(); for (let i = 0; i <= 26; i++) { const s = 0.06 + (i / 26) * 0.715; pointTube(s, q); p.push(new THREE.Vector3(q.x + (s < 0.33 || s > 0.66 ? 0.1 * Math.sin(i * 1.9) : s < 0.5 ? -0.15 : 0.15), q.y + (s < 0.33 || s > 0.66 ? 0.12 * Math.cos(i * 2.3) - 0.06 : 0), q.z - 0.17)); } p.push(new THREE.Vector3(2.0, 1.55, -0.12), new THREE.Vector3(2.38, 1.74, -0.05)); return new THREE.CatmullRomCurve3(p, false, 'centripetal'); })();
const sang = (s) => Math.min(0.97, 0.1 + s * 0.94);

let geos = null;
const GEOS = () => (geos ??= {
  tubes: PORTIONS.map((c, i) => { const [a, b] = [[0, 0.35], [0.35, 0.65], [0.65, 0.8], [0.8, 1]][i]; return boyau(c, (u) => rayonTube(a + (b - a) * u) * (1 + 0.035 * Math.sin(u * 120)), 170, 20); }),
  arrive: boyau(ARRIVE, 0.085, 30, 14), pelote: boyau(new THREE.CatmullRomCurve3(PELOTE, true), 0.036, 520, 9),
  longe: (() => { const g = boyau(LONGE, (u) => (u < 0.06 ? 0.07 : 0.042 + 0.03 * Math.max(0, u - 0.88) * 8), 520, 10); const n = 11; const c = []; const [a, b] = [new THREE.Color('#d42a22'), new THREE.Color('#4a5fae')]; const q = new THREE.Color(); for (let i = 0; i <= 520; i++) for (let j = 0; j < n; j++) { q.copy(a).lerp(b, Math.min(1, Math.max(0, (i / 520 - 0.35) / 0.4))); c.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; })(),
});
/** Billes : combien de litres ou de grammes par jour représente chaque bille. */
export const BILLE = { eau: 1.5, sels: 30, glucose: 5, uree: 2, proteines: 1 };
const QUI = [['eau', 0.026, (t) => t.V], ['sels', 0.026, (t) => t.sels], ['glucose', 0.036, (t) => t.glucose], ['uree', 0.034, (t) => t.uree], ['proteines', 0.058, (t) => t.proteines]];
/** Endroit où la bille de rang q (0 à 1) quitte le tube ; 2 si elle va jusqu'au bout. */
function sorties(profil, val) { const n0 = val(tube(profil, 0)); return (q) => { for (let i = 0; i <= 200; i++) if (val(tube(profil, i / 200)) / n0 < q) return i / 200; return 2; }; }
function Billes({ m }) {
  const h = useMemo(() => new THREE.SphereGeometry(1, 14, 10), []); useEffect(() => () => h.dispose(), [h]);
  return QUI.map(([k, taille, val], i) => { const n = Math.round(val(tube(m.profil, 0)) / BILLE[k]); return n > 0 && <Flot key={`${k}${m.profil}`} geo={h} n={n} taille={taille} couleur={COULEUR[k]} sortie={sorties(m.profil, val)} graine={i * 7 + 3} gros={k === 'proteines'} />; });
}
function Flot({ geo, n, taille, couleur, sortie, graine, gros }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const ph = useRef(0); const v = useMemo(() => [new THREE.Vector3(), new THREE.Vector3()], []);
  const l = useMemo(() => { const g = alea(graine); return Array.from({ length: n }, (_, i) => ({ s: sortie((i + 0.5) / n), p: (i * 0.61803 + g() * 0.02) % 1, a: g() * 6.283, d: Math.sqrt(g()), k: 0.85 + g() * 0.3 })); }, [n, graine, sortie]);
  useAnime((t, dt) => {
    ph.current += Math.min(dt, 0.05) / 15;
    l.forEach((b, i) => {
      // De −0,06 à 0 : la bille traverse le filtre ; ensuite elle suit le tube, puis repart dans le sang.
      const s = ((b.p + ph.current) % 1) * 1.14 - 0.08; const [x, y] = v; let k = 1;
      if (s < 0) { pointTube(0, y); x.set(GLO.x + 0.2 * Math.cos(b.a) * b.d, GLO.y + 0.2 * Math.sin(b.a) * b.d, GLO.z + 0.3); x.lerp(y, THREE.MathUtils.smoothstep(s, -0.08, 0)); k = Math.min(1, (s + 0.08) * 40); }
      else {
        const r = Math.max(0.012, rayonTube(Math.min(1, s)) - taille * (gros ? 1 : 1.1)) * b.d; pointTube(Math.min(1, s), x); x.x += Math.cos(b.a) * r; x.y += Math.sin(b.a) * r * (s > 0.38 && s < 0.62 ? 0.4 : 1); x.z += Math.sin(b.a + 1) * r;
        if (s > 1) { x.y -= (s - 1) * 2.4; k = Math.max(0, 1 - (s - 1) * 18); }
        const q = (s - b.s) / 0.035; if (q > 0) { LONGE.getPointAt(Math.min(0.995, sang(Math.min(1, b.s)) + Math.max(0, s - b.s - 0.035) * 0.9), y); x.lerp(y, Math.min(1, q)); x.z += 0.09 * Math.sin(Math.min(1, q) * Math.PI); k = q > 1 ? Math.max(0, 1 - (q - 1) / 2.2) * 0.85 : 1; }
      }
      o.position.copy(x); o.scale.setScalar(Math.max(1e-5, taille * b.k * k)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, undefined, n]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial color={couleur} roughness={0.25} clearcoat={0.9} emissive={couleur} emissiveIntensity={0.28} /></instancedMesh>;
}
/** Hématies dans l'artère qui arrive et le vaisseau qui repart : elles ne passent jamais dans le tube. */
function Hematies() {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const v = useMemo(() => new THREE.Vector3(), []);
  useAnime((t) => { for (let i = 0; i < 12; i++) { const u = (i / 12 + t * 0.13) % 1; ARRIVE.getPointAt(u, v); o.position.set(v.x, v.y + 0.03 * Math.sin(i * 2.4), v.z + 0.03 * Math.cos(i * 3.1)); o.rotation.set(t + i, t * 0.7 + i * 2, i); o.scale.setScalar(0.042 * Math.min(1, Math.min(u, 1 - u) * 9)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); } ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[globule(), matHematie('#c8241c'), 12]} frustumCulled={false} raycast={() => null} />;
}
/** Panneau : zones du rein, noms des portions, sens de circulation. */
function peindrePanneau(g, W, H) {
  const X = (x) => ((x + 2.5) / 5) * W; const Y = (y) => ((1.95 - y) / 3.7) * H; const f = (k) => `800 ${H * k}px ${POLICE}`;
  const c = g.createLinearGradient(0, 0, 0, H); c.addColorStop(0, '#fbeee6'); c.addColorStop(0.36, '#f8e3d8'); c.addColorStop(0.4, '#efcfc6'); c.addColorStop(1, '#e6b9b2'); g.fillStyle = c; g.fillRect(0, 0, W, H);
  const h = alea(4); for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(150,60,50,${0.02 + h() * 0.05})`; g.beginPath(); g.arc(h() * W, h() * H * 0.38, 2 + h() * 7, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(150,60,55,.10)'; g.lineWidth = 2; for (let x = 0; x < W; x += 11) { g.beginPath(); g.moveTo(x, H * 0.42); g.lineTo(x + Math.sin(x) * 8, H); g.stroke(); }
  g.textBaseline = 'middle'; g.fillStyle = 'rgba(120,40,35,.55)'; g.font = f(0.032); g.textAlign = 'left'; g.fillText('CORTEX', W * 0.015, H * 0.36); g.fillText('PYRAMIDE', W * 0.015, H * 0.425);
  g.setLineDash([16, 12]); g.strokeStyle = 'rgba(120,40,35,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, H * 0.39); g.lineTo(W, H * 0.39); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#5a1f1c'; g.font = f(0.035); g.textAlign = 'center';
  for (const [t, x, y] of [['capsule', -1.5, 0.64], ['premier tube', -0.66, 0.6], ['deuxième tube', 1.1, 0.62], ['anse en U', 0.86, -1.18]]) g.fillText(t, X(x), Y(y));
  g.textAlign = 'right'; g.fillText('canal', X(1.5), Y(-0.1)); g.fillText('collecteur', X(1.5), Y(-0.25));
  g.textAlign = 'left'; g.fillStyle = '#b3211b'; g.font = f(0.032); g.fillText('sang', X(-2.42), Y(1.42)); g.fillStyle = '#3a4c97'; g.textAlign = 'right'; g.fillText('sang épuré', X(2.45), Y(1.32));
}
/** Afficheur : composition à l'endroit de la sonde. */
export function dessinerSonde(g, W, H, m) {
  const c = tube(m.profil, m.s); g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillStyle = '#7ee0a4'; g.font = `800 ${H * 0.085}px ${POLICE}`; g.fillText(`Dans ${lieu(m.s)}`, W * 0.04, H * 0.085, W * 0.92);
  const l = [['eau', c.V, FILTRE_JOUR, `${direV(c.V)}/jour`], ['sels', c.sels, 1260, `${fr(c.sels, 0)} g/jour`], ['glucose', c.glucose, FILTRE_JOUR * PROFILS[m.profil].glucose, `${fr(c.glucose, 0)} g/jour`], ['uree', c.uree, 54, `${fr(c.uree, 0)} g/jour`], ['proteines', c.proteines, 6, `${fr(c.proteines, 0)} g/jour`]];
  l.forEach(([k, v, max, t], i) => { const y = H * (0.25 + i * 0.155); g.fillStyle = '#fff'; g.textAlign = 'left'; g.font = `700 ${H * 0.07}px ${POLICE}`; g.fillText(NOM[k], W * 0.04, y); g.fillStyle = '#1d3a63'; g.fillRect(W * 0.3, y - H * 0.036, W * 0.34, H * 0.072); g.fillStyle = COULEUR[k]; g.fillRect(W * 0.3, y - H * 0.036, W * 0.34 * Math.min(1, v / max), H * 0.072); g.fillStyle = '#fff'; g.textAlign = 'right'; g.font = `800 ${H * 0.07}px ${POLICE}`; g.fillText(t, W * 0.97, y, W * 0.31); });
}
/** Micropipette de verre : sa pointe suit la sonde. */
function Sonde({ s }) {
  const ref = useRef(); const p = useRef(s); const v = useMemo(() => new THREE.Vector3(), []); const verre = useVerre({ opacite: 0.35, bord: 0.85, teinte: '#d8f0ff' });
  const geo = useMemo(() => new THREE.LatheGeometry([[0.004, 0], [0.012, 0.12], [0.03, 0.34], [0.05, 0.5], [0.05, 1.05]].map(([a, b]) => new THREE.Vector2(a, b)), 24), []); useEffect(() => () => geo.dispose(), [geo]);
  useAnime((_, dt) => { p.current += (s - p.current) * Math.min(1, dt * 7); pointTube(p.current, v); ref.current.position.copy(v); });
  return (
    <group ref={ref}>
      <mesh><torusGeometry args={[rayonTube(s) + 0.035, 0.014, 10, 40]} /><meshBasicMaterial color="#ffd23a" toneMapped={false} /></mesh>
      <group rotation={[0.95, 0, -0.62]}><mesh geometry={geo} material={verre} renderOrder={8} /><mesh position={[0, 0.72, 0]}><cylinderGeometry args={[0.034, 0.034, 0.5, 18]} /><meshPhysicalMaterial color="#ffd23a" roughness={0.3} /></mesh><mesh position={[0, 1.12, 0]} material={inox()} castShadow><cylinderGeometry args={[0.06, 0.06, 0.16, 20]} /></mesh></group>
    </group>
  );
}
/** Bocal gradué : urine d'une journée. */
function Bocal({ V, couleur }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.7 }); const [R, H] = [0.32, 0.74]; const ref = useRef(); const h = (V / 4) * H;
  const tex = useToile((g, w, k) => { g.clearRect(0, 0, w, k); g.fillStyle = '#10233f'; g.strokeStyle = '#10233f'; g.lineWidth = 5; g.font = `800 ${k * 0.15}px ${POLICE}`; g.textBaseline = 'middle'; for (let i = 1; i <= 3; i++) { const y = k - (i / 4) * k; g.beginPath(); g.moveTo(0, y); g.lineTo(w * 0.36, y); g.stroke(); g.fillText(`${i} L`, w * 0.42, y); } }, 'bocal', 220, 260);
  useAnime((_, dt) => { const y = ref.current.scale.y; ref.current.scale.y = y + (h - y) * Math.min(1, dt * 2); ref.current.position.y = 0.03 + ref.current.scale.y / 2; });
  return (
    <group>
      <mesh position={[0, H / 2 + 0.02, 0]} material={verre} renderOrder={6}><cylinderGeometry args={[R, R, H, 48, 1, true]} /></mesh><mesh position={[0, 0.015, 0]} material={verre}><cylinderGeometry args={[R, R, 0.03, 48]} /></mesh>
      <mesh ref={ref} scale={[1, 0.3, 1]}><cylinderGeometry args={[R - 0.015, R - 0.015, 1, 44]} /><meshPhysicalMaterial color={couleur} roughness={0.08} clearcoat={1} transparent opacity={0.86} /></mesh>
      <mesh position={[0, H / 2 + 0.03, 0]} renderOrder={7}><cylinderGeometry args={[R + 0.004, R + 0.004, H, 40, 1, true, -0.5, 1.0]} /><meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} /></mesh>
    </group>
  );
}
export function PosteNephron({ m, actions, sel }) {
  const prise = prises(actions, sel); const g = GEOS();
  const panneau = useToile(peindrePanneau, 'panneau-nephron', 1500, 1110);
  const ecran = useToile((c, w, h) => dessinerSonde(c, w, h, m), `${m.profil}|${m.s.toFixed(2)}`, 820, 600);
  const verre = useVerre({ opacite: 0.1, bord: 0.75, teinte: '#ffe9dc' });
  const toucher = (e) => { e.stopPropagation(); const p = e.point.clone(); e.eventObject.parent.worldToLocal(p); actions.sonder(plusProche(p)); };
  const V = PROFILS[m.profil].V;
  return (
    <>
      <mesh position={[0, Y0, -0.42]} castShadow receiveShadow><boxGeometry args={[5.16, 3.86, 0.08]} /><meshStandardMaterial color="#6d4a35" roughness={0.6} /></mesh>
      <mesh position={[0, Y0 + 0, -0.375]} receiveShadow><planeGeometry args={[5, 3.7]} /><meshStandardMaterial map={panneau} roughness={0.8} /></mesh>
      {[-1.9, 1.9].map((x) => <mesh key={x} position={[x, 0.05, -0.36]} castShadow receiveShadow><boxGeometry args={[0.34, 0.1, 0.9]} /><meshStandardMaterial color="#5a3b29" roughness={0.6} /></mesh>)}
      <Interactif {...prise('nephron-geant', { hauteurNom: 3.72 })}>
        <group position={[0, Y0, 0]}>
          <mesh geometry={g.arrive} renderOrder={5}><meshPhysicalMaterial color="#e0554c" roughness={0.25} clearcoat={0.9} transparent opacity={0.42} depthWrite={false} /></mesh>
          <Hematies />
          <mesh geometry={g.pelote} castShadow><meshPhysicalMaterial color="#d3302a" roughness={0.32} clearcoat={0.8} /></mesh>
          {/* Capsule ouverte vers l'élève. */}
          <mesh position={GLO} rotation={[0, 0, 0]} castShadow><sphereGeometry args={[0.4, 48, 32, Math.PI, Math.PI]} /><meshPhysicalMaterial color="#f0b79c" roughness={0.4} clearcoat={0.5} side={THREE.DoubleSide} /></mesh>
          <mesh position={GLO} material={verre} renderOrder={6}><sphereGeometry args={[0.402, 48, 32, 0, Math.PI]} /></mesh>
          {m.profil === 'filtre' && [0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[GLO.x + 0.21 * Math.cos(i * 1.3), GLO.y + 0.2 * Math.sin(i * 1.3), GLO.z + 0.22]}><torusGeometry args={[0.045, 0.012, 8, 20]} /><meshStandardMaterial color="#3a0d0b" roughness={0.8} /></mesh>)}
          <mesh geometry={g.longe} castShadow><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.6} /></mesh>
          {g.tubes.map((t, i) => (
            <group key={i}>
              <mesh geometry={t} castShadow><meshPhysicalMaterial color={['#eda58a', '#e9b79a', '#eba08c', '#e7bd86'][i]} roughness={0.45} side={THREE.BackSide} /></mesh>
              <mesh geometry={t} renderOrder={5} onClick={toucher}><meshPhysicalMaterial color="#ffe3d2" roughness={0.12} clearcoat={1} transparent opacity={0.2} depthWrite={false} /></mesh>
            </group>
          ))}
          <Billes m={m} />
        </group>
      </Interactif>
      <Interactif {...prise('sonde-nephron', { hauteurNom: 2.0 })}>
        <group position={[0, Y0, 0]}><Sonde s={m.s} /></group>
        <group position={[-1.38, 1.05, -0.22]} rotation={[-0.04, 0.05, 0]}><mesh castShadow><boxGeometry args={[1.72, 1.28, 0.1]} /><meshStandardMaterial color="#1b1f25" roughness={0.4} /></mesh><mesh position={[0, 0, 0.053]}><planeGeometry args={[1.62, 1.18]} /><meshBasicMaterial map={ecran} toneMapped={false} /></mesh></group>
      </Interactif>
      <group position={[1.74, 0.0, 0.1]}><Bocal V={V} couleur={couleurUrine(teinteUrine(UREE_JOUR / V))} /></group>
      <Ecriteau texte="urine d’un jour" sous={`${fr(V, 1)} L`} l={0.98} h={0.28} position={[0.92, 0, 0.42]} />
    </>
  );
}

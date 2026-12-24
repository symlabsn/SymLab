'use client';
// Voyage d'une matière dans une tranche de croûte : volcan, montagne, rivière, mer, racines de la montagne.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { MATIERES, familleDe, familles } from '@/lab-engine/models/cycle/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { Corps, matDessus, paysage } from '../svt3d/coupe';
import { ASPECTS, BRUIT_3D, formeRoche, materiauRoche } from '../svt3d/roche-solide';
import { Bouffees, Fontaine, Panache } from '../svt3d/volcan';
import { FAMILLE_COULEUR, prises } from './noms';

const [X0, X1, Z] = [-2.75, 1.95, 0.95];
const [SOL, MER, FOND] = [2.3, 2.24, 0];
const [XV, XM] = [-1.85, -0.2];
const enX = (u) => X0 + (X1 - X0) * u;
function topo(x, z = Z) {
  let y = SOL + 0.03 * fbm2(x * 1.6, z * 1.6, { octaves: 4 });
  const r = Math.hypot(x - XV, z - Z) / 0.9;
  if (r < 1) y = r < 0.075 ? SOL + 0.62 : y + 0.76 * (1 - r) ** 1.6 + 0.035 * fbm2(x * 5, z * 5, { octaves: 3 }) * Math.sin(Math.PI * r);
  const a = Math.exp(-(((x - XM) / 0.52) ** 2));
  y += a * (0.22 + 0.62 * Math.max(0, 1 - Math.abs(fbm2(x * 1.9 + 4, z * 1.9 + 2, { octaves: 5 })) * 1.8));
  return y - lisse(0.8, 1.35, x) * (0.4 + 0.05 * fbm2(x * 3, z * 3));
}
const riviereZ = (x) => 0.42 + 0.16 * Math.sin(x * 6.5);
// Limites des ensembles sous la surface.
const pli = (x) => Math.exp(-(((x + 0.05) / 0.85) ** 2));
const baseSed = (x) => Math.min(topo(x) - 0.1, SOL - 0.2 - 0.86 * lisse(0.45, 1.45, x) - 0.1 * pli(x) * (1 + Math.sin(x * 9)));
const milieuSed = (x) => { const t = topo(x); return t + (baseSed(x) - t) * (0.42 + 0.1 * Math.sin(x * 7)); };
const baseMeta = (x) => Math.max(0.3, baseSed(x) - 0.12 - 1.3 * Math.exp(-(((x - 0.05) / 0.8) ** 2)) + 0.05 * fbm2(x * 3, 8));
const COUCHES = [[null, milieuSed, 'gres', { pli: 0.05 }], [milieuSed, baseSed, 'argile', { pli: 0.07, feuillet: 0.8 }], [baseSed, baseMeta, 'gneiss', { pli: 0.24 }], [baseMeta, () => FOND, 'amphibolite', { pli: 0.1, bande: 0.2, plat: 0.5, quartzC: new THREE.Color('#6d746c'), feldC: new THREE.Color('#828a7f'), micaC: new THREE.Color('#3f4a44') }]];

let magma = null;
/** Magma vu en coupe : jaune au cœur des courants, rouge sombre au bord. */
export const matMagma = () => (magma ??= new THREE.ShaderMaterial({
  side: THREE.DoubleSide, uniforms: { t: { value: 0 } },
  vertexShader: 'varying vec3 P; void main(){ P = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform float t; varying vec3 P; ${BRUIT_3D}
void main(){ vec3 q = P*3.4; q.y -= t*.09; float a = brume(q+brume(q*1.3+t*.05)*1.6); float k = smoothstep(.3,.72,a); vec3 c = mix(vec3(.55,.05,.01),vec3(1.,.3,.03),smoothstep(0.,.55,k)); c = mix(c,vec3(1.,.72,.2),smoothstep(.6,1.,k)); gl_FragColor = vec4(c,1.);
#include <colorspace_fragment>
}` }));
const blob = (cx, cy, rx, ry, g, k = 1) => { const s = new THREE.Shape(); for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2; const r = k * (1 + 0.16 * fbm2(Math.cos(a) * 1.4 + g, Math.sin(a) * 1.4, { octaves: 3 })); const [x, y] = [Math.max(X0 + 0.02, cx + Math.cos(a) * rx * r), Math.max(FOND + 0.02, cy + Math.sin(a) * ry * r)]; if (i) s.lineTo(x, y); else s.moveTo(x, y); } return new THREE.ShapeGeometry(s, 1); };
const cheminee = (l) => { const s = new THREE.Shape(); const f = (y) => XV + 0.05 * Math.sin(y * 4.4) * (1 - lisse(2.2, 2.9, y)); const N = 30; for (let i = 0; i <= N; i++) { const y = 0.6 + (i / N) * (SOL + 0.62 - 0.6); const x = f(y) - l * (1 + 0.6 * (1 - i / N) ** 3); if (i) s.lineTo(x, y); else s.moveTo(x, y); } for (let i = N; i >= 0; i--) { const y = 0.6 + (i / N) * (SOL + 0.62 - 0.6); s.lineTo(f(y) + l * (1 + 0.6 * (1 - i / N) ** 3), y); } return new THREE.ShapeGeometry(s, 1); };
const CHAMBRE = [XV - 0.08, 0.5, 0.66, 0.34, 2];
const PLUTON = [-0.98, 1.28, 0.36, 0.26, 7];

function Magmas() {
  const g = useMemo(() => ({ halo: blob(...CHAMBRE, 1.13), chambre: blob(...CHAMBRE), haloC: cheminee(0.06), chem: cheminee(0.032), haloP: blob(...PLUTON, 1.14), pluton: blob(...PLUTON) }), []);
  const granite = useMemo(() => materiauRoche(ASPECTS.granite, { echelle: 2 }), []);
  useEffect(() => () => { granite.mat.dispose(); Object.values(g).forEach((x) => x.dispose()); }, [granite, g]);
  useAnime((t) => { matMagma().uniforms.t.value = t; });
  const cuit = <meshStandardMaterial color="#5b3a30" roughness={0.9} />;
  return (
    <>
      {[['halo', 0.003], ['haloC', 0.004], ['haloP', 0.003]].map(([k, z]) => <mesh key={k} geometry={g[k]} position={[0, 0, Z + z]} raycast={() => null}>{cuit}</mesh>)}
      <mesh geometry={g.chambre} position={[0, 0, Z + 0.007]} material={matMagma()} />
      <mesh geometry={g.chem} position={[0, 0, Z + 0.008]} material={matMagma()} />
      <mesh geometry={g.pluton} position={[0, 0, Z + 0.007]} material={granite.mat} />
      <mesh position={[XV, SOL + 0.63, Z - 0.06]} rotation={[-Math.PI / 2, 0, 0]} material={matMagma()}><circleGeometry args={[0.06, 24]} /></mesh>
      <pointLight position={[XV, SOL + 0.8, Z]} color="#ff7a2a" intensity={0.5} distance={1.4} />
    </>
  );
}
function Riviere({ force }) {
  const geo = useMemo(() => {
    const N = 70; const [p, i3] = [[], []];
    for (let i = 0; i <= N; i++) { const x = 0.06 + (0.92 * i) / N; const w = 0.012 + 0.032 * (i / N); for (const s of [-1, 1]) { const z = riviereZ(x) + s * w; p.push(x, Math.max(topo(x, riviereZ(x)), MER - 0.01) + 0.014, z); } if (i < N) { const k = i * 2; i3.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(i3); g.computeVertexNormals(); return g;
  }, []);
  const n = 90; const ref = useRef(); const f = useRef(0);
  const l = useMemo(() => { const r = alea(8); return Array.from({ length: n }, () => [r(), r(), r(), r()]); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t, dt) => {
    f.current += ((force ? 1 : 0.15) - f.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 2));
    l.forEach(([a, b, c, d], i) => {
      const u = (a + t * 0.16 * (0.7 + 0.6 * d)) % 1; const x = 0.05 + 1.75 * u;
      const enMer = lisse(0.95, 1.05, x); const z = riviereZ(Math.min(x, 1)) + (b - 0.5) * (0.05 + 0.9 * enMer * (u - 0.5));
      const y = enMer > 0 ? MER - (MER - topo(x, z)) * Math.min(1, (x - 0.95) * (1 + 1.2 * c)) + 0.012 : topo(x, z) + 0.03;
      o.position.set(x, y, z); o.scale.setScalar(i / n < f.current ? 0.008 + 0.009 * c : 1e-5); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <><mesh geometry={geo} receiveShadow raycast={() => null}><meshStandardMaterial color="#3c9bd6" roughness={0.12} metalness={0.1} side={THREE.DoubleSide} /></mesh><instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false} raycast={() => null}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#a9793f" roughness={0.9} /></instancedMesh></>;
}
function Pluie({ force }) {
  const n = 120; const ref = useRef(); const f = useRef(0);
  const l = useMemo(() => { const r = alea(4); return Array.from({ length: n }, () => [(r() - 0.5) * 0.85, r(), (r() - 0.5) * 0.7, 0.8 + 0.4 * r()]); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t, dt) => { f.current += ((force ? 1 : 0.22) - f.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 2.4)); l.forEach(([x, p, z, v], i) => { const y0 = SOL + 1.36; const y1 = topo(XM + x, z + 0.3); const u = (p + t * 1.1 * v) % 1; o.position.set(XM + x, y0 + (y1 - y0) * u, z + 0.3); o.scale.setScalar(i / n < f.current ? 1 : 1e-5); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return (
    <>
      <instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false} raycast={() => null}><cylinderGeometry args={[0.003, 0.003, 0.09, 5]} /><meshBasicMaterial color="#6fb4e6" transparent opacity={0.75} /></instancedMesh>
      <Bouffees n={34} couleur={force ? '#9fb0c2' : '#eef3f8'} graine={6} placer={(q, t, i, [a, b, c, d]) => { q.position.set(XM + (a - 0.5) * 0.95 + 0.04 * Math.sin(t * 0.3 + i), SOL + 1.42 + 0.1 * (b - 0.35), 0.3 + (c - 0.5) * 0.7); q.rotation.set(a * 6, b * 6 + t * 0.05, c * 6); q.scale.setScalar(0.1 + 0.1 * d * (1 - Math.abs(a - 0.5) * 1.4)); }} />
    </>
  );
}
function Arbres() {
  const n = 60; const pose = useMemo(() => { const r = alea(21); const o = new THREE.Object3D(); const l = []; while (l.length < n) { const [x, z] = [X0 + 0.1 + r() * 3.6, (r() - 0.5) * 1.8]; const y = topo(x, z); if (y - SOL > 0.3 || y < MER + 0.03 || Math.abs(z - riviereZ(x)) < 0.08) continue; const s = 0.7 + 0.7 * r(); o.position.set(x, y + 0.05 * s, z); o.scale.setScalar(s); o.updateMatrix(); l.push(o.matrix.clone()); } return l; }, []);
  return <instancedMesh ref={(x) => { if (x) { pose.forEach((q, i) => x.setMatrixAt(i, q)); x.instanceMatrix.needsUpdate = true; } }} args={[undefined, undefined, n]} frustumCulled={false} castShadow raycast={() => null}><sphereGeometry args={[0.034, 10, 6, 0, 6.3, 0, 1.7]} /><meshStandardMaterial color="#4c6d2c" roughness={0.95} /></instancedMesh>;
}

// ——— La matière suivie
export const ICI = { chambre: [XV - 0.1, 0.52], pluton: [PLUTON[0], PLUTON[1]], volcan: [XV + 0.36, topo(XV + 0.36) + 0.12], sommet: [XM + 0.02, topo(XM + 0.02) + 0.13], mer: [1.55, topo(1.55) + 0.12], couches: [1.5, 1.62], racine: [0.05, 0.72] };
function chemin(de, vers, p, u) {
  const [a, b] = [ICI[de], ICI[vers]];
  if (p === 'jaillir') { if (u < 0.6) { const k = u / 0.6; return [a[0] + (XV - a[0]) * lisse(0, 0.4, k), a[1] + (SOL + 0.78 - a[1]) * k]; } const k = (u - 0.6) / 0.4; return [XV + (b[0] - XV) * k, SOL + 0.78 + (b[1] - SOL - 0.78) * k + 0.5 * k * (1 - k)]; }
  if (p === 'eroder') { const x = a[0] + (b[0] - a[0]) * u; return [x, topo(x) + 0.12]; }
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]; const l = Math.hypot(dx, dy) || 1; const c = 0.35 * u * (1 - u);
  return [a[0] + dx * u - (dy / l) * c, a[1] + dy * u + (dx / l) * c];
}
const estRoche = (k) => !['magma', 'sable', 'boue'].includes(k);
const GRAIN = { sable: '#dcb266', boue: '#8f7d60' };
/** Petit morceau de la matière `id` : roche, goutte de magma ou grains. */
export function Morceau({ id, taille = 0.13 }) {
  const roche = estRoche(id);
  const geo = useMemo(() => (roche ? formeRoche(id, 3) : null), [id, roche]);
  const r = useMemo(() => (roche ? materiauRoche(ASPECTS[id], { echelle: 0.8 }) : null), [id, roche]);
  const grains = useMemo(() => { const h = alea(6); return Array.from({ length: 46 }, () => { const a = h() * 6.283; const q = Math.sqrt(h()); return [Math.cos(a) * q, 0.65 * (1 - q) * h(), Math.sin(a) * q, 0.13 + 0.1 * h()]; }); }, []);
  useEffect(() => () => { geo?.dispose(); r?.mat.dispose(); }, [geo, r]);
  if (roche) return <group scale={taille}><mesh geometry={geo} material={r.mat} position={[0, -0.4, 0]} castShadow /></group>;
  if (id === 'magma') return <mesh material={matMagma()} scale={taille}><icosahedronGeometry args={[1, 4]} /></mesh>;
  return <group scale={taille}>{grains.map(([x, y, z, s], i) => <mesh key={i} position={[x, y - 0.3, z]} scale={id === 'boue' ? s * 0.7 : s}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color={GRAIN[id]} roughness={0.9} /></mesh>)}</group>;
}
function Temoin({ m, actions, sel }) {
  const prise = prises(actions, sel);
  const [g, a, b, anneau] = [useRef(), useRef(), useRef(), useRef()];
  const u = useRef(1); const vu = useRef(m.trajet.length);
  const d = m.trajet.at(-1);
  if (vu.current !== m.trajet.length) { vu.current = m.trajet.length; u.current = d ? 0 : 1; }
  useAnime((t, dt) => {
    u.current = dt >= 1 ? 1 : Math.min(1, u.current + dt / 2.4);
    const k = lisse(0, 1, u.current); const [x, y] = d ? chemin(m.avant, m.lieu, d.p, k) : ICI[m.lieu];
    g.current.position.set(x, y, Z + 0.15);
    const seuil = d?.p === 'eroder' ? 0.2 : d?.p === 'jaillir' ? 0.8 : 0.6;
    a.current.visible = Boolean(d) && k < seuil; b.current.visible = !a.current.visible;
    a.current.rotation.y = b.current.rotation.y = t * 0.5;
    anneau.current.scale.setScalar(1 + 0.07 * Math.sin(t * 3.2));
  });
  return (
    <group ref={g} position={[...ICI[m.lieu], Z + 0.15]}>
      <Interactif {...prise('temoin-roche', { hauteurNom: 0.42 })}>
        <group ref={a}>{d && <Morceau id={d.de} />}</group>
        <group ref={b}><Morceau id={m.matiere} /></group>
        <mesh ref={anneau}><torusGeometry args={[0.205, 0.018, 12, 48]} /><meshBasicMaterial color="#ffe14a" toneMapped={false} /></mesh>
        <mesh visible={false}><sphereGeometry args={[0.24, 12, 12]} /></mesh>
      </Interactif>
      <Etiquette position={[0, -0.34, 0.05]} variante="sv-etiquette--station">{MATIERES[m.matiere].nom}</Etiquette>
    </group>
  );
}
/** La même matière en gros plan, sur un socle tournant. */
function GrosPlan({ m, r }) {
  const ref = useRef(); const v = useRef(1); const vu = useRef(m.matiere);
  if (vu.current !== m.matiere) { vu.current = m.matiere; v.current = 0; }
  useAnime((t, dt) => { v.current = Math.min(1, v.current + (dt >= 1 ? 1 : dt / 1.2)); ref.current.rotation.y = 0.5 + 0.35 * Math.sin(t * 0.4); ref.current.scale.setScalar(0.6 + 0.4 * lisse(0, 1, v.current)); });
  return (
    <group position={[2.5, 0, 0.35]}>
      <mesh position={[0, 0.06, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.44, 0.48, 0.12, 48]} /></mesh>
      <mesh position={[0, 0.3, 0]} material={inox()} castShadow><cylinderGeometry args={[0.34, 0.4, 0.4, 48]} /></mesh>
      <group position={[0, 0.5, 0]}>
        <group ref={ref}>
          {estRoche(m.matiere) ? <group position={[0, 0.17, 0]}><Morceau id={m.matiere} taille={0.46} /></group> : m.matiere === 'magma' ? <Creuset /> : <group position={[0, 0.11, 0]}><Tas id={m.matiere} /></group>}
        </group>
      </group>
      <Ecriteau texte={r.fiche.nom} sous={r.fiche.aspect} l={1.2} h={0.36} position={[0.06, 0.18, 0.64]} />
    </group>
  );
}
function Creuset() {
  const p = useMemo(() => [[0.02, 0], [0.24, 0.02], [0.36, 0.2], [0.38, 0.36], [0.34, 0.36], [0.31, 0.24], [0.02, 0.24]].map(([x, y]) => new THREE.Vector2(x, y)), []);
  return <><mesh castShadow><latheGeometry args={[p, 48]} /><meshStandardMaterial color="#3a3430" roughness={0.85} side={THREE.DoubleSide} /></mesh><mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]} material={matMagma()}><circleGeometry args={[0.345, 48]} /></mesh><pointLight position={[0, 0.6, 0.2]} color="#ff7a2a" intensity={0.7} distance={1.6} /></>;
}
/** Tas de sable ou de boue, avec ses grains. */
export function Tas({ id, rayon = 0.4 }) {
  const n = id === 'sable' ? 700 : 260;
  const pose = useMemo(() => { const h = alea(9); const o = new THREE.Object3D(); return Array.from({ length: n }, () => { const a = h() * 6.283; const q = Math.sqrt(h()); o.position.set(Math.cos(a) * q * rayon, 0.62 * rayon * (1 - q) ** 1.15 * (0.92 + 0.12 * h()) - 0.1, Math.sin(a) * q * rayon); o.rotation.set(h() * 6, h() * 6, 0); o.scale.setScalar(rayon * (id === 'sable' ? 0.035 + 0.03 * h() : 0.05 + 0.05 * h())); o.updateMatrix(); return [o.matrix.clone(), new THREE.Color(GRAIN[id]).multiplyScalar(0.75 + 0.5 * h())]; }); }, [id, n, rayon]);
  return (
    <>
      <mesh position={[0, 0.31 * rayon - 0.1, 0]} castShadow receiveShadow><coneGeometry args={[rayon, 0.62 * rayon, 48, 8]} /><meshStandardMaterial color={GRAIN[id]} roughness={id === 'boue' ? 0.5 : 0.95} /></mesh>
      <instancedMesh key={id} ref={(x) => { if (x) { pose.forEach(([q, c], i) => { x.setMatrixAt(i, q); x.setColorAt(i, c); }); x.instanceMatrix.needsUpdate = true; x.instanceColor.needsUpdate = true; } }} args={[undefined, undefined, n]} castShadow><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial roughness={0.9} /></instancedMesh>
    </>
  );
}

// ——— Écran : temps écoulé et familles traversées
const ORDRE = ['magma', 'magmatique', 'sediment', 'sedimentaire', 'metamorphique'];
export function dessinerHorloge(g, L, H, m) {
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, L, H);
  g.textAlign = 'left'; g.fillStyle = '#8fb1d6'; g.font = `600 ${H * 0.1}px system-ui, sans-serif`; g.fillText('temps écoulé', L * 0.05, H * 0.17);
  g.fillStyle = '#fff'; g.font = `800 ${H * 0.25}px system-ui, sans-serif`; g.fillText(fr(m.ma, 0), L * 0.05, H * 0.45);
  g.fillStyle = '#ffd23c'; g.font = `700 ${H * 0.1}px system-ui, sans-serif`; g.fillText('millions d’années', L * 0.05, H * 0.61);
  g.fillStyle = '#8fb1d6'; g.font = `600 ${H * 0.09}px system-ui, sans-serif`; g.fillText(`${m.trajet.length} étape${m.trajet.length > 1 ? 's' : ''}`, L * 0.05, H * 0.86);
  const [cx, cy, R] = [L * 0.74, H * 0.5, H * 0.33];
  const pt = (k) => { const a = -Math.PI * 0.8 + (ORDRE.indexOf(k) * Math.PI * 2) / 5; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; };
  g.strokeStyle = 'rgba(143,177,214,.35)'; g.lineWidth = H * 0.012; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  g.strokeStyle = '#ffd23c'; g.lineWidth = H * 0.018;
  let av = 'magma'; for (const e of m.trajet.slice(-12)) { const f = familleDe(e.vers); if (f !== av) { g.beginPath(); g.moveTo(...pt(av)); g.lineTo(...pt(f)); g.stroke(); } av = f; }
  const vues = familles(m); const ici = familleDe(m.matiere);
  for (const k of ORDRE) { const [x, y] = pt(k); g.beginPath(); g.arc(x, y, H * 0.085, 0, 7); g.fillStyle = vues.includes(k) ? FAMILLE_COULEUR[k] : '#24364f'; g.fill(); if (k === ici) { g.strokeStyle = '#fff'; g.lineWidth = H * 0.022; g.stroke(); } }
}

export function PosteVoyage({ m, r, actions, sel }) {
  const prise = prises(actions, sel);
  const mats = useMemo(() => COUCHES.map(([, , id, o]) => materiauRoche({ ...ASPECTS[id], ...o }, { echelle: 1.9 })), []);
  useEffect(() => () => mats.forEach((x) => x.mat.dispose()), [mats]);
  const eau = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#2f8fc4', roughness: 0.08, transparent: true, opacity: 0.6, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []);
  const couche = (h, b) => (u, p) => { const x = enX(u); const t = topo(x); p[0] = p[2] = x; p[1] = h ? h(x) : t; p[3] = Math.min(p[1], b(x)); p[4] = x; };
  const relief = (s, z, x) => topo(x, z) - topo(x);
  const teinte = (s, z, y, c, x) => { const r2 = Math.hypot(x - XV, z - Z) / 0.9; paysage(s, z, y, MER, c, 0.62); if (r2 < 1) { const k = 0.75 + 0.6 * fbm2(x * 7, z * 7, { octaves: 3 }); c.lerp(new THREE.Color(0.2 * k, 0.17 * k, 0.16 * k), Math.min(1, (1 - r2) * 2.4)); } };
  const g = m.geste; const actif = (k) => m.trajet.length > 0 && g === k;
  return (
    <>
      <mesh position={[(X0 + X1) / 2, -0.03, 0]} receiveShadow castShadow><boxGeometry args={[X1 - X0 + 0.16, 0.06, 2 * Z + 0.16]} /><meshStandardMaterial color="#2c333d" roughness={0.5} /></mesh>
      <Interactif {...prise('paysage-cycle', { hauteurNom: SOL + 1.1 })}>
        {COUCHES.map(([h, b], i) => <Corps key={i} profil={couche(h, b)} cle={() => 1} face={mats[i].mat} dessus={i === 0 ? matDessus() : false} relief={i === 0 ? relief : null} teinte={i === 0 ? teinte : null} z={[-Z, Z]} nu={220} nz={30} nv={6} />)}
        <Corps profil={(u, p) => { const x = 0.88 + (X1 - 0.88) * u; p[0] = p[2] = x; p[1] = MER; p[3] = Math.min(MER, topo(x)); p[4] = x; }} cle={() => 1} face={eau} z={[-Z, Z + 0.002]} nu={60} nz={4} nv={2} ombre={false} ordre={3} />
        <Magmas />
      </Interactif>
      <Riviere force={actif('eroder')} /><Pluie force={actif('eroder')} /><Arbres />
      <group position={[XV, 0, Z - 0.1]}><Panache y0={SOL + 0.64} h={0.55} large={0.035} couleur="#a49c96" force={actif('jaillir') ? 1.15 : 0.55} n={60} vent={-0.25} /><Fontaine y0={SOL + 0.62} h={0.5} rayon={0.3} taille={0.013} force={actif('jaillir') ? 1 : 0} /></group>
      <Temoin m={m} actions={actions} sel={sel} />
      <GrosPlan m={m} r={r} />
      <group position={[1.62, 0, -1.35]}><Interactif {...prise('horloge-millions', { hauteurNom: 4.2 })}><Moniteur l={1.55} h={0.92} pied={2.95} cle={`${m.ma}|${m.trajet.length}|${m.matiere}`} dessiner={(c, L, H) => dessinerHorloge(c, L, H, m)} /></Interactif></group>
      <Etiquette position={[-0.95, 0.42, Z + 0.05]}>chambre magmatique</Etiquette>
      <Etiquette position={[1.45, 1.22, Z + 0.05]}>roches sédimentaires</Etiquette>
      <Etiquette position={[0.35, 0.98, Z + 0.05]}>roches métamorphiques</Etiquette>
      <Etiquette position={[-1.0, 1.62, Z + 0.05]}>granite</Etiquette>
      <Etiquette position={[1.4, MER + 0.12, Z - 0.3]}>mer</Etiquette>
    </>
  );
}

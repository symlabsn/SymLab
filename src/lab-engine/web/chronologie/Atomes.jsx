'use client';
// Horloge radioactive : 400 atomes dans une cuve, qui se transforment un par un au hasard ; écran avec la courbe ;
// quatre échantillons et un spectromètre qui donne la part restante.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { ECHANTILLONS, INSTANTS, ISOTOPES, N_ATOMES, isotopeDe, partDe, restants, reste } from '@/lab-engine/models/chronologie/modele';
import { direAge } from '@/lab-engine/models/chronologie/moteur';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur, VerreMontre } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { rocher } from '../svt3d/geometrie';
import { prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const [L, HT, P] = [1.98, 1.5, 0.92];
/** Places des 400 atomes : dix colonnes, huit étages, cinq rangs, un peu bousculés. */
const PLACES = (() => { const h = alea(77); const l = []; for (let y = 0; y < 8; y++) for (let x = 0; x < 10; x++) for (let z = 0; z < 5; z++) l.push([(x - 4.5) * 0.186 + (h() - 0.5) * 0.05, 0.16 + y * 0.166 + (h() - 0.5) * 0.04, (z - 2) * 0.172 + (h() - 0.5) * 0.05, h() * 6.28]); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; })();
const NEUF = { C14: '#ffb21a', K40: '#c86bff', U238: '#8be03a' };
const FILS = { C14: '#5c86b8', K40: '#7d8ea0', U238: '#76808c' };

function Atomes({ m }) {
  const ref = useRef(); const eclats = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const c = useMemo(() => new THREE.Color(), []);
  const iso = isotopeDe(m); const [A, B] = useMemo(() => [new THREE.Color(NEUF[iso]), new THREE.Color(FILS[iso])], [iso]);
  const x = useRef(m.temps); const vols = useRef([]); const dernier = useRef(m.temps);
  const mat = useMemo(() => { const q = new THREE.MeshPhysicalMaterial({ roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.2 }); q.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n#ifdef USE_INSTANCING_COLOR\n float vif = max(vColor.r, max(vColor.g, vColor.b)) - min(vColor.r, min(vColor.g, vColor.b)); totalEmissiveRadiance += vColor * smoothstep(.45, .9, vif) * .42 + max(vColor - 1., 0.) * 1.4;\n#endif'); }; return q; }, []);
  useEffect(() => () => mat.dispose(), [mat]);
  useAnime((t, dt) => {
    const d = m.temps - x.current; x.current = dt >= 1 || d < 0 || Math.abs(d) < 0.001 ? m.temps : x.current + d * (1 - Math.exp(-dt * 6));
    INSTANTS.forEach((q, i) => {
      const [a, b, e, f] = PLACES[i]; const vieux = x.current - q; const mort = vieux >= 0; const choc = mort ? Math.exp(-vieux * 26) : 0; const j = mort ? 0.35 : 1;
      o.position.set(a + 0.008 * j * Math.sin(t * 5.2 + f), b + 0.008 * j * Math.sin(t * 6.1 + f * 3), e + 0.008 * j * Math.cos(t * 4.7 + f * 2)); o.scale.setScalar((mort ? 0.88 : 1) * (1 + 0.5 * choc)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix);
      if (mort) c.copy(B).lerp(A, Math.exp(-vieux * 9)).multiplyScalar(1 + 2.2 * choc); else c.copy(A); ref.current.setColorAt(i, c);
      if (q > dernier.current && q <= x.current && vols.current.length < 60 && dt < 1) vols.current.push({ p: [a, b, e], v: [Math.sin(f) * 2.2, Math.cos(f * 2) * 1.4 + 0.5, Math.cos(f) * 2.2], age: 0 });
    });
    dernier.current = x.current; ref.current.instanceMatrix.needsUpdate = true; ref.current.instanceColor.needsUpdate = true;
    vols.current = vols.current.filter((v) => (v.age += dt) < 0.45);
    for (let i = 0; i < 60; i++) { const v = vols.current[i]; if (v) { o.position.set(v.p[0] + v.v[0] * v.age, v.p[1] + v.v[1] * v.age, v.p[2] + v.v[2] * v.age); o.scale.setScalar(1 - v.age * 2); } else o.scale.setScalar(1e-5); o.updateMatrix(); eclats.current.setMatrixAt(i, o.matrix); } eclats.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={ref} args={[undefined, undefined, N_ATOMES]} material={mat} frustumCulled={false} castShadow raycast={() => null}><sphereGeometry args={[0.072, 20, 14]} /></instancedMesh>
      <instancedMesh ref={eclats} args={[undefined, undefined, 60]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.028, 8, 6]} /><meshBasicMaterial color="#fff2b0" toneMapped={false} /></instancedMesh>
    </>
  );
}
function Cuve({ m, actions, sel }) {
  const prise = prises(actions, sel);
  const verre = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dff0fa', roughness: 0.05, transparent: true, opacity: 0.13, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []);
  useEffect(() => () => verre.dispose(), [verre]);
  const iso = ISOTOPES[isotopeDe(m)];
  return (
    <group position={[-1.02, 0, -0.1]}>
      <Interactif {...prise('cuve-atomes', { hauteurNom: 1.95 })}>
        <mesh position={[0, 0.04, 0]} material={plastiqueNoir()} castShadow receiveShadow><boxGeometry args={[L + 0.1, 0.08, P + 0.1]} /></mesh>
        <Atomes m={m} />
        <mesh position={[0, 0.08 + HT / 2, 0]} material={verre} renderOrder={6}><boxGeometry args={[L, HT, P]} /></mesh>
        {[-1, 1].flatMap((x) => [-1, 1].map((z) => <mesh key={`${x}${z}`} position={[(x * L) / 2, 0.08 + HT / 2, (z * P) / 2]} material={inox()}><boxGeometry args={[0.025, HT, 0.025]} /></mesh>))}
        {[-1, 1].flatMap((s) => [<mesh key={`a${s}`} position={[0, 0.08 + HT, (s * P) / 2]} material={inox()}><boxGeometry args={[L + 0.03, 0.03, 0.03]} /></mesh>, <mesh key={`b${s}`} position={[(s * L) / 2, 0.08 + HT, 0]} material={inox()}><boxGeometry args={[0.03, 0.03, P + 0.03]} /></mesh>])}
      </Interactif>
      <Ecriteau texte={`${N_ATOMES} atomes de ${iso.nom}`} sous={`une période : ${direAge(iso.T)}`} l={1.5} h={0.27} position={[0, 0, P / 2 + 0.16]} />
    </group>
  );
}
/** Courbe de désintégration : comptage de la cuve, courbe théorique, part mesurée et âge proposé. */
export function dessinerCourbe(g, W, H, m) {
  const iso = isotopeDe(m); const T = ISOTOPES[iso]; const [x0, x1, y0, y1] = [W * 0.13, W * 0.965, H * 0.17, H * 0.82]; const X = (p) => x0 + (p / 6) * (x1 - x0); const Y = (q) => y1 - q * (y1 - y0);
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `800 ${H * 0.068}px ${POLICE}`; g.textAlign = 'left';
  g.fillText(m.mesure ? 'Part restante et âge' : `Restent : ${restants(m.temps)} sur ${N_ATOMES}`, W * 0.03, H * 0.075); g.textAlign = 'right'; g.fillStyle = NEUF[iso]; g.fillText(`${fr(m.temps, 2)} période${m.temps >= 2 ? 's' : ''}`, W * 0.97, H * 0.075);
  g.lineWidth = 2; g.font = `600 ${H * 0.05}px ${POLICE}`;
  for (const [q, n] of [[1, '100 %'], [0.5, '50 %'], [0.25, '25 %'], [0.125, '12,5 %'], [0, '0 %']]) { g.strokeStyle = 'rgba(255,255,255,.17)'; g.beginPath(); g.moveTo(x0, Y(q)); g.lineTo(x1, Y(q)); g.stroke(); g.fillStyle = '#cfe0f5'; g.textAlign = 'right'; g.fillText(n, x0 - W * 0.012, Y(q) + (q === 0.125 ? -H * 0.008 : q === 0 ? H * 0.008 : 0)); }
  for (let p = 0; p <= 6; p++) { g.strokeStyle = 'rgba(255,255,255,.17)'; g.beginPath(); g.moveTo(X(p), y0); g.lineTo(X(p), y1); g.stroke(); g.fillStyle = '#cfe0f5'; g.textAlign = 'center'; g.fillText(`${p}`, X(p), y1 + H * 0.045); }
  g.fillText(`nombre de périodes (1 période = ${direAge(T.T)})`, (x0 + x1) / 2, H * 0.95);
  g.strokeStyle = '#8fb4e0'; g.setLineDash([10, 8]); g.lineWidth = 3; g.beginPath(); for (let p = 0; p <= 6; p += 0.05) g.lineTo(X(p), Y(reste(p))); g.stroke(); g.setLineDash([]);
  g.strokeStyle = NEUF[iso]; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); for (let p = 0; p <= m.temps + 1e-6; p += 0.02) g.lineTo(X(p), Y(restants(p) / N_ATOMES)); g.stroke();
  if (m.temps > 0) { g.fillStyle = '#fff'; g.beginPath(); g.arc(X(m.temps), Y(restants(m.temps) / N_ATOMES), 9, 0, 7); g.fill(); }
  if (m.mesure) { const q = partDe(m.echantillon); g.strokeStyle = '#ff6b5a'; g.lineWidth = 4; g.setLineDash([14, 8]); g.beginPath(); g.moveTo(x0, Y(q)); g.lineTo(x1, Y(q)); g.stroke(); g.setLineDash([]); g.fillStyle = '#ff9a8c'; g.textAlign = 'right'; g.font = `800 ${H * 0.056}px ${POLICE}`; g.fillText(`mesuré : ${fr(q * 100, 1)} %`, x1, Y(q) - H * 0.04); const ok = Math.abs(reste(m.estime) - q) <= 0.01; g.strokeStyle = ok ? '#39d98a' : '#ffcf3a'; g.lineWidth = 4; g.beginPath(); g.moveTo(X(m.estime), y1); g.lineTo(X(m.estime), Y(reste(m.estime))); g.lineTo(x0, Y(reste(m.estime))); g.stroke(); g.fillStyle = ok ? '#39d98a' : '#ffcf3a'; g.beginPath(); g.arc(X(m.estime), Y(reste(m.estime)), 12, 0, 7); g.fill(); g.textAlign = m.estime > 3.6 ? 'right' : 'left'; g.fillText(direAge(m.estime * T.T), X(m.estime) + (m.estime > 3.6 ? 12 : 16), Math.min(Y(q) - H * 0.1, Y(reste(m.estime)) - H * 0.045)); }
}

// ——— Échantillons
function geoOs() { const p = []; for (let i = 0; i <= 40; i++) { const t = i / 40; const b = Math.exp(-((t / 0.13) ** 2)) + Math.exp(-(((1 - t) / 0.13) ** 2)); p.push(new THREE.Vector2(0.045 + 0.042 * b * (1 - 0.6 * Math.exp(-((t / 0.03) ** 2)) - 0.6 * Math.exp(-(((1 - t) / 0.03) ** 2))), -0.21 + 0.42 * t)); } const g = new THREE.LatheGeometry(p, 40); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const [x, y, z] = [a.getX(i), a.getY(i), a.getZ(i)]; const k = 1 + 0.4 * Math.max(0, Math.abs(y) - 0.13) * 6 * Math.abs(Math.cos(Math.atan2(z, x))) + 0.05 * fbm3(x * 12, y * 12, z * 12, 3); a.setXYZ(i, x * k, y, z * k * 0.86); } g.computeVertexNormals(); return g; }
function Objet({ id }) {
  const geo = useMemo(() => {
    if (id === 'charbon') return [rocher(0.13, 5, { detail: 4, aplati: 0.8, rugosite: 0.42 }), rocher(0.08, 9, { detail: 4, aplati: 0.8, rugosite: 0.42 })];
    if (id === 'os') return [geoOs()];
    if (id === 'cendre') { const g = new THREE.CircleGeometry(0.2, 60, 0, 6.2832); const q = new THREE.PlaneGeometry(0.44, 0.44, 60, 60); g.dispose(); const p = q.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)) / 0.21; p.setZ(i, r > 1 ? -0.02 : 0.1 * (1 - r) ** 1.2 + 0.012 * fbm3(p.getX(i) * 40, p.getY(i) * 40, 2, 3) * (1 - r)); if (r > 1) p.setXY(i, p.getX(i) / r, p.getY(i) / r); } q.computeVertexNormals(); q.rotateX(-Math.PI / 2); return [q]; }
    const k = new THREE.CylinderGeometry(0.06, 0.06, 0.2, 4); const [a, b] = [new THREE.ConeGeometry(0.06, 0.08, 4), new THREE.ConeGeometry(0.06, 0.08, 4)]; a.translate(0, 0.14, 0); b.rotateX(Math.PI); b.translate(0, -0.14, 0); return [k, a, b];
  }, [id]);
  useEffect(() => () => geo.forEach((g) => g.dispose()), [geo]);
  if (id === 'charbon') return <>{geo.map((g, i) => <mesh key={i} geometry={g} position={[i ? 0.15 : -0.04, i ? 0.05 : 0.09, i ? 0.05 : 0]} rotation={[0, i * 2, 0]} castShadow><meshStandardMaterial color="#17171a" roughness={0.55} metalness={0.15} /></mesh>)}</>;
  if (id === 'os') return <mesh geometry={geo[0]} position={[0, 0.09, 0]} rotation={[0, 0.5, Math.PI / 2]} castShadow><meshPhysicalMaterial color="#e6d3a8" roughness={0.6} clearcoat={0.15} /></mesh>;
  if (id === 'cendre') return <mesh geometry={geo[0]} position={[0, 0.03, 0]} castShadow receiveShadow><meshStandardMaterial color="#8f8c8a" roughness={1} /></mesh>;
  return <group position={[0, 0.17, 0]} rotation={[0.1, 0.4, 0.25]}>{geo.map((g, i) => <mesh key={i} geometry={g} castShadow><meshPhysicalMaterial color="#c9744a" roughness={0.08} transmission={0} transparent opacity={0.86} clearcoat={1} flatShading envMapIntensity={1.6} /></mesh>)}</group>;
}
function Spectro({ m }) {
  const v = m.mesure ? `${fr(partDe(m.echantillon) * 100, 1)} %` : '— —'; const iso = ISOTOPES[isotopeDe(m)];
  const tex = useToile((g, l, h) => { g.fillStyle = '#071b14'; g.fillRect(0, 0, l, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#43f0a0'; g.font = `800 ${h * 0.42}px ${POLICE}`; g.fillText(v, l / 2, h * 0.42); g.font = `600 ${h * 0.17}px ${POLICE}`; g.fillText(`de ${iso.nom} restant`, l / 2, h * 0.8, l * 0.94); }, `${v}${iso.nom}`, 460, 230);
  const lampe = useRef(); useAnime((t) => { lampe.current.emissiveIntensity = m.mesure ? 1.4 : 0.35 + 0.25 * Math.sin(t * 3); });
  return (
    <group position={[1.5, 0, 0.72]} rotation={[0, -0.12, 0]}>
      <mesh position={[0, 0.3, -0.16]} castShadow receiveShadow><boxGeometry args={[1.3, 0.6, 0.5]} /><meshStandardMaterial color="#e6eaef" roughness={0.4} /></mesh>
      <mesh position={[0, 0.06, 0.2]} castShadow receiveShadow><boxGeometry args={[1.3, 0.12, 0.5]} /><meshStandardMaterial color="#cdd4dc" roughness={0.45} /></mesh>
      <mesh position={[-0.27, 0.37, 0.092]}><planeGeometry args={[0.66, 0.33]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh position={[0.37, 0.13, 0.2]} material={inox()}><cylinderGeometry args={[0.2, 0.22, 0.04, 40]} /></mesh>
      <mesh position={[0.37, 0.5, 0.095]}><sphereGeometry args={[0.035, 16, 12]} /><meshStandardMaterial ref={lampe} color="#39d98a" emissive="#1fd17c" /></mesh>
      <group position={[0.37, 0.15, 0.2]} scale={0.95}><Objet key={m.echantillon} id={m.echantillon} /></group>
    </group>
  );
}
export function PosteAtomes({ m, actions, sel }) {
  const prise = prises(actions, sel);
  return (
    <>
      <Cuve m={m} actions={actions} sel={sel} />
      <group position={[1.42, 0, -0.62]}><Interactif {...prise('compteur-atomes', { hauteurNom: 2.45 })}><Moniteur l={2.15} h={1.38} pied={0.78} cle={`${m.temps.toFixed(2)}|${m.mesure}|${m.estime}|${m.echantillon}`} dessiner={(g, l, h) => dessinerCourbe(g, l, h, m)} /></Interactif></group>
      <Interactif {...prise('echantillons-dater', { nom: 'Spectromètre', hauteurNom: 1 })}><Spectro m={m} /></Interactif>
      <group position={[-1.02, 0, 1.28]}>
        {Object.entries(ECHANTILLONS).map(([id, x], i) => (
          <Interactif key={id} position={[(i - 1.5) * 0.62, 0, 0]} nom={x.nom} halo={false} hauteurNom={0.55} onSelect={() => { actions.voir('echantillons-dater'); actions.prendre(id); }}>
            <mesh position={[0, 0.012, 0]} receiveShadow><cylinderGeometry args={[0.28, 0.28, 0.024, 48]} /><meshStandardMaterial color={m.echantillon === id ? '#ffcf3a' : '#f4f6f9'} roughness={0.5} /></mesh>
            <group position={[0, 0.03, 0]}><VerreMontre r={0.23} /></group>
            {m.echantillon !== id && <group position={[0, 0.045, 0]} scale={0.92}><Objet id={id} /></group>}
            <Ecriteau texte={{ charbon: 'charbon', os: 'os', cendre: 'cendre', zircon: 'cristal' }[id]} l={0.52} h={0.17} position={[0, 0, 0.36]} />
          </Interactif>
        ))}
      </group>
    </>
  );
}

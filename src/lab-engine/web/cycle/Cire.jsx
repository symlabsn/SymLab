'use client';
// Le cycle des roches avec des crayons de cire : râpe, presse à vis, bain-marie.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { FORMES, MOLLE } from '@/lab-engine/models/cycle/modele';
import { useAnime } from '../figures/Objets3D';
import { matBois } from '../commun/marche';
import { Ecriteau } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useGeste } from '../solutions/Verrerie';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { alea, lisse } from '../svt3d/bruit';
import { BRUIT_3D } from '../svt3d/roche-solide';
import { Bouffees } from '../svt3d/volcan';
import { useVerre } from '../svt3d/verrerie';
import { PALETTE_CIRE, prises } from './noms';
import { Morceau, Tas } from './Voyage';

const C = PALETTE_CIRE.map((c) => new THREE.Color(c));
/** Cire dans la masse : copeaux collés (plat = 0), étalés en feuillets (plat = 1), couleurs mêlées par la fusion (mele = 1). */
function materiauCire({ plat = 0, mele = 0, liquide = false } = {}) {
  const u = { uPlat: { value: plat }, uMele: { value: mele }, uT: { value: 0 }, uC: { value: C } };
  const mat = new THREE.MeshPhysicalMaterial({ roughness: liquide ? 0.08 : 0.42, clearcoat: liquide ? 1 : 0.35, clearcoatRoughness: liquide ? 0.03 : 0.4, side: THREE.DoubleSide });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCire;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCire = position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vCire; uniform float uPlat, uMele, uT; uniform vec3 uC[5];\n${BRUIT_3D}\nvec3 teinteCire(float x){ int i = int(floor(fract(x)*4.999)); return i==0?uC[0]:i==1?uC[1]:i==2?uC[2]:i==3?uC[3]:uC[4]; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 q = vCire*8.5; q.y += uPlat*.9*sin(vCire.x*7.+vn(vCire*3.)*3.); q.y *= 1.+uPlat*3.6; q.xz /= 1.+uPlat*2.6;
        q += (vec3(brume(q*.8),brume(q*.8+9.),brume(q*.8+21.))-.5)*1.4;
        float d,e; vec3 h; cellule(q,d,e,h); vec3 c = teinteCire(h.x)*(.8+.35*h.y); c *= mix(1.,smoothstep(0.,.12,e),.45*(1.-uPlat*.6));
        vec3 w = vCire*2.6; float a = uT*.25*exp(-length(vCire.xz)*1.5); w.xz = mat2(cos(a),-sin(a),sin(a),cos(a))*w.xz; w += 1.7*(vec3(brume(w+3.),brume(w+17.),brume(w+31.))-.5);
        float b = brume(w*1.6)*2.4; vec3 fondu = mix(vec3(.36,.2,.13), mix(teinteCire(floor(b*3.)/5.+.1),teinteCire(floor(b*3.+1.)/5.+.1),smoothstep(.2,.8,fract(b*3.))), .28+.16*brume(w*5.));
        diffuseColor.rgb *= mix(c,fondu*.55,uMele);`);
  };
  mat.customProgramCacheKey = () => 'cire-2';
  return { mat, u };
}
function Demi({ rayon, h, plat, mele, bosse = 0 }) {
  const { mat, u } = useMemo(() => materiauCire({ plat, mele }), [plat, mele]);
  const geo = useMemo(() => {
    const corps = new THREE.CylinderGeometry(rayon, rayon * 1.02, h, 72, 10, false, Math.PI / 2, Math.PI);
    const coupe = new THREE.PlaneGeometry(rayon * 2.01, h, 60, 10);
    for (const g of [corps, coupe]) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, z] = [p.getX(i), p.getZ(i)]; const r = Math.hypot(x, z); p.setY(i, p.getY(i) + (p.getY(i) > 0 ? 1 : 0) * bosse * (Math.sin(x * 9 + z * 4) * 0.5 - (r / rayon) ** 4)); } g.computeVertexNormals(); }
    return [corps, coupe];
  }, [rayon, h, bosse]);
  useEffect(() => () => { mat.dispose(); geo.forEach((g) => g.dispose()); }, [mat, geo]);
  void u;
  return <group position={[0, h / 2, 0]}><mesh geometry={geo[0]} material={mat} castShadow receiveShadow /><mesh geometry={geo[1]} material={mat} receiveShadow /></group>;
}
let geoCopeau = null;
const copeau = () => { if (!geoCopeau) { geoCopeau = new THREE.TorusGeometry(0.05, 0.014, 5, 12, 3.6); geoCopeau.scale(1, 1, 2.2); } return geoCopeau; };
function Copeaux({ n = 300, rayon = 0.52, hauteur = 0.3 }) {
  const pose = useMemo(() => { const r = alea(31); const o = new THREE.Object3D(); return Array.from({ length: n }, () => { const a = r() * 6.283; const q = Math.sqrt(r()); o.position.set(Math.cos(a) * q * rayon, 0.03 + hauteur * (1 - q * q) * Math.cbrt(r()), Math.sin(a) * q * rayon); o.rotation.set(r() * 6, r() * 6, r() * 6); o.scale.setScalar(0.65 + 0.7 * r()); o.updateMatrix(); return [o.matrix.clone(), C[Math.floor(r() * 5)]]; }); }, [n, rayon, hauteur]);
  return <instancedMesh ref={(x) => { if (x) { pose.forEach(([q, c], i) => { x.setMatrixAt(i, q); x.setColorAt(i, c); }); x.instanceMatrix.needsUpdate = true; x.instanceColor.needsUpdate = true; } }} args={[copeau(), undefined, n]} castShadow receiveShadow frustumCulled={false}><meshPhysicalMaterial roughness={0.4} clearcoat={0.4} side={THREE.DoubleSide} /></instancedMesh>;
}
function Crayon({ couleur, l = 0.85, ...props }) {
  return (
    <group {...props}>
      <mesh castShadow><cylinderGeometry args={[0.052, 0.052, l, 24]} /><meshPhysicalMaterial color={couleur} roughness={0.4} clearcoat={0.4} /></mesh>
      <mesh castShadow><cylinderGeometry args={[0.056, 0.056, l * 0.66, 24]} /><meshStandardMaterial color={new THREE.Color(couleur).lerp(new THREE.Color('#fff'), 0.35)} roughness={0.85} /></mesh>
      {[-0.27, 0.27].map((y) => <mesh key={y} position={[0, y * l, 0]}><cylinderGeometry args={[0.0568, 0.0568, 0.02, 24]} /><meshStandardMaterial color="#20242c" roughness={0.8} /></mesh>)}
      <mesh position={[0, l / 2 + 0.055, 0]} castShadow><cylinderGeometry args={[0.018, 0.05, 0.11, 24]} /><meshPhysicalMaterial color={couleur} roughness={0.35} clearcoat={0.5} /></mesh>
    </group>
  );
}
function Cire({ forme }) {
  if (forme === 'crayons') return <group>{PALETTE_CIRE.map((c, i) => <Crayon key={c} couleur={c} position={[(i - 2) * 0.17, 0.06 + (i % 2) * 0.012, 0.04 * ((i * 7) % 3) - 0.04]} rotation={[Math.PI / 2, 0, 0.09 * (((i * 5) % 4) - 1.5)]} />)}</group>;
  if (forme === 'copeaux') return <Copeaux />;
  if (forme === 'presse') return <Demi key="p" rayon={0.5} h={0.34} plat={0} mele={0} />;
  if (forme === 'feuillets') return <Demi key="f" rayon={0.68} h={0.2} plat={1} mele={0} bosse={0.02} />;
  return <Demi key="r" rayon={0.5} h={0.32} plat={0} mele={1} bosse={0.015} />;
}
/** Cire liquide dans le bol : les couleurs tournent et se mêlent. */
function Liquide() {
  const { mat, u } = useMemo(() => materiauCire({ mele: 1, liquide: true }), []);
  useEffect(() => () => mat.dispose(), [mat]);
  useAnime((t) => { u.uT.value = t; });
  return <mesh position={[0, 0.16, 0]} material={mat} receiveShadow><cylinderGeometry args={[0.37, 0.26, 0.24, 64]} /></mesh>;
}

const [TABLE, RAPE, PRESSE, BAIN] = [[-0.35, 0.05, 0.95], [-1.55, 0, 0.1], [0.05, 0, -0.55], [1.62, 0, 0.05]];
function Rape() {
  const tex = useToile((g, l, h) => { g.fillStyle = '#c4cad0'; g.fillRect(0, 0, l, h); for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const [x, y] = [l * ((i + 0.5 + (j % 2) * 0.35) / 6.4), h * (0.1 + j * 0.1)]; g.fillStyle = '#4b5158'; g.beginPath(); g.ellipse(x, y, l * 0.045, h * 0.024, 0, 0, 7); g.fill(); g.strokeStyle = '#f4f7fa'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y + 5, l * 0.05, h * 0.026, 0, 0.2, 2.9); g.stroke(); } }, 'rape', 256, 420);
  const geo = useMemo(() => { const g = new THREE.CylinderGeometry(0.2, 0.42, 1.05, 4, 1, true); g.rotateY(Math.PI / 4); return g; }, []);
  return (
    <group>
      <mesh geometry={geo} position={[0, 0.54, 0]} castShadow><meshStandardMaterial map={tex} roughness={0.3} metalness={0.55} side={THREE.DoubleSide} envMapIntensity={1.4} /></mesh>
      <mesh position={[0, 1.08, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.32, 0.05, 0.32]} /></mesh>
      <mesh position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1]} material={plastiqueNoir()} castShadow><torusGeometry args={[0.13, 0.025, 12, 32, Math.PI]} /></mesh>
    </group>
  );
}
function Presse({ descente, force }) {
  const vis = useRef(); const k = useRef(0);
  useAnime((t, dt) => { const v = descente(); k.current += (v - k.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 7)); vis.current.position.y = 1.42 - 0.62 * k.current; vis.current.rotation.y = k.current * 9; });
  return (
    <group>
      <mesh position={[0, 0.05, 0]} material={matBois('fonce')} castShadow receiveShadow><boxGeometry args={[1.9, 0.1, 1.1]} /></mesh>
      {[-0.82, 0.82].map((x) => <mesh key={x} position={[x, 0.95, 0]} material={inox()} castShadow><cylinderGeometry args={[0.055, 0.055, 1.75, 24]} /></mesh>)}
      <mesh position={[0, 1.8, 0]} castShadow><boxGeometry args={[1.86, 0.17, 0.32]} /><meshStandardMaterial color="#2b5d8f" roughness={0.45} metalness={0.2} /></mesh>
      <group ref={vis} position={[0, 1.42, 0]}>
        <mesh material={inox()} castShadow><cylinderGeometry args={[0.6, 0.6, 0.08, 48]} /></mesh>
        <mesh position={[0, 0.5, 0]} material={inox()} castShadow><cylinderGeometry args={[0.07, 0.07, 1, 24]} /></mesh>
        {Array.from({ length: 13 }, (_, i) => <mesh key={i} position={[0, 0.1 + i * 0.068, 0]} rotation={[Math.PI / 2 + 0.12, 0, 0]} material={inox()}><torusGeometry args={[0.074, 0.013, 6, 24]} /></mesh>)}
        <mesh position={[0, 1.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.04, 0.8, 6, 16]} /><meshStandardMaterial color="#c8322b" roughness={0.4} /></mesh>
      </group>
      <Ecriteau texte={`${fr(force, 0)} %`} sous="serrage" l={0.5} h={0.27} position={[0.5, 1.89, 0]} />
    </group>
  );
}
function BainMarie({ m, children }) {
  const chaud = m.consigne > 26 || m.Tc > 28;
  const tex = useToile((g, l, h) => { g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textAlign = 'center'; g.fillStyle = m.Tc >= 60 ? '#ff8a5a' : m.Tc >= MOLLE ? '#ffd23c' : '#7fe0a8'; g.font = `800 ${h * 0.52}px system-ui, sans-serif`; g.fillText(`${fr(m.Tc, 0)} °C`, l / 2, h * 0.56); g.fillStyle = '#9fc0e2'; g.font = `600 ${h * 0.2}px system-ui, sans-serif`; g.fillText(`réglage ${fr(m.consigne, 0)} °C`, l / 2, h * 0.86); }, `${Math.round(m.Tc)}|${m.consigne}`, 320, 150);
  const verre = useVerre();
  const bol = useMemo(() => [[0.02, 0], [0.24, 0.01], [0.36, 0.14], [0.42, 0.34], [0.46, 0.36], [0.46, 0.37], [0.41, 0.36], [0.34, 0.15], [0.02, 0.03]].map(([x, y]) => new THREE.Vector2(x, y)), []);
  return (
    <group>
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow><boxGeometry args={[1.25, 0.22, 1.25]} /><meshStandardMaterial color="#e6e9ed" roughness={0.45} /></mesh>
      <mesh position={[0, 0.225, 0]}><cylinderGeometry args={[0.55, 0.55, 0.012, 56]} /><meshStandardMaterial color="#24272c" roughness={0.3} emissive="#c22a0a" emissiveIntensity={chaud ? 0.1 + (m.consigne - 25) / 90 : 0} /></mesh>
      <mesh position={[0, 0.12, 0.632]}><planeGeometry args={[0.44, 0.19]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh position={[0, 0.45, 0]} material={inox()} castShadow><cylinderGeometry args={[0.6, 0.56, 0.44, 64, 1, true]} /></mesh>
      <mesh position={[0, 0.67, 0]} rotation={[Math.PI / 2, 0, 0]} material={inox()}><torusGeometry args={[0.6, 0.018, 10, 64]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.68, 0.58, 0]} rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()} castShadow><torusGeometry args={[0.1, 0.022, 10, 24]} /></mesh>)}
      <mesh position={[0, 0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.59, 56]} /><meshPhysicalMaterial color="#7cc0dc" roughness={0.06} transparent opacity={0.7} clearcoat={1} /></mesh>
      <group position={[0, 0.5, 0]}><mesh material={verre} renderOrder={5}><latheGeometry args={[bol, 56]} /></mesh>{children}</group>
      {chaud && m.consigne > 45 && <Bouffees n={22} couleur="#ffffff" opacite={0.12} placer={(o, t, i, [a, b, c]) => { const k = (a + t * 0.12) % 1; o.position.set((b - 0.5) * 0.9, 0.66 + 0.75 * k, (c - 0.5) * 0.9); o.rotation.set(b * 6, c * 6 + t * 0.2, 0); o.scale.setScalar(0.03 + 0.12 * k * (1 - k) * 2); }} />}
    </group>
  );
}
/** Copeaux qui tombent de la râpe. */
function Chute({ actif }) {
  const n = 40; const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const r = alea(14); return Array.from({ length: n }, () => [r(), r(), r(), r()]); }, []);
  useAnime((t) => { ref.current.visible = actif; if (!actif) return; l.forEach(([a, b, c, d], i) => { const k = (a + t * 1.4) % 1; o.position.set(RAPE[0] + 0.1 + (b - 0.5) * 0.4, 0.05 + 0.6 * (1 - k * k), RAPE[2] + 0.45 + (c - 0.5) * 0.25); o.rotation.set(d * 6 + t * 5, b * 6, 0); o.scale.setScalar(0.8); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); ref.current.setColorAt(i, C[i % 5]); }); ref.current.instanceMatrix.needsUpdate = true; if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[copeau(), undefined, n]} frustumCulled={false}><meshStandardMaterial roughness={0.5} side={THREE.DoubleSide} /></instancedMesh>;
}
const COMPARABLE = { crayons: null, copeaux: 'sable', presse: 'gres', feuillets: 'gneiss', fondue: 'magma', refroidie: 'granite' };
export function PosteCire({ m, actions, sel }) {
  const prise = prises(actions, sel);
  const { actif, g } = useGeste(m, 2);
  const avance = () => g.current.u;
  const auBain = m.forme === 'fondue' || m.consigne > 26 || m.Tc > 30;
  const objet = useRef();
  const pousse = actif === 'presser'; const rape = actif === 'raper';
  const place = useRef([...TABLE]);
  useAnime((t, dt) => {
    const k = avance();
    const cible = pousse && k < 0.85 ? [PRESSE[0], 0.1, PRESSE[2]] : rape && k < 0.6 ? [RAPE[0] + 0.1, 0.35 + 0.35 * Math.abs(Math.sin(k * 26)), RAPE[2] + 0.42] : auBain ? [BAIN[0], 0.56, BAIN[2]] : TABLE;
    const v = dt >= 1 ? 1 : 1 - Math.exp(-dt * 8);
    place.current = place.current.map((x, i) => x + (cible[i] - x) * v);
    objet.current.position.set(...place.current);
    objet.current.scale.setScalar(auBain && !pousse ? 0.56 : rape && k < 0.6 ? 0.5 : 1);
  });
  const c = COMPARABLE[m.forme];
  const f = FORMES[m.forme];
  return (
    <>
      <mesh position={[TABLE[0], 0.025, TABLE[2]]} castShadow receiveShadow><cylinderGeometry args={[0.8, 0.74, 0.05, 64]} /><meshPhysicalMaterial color="#f6f5f1" roughness={0.25} clearcoat={0.8} /></mesh>
      <Interactif {...prise('rape-cire', { hauteurNom: 1.5 })} position={RAPE}><Rape /></Interactif>
      <Interactif {...prise('presse-vis', { hauteurNom: 2.2 })} position={PRESSE}><Presse force={m.force} descente={() => { const k = avance(); return pousse ? lisse(0.12, 0.4, k) * (1 - lisse(0.72, 0.95, k)) * (0.35 + 0.65 * (m.force / 100)) : 0; }} /></Interactif>
      <Interactif {...prise('bain-marie-cire', { hauteurNom: 1.2 })} position={BAIN}><BainMarie m={m}>{m.forme === 'fondue' && <Liquide />}</BainMarie></Interactif>
      <Interactif {...prise('crayons-cire', { hauteurNom: 0.9 })}>
        <group ref={objet} position={TABLE}>{m.forme !== 'fondue' && <Cire forme={m.forme} />}</group>
      </Interactif>
      <Chute actif={rape} />
      <Etiquette position={auBain ? [1.3, 1.42, 0] : [TABLE[0], 0.72, TABLE[2]]} variante="sv-etiquette--station">{`${f.nom} = ${f.roche}`}</Etiquette>
      {c && (
        <group position={[0.95, 0, 1.3]}>
          <mesh position={[0, 0.04, 0]} material={matBois('fonce')} castShadow><cylinderGeometry args={[0.34, 0.36, 0.08, 40]} /></mesh>
          <group position={[0, 0.2, 0]}>{c === 'sable' ? <group position={[0, -0.08, 0]}><Tas id="sable" rayon={0.27} /></group> : <Morceau id={c} taille={c === 'magma' ? 0.17 : 0.27} />}</group>
          <Ecriteau texte={{ sable: 'Sable', gres: 'Grès', gneiss: 'Gneiss', magma: 'Magma', granite: 'Granite' }[c]} sous="dans la nature" l={0.62} h={0.24} position={[0, 0.08, 0.4]} />
        </group>
      )}
    </>
  );
}

'use client';
// Expériences historiques sur la grenouille : liège humide, patte dépliée, nerf sciatique visible par transparence.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { matBois } from '../commun/marche';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif, Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { boyau } from '../svt3d/corps';
import { Grenouille } from '../svt3d/faune';
import { articulationsArriere } from '../svt3d/sculpture/grenouille';
import { OS_GRENOUILLE } from '../svt3d/sculpture/grenouille';
import { Cable } from '../svt3d/verrerie';
import { MOTEUR, SENSITIF, prises } from './noms';

const S = 16.5;
const jaune = () => new THREE.MeshBasicMaterial({ color: '#ffe27a', depthTest: false, transparent: true, opacity: 0.95, toneMapped: false });
const V = (p) => new THREE.Vector3(...p);
/** Pose de la patte : 0 repliée (repos sculpté), 1 dépliée vers l'arrière. */
const CIBLE = { cuisse: [-0.86, -0.12, 0.42], jambe: [-0.97, -0.04, 0.12], pied: [-0.95, -0.05, 0.28] };
function segments(s, c) {
  const a = articulationsArriere(s);
  const u = (p, q) => V(q).sub(V(p)).normalize();
  const repos = { cuisse: u(a.hanche, a.genou), jambe: u(a.genou, a.cheville), pied: u(a.talon, a.pied) };
  return ['cuisse', 'jambe', 'pied'].map((n, i) => ({ os: n + c, parent: i ? ['cuisse', 'jambe'][i - 1] + c : null, q: new THREE.Quaternion().setFromUnitVectors(repos[n], V([CIBLE[n][0], CIBLE[n][1], CIBLE[n][2] * s]).normalize()) }));
}
const PATTES = { G: segments(1, 'G'), D: segments(-1, 'D') };
const NEUTRE = new THREE.Quaternion();
function deplier(os, c, k) {
  const monde = {};
  for (const x of PATTES[c]) {
    const q = (monde[x.os] = new THREE.Quaternion().slerpQuaternions(NEUTRE, x.q, k));
    os[x.os].quaternion.copy(q);
    if (x.parent) os[x.os].quaternion.premultiply(monde[x.parent].clone().invert());
  }
}
const ESSAIS = ['pince-g', 'pince-d', 'choc-pied', 'choc-moelle'];
export function PosteGrenouille({ m, r, actions, sel }) {
  const I = prises(actions, sel);
  const { g, actif } = useGeste(m, 2.6);
  const { anime } = useAmbiance();
  const modele = useRef(null);
  const [pret, setPret] = useState(null);
  const plie = useRef({ G: 0, D: 0 });
  const pince = useRef();
  const lame = useRef();
  const message = useRef();
  const mat = useMemo(() => ({ nerf: jaune(), moelle: jaune(), mort: new THREE.MeshBasicMaterial({ color: '#8d8a84', depthTest: false, transparent: true, opacity: 0.9, toneMapped: false }) }), []);
  // Nerfs et moelle attachés aux os de la sculpture : ils suivent les pattes.
  useEffect(() => {
    if (!pret) return undefined;
    const l = [];
    const poser = (nom, pts, r0, materiau, role) => {
      const o = OS_GRENOUILLE[nom];
      const x = new THREE.Mesh(boyau(pts.map((p) => p.map((v, i) => v - o[i])), r0, 16, 8), materiau);
      x.renderOrder = 10;
      x.userData.role = role;
      pret.os[nom].add(x);
      l.push([pret.os[nom], x]);
    };
    for (const [s, c] of [[1, 'G'], [-1, 'D']]) {
      const a = articulationsArriere(s);
      const h = [a.hanche[0], a.hanche[1] + 0.004, a.hanche[2]];
      poser('corps', [[-0.006, 0.0235, 0], [-0.013, 0.0215, 0.005 * s], h], 0.00042, mat.nerf, `racine${c}`);
      poser(`cuisse${c}`, c === 'G' ? [[-0.0142, 0.0158, 0.016], [-0.008, 0.0145, 0.0215], a.genou] : [h, [-0.008, 0.0145, 0.0215 * s], a.genou], 0.0004, mat.nerf, `cuisse${c}`);
      if (c === 'G') poser('cuisseG', [h, [-0.0161, 0.0163, 0.0141], [-0.0142, 0.0158, 0.016]], 0.0004, mat.nerf, 'coupeG');
      poser(`jambe${c}`, [a.genou, [-0.013, 0.0105, 0.032 * s], a.cheville], 0.00034, mat.nerf, `jambe${c}`);
      poser(`pied${c}`, [a.cheville, a.pied], 0.0003, mat.nerf, `pied${c}`);
    }
    poser('corps', [[0.0165, 0.0268, 0], [0.008, 0.0278, 0], [-0.006, 0.0235, 0]], 0.0009, mat.moelle, 'moelle');
    return () => l.forEach(([o, x]) => { o.remove(x); x.geometry.dispose(); });
  }, [pret, mat]);
  useEffect(() => {
    if (!pret) return;
    pret.groupe.traverse((x) => {
      if (x.userData.role === 'coupeG') x.visible = !m.coupe;
      if (x.userData.role === 'moelle') x.material = m.detruite ? mat.mort : mat.moelle;
    });
  }, [pret, m.coupe, m.detruite, mat]);
  const p = r.patte;
  useFrame((_, dt) => {
    const x = modele.current;
    const { nom, u } = g.current;
    const essai = ESSAIS.includes(nom);
    for (const c of ['G', 'D']) {
      const bouge = p && (c === 'G' ? p.gauche : p.droite);
      // La patte se plie d'un coup, puis se relâche.
      const but = bouge && essai && u < 1 ? THREE.MathUtils.smoothstep(u, 0.42, 0.5) * (1 - THREE.MathUtils.smoothstep(u, 0.75, 1)) : bouge && !anime ? 1 : 0;
      plie.current[c] = but;
      if (x) deplier(x.os, c, 1 - but);
    }
    if (pince.current) {
      const pied = nom === 'pince-d' ? -0.86 : 0.86;
      const k = nom === 'pince-g' || nom === 'pince-d' ? plateau(u, 0.32, 0.55) : 0;
      pince.current.position.set(-0.75 - 0.05 * k, 0.8 - 0.62 * k, 1.35 + (pied - 1.35) * k);
    }
    if (lame.current) {
      const k = nom === 'coupe' ? plateau(u, 0.35, 0.6) : nom === 'detruite' ? plateau(u, 0.35, 0.7) : 0;
      const but = nom === 'detruite' ? [0.6, 0.56, 0] : [0.3, 0.38, 0.3];
      lame.current.position.set(1.0 + (but[0] - 1.0) * k, 0.06 + (but[1] - 0.06) * k, 1.3 + (but[2] - 1.3) * k);
      lame.current.rotation.z = 1.25 * k;
    }
    if (message.current) {
      const t = essai ? u : 1;
      message.current.visible = essai && u < 0.8 && x;
      if (x && message.current.visible) {
        const c = nom === 'pince-d' ? 'D' : 'G';
        const s = c === 'G' ? 1 : -1;
        const a = articulationsArriere(s);
        const monde = (os, q) => { const v = V(q).sub(V(OS_GRENOUILLE[os])); x.os[os].localToWorld(v); return message.current.parent.worldToLocal(v); };
        const pts = [monde(`pied${c}`, a.pied), monde(`jambe${c}`, a.cheville), monde(`cuisse${c}`, a.genou), monde(`cuisse${c}`, [-0.0142, 0.0158, 0.016 * s]), monde('corps', [-0.013, 0.0215, 0.005 * s]), monde('corps', [-0.006, 0.0235, 0])];
        const ligne = new THREE.CatmullRomCurve3(pts);
        // Aller (sensitif) puis retour (moteur), selon l'essai et ce qui est coupé.
        const aller = nom.startsWith('pince') && !(nom === 'pince-g' && m.ether);
        const fin = nom === 'pince-g' && m.coupe ? 0.56 : 1;
        const [bA, bB] = message.current.children;
        const ua = nom === 'choc-moelle' ? 0.62 + 0.38 * THREE.MathUtils.smoothstep(t, 0.3, 0.42) : THREE.MathUtils.clamp((t - 0.28) / 0.1, 0, 1) * fin;
        bA.visible = (aller || nom === 'choc-moelle') && t > 0.28 && t < 0.42;
        if (bA.visible) bA.position.copy(ligne.getPointAt(ua));
        const retour = nom === 'choc-pied' ? 0.54 * (1 - THREE.MathUtils.clamp((t - 0.3) / 0.14, 0, 1)) + 0.1 : 1 - 0.7 * THREE.MathUtils.clamp((t - 0.4) / 0.08, 0, 1);
        bB.visible = nom === 'choc-pied' ? t > 0.3 && t < 0.46 : aller && fin === 1 && !m.detruite && t > 0.4 && t < 0.49;
        if (bB.visible) bB.position.copy(ligne.getPointAt(retour));
      }
    }
  });
  const liege = useToile((c, l, h) => { c.fillStyle = '#c89a62'; c.fillRect(0, 0, l, h); for (let i = 0; i < 2600; i++) { const v = (i * 7919) % 97; c.fillStyle = v > 60 ? 'rgba(120,78,40,.35)' : 'rgba(236,200,148,.35)'; c.beginPath(); c.ellipse((i * 137.5) % l, (i * 71.3) % h, 1 + (v % 5), 1 + (v % 3), v, 0, 7); c.fill(); } }, 'liege', 1024, 640);
  const choc = m.coupe;
  return (
    <>
      <Laboratoire table={[14, 6.8]} soleil={[-0.4, 0.85, 0.45]} etendueOmbres={3.5} />
      <group position={[0.1, 0, 0]}>
        <mesh position={[-0.15, 0.03, 0]} material={inox()} castShadow receiveShadow><boxGeometry args={[3.1, 0.05, 2.15]} /></mesh>
        <mesh position={[-0.15, 0.085, 0]} castShadow receiveShadow><boxGeometry args={[2.9, 0.07, 1.95]} /><meshStandardMaterial map={liege} roughness={0.95} /></mesh>
        <Interactif {...I('grenouille-spinale', { rayon: 1, hauteurNom: 0.95, position: [0.5, 0.12, 0] })}>
          <group scale={S}><Grenouille onModele={(x) => { modele.current = x; setPret(x); }} /></group>
          <group ref={message}>{[SENSITIF, MOTEUR].map((c) => <mesh key={c} renderOrder={14}><sphereGeometry args={[0.045, 18, 14]} /><meshBasicMaterial color={c} depthTest={false} transparent toneMapped={false} /></mesh>)}</group>
        </Interactif>
        {/* Coton imbibé d'éther sur le pied gauche. */}
        <group visible={m.ether} position={[-0.86, 0.17, 0.86]}>{[[0, 0, 0, 0.1], [0.08, 0.02, 0.03, 0.08], [-0.07, 0.01, 0.04, 0.085], [0.01, 0.05, -0.03, 0.08], [0.04, 0.0, 0.08, 0.075]].map(([x, y, z, q], i) => <mesh key={i} position={[x, y, z]} castShadow><icosahedronGeometry args={[q, 3]} /><meshStandardMaterial color="#fbfbf8" roughness={1} /></mesh>)}</group>
      </group>
      <Interactif {...I('pince-ether', { rayon: 0.35, hauteurNom: 0.75, position: [1.5, 0, 0.95] })}>
        <Flacon />
      </Interactif>
      <group ref={pince} position={[-0.75, 0.8, 1.35]} onClick={(e) => { e.stopPropagation(); actions.tester('pince-g'); }}>
        <group rotation={[0, 0.25, -0.75]}>{[1, -1].map((s) => <mesh key={s} position={[-0.42, 0, 0.022 * s]} rotation={[0, 0.045 * s, 0]} material={inox()} castShadow><boxGeometry args={[0.92, 0.05, 0.014]} /></mesh>)}</group>
      </group>
      <group ref={lame} position={[1.0, 0.06, 1.3]}><mesh material={inox()} castShadow position={[-0.12, 0, 0]}><boxGeometry args={[0.24, 0.05, 0.012]} /></mesh><mesh material={plastiqueNoir()} castShadow position={[0.24, 0, 0]}><boxGeometry args={[0.5, 0.06, 0.03]} /></mesh></group>
      <Interactif {...I('stimulateur-nerf', { rayon: 0.5, hauteurNom: 0.75, position: [1.0, 0, -1.35] })}><Stimulateur allume={actif.startsWith('choc')} /></Interactif>
      {choc && <><Cable de={[0.72, 0.1, -1.1]} vers={[0.28, 0.4, 0.28]} couleur="#c22f2a" mou={0.25} rayon={0.011} /><Cable de={[0.84, 0.1, -1.1]} vers={[0.36, 0.43, 0.2]} couleur="#1b1d21" mou={0.3} rayon={0.011} /></>}
    </>
  );
}
function Flacon() {
  return (
    <group>
      <mesh position={[0, 0.2, 0]} castShadow><cylinderGeometry args={[0.13, 0.13, 0.4, 32]} /><meshPhysicalMaterial color="#6b3a14" roughness={0.12} clearcoat={1} transparent opacity={0.88} /></mesh>
      <mesh position={[0, 0.45, 0]} castShadow><cylinderGeometry args={[0.055, 0.12, 0.1, 28]} /><meshPhysicalMaterial color="#6b3a14" roughness={0.12} clearcoat={1} /></mesh>
      <mesh position={[0, 0.55, 0]} castShadow material={plastiqueNoir()}><cylinderGeometry args={[0.065, 0.065, 0.1, 28]} /></mesh>
      <EtiquetteFlacon />
    </group>
  );
}
function EtiquetteFlacon() {
  const t = useToile((c, l, h) => { c.fillStyle = '#fdfaf0'; c.fillRect(0, 0, l, h); c.fillStyle = '#10233f'; c.textAlign = 'center'; c.font = `800 ${h * 0.34}px system-ui`; c.fillText('Éther', l / 2, h * 0.45); c.font = `600 ${h * 0.17}px system-ui`; c.fillText('endort la peau', l / 2, h * 0.76); }, 'ether', 256, 160);
  return <mesh position={[0, 0.2, 0]} rotation={[0, -0.75, 0]}><cylinderGeometry args={[0.1315, 0.1315, 0.18, 32, 1, true, 0, 1.6]} /><meshStandardMaterial map={t} roughness={0.8} /></mesh>;
}
function Stimulateur({ allume }) {
  const t = useToile((c, l, h) => { c.fillStyle = '#e7ecf2'; c.fillRect(0, 0, l, h); c.fillStyle = '#0d1b2c'; c.fillRect(l * 0.08, h * 0.14, l * 0.52, h * 0.4); c.strokeStyle = allume ? '#7dff9a' : '#355a49'; c.lineWidth = 6; c.beginPath(); c.moveTo(l * 0.1, h * 0.44); for (let i = 0; i < 4; i++) { const x = l * (0.14 + i * 0.12); c.lineTo(x, h * 0.44); if (allume) { c.lineTo(x, h * 0.2); c.lineTo(x + l * 0.03, h * 0.2); c.lineTo(x + l * 0.03, h * 0.44); } } c.lineTo(l * 0.58, h * 0.44); c.stroke(); c.fillStyle = '#10233f'; c.font = `800 ${h * 0.13}px system-ui`; c.fillText('STIMULATEUR', l * 0.08, h * 0.78); c.beginPath(); c.arc(l * 0.8, h * 0.34, h * 0.14, 0, 7); c.fillStyle = '#2f3a47'; c.fill(); c.beginPath(); c.arc(l * 0.8, h * 0.74, h * 0.07, 0, 7); c.fillStyle = allume ? '#ff4a2b' : '#7c2b1f'; c.fill(); }, `stim${allume}`, 512, 300);
  return (
    <group>
      <mesh position={[0, 0.26, 0]} castShadow receiveShadow material={matBois('#6b4a2c')}><boxGeometry args={[0.86, 0.52, 0.42]} /></mesh>
      <mesh position={[0, 0.26, 0.212]}><planeGeometry args={[0.8, 0.46]} /><meshStandardMaterial map={t} roughness={0.5} /></mesh>
      {[['#c22f2a', -0.28], ['#1b1d21', -0.16]].map(([c, x]) => <mesh key={c} position={[x, 0.1, 0.23]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.03, 0.03, 0.05, 18]} /><meshStandardMaterial color={c} roughness={0.4} /></mesh>)}
    </group>
  );
}

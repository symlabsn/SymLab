'use client';
// Presse chauffante : le bloc s'écrase, rougit et recristallise ; hublot sur la lame mince, écran température-pression.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { DEPARTS, ROCHES, transformer } from '@/lab-engine/models/metamorphisme/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { fbm3 } from '../svt3d/bruit';
import { ASPECTS, LameMince, materiauRoche } from '../svt3d/roche-solide';
import { materiauVerre } from '../svt3d/verrerie';
import { COULEURS, aspectDe, prises } from './noms';

/** Diagramme température (→) et pression (↓), avec le domaine de chaque roche. */
export function dessinerPT(g, l, h, m) {
  const [x0, y0, W, H] = [l * 0.13, h * 0.12, l * 0.83, h * 0.72];
  const [X, Y] = [(T) => x0 + (T / 800) * W, (P) => y0 + (P / 700) * H];
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h);
  const [A, B] = [80, 35]; const somme = {};
  for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const [T, P] = [(i + 0.5) * 10, (j + 0.5) * 20]; const r = transformer(m.depart, T, P); g.fillStyle = COULEURS[r]; g.fillRect(X(i * 10), Y(j * 20), W / A + 1, H / B + 1); const s = (somme[r] ??= [0, 0, 0]); s[0] += T; s[1] += P; s[2]++; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.06}px system-ui, sans-serif`;
  for (const [r, [a, b, n]] of Object.entries(somme)) { const etroit = a / n > 740; g.save(); g.translate(X(a / n), Y(r === 'corneenne' || r === 'schiste-tachete' ? 75 : r === m.depart && r === 'argile' ? 420 : b / n)); if (etroit) g.rotate(-Math.PI / 2); const nom = r === 'schiste-tachete' ? 'tacheté' : ROCHES[r].nom.replace(' compacte', ''); g.fillStyle = ['ardoise', 'corneenne', 'gneiss', 'schiste-tachete'].includes(r) ? '#fff' : '#17202e'; g.fillText(nom, 0, 0); g.restore(); }
  g.strokeStyle = '#dbe6f4'; g.lineWidth = 3; g.strokeRect(x0, y0, W, H);
  g.fillStyle = '#c7d6ea'; g.font = `700 ${h * 0.06}px system-ui, sans-serif`;
  [0, 200, 400, 600, 800].forEach((T) => g.fillText(`${T}`, X(T), y0 + H + h * 0.045));
  g.fillText('température (°C)', x0 + W / 2, y0 + H + h * 0.11);
  g.textAlign = 'right'; [0, 200, 400, 600].forEach((P) => g.fillText(`${P}`, x0 - l * 0.012, Y(P) + 4)); g.textAlign = 'left'; g.fillText('pression (MPa) ↓', l * 0.02, h * 0.06);
  const [a, b] = [[X(m.tMax), Y(m.pMax)], [X(m.T), Y(m.P)]];
  g.setLineDash([12, 9]); g.strokeStyle = '#13294b'; g.lineWidth = 4; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.arc(...b, h * 0.026, 0, 7); g.strokeStyle = '#d5121e'; g.lineWidth = 6; g.stroke();
  g.beginPath(); g.arc(...a, h * 0.022, 0, 7); g.fillStyle = '#d5121e'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke();
}
const [LB, HB, PB] = [1.05, 0.72, 0.85];
const Y0 = 0.86;
function geoBloc() {
  const g = new THREE.BoxGeometry(LB, HB, PB, 40, 28, 34); const p = g.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const q = new THREE.Vector3(Math.max(-LB / 2 + 0.07, Math.min(LB / 2 - 0.07, v.x)), Math.max(-HB / 2 + 0.05, Math.min(HB / 2 - 0.05, v.y)), Math.max(-PB / 2 + 0.07, Math.min(PB / 2 - 0.07, v.z))); const d = v.sub(q); const n = d.length(); if (n > 0) d.multiplyScalar(0.06 / n); q.add(d); const b = 0.022 * fbm3(q.x * 3.2, q.y * 3.2, q.z * 3.2, 4); p.setXYZ(i, q.x + Math.sign(q.x) * b * (Math.abs(q.x) > LB / 2 - 0.1 ? 1 : 0), q.y, q.z + Math.sign(q.z) * b * (Math.abs(q.z) > PB / 2 - 0.1 ? 1 : 0)); }
  g.computeVertexNormals();
  return g.translate(0, HB / 2, 0);
}
export function PostePresse({ m, r, actions, sel }) {
  const prise = prises(actions, sel);
  const geo = useMemo(geoBloc, []);
  const roche = useMemo(() => materiauRoche(ASPECTS.argile, { echelle: 1.5 }), []);
  useEffect(() => () => { geo.dispose(); roche.mat.dispose(); }, [geo, roche]);
  const verre = useMemo(() => materiauVerre({ teinte: '#ffe9d2', opacite: 0.1, bord: 0.5 }), []);
  const etat = useRef({ T: m.tMax, P: m.pMax, Tf: m.tMax, Pf: m.pMax, d: m.depart });
  const aspect = useRef({});
  const [bloc, piston, lueur] = [useRef(), useRef(), useRef()];
  const resistances = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5a3a30', emissive: '#ff4a12', emissiveIntensity: 0, roughness: 0.5 }), []);
  useAnime((t, dt) => {
    const e = etat.current; const k = dt >= 1 ? 1 : 1 - Math.exp(-dt * 4);
    if (e.d !== m.depart || m.tMax < e.T - 30) { e.d = m.depart; e.T = m.tMax; e.P = m.pMax; }
    e.T += (m.tMax - e.T) * k; e.P += (m.pMax - e.P) * k;
    // Température et pression du moment : celles des réglages quand la presse travaille.
    const actif = m.marche || m.duree > 0;
    e.Tf += ((actif ? Math.min(m.T, m.marche ? m.tMax : m.T) : 20) - e.Tf) * k; e.Pf += ((actif ? Math.min(m.P, m.marche ? m.pMax : m.P) : 0) - e.Pf) * k;
    aspectDe(m.depart, e.T, e.P, aspect.current);
    const chaud = THREE.MathUtils.smoothstep(e.Tf, 420, 820) ** 1.4;
    roche.regler(aspect.current, chaud * 0.42);
    const s = 1 - 0.26 * (e.P / 700); const w = 1 / Math.sqrt(s);
    bloc.current.scale.set(w, s, w);
    piston.current.position.y = Y0 + HB * s;
    resistances.emissiveIntensity = Math.max(0, (e.Tf - 150) / 650) * (2.1 + 0.15 * Math.sin(t * 7));
    lueur.current.intensity = chaud * 5;
  });
  const cle = `${m.depart}${Math.round(m.tMax)}${Math.round(m.pMax)}${m.T}${m.P}`;
  return (
    <>
      <group position={[-1.02, 0, 0.1]}>
        <Interactif {...prise('presse-chauffante', { hauteurNom: 3.5 })}>
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow><boxGeometry args={[2.3, 0.32, 1.7]} /><meshStandardMaterial color="#24507e" roughness={0.45} metalness={0.25} /></mesh>
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <group key={`${a}${b}`} position={[a * 0.98, 0, b * 0.66]}><mesh position={[0, 1.68, 0]} material={inox()} castShadow><cylinderGeometry args={[0.065, 0.065, 2.75, 28]} /></mesh>{[0.36, 3.12].map((y) => <mesh key={y} position={[0, y, 0]} material={inox()}><cylinderGeometry args={[0.11, 0.11, 0.09, 6]} /></mesh>)}</group>)}
          <mesh position={[0, 2.92, 0]} castShadow><boxGeometry args={[2.3, 0.32, 1.7]} /><meshStandardMaterial color="#24507e" roughness={0.45} metalness={0.25} /></mesh>
          <mesh position={[0, 0.5, 0]} material={inox()} castShadow><cylinderGeometry args={[0.62, 0.72, 0.36, 48]} /></mesh>
          <mesh position={[0, Y0 - 0.09, 0]} receiveShadow><cylinderGeometry args={[0.74, 0.74, 0.18, 56]} /><meshStandardMaterial color="#5d6268" roughness={0.38} metalness={0.8} /></mesh>
          <group ref={piston} position={[0, Y0 + HB, 0]}>
            <mesh position={[0, 0.09, 0]} castShadow><cylinderGeometry args={[0.74, 0.74, 0.18, 56]} /><meshStandardMaterial color="#5d6268" roughness={0.38} metalness={0.8} /></mesh>
            <mesh position={[0, 0.75, 0]} material={inox()} castShadow><cylinderGeometry args={[0.34, 0.34, 1.2, 44]} /></mesh>
          </group>
          <mesh ref={bloc} position={[0, Y0, 0]} geometry={geo} material={roche.mat} castShadow receiveShadow />
          <group position={[0, Y0 + 0.36, 0]}>{[-0.27, -0.09, 0.09, 0.27].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={resistances}><torusGeometry args={[0.86, 0.022, 12, 80, Math.PI * 1.06]} /></mesh>)}</group>
          <mesh position={[0, Y0 + 0.37, 0]} material={verre} renderOrder={5}><cylinderGeometry args={[0.93, 0.93, 0.86, 64, 1, true]} /></mesh>
          <pointLight ref={lueur} position={[0, Y0 + 0.4, 0.9]} color="#ff7a30" intensity={0} distance={3} />
          <Manometre position={[0.62, 2.92, 0.86]} etat={etat} />
        </Interactif>
        <Etiquette position={[0, 3.34, 0]}>{`${ROCHES[r.sortie].nom} · ${fr(m.tMax, 0)} °C, ${fr(m.pMax, 0)} MPa`}</Etiquette>
      </group>
      <Interactif {...prise('diagramme-pression-temperature', { hauteurNom: 3.6 })}><Moniteur dessiner={(g, l, h) => dessinerPT(g, l, h, m)} cle={cle} l={2.05} h={1.34} pied={2.12} position={[1.28, 0, -0.75]} rotation={[0, -0.16, 0]} /></Interactif>
      <group position={[1.2, 1.28, 0.1]} rotation={[-0.06, -0.16, 0]} scale={0.62}>
        <mesh position={[0, 0, -0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[1.09, 1.09, 0.08, 96]} /><meshStandardMaterial color="#14171c" roughness={0.4} metalness={0.3} /></mesh>
        <LameMince aspect={() => (aspect.current.grain ? aspect.current : ASPECTS.argile)} calcite={m.depart === 'calcaire'} polarise={m.polarise} />
        <mesh position={[0, -1.5, -0.1]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.07, 0.09, 1.0, 20]} /></mesh>
        <mesh position={[0, -2.0, -0.1]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.5, 0.55, 0.1, 36]} /></mesh>
      </group>
      <Ecriteau texte={`bloc de départ : ${DEPARTS[m.depart].toLowerCase()}`} sous={m.duree ? `${fr(m.duree, 0)} millions d’années` : 'temps : pas encore lancé'} l={1.5} h={0.34} position={[-0.95, 0.02, 1.25]} />
    </>
  );
}
function Manometre({ etat, ...props }) {
  const a = useRef();
  useAnime(() => { a.current.rotation.z = 2.2 - 4.4 * (etat.current.Pf / 700); });
  return <group {...props}><mesh rotation={[Math.PI / 2, 0, 0]} material={inox()}><cylinderGeometry args={[0.2, 0.2, 0.06, 40]} /></mesh><mesh position={[0, 0, 0.032]}><circleGeometry args={[0.175, 40]} /><meshBasicMaterial color="#fbfaf4" /></mesh>{Array.from({ length: 8 }, (_, i) => 2.2 - (4.4 * i) / 7).map((q) => <mesh key={q} position={[-Math.sin(q) * 0.145, Math.cos(q) * 0.145, 0.034]} rotation={[0, 0, q]}><planeGeometry args={[0.012, 0.04]} /><meshBasicMaterial color="#20262e" /></mesh>)}<group ref={a} position={[0, 0, 0.036]}><mesh position={[0, 0.055, 0]}><planeGeometry args={[0.014, 0.13]} /><meshBasicMaterial color="#d5121e" /></mesh></group></group>;
}

'use client';
// Pâte à pain : la même pâte dans cinq bains, de 5 à 60 °C, puis cinq pains coupés en deux. La hauteur des pâtes et la taille
// des trous de la mie viennent du volume calculé par le modèle.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { PATE_0 } from '@/lab-engine/models/fermentation/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { Eprouvette, inox, useToile } from '../paillasse/verres';
import { matBois } from '../commun/marche';
import { useGeste } from '../solutions/Verrerie';
import { Interactif, Particules } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { BAIN_COULEUR, prises } from './noms';

const [PAS, HT, R, VMAX] = [0.88, 1.5, 0.19, 120];
export const xBain = (i) => (i - 2) * PAS;

/** Pâte vue à travers le verre : trous de gaz de plus en plus grands. */
export function dessinerPate(g, L, H, k, graine) {
  g.fillStyle = '#f0e2c2'; g.fillRect(0, 0, L, H); const h = alea(graine);
  for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? 'rgba(255,250,235,.35)' : 'rgba(196,168,118,.22)'; g.beginPath(); g.arc(h() * L, h() * H, 2 + h() * 7, 0, 7); g.fill(); }
  const n = Math.round(30 + 150 * Math.min(1, k * 1.6));
  for (let i = 0; i < n; i++) { const [x, y, q] = [h() * L, h() * H, h()]; const r = (2.5 + 17 * k * q ** 2.2) * (L / 512); g.fillStyle = `rgba(150,116,66,${0.28 + 0.25 * k})`; g.beginPath(); g.ellipse(x, y, r * 1.25, r, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(214,186,132,.75)'; g.beginPath(); g.ellipse(x + r * 0.16, y + r * 0.2, r * 1.05, r * 0.78, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,252,240,.6)'; g.lineWidth = 1.6; g.stroke(); }
}
const DOME = (() => { const p = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI / 2; p.push(new THREE.Vector2(Math.max(0.0001, Math.cos(a)), Math.sin(a))); } return new THREE.LatheGeometry(p, 40); })();
function Pate({ v, T, i }) {
  const k = (v / PATE_0 - 1) / 1.7; const cle = Math.round(k * 14);
  const tex = useToile((g, l, h) => dessinerPate(g, l, h, cle / 14, 40 + i), `${cle}`, 512, 512);
  const corps = useRef(); const dome = useRef(); const x = useRef(v);
  useMemo(() => { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; }, [tex]);
  useAnime((t, dt) => { x.current += (v - x.current) * Math.min(1, dt * 5); const d = 0.05 + 0.06 * Math.max(0, x.current / PATE_0 - 1); const h = (x.current / VMAX) * HT - d * 0.6; corps.current.scale.y = h; corps.current.position.y = 0.085 + h / 2; dome.current.position.y = 0.085 + h; dome.current.scale.set(R - 0.014, d, R - 0.014); tex.repeat.set(2, h / 0.6); });
  return (
    <group rotation={[0, T * 0.1, 0]}>
      <mesh ref={corps} castShadow><cylinderGeometry args={[R - 0.014, R - 0.014, 1, 44, 1, true]} /><meshStandardMaterial map={tex} roughness={0.8} /></mesh>
      <mesh ref={dome} geometry={DOME} castShadow><meshStandardMaterial map={tex} color="#fff6e2" roughness={0.75} /></mesh>
    </group>
  );
}
/** Bain thermostaté en inox à cinq cuves ; chaque façade affiche sa température. */
function Cuve({ T, i }) {
  const tex = useToile((g, w, h) => { g.fillStyle = '#10151c'; g.fillRect(0, 0, w, h); g.fillStyle = BAIN_COULEUR[i]; g.fillRect(0, h * 0.88, w, h * 0.12); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${h * 0.66}px "DejaVu Sans Mono", Menlo, monospace`; g.fillText(`${T} °C`, w / 2, h * 0.46); }, `${T}`, 320, 130);
  return (
    <group position={[xBain(i), 0, 0]}>
      <mesh position={[0, 0.3, 0.45]} castShadow receiveShadow material={inox()}><boxGeometry args={[PAS - 0.04, 0.44, 0.05]} /></mesh>
      <mesh position={[0, 0.31, 0.478]}><planeGeometry args={[0.56, 0.225]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh position={[0, 0.44, 0]} renderOrder={2}><boxGeometry args={[PAS - 0.05, 0.02, 0.86]} /><meshPhysicalMaterial color="#8cc4dc" roughness={0.06} clearcoat={1} transparent opacity={0.62} depthWrite={false} /></mesh>
      {T >= 45 && <Particules nombre={T >= 60 ? 34 : 14} taille={0.09} couleur="#ffffff" opacite={0.16} graine={T} init={(j, p, h) => Object.assign(p, { x: (h() - 0.5) * 0.7, y: 0.46 + h() * 0.7, z: (h() - 0.5) * 0.5, vy: 0.12 + h() * 0.1 })} maj={(p, dt) => { p.y += p.vy * dt; return p.y < 1.25; }} />}
    </group>
  );
}
function Bains() {
  return (
    <group>
      <mesh position={[0, 0.05, 0]} material={inox()} receiveShadow><boxGeometry args={[PAS * 5 + 0.06, 0.06, 0.94]} /></mesh>
      <mesh position={[0, 0.3, -0.45]} material={inox()} receiveShadow><boxGeometry args={[PAS * 5 + 0.06, 0.44, 0.05]} /></mesh>
      {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => <mesh key={x} position={[x * PAS, 0.3, 0]} material={inox()} castShadow><boxGeometry args={[0.045, 0.46, 0.94]} /></mesh>)}
    </group>
  );
}

// ——— Pains coupés en deux
/** Coupe de mie : trous plus nombreux et plus grands quand la pâte a bien levé. */
export function dessinerMie(g, L, H, k, graine) {
  g.fillStyle = '#ecd6a4'; g.fillRect(0, 0, L, H); const h = alea(graine);
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(205,170,104,${0.12 + h() * 0.2})`; g.beginPath(); g.arc(h() * L, h() * H, 1 + h() * 4, 0, 7); g.fill(); }
  const n = Math.round(40 + 130 * k);
  for (let i = 0; i < n; i++) { const q = h(); const r = (2.2 + 24 * k * q ** 2.4) * (H / 256); const [x, y] = [h() * L, h() * H]; g.fillStyle = `rgba(168,122,58,${0.5 + 0.35 * k})`; g.beginPath(); g.ellipse(x, y, r * (1.1 + h() * 0.7), r, h() * 3, 0, 7); g.fill(); g.fillStyle = 'rgba(228,198,142,.8)'; g.beginPath(); g.ellipse(x, y + r * 0.35, r * 0.8, r * 0.5, 0, 0, 7); g.fill(); }
}
function geoPain(ht) {
  // Demi-pain : la face coupée regarde devant (z = 0), la croûte est bombée derrière.
  const g = new THREE.SphereGeometry(1, 64, 40, 0, Math.PI, 0, Math.PI); g.rotateY(Math.PI); const a = g.attributes.position; const c = []; const C = new THREE.Color(); const [A, B, D] = [new THREE.Color('#e0a552'), new THREE.Color('#a45c1e'), new THREE.Color('#f3e2ba')];
  for (let i = 0; i < a.count; i++) { let [x, y, z] = [a.getX(i), a.getY(i), a.getZ(i)]; const n = fbm3(x * 4, y * 4, z * 4, 4); const grigne = Math.max(0, 1 - Math.abs(((x * 2.4 + 10.5) % 1) - 0.5 + z * 0.35) / 0.1) * Math.max(0, y); y = y < 0 ? y * 0.42 : y; const q = 1 + 0.035 * n - 0.05 * grigne; a.setXYZ(i, x * 0.37 * q, (y * 0.78 + 0.33) * ht * q, z * 0.42 * q); C.copy(A).lerp(B, Math.min(1, Math.max(0, 0.45 + 0.9 * n + 0.35 * y))).lerp(D, grigne * 0.7); c.push(C.r, C.g, C.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
}
function geoFace(ht, e = 1) { const s = new THREE.Shape(); for (let i = 0; i <= 64; i++) { const a = (i / 64) * 2 * Math.PI; const y = Math.sin(a); const [X, Y] = [Math.cos(a) * (0.37 - (1 - e) * 0.37), ((y < 0 ? y * 0.42 : y) * 0.78 + 0.33) * ht + (1 - e) * (y < 0 ? 0.16 : -0.32) * Math.abs(y)]; if (i) s.lineTo(X, Y); else s.moveTo(X, Y); } const g = new THREE.ShapeGeometry(s, 4); const p = g.attributes.position; const uv = []; for (let i = 0; i < p.count; i++) uv.push((p.getX(i) + 0.37) / 0.74, p.getY(i) / (1.11 * ht)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return g; }
function Pain({ v, i, chaud }) {
  const k = (v / PATE_0 - 1) / 1.7; const ht = 0.17 + 0.32 * k; const cle = Math.round(k * 20);
  const [croute, bord, face] = useMemo(() => [geoPain(ht), geoFace(ht), geoFace(ht, 0.9)], [ht]);
  useEffect(() => () => { croute.dispose(); bord.dispose(); face.dispose(); }, [croute, bord, face]);
  const tex = useToile((g, l, h) => dessinerMie(g, l, h, cle / 20, 60 + i), `${cle}`, 512, 300);
  const mat = useRef(); const mie = useRef(); const u = useRef(chaud ? 0 : 1); const [pale, dore] = useMemo(() => [new THREE.Color('#fff4d8'), new THREE.Color('#ffffff')], []);
  useAnime((t, dt) => { u.current = Math.min(1, u.current + dt / 2.4); const q = u.current; mat.current.color.copy(pale).lerp(dore, q); mat.current.emissiveIntensity = 0.7 * Math.sin(Math.PI * q); mie.current.emissiveIntensity = 0.25 * Math.sin(Math.PI * q); });
  return (
    <group rotation={[-0.2, 0, 0]} position={[0, 0.02, 0]}>
      <mesh geometry={croute} castShadow receiveShadow><meshPhysicalMaterial ref={mat} vertexColors roughness={0.6} clearcoat={0.2} emissive="#ff6a1a" emissiveIntensity={0} /></mesh>
      <mesh geometry={bord} position={[0, 0, 0.002]}><meshStandardMaterial color="#b06a24" roughness={0.8} /></mesh>
      <mesh geometry={face} position={[0, 0, 0.007]}><meshStandardMaterial ref={mie} map={tex} roughness={0.9} emissive="#ff8a3a" emissiveIntensity={0} /></mesh>
    </group>
  );
}
export function PostePate({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { actif } = useGeste(m, 2.6);
  return (
    <group position={[0.2, 0, 0]}>
      <Interactif {...prise('bains-pate', { hauteurNom: 2.4 })} position={[0, 0, -0.62]}>
        <Bains />
        {r.pates.map(({ T, v }, i) => (
          <group key={T}>
            <Cuve T={T} i={i} />
            <group position={[xBain(i), 0.08, 0]}><Eprouvette vmax={VMAX} v={0} pas={5} chiffre={20} h={HT} rayon={R}><Pate v={v} T={T} i={i} /></Eprouvette></group>
            <Ecriteau texte={`${fr(v, 0)} mL`} l={0.52} h={0.2} fond={BAIN_COULEUR[i]} encre="#ffffff" position={[xBain(i), 0.09 + HT + 0.4, 0]} />
          </group>
        ))}
      </Interactif>
      <Interactif {...prise('planche-pains', { hauteurNom: 0.95 })} position={[0, 0, 0.72]}>
        <mesh position={[0, 0.04, 0]} material={matBois('fonce')} castShadow receiveShadow><boxGeometry args={[PAS * 5, 0.08, 0.74]} /></mesh>
        {r.pates.map(({ T, v }, i) => (m.cuit
          ? <group key={T} position={[xBain(i), 0.08, 0.12]}><Pain v={v} i={i} chaud={actif === 'cuire'} /></group>
          : <mesh key={T} position={[xBain(i), 0.083, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.3, 40]} /><meshStandardMaterial color="#efe4cc" roughness={1} transparent opacity={0.55} /></mesh>))}
        {m.cuit && <Particules nombre={40} taille={0.1} couleur="#ffffff" opacite={0.14} graine={5} init={(j, p, h) => Object.assign(p, { x: (h() - 0.5) * PAS * 4.8, y: 0.4 + h() * 0.5, z: (h() - 0.5) * 0.4, vy: 0.14 + h() * 0.1 })} maj={(p, dt) => { p.y += p.vy * dt; return p.y < 1.05; }} />}
      </Interactif>
    </group>
  );
}

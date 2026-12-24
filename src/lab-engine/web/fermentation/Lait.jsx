'use client';
// Du lait au yaourt : deux pots dans une étuve. Tant que le lait est liquide, sa surface reste horizontale quand on penche le
// pot ; quand il a caillé, elle suit le pot. pH-mètre, courbe de pH, ferments lactiques vus de près.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { FIN, PH_CAILLE, lait } from '@/lab-engine/models/fermentation/modele';
import { BoitierPH, Electrode, Tuyau } from '../acides/Verrerie';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { revolution } from '../svt3d/geometrie';
import { Bulle } from '../svt3d/loupe';
import { Lactobacille } from '../svt3d/microbes';
import { useVerre } from '../svt3d/verrerie';
import { prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const [R, H, N0] = [0.36, 0.86, 0.5];
const PENCHE = 0.62;
/** Lait dans un pot : cylindre dont le dessus s'incline (pente en unités de hauteur par unité de largeur). */
function geoLait() { const n = 56; const p = []; const q = []; for (let i = 0; i <= n; i++) { const a = (i / n) * 6.28318; p.push(Math.cos(a) * R, 0, Math.sin(a) * R, Math.cos(a) * R, 1, Math.sin(a) * R); if (i < n) { const k = i * 2; q.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const c = p.length / 3; p.push(0, 1, 0); for (let i = 0; i <= n; i++) { const a = (i / n) * 6.28318; p.push(Math.cos(a) * R, 1, Math.sin(a) * R); if (i < n) q.push(c, c + 2 + i, c + 1 + i); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(q); return g; }
function Pot({ nom, sous, pris, penche, x, fond, children }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.7 });
  const geo = useMemo(() => revolution([[0, 0], [R - 0.02, 0.0], [R + 0.03, 0.04], [R + 0.03, H * 0.82], [R - 0.02, H * 0.92], [R - 0.02, H], [R + 0.02, H + 0.02]], 56), []);
  const l = useMemo(geoLait, []); useEffect(() => () => { l.dispose(); geo.dispose(); }, [l, geo]);
  const pot = useRef(); const a = useRef(0); const solide = useRef(pris ? 1 : 0); const vague = useRef(0);
  useAnime((t, dt) => {
    const cible = penche ? PENCHE : 0; const avant = a.current; a.current += (cible - a.current) * Math.min(1, dt * 2.6); if (dt >= 1) a.current = cible; solide.current = pris ? 1 : 0;
    vague.current = vague.current * Math.exp(-dt * 1.8) + (a.current - avant) * 1.6;
    pot.current.rotation.z = -a.current; pot.current.position.x = x;
    const pente = solide.current ? 0.015 * Math.sin(t * 9) * Math.min(1, Math.abs(vague.current) * 3) : Math.tan(a.current) + 0.25 * vague.current * Math.sin(t * 8);
    const p = l.attributes.position; for (let i = 0; i < p.count; i++) if (i % 2 === 1 || i >= 114) { const X = p.getX(i); p.setY(i, Math.min(H * 0.98, Math.max(0.02, N0 + X * pente))); }
    p.needsUpdate = true; l.computeVertexNormals();
  });
  return (
    <group>
      {/* Le pot bascule autour de son bord droit. */}
      <group position={[R + 0.03, 0, 0]}><group ref={pot}><group position={[-R - 0.03, 0, 0]}>
        <mesh geometry={l} position={[0, 0.03, 0]} castShadow><meshPhysicalMaterial color={pris ? '#fbf1da' : '#fdfcf6'} roughness={pris ? 0.55 : 0.16} clearcoat={pris ? 0.25 : 0.9} side={THREE.DoubleSide} /></mesh>
        <mesh geometry={geo} material={verre} renderOrder={6} />
        <mesh position={[0, 0.42, 0]} renderOrder={7}><cylinderGeometry args={[R + 0.035, R + 0.035, 0.24, 40, 1, true, -0.42, 0.84]} /><EtiquettePot nom={nom} fond={fond} /></mesh>
        {children}
      </group></group></group>
      <Ecriteau texte={sous} l={0.98} h={0.22} position={[x, -0.02, 0.62]} />
    </group>
  );
}
function EtiquettePot({ nom, fond }) { const tex = useToile((g, w, h) => { g.fillStyle = fond; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.8}px ${POLICE}`; g.fillText(nom, w / 2, h * 0.56); }, nom, 256, 180); return <meshBasicMaterial map={tex} toneMapped={false} side={THREE.DoubleSide} />; }
/** Étuve ouverte : parois isolées, clayette, résistance rougeoyante, afficheur. */
function Etuve({ T }) {
  const tex = useToile((g, w, h) => { g.fillStyle = '#10151c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffb03a'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.font = `700 ${h * 0.72}px "DejaVu Sans Mono", Menlo, monospace`; g.fillText(`${T} °C`, w / 2, h * 0.55); }, `${T}`, 420, 130);
  const [l, h, p] = [2.72, 1.72, 1.15]; const k = Math.min(1, Math.max(0, (T - 20) / 40));
  const paroi = <meshPhysicalMaterial color="#e9edf1" roughness={0.35} clearcoat={0.4} />; const dedans = <meshStandardMaterial color="#f4ead9" roughness={0.5} />;
  return (
    <group>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow><boxGeometry args={[l, 0.12, p]} />{paroi}</mesh>
      <mesh position={[0, h + 0.13, 0]} castShadow><boxGeometry args={[l, 0.3, p]} />{paroi}</mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * (l / 2 - 0.05), h / 2 + 0.06, 0]} castShadow><boxGeometry args={[0.1, h, p]} />{paroi}</mesh>)}
      <mesh position={[0, h / 2 + 0.06, -p / 2 + 0.04]} receiveShadow><boxGeometry args={[l - 0.1, h, 0.06]} />{dedans}</mesh>
      <mesh position={[0, 0.125, 0.02]} receiveShadow><boxGeometry args={[l - 0.2, 0.012, p - 0.1]} />{dedans}</mesh>
      <mesh position={[0, h - 0.06, -p / 2 + 0.14]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.022, l - 0.6, 6, 14]} /><meshStandardMaterial color="#6a3324" emissive="#ff5a1a" emissiveIntensity={1.8 * k} /></mesh>
      <pointLight position={[0, h - 0.3, 0.1]} color="#ffc98a" intensity={0.5 + 1.6 * k} distance={2.4} decay={1.6} />
      <mesh position={[0.72, h + 0.13, p / 2 + 0.003]}><planeGeometry args={[0.72, 0.22]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh position={[0.16, h + 0.13, p / 2 + 0.03]} rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.07, 0.08, 0.06, 28]} /></mesh>
    </group>
  );
}
/** Courbe du pH des deux pots. */
export function dessinerPH(g, W, Ht, m) {
  const [x0, x1, y0, y1] = [W * 0.12, W * 0.96, Ht * 0.2, Ht * 0.82]; const X = (h) => x0 + (h / FIN.lait) * (x1 - x0); const Y = (q) => y1 - ((q - 4) / 3) * (y1 - y0);
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, Ht); g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `800 ${Ht * 0.08}px ${POLICE}`; g.textAlign = 'left'; g.fillText('Acidité du lait (pH)', W * 0.03, Ht * 0.085);
  g.font = `600 ${Ht * 0.058}px ${POLICE}`; g.lineWidth = 2;
  for (const q of [4, 5, 6, 7]) { g.strokeStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(x0, Y(q)); g.lineTo(x1, Y(q)); g.stroke(); g.fillStyle = '#cfe0f5'; g.textAlign = 'right'; g.fillText(`${q}`, x0 - W * 0.015, Y(q)); }
  for (let h = 0; h <= 8; h += 2) { g.strokeStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(X(h), y0); g.lineTo(X(h), y1); g.stroke(); g.fillStyle = '#cfe0f5'; g.textAlign = 'center'; g.fillText(`${h}`, X(h), y1 + Ht * 0.05); } g.fillText('heures', (x0 + x1) / 2, Ht * 0.95);
  g.strokeStyle = '#ffcf3a'; g.lineWidth = 3; g.setLineDash([12, 8]); g.beginPath(); g.moveTo(x0, Y(PH_CAILLE)); g.lineTo(x1, Y(PH_CAILLE)); g.stroke(); g.setLineDash([]); g.fillStyle = '#ffcf3a'; g.textAlign = 'left'; g.fillText('4,6 : le lait caille', x0 + W * 0.02, Y(PH_CAILLE) + Ht * 0.045);
  for (const [seme, c, nom] of [[false, '#7fb8ff', 'B'], [m.seme, '#ff8a5c', 'A']]) { g.strokeStyle = c; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); for (let h = 0; h <= m.tl + 1e-6; h += 0.05) g.lineTo(X(h), Y(lait(m.Tl, h, seme).pH) + (nom === 'B' && !m.seme ? -5 : 0)); g.stroke(); const y = Y(lait(m.Tl, m.tl, seme).pH); g.fillStyle = c; g.beginPath(); g.arc(X(m.tl), y, 9, 0, 7); g.fill(); g.font = `800 ${Ht * 0.07}px ${POLICE}`; g.textAlign = m.tl > 7 ? 'right' : 'left'; g.fillText(`pot ${nom}`, X(m.tl) + (m.tl > 7 ? -16 : 16), y + (nom === 'B' ? -Ht * 0.05 : Ht * 0.05)); }
}
/** Cuillère de yaourt qui ensemence le pot A. */
function Cuillere({ g }) {
  const ref = useRef(); const goutte = useRef();
  useAnime(() => { const on = g.current.nom === 'semer' && g.current.u < 1; ref.current.visible = on; if (!on) return; const u = g.current.u; const k = plateau(u, 0.35, 0.7); ref.current.position.set(-0.4 - 0.1 * (1 - k), 1.15 + 0.5 * (1 - k), 0.25); ref.current.rotation.z = u > 0.45 ? -Math.min(1, (u - 0.45) / 0.15) * 0.9 * k : 0; const t = Math.min(1, Math.max(0, (u - 0.52) / 0.16)); goutte.current.visible = u < 0.7; goutte.current.position.y = 0.05 - t * t * 0.75; });
  return <group ref={ref} visible={false}><mesh scale={[0.13, 0.05, 0.1]} material={inox()} castShadow><sphereGeometry args={[1, 26, 14, 0, 6.3, Math.PI / 2, Math.PI / 2]} /></mesh><mesh position={[-0.45, 0.03, 0]} rotation={[0, 0, Math.PI / 2 - 0.05]} material={inox()} castShadow><cylinderGeometry args={[0.018, 0.026, 0.7, 14]} /></mesh><mesh ref={goutte} position={[0, 0.05, 0]} scale={[0.1, 0.06, 0.08]}><sphereGeometry args={[1, 22, 16]} /><meshPhysicalMaterial color="#fbf1da" roughness={0.4} clearcoat={0.5} /></mesh></group>;
}
export function PosteLait({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.6);
  const sonde = !m.penche;
  return (
    <>
      <group position={[-0.7, 0, -0.35]}>
        <Interactif {...prise('pots-lait', { hauteurNom: 2.45 })}>
          <Etuve T={m.Tl} />
          <group position={[0, 0.13, 0.08]}>
            <Pot nom="A" sous={m.seme ? 'lait + ferments' : 'lait'} x={-0.62} fond="#d2622f" pris={r.potA.pris} penche={m.penche}>{sonde && <Electrode position={[0.1, 0.16, -0.06]} />}</Pot>
            <Pot nom="B" sous="lait seul (témoin)" x={0.6} fond="#2f6fd0" pris={false} penche={m.penche}>{sonde && <Electrode position={[0.1, 0.16, -0.06]} />}</Pot>
            <Cuillere g={g} />
          </group>
        </Interactif>
      </group>
      <Interactif {...prise('sonde-lait', { hauteurNom: 2.75 })}>
        {[[-1.32, r.potA.pH, 'A'], [-0.1, r.potB.pH, 'B']].map(([x, pH, n]) => <group key={n} position={[x, 0, 1.36]}><BoitierPH texte={sonde ? fr(pH, 1) : '— —'} l={0.72} scale={0.82} /></group>)}
        {sonde && [[-1.22, -1.32], [0, -0.1]].map(([a, b]) => <Tuyau key={a} points={[[a, 1.22, -0.33], [a + 0.05, 1.42, 0], [a + 0.4, 1.0, 0.45], [b + 0.42, 0.35, 1.0], [b + 0.2, 0.22, 1.26]]} r={0.012} />)}
        <group position={[1.74, 0, -0.55]} rotation={[0, -0.14, 0]}><Moniteur l={1.6} h={1.12} pied={1.32} cle={`${m.tl.toFixed(2)}|${m.Tl}|${m.seme}`} dessiner={(c, l, h) => dessinerPH(c, l, h, m)} /></group>
      </Interactif>
      <Interactif nom="Ferments lactiques, grossis 5 000 fois" halo={false} hauteurNom={1.4} onSelect={() => actions.voir('pots-lait')} position={[1.5, 0.72, 0.25]} rotation={[-0.1, -0.14, 0]}>
        <Bulle rayon={0.46} fond="#3b4a7a">{m.seme ? <group scale={0.7}><Lactobacille /></group> : null}</Bulle>
      </Interactif>
    </>
  );
}

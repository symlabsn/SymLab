'use client';
// Pièces communes aux animaux que l'on étudie de l'intérieur : légendes reliées par un trait et
// voile sombre derrière les corps transparents (anatomie 6e, respiration 5e).
import { useEffect, useMemo, useRef } from 'react';
import { addAfterEffect, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';

/**
 * Voile sombre et doux derrière l'animal, comme l'écran d'une salle de radiographie : les os clairs
 * et les tissus transparents se lisent mal devant le sable. Il est toujours du côté opposé à l'œil.
 */
export function VoileSombre({ force, position = [0, 1.15, 0], rayon = 2.9, aplati = 1 }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        uniforms: { uF: { value: 0 } },
        vertexShader: 'varying vec3 vN; varying vec3 vP; void main() { vN = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * p; }',
        fragmentShader: 'varying vec3 vN; varying vec3 vP; uniform float uF; void main() { float c = abs(dot(normalize(vN), normalize(vP))); gl_FragColor = vec4(0.012, 0.03, 0.075, uF * smoothstep(0.0, 0.62, c)); }',
      }),
    [],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    const u = mat.uniforms.uF;
    u.value += (force - u.value) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 4) : 1);
  });
  return (
    <mesh material={mat} position={position} scale={[1, aplati, 1]} renderOrder={1}>
      <sphereGeometry args={[rayon, 48, 32]} />
    </mesh>
  );
}

/** Place les légendes (HTML) en deux colonnes et trace les traits vers les parties. */
export function Suiveur({ calque, ancre, ids, gauche, selection, carte: panneau = '.an-carte', seule = true }) {
  const { camera, size, clock } = useThree();
  const p = useMemo(() => new THREE.Vector3(), []);
  const lisse = useRef(new Map());
  // Quand l'animal bouge, les étiquettes gardent leur ordre un moment pour ne pas sautiller.
  const ordre = useRef({ t: -1, cle: '', rang: new Map() });
  const placer = useRef(null);
  placer.current = () => {
    const el = calque.current;
    if (!el) return;
    const o = ordre.current;
    const t = clock.elapsedTime;
    const suivre = 1 - Math.exp(-Math.min(0.5, Math.max(0, t - (o.tp ?? 0))) * 14);
    o.tp = t;
    const pts = [];
    const etroit = size.width < 560;
    for (const id of ids) {
      // Sur téléphone, une carte ouverte prend la place : seule la partie choisie garde son nom.
      if (seule && etroit && o.carte && id !== selection) continue;
      const ok = ancre(id, camera.position, p);
      if (!ok) continue;
      p.project(camera);
      pts.push({ id, x: ((p.x + 1) / 2) * size.width, y: ((1 - p.y) / 2) * size.height });
    }
    const [xg, xd] = etroit ? [8, size.width - 8] : [gauche, size.width - 66];
    // Sur téléphone les commandes occupent le haut à droite ; une carte ouverte occupe le bas.
    const hauts = etroit ? [64, 206] : [104, 104];
    const carte = o.carte;
    const bas = etroit ? [size.height - 24, size.height - 24] : [size.height - 118, size.height - 60];
    if (carte) for (const k of [0, 1]) if (etroit || k) bas[k] = Math.min(bas[k], carte - 18);
    const cleOrdre = pts.map((q) => q.id).join();
    if (t - (o.tc ?? -1) > 0.2) {
      o.tc = t;
      const c = el.closest('.lb-vue')?.querySelector(panneau);
      o.carte = c?.offsetHeight ? c.getBoundingClientRect().top - el.getBoundingClientRect().top : 0;
    }
    if (o.cle !== cleOrdre || t - o.t > 1.6) {
      o.t = t;
      o.cle = cleOrdre;
      pts.sort((a, b) => a.x - b.x);
      const m = Math.ceil(pts.length / 2);
      o.rang.clear();
      for (const col of [pts.slice(0, m), pts.slice(m)]) col.sort((a, b) => a.y - b.y).forEach((q) => o.rang.set(q.id, o.rang.size));
    }
    pts.sort((a, b) => o.rang.get(a.id) - o.rang.get(b.id));
    const moitie = Math.ceil(pts.length / 2);
    const colonnes = [pts.slice(0, moitie), pts.slice(moitie)];
    const vus = new Set();
    colonnes.forEach((col, k) => {
      const pas = Math.min(etroit ? 30 : 38, (bas[k] - hauts[k]) / Math.max(1, col.length));
      // Chaque étiquette reste à la hauteur de sa partie quand la place le permet.
      let y = hauts[k];
      const ys = col.map((q, i) => {
        const reste = (col.length - 1 - i) * pas;
        y = Math.min(bas[k] - reste, Math.max(y, q.y));
        const r = y;
        y += pas;
        return r;
      });
      for (let i = col.length - 2; i >= 0; i--) ys[i] = Math.min(ys[i], ys[i + 1] - pas);
      col.forEach((q, i) => {
        const b = el.querySelector(`[data-legende="${q.id}"]`);
        const l = el.querySelector(`[data-trait="${q.id}"]`);
        const r = el.querySelector(`[data-rond="${q.id}"]`);
        if (!b || !l || !r) return;
        vus.add(q.id);
        const cle = `${q.id}${k}`;
        const y1 = (lisse.current.get(cle) ?? ys[i]) * (1 - suivre) + ys[i] * suivre;
        lisse.current.set(cle, y1);
        const x1 = k ? xd : xg;
        b.style.transform = `translate(${x1}px, ${y1}px) translate(${k ? '-100%' : '0'}, -50%)`;
        b.style.visibility = 'visible';
        const lx = k ? x1 - b.offsetWidth - 2 : x1 + b.offsetWidth + 2;
        l.setAttribute('points', `${lx},${y1} ${lx + (k ? -12 : 12)},${y1} ${q.x},${q.y}`);
        r.setAttribute('cx', q.x);
        r.setAttribute('cy', q.y);
        l.style.visibility = r.style.visibility = 'visible';
      });
    });
    for (const n of el.querySelectorAll('[data-suivi]')) if (!vus.has(n.dataset.suivi)) n.style.visibility = 'hidden';
  };
  // Après le rendu : les os sont alors à leur place définitive, même en plein saut.
  useEffect(() => addAfterEffect(() => placer.current?.()), []);
  return null;
}

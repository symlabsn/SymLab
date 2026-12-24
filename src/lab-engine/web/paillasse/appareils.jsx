'use client';
// Appareils à écran et petits objets des ateliers de physique-chimie (4e). 1 unité = 10 cm.
import { useMemo } from 'react';
import * as THREE from 'three';
import { alea } from '../svt3d/bruit';
import { useVerre } from '../svt3d/verrerie';
import { revolution } from '../svt3d/geometrie';
import { plastiqueNoir, useToile } from './verres';

const POLICE = 'system-ui, sans-serif';
const nb = (n) => `${n < 0 ? '−' : ''}${String(Math.round(Math.abs(n) * 1000) / 1000).replace('.', ',')}`;

/** Dessine un graphe sur une toile. axes = {min, max, pas} ; series = [{points: [[x, y]], couleur, ronds, l}]. */
export function dessinerGraphe(g, l, h, { axeX, axeY, titreX, titreY, series = [], reperes = [], fond = '#0d1b2e' }) {
  const clair = fond !== '#0d1b2e';
  const encre = clair ? '#12233f' : '#dbe8fb';
  g.fillStyle = fond;
  g.fillRect(0, 0, l, h);
  const [gx, bas, haut, dr] = [l * 0.115, h * 0.13, h * 0.11, l * 0.03];
  const X = (x) => gx + ((x - axeX.min) / (axeX.max - axeX.min)) * (l - gx - dr);
  const Y = (y) => h - bas - ((y - axeY.min) / (axeY.max - axeY.min)) * (h - bas - haut);
  const f = Math.round(h * 0.052);
  g.font = `600 ${f}px ${POLICE}`;
  g.lineWidth = 1.5;
  g.textBaseline = 'middle';
  for (let i = 0; i <= Math.round((axeX.max - axeX.min) / axeX.pas); i++) {
    const x = axeX.min + i * axeX.pas;
    g.strokeStyle = clair ? '#cddbeb' : '#27405f';
    g.beginPath();
    g.moveTo(X(x), Y(axeY.min));
    g.lineTo(X(x), Y(axeY.max));
    g.stroke();
    g.fillStyle = encre;
    g.textAlign = 'center';
    g.fillText(nb(x), X(x), h - bas + f * 0.85);
  }
  for (let i = 0; i <= Math.round((axeY.max - axeY.min) / axeY.pas); i++) {
    const y = axeY.min + i * axeY.pas;
    g.strokeStyle = clair ? '#cddbeb' : '#27405f';
    g.beginPath();
    g.moveTo(X(axeX.min), Y(y));
    g.lineTo(X(axeX.max), Y(y));
    g.stroke();
    g.fillStyle = encre;
    g.textAlign = 'right';
    g.fillText(axeY.dire ? axeY.dire(y) : nb(y), gx - f * 0.4, Y(y));
  }
  g.strokeStyle = encre;
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(X(axeX.min), Y(axeY.max));
  g.lineTo(X(axeX.min), Y(axeY.min));
  g.lineTo(X(axeX.max), Y(axeY.min));
  g.stroke();
  g.font = `700 ${Math.round(f * 1.1)}px ${POLICE}`;
  g.fillStyle = clair ? '#1553c1' : '#8fc2ff';
  g.textAlign = 'left';
  g.fillText(titreY, gx * 0.12, haut * 0.45);
  g.textAlign = 'right';
  g.fillText(titreX, l - dr, h - bas * 0.24);
  for (const r of reperes) {
    g.setLineDash([12, 9]);
    g.strokeStyle = r.couleur ?? '#f5b942';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(X(axeX.min), Y(r.y));
    g.lineTo(X(axeX.max), Y(r.y));
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = r.couleur ?? '#f5b942';
    g.textAlign = 'right';
    g.fillText(r.texte, l - dr - 6, Y(r.y) - f * 0.8);
  }
  for (const s of series) {
    if (!s.points.length) continue;
    g.strokeStyle = g.fillStyle = s.couleur;
    if (s.l !== 0) {
      g.lineWidth = s.l ?? 6;
      g.lineJoin = 'round';
      g.beginPath();
      s.points.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))));
      g.stroke();
    }
    if (s.ronds)
      s.points.forEach(([x, y]) => {
        g.beginPath();
        g.arc(X(x), Y(y), s.ronds, 0, Math.PI * 2);
        g.fill();
      });
  }
}

/** Écran sur pied : `dessiner(g, l, h)` est rappelée quand `cle` change. */
export function Moniteur({ dessiner, cle, l = 3, h = 2, pied = 0.35, incline = -0.08, ...props }) {
  const tex = useToile(dessiner, cle, 900, Math.round((900 * h) / l));
  return (
    <group {...props}>
      <mesh position={[0, 0.03, 0]} material={plastiqueNoir()} castShadow receiveShadow>
        <cylinderGeometry args={[l * 0.2, l * 0.22, 0.06, 36]} />
      </mesh>
      <mesh position={[0, pied / 2 + 0.05, -0.06]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[0.3, pied + 0.2, 0.08]} />
      </mesh>
      <group position={[0, pied + h / 2, 0]} rotation={[incline, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[l + 0.16, h + 0.16, 0.09]} />
          <meshStandardMaterial color="#1b1f25" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.047]}>
          <planeGeometry args={[l, h]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/** Glaçon : cube aux arêtes adoucies, blanchi au cœur. */
let geoGlacon;
let matGlace;
export function materiauGlace() {
  return (matGlace ??= new THREE.MeshPhysicalMaterial({ color: '#dff1fb', roughness: 0.16, clearcoat: 1, transparent: true, opacity: 0.72, envMapIntensity: 1.6 }));
}
export function geoCube() {
  if (geoGlacon) return geoGlacon;
  const g = new THREE.BoxGeometry(1, 1, 1, 6, 6, 6);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  const r = alea(7);
  for (let i = 0; i < p.count; i++) {
    v.set(p.getX(i), p.getY(i), p.getZ(i));
    const n = v.clone().normalize().multiplyScalar(0.62);
    v.lerp(n, 0.34);
    v.multiplyScalar(1 + (r() - 0.5) * 0.035);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return (geoGlacon = g);
}

/** Verre de montre (coupelle bombée). */
export function VerreMontre({ r = 0.5, children, ...props }) {
  const verre = useVerre({ opacite: 0.16, bord: 0.65 });
  const geo = useMemo(() => revolution(Array.from({ length: 12 }, (_, i) => [(r * i) / 11, r * 0.32 * (i / 11) ** 2]), 44), [r]);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      {children}
    </group>
  );
}

/** Écriteau de table : une ou deux lignes. */
export function Ecriteau({ texte, sous = '', l = 1.1, h = 0.4, fond = '#fdfbf4', encre = '#10233f', ...props }) {
  const tex = useToile(
    (g, L, H) => {
      g.fillStyle = fond;
      g.fillRect(0, 0, L, H);
      g.fillStyle = encre;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${H * (sous ? 0.4 : 0.5)}px ${POLICE}`;
      g.fillText(texte, L / 2, H * (sous ? 0.34 : 0.53), L * 0.92);
      g.font = `600 ${H * 0.28}px ${POLICE}`;
      g.fillText(sous, L / 2, H * 0.74, L * 0.92);
    },
    `${texte}|${sous}|${fond}|${encre}`,
    512,
    Math.round((512 * h) / l),
  );
  return (
    <group {...props}>
      <mesh position={[0, h / 2, 0]} rotation={[-0.28, 0, 0]} castShadow>
        <boxGeometry args={[l, h, 0.025]} />
        <meshStandardMaterial color={fond} roughness={0.7} />
      </mesh>
      <mesh position={[0, h / 2 + 0.004, 0.0135]} rotation={[-0.28, 0, 0]}>
        <planeGeometry args={[l * 0.97, h * 0.93]} />
        <meshStandardMaterial map={tex} roughness={0.7} />
      </mesh>
    </group>
  );
}

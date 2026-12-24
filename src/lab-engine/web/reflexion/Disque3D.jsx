'use client';
// Disque optique gradué : miroir plan ou demi-cylindre transparent au centre, lanterne qui tourne autour.
import { useMemo } from 'react';
import * as THREE from 'three';
import { blocDe } from '@/lab-engine/models/reflexion/modele';
import { Interactif } from '../svt3d/Ambiance';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useVerre } from '../svt3d/verrerie';
import { BoiteLumiere, Rayon } from '../optique/Rail';

export const C = [0.1, 2.05, 0];
const R = 1.72;
const RB = 0.92;
const ZR = 0.15;
const COUL = { eau: '#7cc8ee', plexiglas: '#d6eef0', verre: '#b9e2cf', mystere: '#c99be8' };
function graduations(g, l) {
  const c = l / 2;
  g.fillStyle = '#f7f3e4';
  g.beginPath();
  g.arc(c, c, c, 0, 7);
  g.fill();
  g.translate(c, c);
  for (let a = 0; a < 360; a++) {
    const lon = a % 10 === 0 ? 0.1 : a % 5 === 0 ? 0.07 : 0.042;
    g.save();
    g.rotate((a * Math.PI) / 180);
    g.fillStyle = a % 90 === 0 ? '#c8281e' : '#1a2740';
    g.fillRect(a % 10 ? -1 : -1.8, -c * 0.985, a % 10 ? 2 : 3.6, c * lon);
    if (a % 10 === 0) {
      const v = a <= 90 ? a : a <= 180 ? 180 - a : a <= 270 ? a - 180 : 360 - a;
      g.font = `800 ${c * 0.075}px system-ui`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.translate(0, -c * 0.835);
      g.rotate((-a * Math.PI) / 180);
      g.fillText(String(v), 0, 0);
    }
    g.restore();
  }
  g.strokeStyle = '#1a2740';
  g.lineWidth = 3;
  g.setLineDash([16, 12]);
  g.beginPath();
  g.moveTo(0, -c * 0.76);
  g.lineTo(0, c * 0.76);
  g.stroke();
  g.setLineDash([]);
  g.beginPath();
  g.moveTo(-c * 0.76, 0);
  g.lineTo(c * 0.76, 0);
  g.stroke();
  g.fillStyle = '#5b6b86';
  g.font = `700 ${c * 0.06}px system-ui`;
  g.textAlign = 'left';
  g.fillText('normale', c * 0.03, -c * 0.7);
  g.setTransform(1, 0, 0, 1, 0, 0);
}
/** Secteurs colorés et valeurs des angles, tous comptés depuis la normale. */
function secteurs(g, l, h, { i, r, miroir, total }) {
  const c = l / 2;
  g.translate(c, c);
  const arc = (a0, a1, ray, coul, txt) => {
    if (Math.abs(a1 - a0) < 0.5) return;
    const f = (a) => ((a - 90) * Math.PI) / 180;
    g.fillStyle = `${coul}55`;
    g.strokeStyle = coul;
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(0, 0);
    g.arc(0, 0, ray, f(Math.min(a0, a1)), f(Math.max(a0, a1)));
    g.closePath();
    g.fill();
    g.beginPath();
    g.arc(0, 0, ray, f(Math.min(a0, a1)), f(Math.max(a0, a1)));
    g.stroke();
    const m = f((a0 + a1) / 2);
    const d = ray + c * 0.13;
    g.font = `900 ${c * 0.105}px system-ui`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 9;
    g.strokeStyle = '#f7f3e4';
    g.strokeText(txt, Math.cos(m) * d, Math.sin(m) * d);
    g.fillStyle = coul;
    g.fillText(txt, Math.cos(m) * d, Math.sin(m) * d);
  };
  arc(-i, 0, c * 0.36, '#1553c1', `${i}°`);
  if (miroir || total) arc(0, i, c * 0.36, '#c2410c', `${i}°`);
  if (!miroir && r !== null) arc(180 - r, 180, c * 0.36, '#15803d', `${Math.round(r)}°`);
  g.setTransform(1, 0, 0, 1, 0, 0);
}
function demiCylindre() {
  const s = new THREE.Shape();
  s.moveTo(-RB, 0);
  s.absarc(0, 0, RB, Math.PI, 0, false);
  s.lineTo(-RB, 0);
  return new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 64 });
}
function Bloc({ id, sens }) {
  const geo = useMemo(() => demiCylindre(), []);
  const verre = useVerre({ opacite: 0.1, bord: 0.55 });
  return (
    <group position={[0, 0, 0.03]} rotation={[0, 0, sens === 'entre' ? 0 : Math.PI]}>
      <mesh geometry={geo} renderOrder={3}>
        <meshPhysicalMaterial color={COUL[id]} transparent opacity={id === 'mystere' ? 0.5 : 0.34} roughness={0.05} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      {id === 'eau' && <mesh geometry={geo} material={verre} scale={[1.03, 1.03, 1.06]} renderOrder={4} />}
    </group>
  );
}
const pt = (a, d) => [C[0] + Math.sin((a * Math.PI) / 180) * d, C[1] + Math.cos((a * Math.PI) / 180) * d, ZR];
const O = [C[0], C[1], ZR];
export function Disque3D({ m, r, actions, sel }) {
  const miroir = m.poste === 'miroir';
  const face = useToile(graduations, 'disque-gradue', 1400, 1400);
  const total = !miroir && r.refrac === null;
  const angles = useToile((g, l, h) => secteurs(g, l, h, { i: m.i, r: r.refrac, miroir, total }), `${m.i}|${r.refrac}|${miroir}`, 900, 900);
  const p = pt(-m.i, R + 0.22);
  const reflet = miroir ? 1 : r.reflet;
  return (
    <>
      <Interactif nom="Disque gradué en degrés" position={C} rayon={R} halo={false} hauteurNom={R + 0.3} actif={sel === 'disque-gradue'} onSelect={() => actions.voir('disque-gradue')}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.03]} castShadow receiveShadow>
          <cylinderGeometry args={[R + 0.05, R + 0.05, 0.06, 96]} />
          <meshStandardMaterial color="#39424f" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.003]}>
          <circleGeometry args={[R, 96]} />
          <meshStandardMaterial map={face} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.008]}>
          <circleGeometry args={[R, 64]} />
          <meshBasicMaterial map={angles} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </Interactif>
      <mesh position={[C[0], 1, -0.22]} material={inox()} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 2, 20]} />
      </mesh>
      <mesh position={[C[0], 0.06, -0.15]} material={plastiqueNoir()} castShadow receiveShadow>
        <cylinderGeometry args={[0.85, 0.92, 0.12, 48]} />
      </mesh>
      {miroir ? (
        <Interactif nom="Miroir plan" position={[C[0], C[1], 0.16]} rayon={0.5} halo={false} hauteurNom={-0.45} actif={sel === 'miroir-plan'} onSelect={() => actions.voir('miroir-plan')}>
          <mesh position={[0, -0.05, 0]} castShadow>
            <boxGeometry args={[1.5, 0.08, 0.3]} />
            <meshStandardMaterial color="#6b7280" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.004, 0]}>
            <boxGeometry args={[1.5, 0.014, 0.3]} />
            <meshStandardMaterial color="#eef4f8" metalness={1} roughness={0.06} />
          </mesh>
        </Interactif>
      ) : (
        <Interactif nom={`Demi-cylindre : ${blocDe(m.bloc).nom}`} position={C} rayon={0.6} halo={false} hauteurNom={m.sens === 'entre' ? -1.2 : 1.2} actif={sel === 'demi-cylindres'} onSelect={() => actions.bloc()}>
          <Bloc id={m.bloc} sens={m.sens} />
        </Interactif>
      )}
      <Interactif nom={`Lanterne, incidence ${m.i}°`} position={[p[0], p[1], ZR]} rotation={[0, 0, Math.atan2(C[1] - p[1], C[0] - p[0])]} rayon={0.4} halo={false} hauteurNom={0.45} actif={sel === 'lanterne-fente'} onSelect={() => actions.toucherLanterne()}>
        <group scale={0.52}>
          <BoiteLumiere s={0} />
        </group>
      </Interactif>
      <Rayon de={pt(-m.i, R + 0.2)} vers={O} couleur="#ff3b2f" r={0.017} taille={0.7} pas={0.55} />
      {reflet > 0.012 && <Rayon key={miroir || total ? 'fort' : 'faible'} de={O} vers={pt(m.i, R * 0.98)} couleur="#ff3b2f" r={0.017 * Math.max(0.35, Math.sqrt(reflet))} taille={0.7 * Math.max(0.4, Math.sqrt(reflet))} pas={0.55} opacite={Math.max(0.28, Math.min(1, reflet * 1.6))} />}
      {!miroir && r.refrac !== null && <Rayon de={O} vers={pt(180 - r.refrac, R * 0.98)} couleur="#ff3b2f" r={0.017 * Math.sqrt(1 - reflet)} taille={0.7} pas={0.55} opacite={Math.max(0.35, 1 - reflet)} />}
    </>
  );
}

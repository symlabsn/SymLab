'use client';
// Droites des milieux : marigot infranchissable, charpente d'une maison en chantier, voile
// d'ombrage en quatre morceaux et champ à quatre côtés. Tout est à l'échelle, en mètres.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { dist, milieu } from '@/lab-engine/models/commun/plan';
import { Mare } from '../commun/eau';
import { Glisser, planVertical } from '../commun/Glisser';
import { Terrain } from '../commun/Terrain';
import { Poutre } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem, Nenuphars } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BottesMil } from '../svt3d/savane';
import { bois, enduit, repeter, tole } from '../svt3d/textures';
import { Maison, Puits } from '../svt3d/village';
import { figure } from './figure';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const chevron = (t = 'clair') => mat(`b-${t}`, () => new THREE.MeshStandardMaterial({ ...repeter(bois(t), 0.4, 2), roughness: 0.75 }));
const mur = () => mat('mur', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#cdc6b8'), 1.4, 1.2), roughness: 0.95 }));
const toit = () => mat('toit', () => new THREE.MeshStandardMaterial({ ...repeter(tole(), 2, 2), metalness: 0.35, roughness: 0.55, side: THREE.DoubleSide }));
const lointain = (r) => [(r() - 0.5) * 26, -6.4 - r() * 9];
const NENUPHARS = [
  [0, 0, 0.26, 0],
  [0.42, 0.16, 0.2, 1.4],
  [-0.36, 0.22, 0.22, 2.6],
  [0.1, -0.36, 0.18, 4],
];

function Marigot({ B, C }) {
  const c = milieu(B, C);
  const l = dist(B, C);
  const t = Math.atan2(C.y - B.y, C.x - B.x);
  // Roseaux au bord de l'eau, de l'autre côté du marigot, pour ne rien cacher.
  const zone = useMemo(
    () => (r) => {
      const a = Math.PI * (0.06 + r() * 0.88);
      const k = 1.02 + r() * 0.16;
      const [x, y] = [Math.cos(a) * l * 0.46 * k, Math.sin(a) * 1.55 * k];
      return [c.x + x * Math.cos(t) - y * Math.sin(t), -(c.y + x * Math.sin(t) + y * Math.cos(t))];
    },
    [c.x, c.y, l, t],
  );
  return (
    <>
      <group position={[c.x, 0, -c.y]} rotation={[0, t, 0]}>
        <Mare rx={l * 0.44} rz={1.4} graine={2} />
        <Nenuphars feuilles={NENUPHARS} fleur={[0.12, 0.06]} position={[-1.3, 0.03, -0.35]} />
        <Nenuphars feuilles={NENUPHARS} fleur={[0.12, 0.06]} position={[1.5, 0.03, 0.2]} rotation={[0, 2, 0]} />
      </group>
      <Herbes zone={zone} nombre={520} hauteur={[0.45, 1.05]} teintes="verte" largeur={0.03} />
      <Neem position={[-6.8, 0, -5.6]} graine={3} />
      <Habitant qui="homme" allure={3} pose="montrer" position={[C.x + 1.1, 0, -C.y - 0.3]} rotation={[0, Math.PI, 0]} />
      <Habitant qui="enfant" allure={2} position={[B.x - 1, 0, -B.y + 0.2]} rotation={[0, -0.4, 0]} />
    </>
  );
}

/** Maison en chantier : deux murs, la ferme ABC devant, deux autres derrière et un toit commencé. */
export function Chantier({ pts: { A, B, C } }) {
  const I = milieu(A, B);
  const v = (p, z = 0) => [p.x, p.y, z];
  const pan = (P, Q) => {
    const l = dist(P, Q) + 0.35;
    const t = Math.atan2(Q.y - P.y, Q.x - P.x);
    return (
      <mesh position={[(P.x + Q.x) / 2 - Math.sin(t) * 0.17, (P.y + Q.y) / 2 + Math.cos(t) * 0.17, -3.75]} rotation={[0, 0, t]} material={toit()} castShadow receiveShadow>
        <boxGeometry args={[l, 0.02, 2.7]} />
      </mesh>
    );
  };
  return (
    <>
      {[-3, 3].map((x) => (
        <mesh key={x} position={[x, 1.2, -2.4]} material={mur()} castShadow receiveShadow>
          <boxGeometry args={[0.22, 2.4, 5.4]} />
        </mesh>
      ))}
      <mesh position={[0, 1.2, -5]} material={mur()} receiveShadow>
        <boxGeometry args={[6, 2.4, 0.2]} />
      </mesh>
      {[-2.4, -4.8].map((z) => (
        <group key={z}>
          <Poutre a={v(B, z)} b={v(C, z)} l={0.12} h={0.09} mat={chevron('fonce')} />
          <Poutre a={v(B, z)} b={v(A, z)} l={0.12} h={0.09} mat={chevron('fonce')} />
          <Poutre a={v(C, z)} b={v(A, z)} l={0.12} h={0.09} mat={chevron('fonce')} />
        </group>
      ))}
      {[[A, 0], [I, 0.12], [milieu(A, C), 0.12]].map(([p, d], i) => (
        <Poutre key={i} a={[p.x, p.y + 0.1 + d * 0.3, 0.35]} b={[p.x, p.y + 0.1 + d * 0.3, -5]} l={0.08} h={0.08} mat={chevron('fonce')} />
      ))}
      {pan(B, A)}
      {pan(A, C)}
      <Poutre a={[B.x - 0.25, B.y, 0]} b={[C.x + 0.25, C.y, 0]} l={0.15} h={0.12} mat={chevron()} />
      <Poutre a={v(B)} b={v(A)} l={0.15} h={0.12} mat={chevron()} />
      <Poutre a={v(C)} b={v(A)} l={0.15} h={0.12} mat={chevron()} />
      {[A, B, C].map((p, i) => (
        <mesh key={i} position={v(p, 0.075)} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 0.02, 20]} />
          <meshStandardMaterial color="#8f979d" metalness={0.8} roughness={0.4} />
        </mesh>
      ))}
      {[-1, 1].map((k) => (
        <Poutre key={k} a={[1.5 + k * 0.2, 0, 1]} b={[1.5 + k * 0.2, 2.75, 0.1]} l={0.06} h={0.05} mat={chevron('gris')} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <Poutre key={`e${i}`} a={[1.3, 0.3 + i * 0.31, 0.9 - i * 0.1]} b={[1.7, 0.3 + i * 0.31, 0.9 - i * 0.1]} l={0.035} h={0.035} mat={chevron('gris')} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Poutre key={`p${i}`} a={[-4.6 - (i % 2) * 0.16, 0.06 + Math.floor(i / 2) * 0.1, 1.6]} b={[-4.6 - (i % 2) * 0.16, 0.06 + Math.floor(i / 2) * 0.1, -2.2]} l={0.13} h={0.09} mat={chevron()} />
      ))}
    </>
  );
}

/** Charpente : la ferme de devant est celle qu'on assemble, les autres sont déjà posées. */
function Charpente({ m, r, actions, sel }) {
  const { A, B, C } = m.pts;
  const I = milieu(A, B);
  const J = { x: A.x + m.tj * (C.x - A.x), y: A.y + m.tj * (C.y - A.y) };
  const plan = useMemo(() => planVertical(0.1), []);
  const v = (p, z = 0) => [p.x, p.y, z];
  const c = milieu(I, J);
  const pente = (r.pente * Math.PI) / 180;
  const ok = r.milieux;
  return (
    <>
      <Chantier pts={m.pts} />
      <Poutre a={v(I, 0.11)} b={v(J, 0.11)} l={0.13} h={0.09} mat={mat(`bar${ok}`, () => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.4, 2), color: ok ? '#a9e0a4' : '#ffd98a', roughness: 0.7 }))} />
      <Interactif position={[c.x, c.y, 0.12]} nom="Niveau à bulle" hauteurNom={0.7} rayon={0.4} halo={false} actif={sel === 'niveau-bulle'} onSelect={() => actions.voir('niveau-bulle')}>
        <group rotation={[0, 0, pente]}>
          <mesh position={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[1.05, 0.16, 0.07]} />
            <meshPhysicalMaterial color="#e9b61c" roughness={0.35} clearcoat={0.5} />
          </mesh>
          <mesh position={[0, 0.16, 0.036]}>
            <boxGeometry args={[0.42, 0.11, 0.012]} />
            <meshPhysicalMaterial color="#c9f04a" emissive="#9ccf2a" emissiveIntensity={0.35} roughness={0.1} clearcoat={1} />
          </mesh>
          {[-0.075, 0.075].map((x) => (
            <mesh key={x} position={[x, 0.16, 0.044]}>
              <boxGeometry args={[0.01, 0.11, 0.004]} />
              <meshBasicMaterial color="#20340a" />
            </mesh>
          ))}
          {/* La bulle monte vers le côté le plus haut. */}
          <mesh position={[Math.max(-0.16, Math.min(0.16, r.pente * 0.022)), 0.165, 0.044]} scale={[1.35, 0.85, 0.3]}>
            <sphereGeometry args={[0.045, 20, 14]} />
            <meshPhysicalMaterial color="#f7ffe0" roughness={0.05} clearcoat={1} />
          </mesh>
        </group>
      </Interactif>
      <mesh position={v(I, 0.19)}>
        <sphereGeometry args={[0.1, 24, 16]} />
        <meshPhysicalMaterial color="#1f9d4d" clearcoat={0.6} roughness={0.35} />
      </mesh>
      <Glisser plan={plan} onGlisse={(p) => actions.deplacer('J', p.x, p.y)} onTouche={() => actions.voir('niveau-bulle')}>
        <mesh position={v(J, 0.19)} visible={false}>
          <sphereGeometry args={[0.4, 10, 8]} />
        </mesh>
        <mesh position={v(J, 0.19)}>
          <sphereGeometry args={[0.13, 24, 16]} />
          <meshPhysicalMaterial color={ok ? '#1f9d4d' : '#f07b22'} clearcoat={0.6} roughness={0.35} />
        </mesh>
        <mesh position={v(J, 0.2)}>
          <torusGeometry args={[0.24, 0.026, 10, 40]} />
          <meshStandardMaterial color="#f0a51e" emissive="#f0a51e" emissiveIntensity={0.7} />
        </mesh>
      </Glisser>
      {figure(m, r).segments.filter((s) => s.label).map((s, i) => (
        <Etiquette key={i} position={[(s.a.x + s.b.x) / 2 + (s.decale?.[0] ?? 0), (s.a.y + s.b.y) / 2 + (s.label.startsWith('IJ') ? -0.28 : s.genre === 'nom' ? 0.1 + (s.decale?.[1] ?? 0) : -0.32), 0.2]} variante={s.variante ?? 'fg-mesure'}>
          {s.label}
        </Etiquette>
      ))}
      {[['A', A, 0, 0.4], ['B', B, -0.4, 0], ['C', C, 0.4, 0], ['I', I, -0.3, 0.2], ['J', J, -0.05, 0.42]].map(([n, p, dx, dy]) => (
        <Etiquette key={n} position={[p.x + dx, p.y + dy, 0.2]} variante={n === 'J' ? 'fg-aire' : 'fg-mesure'}>
          {n}
        </Etiquette>
      ))}
      <Habitant qui="homme" allure={2} pose="montrer" position={[-1.6, 0, 0.9]} rotation={[0, 0.9, 0]} />
      <Habitant qui="homme" allure={4} position={[3.9, 0, 0.9]} rotation={[0, 2.4, 0]} />
    </>
  );
}

function Decor({ m }) {
  if (m.poste === 'marigot' || m.poste === 'etang') return <Marigot B={m.pts.B} C={m.pts.C} />;
  if (m.poste === 'fanion')
    return (
      <>
        <Habitant qui="femme" allure={3} pose="montrer" position={[-4.7, 0, -2.6]} rotation={[0, -0.6, 0]} />
        <Habitant qui="homme" allure={1} position={[4.6, 0, -2.7]} rotation={[0, -2.4, 0]} />
        <Maison n={2} position={[-0.5, 0, -7.6]} />
      </>
    );
  return (
    <>
      <Maison n={1} position={[-5.4, 0, -7]} rotation={[0, 0.3, 0]} />
      <Puits position={[5.8, 0, -5.8]} />
      <BottesMil position={[0.6, 0, -6]} />
    </>
  );
}

const auSol = (aspect) => {
  const d = Math.max(14.6, 16.6 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0 : 0.7;
  return { position: [x, d * 0.68, d * 0.74 + 0.5], cible: [x, 0, 0.5] };
};
const auMur = (aspect) => {
  const d = Math.max(10.6, 10.8 / Math.min(aspect, 1.3));
  return { position: [d * 0.12, 3.6, d], cible: [0.35, 2.35, 0] };
};
const mil = (r) => {
  const a = Math.floor(r() * 9);
  return [-3.4 + a * 0.75 + (r() - 0.5) * 0.2, -2 + r() * 4];
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const fig = useMemo(() => figure(m, r), [m, r]);
  const mur3d = m.poste === 'charpente';
  return (
    <SceneSVT api={api} cadrage={mur3d ? auMur : auSol} label={`Droite des milieux, ${r.nom}`} controles={{ min: 3, max: 26, polaire: 1.52 }}>
      <Exterieur soleil={[-0.5, 0.75, 0.45]} etendueOmbres={9} brume={[32, 110]} />
      {mur3d ? (
        <Charpente m={m} r={r} actions={actions} sel={sel} />
      ) : (
        <>
          <Decor m={m} />
          <Terrain fig={fig} onDeplacer={actions.deplacer} onTouche={(id) => actions.voir(m.poste === 'fanion' && 'ABC'.includes(id) ? 'toile-ombrage' : 'piquet-terrain')} />
          {m.poste === 'champ' && <Herbes zone={mil} nombre={420} hauteur={[0.12, 0.3]} teintes="verte" />}
        </>
      )}
      <Herbes zone={lointain} nombre={300} />
      <Baobab position={[-9.5, 0, -10.5]} scale={0.85} />
      <Neem position={[10, 0, -10]} graine={4} />
    </SceneSVT>
  );
}

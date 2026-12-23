'use client';
// Rotations et polygones réguliers : place ronde d'un quartier, bras tournant à pochoir, poissons
// peints au sol, cordes tendues et guirlande de lampes. Mètres.
import { useLayoutEffect, useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { OM, RAYON, polaire, surCercle } from '@/lab-engine/models/rotation/modele';
import { useSuivi } from '../cadre/pieces';
import { Terrain } from '../commun/Terrain';
import { Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { bois, enduit, metalBrosse, repeter } from '../svt3d/textures';
import { Maison } from '../svt3d/village';
import { POISSON, figure } from './figure';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const std = (k, o) => mat(k, () => new THREE.MeshStandardMaterial(typeof o === 'function' ? o() : o));

/** Dalle ronde en ciment teinté, avec joints rayonnants et bordure de briques. */
function Place() {
  const briques = useRef();
  const n = 72;
  const map = useMemo(() => {
    const t = 1024;
    const c = document.createElement('canvas');
    c.width = c.height = t;
    const x = c.getContext('2d');
    const o = t / 2;
    x.fillStyle = '#d8c3a0';
    x.fillRect(0, 0, t, t);
    let g = 11;
    const h = () => ((g = (g * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 9000; i++) {
      x.fillStyle = h() > 0.5 ? `rgba(255,250,235,${h() * 0.16})` : `rgba(95,60,30,${h() * 0.15})`;
      x.fillRect(h() * t, h() * t, 1 + h() * 3, 1 + h() * 3);
    }
    for (let i = 0; i < 14; i++) {
      const [a, b, r] = [h() * t, h() * t, 40 + h() * 90];
      const d = x.createRadialGradient(a, b, 0, a, b, r);
      d.addColorStop(0, 'rgba(120,80,45,.13)');
      d.addColorStop(1, 'rgba(120,80,45,0)');
      x.fillStyle = d;
      x.fillRect(0, 0, t, t);
    }
    x.strokeStyle = 'rgba(80,55,30,.35)';
    x.lineWidth = 2.5;
    for (const r of [0.28, 0.52, 0.76]) {
      x.beginPath();
      x.arc(o, o, o * r, 0, Math.PI * 2);
      x.stroke();
    }
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      x.beginPath();
      x.moveTo(o + Math.cos(a) * o * (i % 2 ? 0.52 : 0.28), o + Math.sin(a) * o * (i % 2 ? 0.52 : 0.28));
      x.lineTo(o + Math.cos(a) * o, o + Math.sin(a) * o);
      x.stroke();
    }
    const m = new THREE.CanvasTexture(c);
    m.colorSpace = THREE.SRGBColorSpace;
    m.anisotropy = 8;
    return m;
  }, []);
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      o.position.set(Math.cos(a) * (RAYON + 0.36), 0.05, Math.sin(a) * (RAYON + 0.36));
      o.rotation.set(0, -a, 0);
      o.updateMatrix();
      briques.current.setMatrixAt(i, o.matrix);
      briques.current.setColorAt(i, new THREE.Color(['#b5623c', '#a65331', '#c0714a'][i % 3]));
    }
    briques.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <group>
      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[RAYON + 0.26, 96]} />
        <meshStandardMaterial map={map} roughness={0.92} />
      </mesh>
      <instancedMesh ref={briques} args={[mat('g-brique', () => new THREE.BoxGeometry(0.24, 0.16, 0.36)), std('m-brique', () => ({ ...repeter(enduit('#ffffff'), 0.4, 0.4), roughness: 0.95 })), n]} castShadow receiveShadow frustumCulled={false} />
    </group>
  );
}

/** Poisson peint : écailles, bandes et œil ; dissymétrique, pour voir qu'il tourne sans se retourner. */
const peinture = (teinte) =>
  mat(`poisson${teinte}`, () => {
    const [l, h] = [512, 256];
    const c = document.createElement('canvas');
    [c.width, c.height] = [l, h];
    const x = c.getContext('2d');
    const q = ([a, b]) => [(a / 1.7 + 0.5) * l, (0.5 - b / 0.85) * h];
    x.beginPath();
    POISSON.forEach((p, i) => (i ? x.lineTo(...q(p)) : x.moveTo(...q(p))));
    x.closePath();
    x.lineJoin = 'round';
    x.fillStyle = teinte;
    x.strokeStyle = '#fff6e0';
    x.lineWidth = 12;
    x.stroke();
    x.fill();
    x.save();
    x.clip();
    x.strokeStyle = 'rgba(255,246,224,.75)';
    x.lineWidth = 5;
    for (let i = 0; i < 7; i++) for (let j = -2; j < 3; j++) {
      x.beginPath();
      x.arc(...q([-0.32 + i * 0.11, j * 0.15 + (i % 2) * 0.075]), 20, -1.2, 1.2);
      x.stroke();
    }
    x.fillStyle = 'rgba(255,214,102,.92)';
    x.beginPath();
    x.moveTo(...q([0.46, 0.4]));
    x.lineTo(...q([0.4, -0.4]));
    x.lineTo(...q([0.47, -0.4]));
    x.lineTo(...q([0.53, 0.4]));
    x.fill();
    x.restore();
    x.fillStyle = '#fff6e0';
    x.beginPath();
    x.arc(...q([0.62, 0.04]), 13, 0, 7);
    x.fill();
    x.fillStyle = '#1b1b1b';
    x.beginPath();
    x.arc(...q([0.63, 0.04]), 6, 0, 7);
    x.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  });
function Poisson({ deg, r, teinte, i }) {
  const p = polaire(r, deg);
  return (
    <mesh position={[p.x, 0.014 + i * 0.0006, -p.y]} rotation={[-Math.PI / 2, 0, (deg * Math.PI) / 180]} material={peinture(teinte)} receiveShadow renderOrder={i}>
      <planeGeometry args={[1.7, 0.85]} />
    </mesh>
  );
}

/** Bras de bois qui pivote autour de O, avec son cadre à pochoir et sa roulette. */
function Bras({ deg, peintre }) {
  const ref = useRef();
  useSuivi(deg, (v) => ref.current && (ref.current.rotation.y = (v * Math.PI) / 180), 2.2);
  const b = () => std('bras', () => ({ ...repeter(bois('clair'), 3, 0.3), roughness: 0.75 }));
  const acier = () => std('acier', () => ({ ...repeter(metalBrosse(), 1, 1), color: '#9aa4ac', metalness: 0.8, roughness: 0.35 }));
  return (
    <>
      <mesh position={[0, 0.34, 0]} material={acier()} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 0.68, 20]} />
      </mesh>
      <group ref={ref}>
        <mesh position={[RAYON / 2 + 0.1, 0.5, -0.62]} material={b()} castShadow>
          <boxGeometry args={[RAYON + 0.2, 0.09, 0.1]} />
        </mesh>
        <mesh position={[0, 0.5, -0.31]} material={b()} castShadow>
          <boxGeometry args={[0.12, 0.09, 0.68]} />
        </mesh>
        <mesh position={[RAYON + 0.12, 0.25, -0.62]} material={acier()} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.46, 10]} />
        </mesh>
        <mesh position={[RAYON + 0.12, 0.09, -0.62]} rotation={[0, Math.PI / 2, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 0.05, 24]} />
          <meshStandardMaterial color="#22262a" roughness={0.8} />
        </mesh>
        {/* Pochoir rabattu à plat de l'autre côté du bras : le motif peint reste visible. */}
        <group position={[OM, 0.56, -0.66]} rotation={[-1.45, 0, 0]}>
          <mesh material={acier()} castShadow position={[0, 0.4, 0]}>
            <boxGeometry args={[1.7, 0.82, 0.02]} />
          </mesh>
          <mesh position={[0, 0.4, 0.013]} material={peinture('#22262a')}>
            <planeGeometry args={[1.5, 0.75]} />
          </mesh>
        </group>
        {peintre && <Habitant qui="homme" allure={1} pose="accroupi" position={[RAYON + 1.05, 0, 0.1]} rotation={[0, Math.PI, 0]} />}
      </group>
    </>
  );
}
/** Lampes de couleur le long du bord, de A jusqu'à B. */
function Guirlande({ deg }) {
  const n = Math.floor(deg / 5);
  return Array.from({ length: n + 1 }, (_, i) => {
    const p = polaire(RAYON + 0.36, i * 5);
    const c = ['#ffcf4a', '#ff7a59', '#6fd08c', '#6db7ff'][i % 4];
    return (
      <mesh key={i} position={[p.x, 0.2, -p.y]} geometry={mat('g-lampe', () => new THREE.SphereGeometry(0.07, 16, 12))} material={mat(`lampe${c}`, () => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.7, roughness: 0.3 }))} castShadow />
    );
  });
}

const zoneHerbe = (h) => {
  const a = h() * Math.PI * 2;
  const r = 6 + h() * 6;
  return [Math.cos(a) * r, Math.sin(a) * r];
};
const surPlace = (aspect) => {
  const d = Math.max(11.8, 12 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0.1 : 0.45;
  return { position: [x, d * 0.8, d * 0.68 + 0.3], cible: [x, 0, 0.7] };
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const fig = useMemo(() => figure(m, r), [m, r]);
  const voir = (id) => actions.voir(id);
  return (
    <SceneSVT api={api} cadrage={surPlace} label={`Place ronde du quartier, ${r.nom}`} controles={{ min: 3.5, max: 30, polaire: 1.5 }}>
      <Exterieur soleil={[-0.5, 0.8, 0.35]} etendueOmbres={8} brume={[40, 130]} />
      <Interactif nom="Place ronde" hauteurNom={1.2} rayon={1} halo={false} actif={sel === 'place-ronde'} onSelect={() => voir('place-ronde')}>
        <Place />
      </Interactif>
      <Maison n={1} position={[-5.4, 0, -7.4]} rotation={[0, 0.35, 0]} />
      <Maison n={2} position={[4.6, 0, -8]} rotation={[0, -0.3, 0]} />
      <Neem position={[0.2, 0, -9.6]} hauteur={4.6} graine={3} />
      <Herbes zone={zoneHerbe} nombre={700} hauteur={[0.08, 0.3]} teintes="seche" graine={7} />
      {fig.motifs.map((o, i) => (
        <Poisson key={i} {...o} i={i} />
      ))}
      {fig.bras !== null && (
        <Interactif nom="Bras à pochoir" hauteurNom={1.4} rayon={1} halo={false} actif={sel === 'bras-pochoir'} onSelect={() => voir('bras-pochoir')}>
          <Bras deg={fig.bras} peintre={m.poste !== 'arc'} />
        </Interactif>
      )}
      {fig.guirlande !== undefined && <Guirlande deg={fig.guirlande} />}
      {m.poste === 'compas' && <Habitant qui="homme" allure={1} pose="accroupi" position={[surCercle(0).x + 0.75, 0, 0.1]} rotation={[0, Math.PI, 0]} />}
      <Habitant qui="enfant" allure={2} position={[-5.4, 0, -2.6]} rotation={[0, -0.5, 0]} />
      <Habitant qui="femme" allure={1} position={[-6, 0, -2]} rotation={[0, -0.35, 0]} />
      <Terrain fig={fig} ep={0.85} y={0.012} onDeplacer={actions.deplacer} onTouche={(id) => voir(id.startsWith('M') || id === 'O' ? 'bras-pochoir' : 'corde-tendue')} />
    </SceneSVT>
  );
}

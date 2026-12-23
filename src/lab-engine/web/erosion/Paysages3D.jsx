'use client';
// Maquettes en relief de quatre paysages du Sénégal (SVT 6e, L12) : littoral, vallée, savane,
// ville ; autrefois ou aujourd'hui ; repères à toucher pour relever chaque élément. Les maquettes
// rapprochent et simplifient : ce ne sont pas des lieux exacts.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { NOM_EPOQUE, PAYSAGES, elementsVisibles, planDe, releveJuste } from '@/lab-engine/models/erosion/paysages';
import { Etiquette, Halo, Interactif, Particules, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Barrage, Batiments, BlocTerrain, Bosquets, Circulation, DeuxEpoques, NappeEau, Pirogue, Present, Touffes } from '../svt3d/diorama';
import { Mouton } from '../svt3d/ferme';
import { Habitant } from '../svt3d/habitants';
import { COULEUR_CATEGORIE } from './CarteObservation';
import { ARBRES, BAS, BATIMENTS, CANAL, CASIERS, COUCHES, COULEUR_EAU, L, P, PLANCHES, axeFleuve, cote, couleurSol, falaise, hauteur, route } from './terrains';

/** Le bloc est posé sur le sol : niveau de l'eau à cette hauteur. */
export const NIVEAU = -BAS + 0.14;
const PERSONNE = 0.118;
/** Terrain et couleurs d'un paysage, sous forme de fonctions stables. */
const FONCTIONS = Object.fromEntries(Object.keys(PAYSAGES).map((k) => [k, { h: (x, z, t) => hauteur(k, x, z, t), c: (x, z, y, t) => couleurSol(k, x, z, y, t), e: (x) => (k === 'littoral' && x > 1 ? '#4d6b52' : COULEUR_EAU[k]) }]));
const poser = (lieu, x, z) => {
  const y0 = hauteur(lieu, x, z, 0);
  const y1 = hauteur(lieu, x, z, 1);
  return (k) => y0 + (y1 - y0) * k;
};
const ARBRES_POSES = Object.fromEntries(Object.entries(ARBRES).map(([lieu, l]) => [lieu, l.map((a) => ({ ...a, y: poser(lieu, a.x, a.z) }))]));

/** Tirage de touffes d'herbe : `ou(x, z)` renvoie [avant, après], ou null. */
function herbesDe(lieu, n, graine, ou) {
  const r = alea(graine);
  const l = [];
  for (let i = 0; i < n * 6 && l.length < n; i++) {
    const x = (r() - 0.5) * (L - 0.2);
    const z = (r() - 0.5) * (P - 0.2);
    const q = ou(x, z, r);
    if (!q) continue;
    l.push({ x, z, y: poser(lieu, x, z), e: 0.7 + r() * 0.7, a: r() * 6.28, avant: q[0], apres: q[1] });
  }
  return l;
}
const memo = new Map();
const une = (cle, f) => {
  if (!memo.has(cle)) memo.set(cle, f());
  return memo.get(cle);
};

/** Écume : bandes blanches qui montent vers la côte puis s'effacent. */
function Ecume({ ligne, t, sens = 1, amplitude = 0.3 }) {
  const refs = useRef([]);
  const { anime } = useAmbiance();
  const geo = useMemo(() => {
    const n = 90;
    const pos = [];
    const uv = [];
    const idx = [];
    for (let i = 0; i <= n; i++) {
      const z = (i / n - 0.5) * (P - 0.02);
      const x = ligne(z, t);
      const w = 0.045 + 0.03 * Math.sin(z * 9) * Math.sin(z * 3.3);
      pos.push(x - w, 0, z, x + w, 0, z);
      uv.push(0, i / 6, 1, i / 6);
      if (i < n) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, [ligne, t]);
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 128;
    const x = c.getContext('2d');
    const r = alea(4);
    for (let i = 0; i < 420; i++) {
      const u = 0.5 + (r() - 0.5) * (r() + 0.15);
      x.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`;
      x.beginPath();
      x.arc(u * 64, r() * 128, 1 + r() * 3.2, 0, 7);
      x.fill();
    }
    const q = new THREE.CanvasTexture(c);
    q.wrapT = THREE.RepeatWrapping;
    return q;
  }, []);
  useFrame(() => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const p = ((anime ? TEMPS.value * 0.11 : 0.4) + i / 3) % 1;
      m.position.x = sens * (-amplitude * 2.4 * (1 - p) + 0.02);
      m.material.opacity = 0.85 * Math.sin(Math.PI * p) ** 0.7;
    });
  });
  return [0, 1, 2].map((i) => (
    <mesh key={i} ref={(m) => (refs.current[i] = m)} geometry={geo} position={[0, 0.012 + i * 0.002, 0]} renderOrder={3}>
      <meshBasicMaterial map={tex} transparent depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  ));
}

/** Grains de sable poussés par le vent au-dessus de la dune. */
function SableAuVent() {
  const h = FONCTIONS.littoral.h;
  return (
    <Present avant={1} apres={0}>
      <Particules
        nombre={170}
        taille={0.022}
        couleur="#f1ddb0"
        opacite={0.75}
        init={(i, p, r) => {
          p.x = -1.6 + r() * 1.6;
          p.z = -3.6 + r() * 7.2;
          p.vx = 0.7 + r() * 0.7;
          p.y = Math.max(0.05, h(p.x, p.z, 0)) + 0.02 + r() * 0.07;
          p.dy = p.y - h(p.x, p.z, 0);
        }}
        maj={(p, dt) => {
          p.x += p.vx * dt;
          p.y += (h(p.x, p.z, 0) + p.dy - p.y) * Math.min(1, dt * 8);
          return p.x < 2.1;
        }}
      />
    </Present>
  );
}

function Littoral({ t, detail }) {
  const h = FONCTIONS.littoral.h;
  const choux = une('choux', () =>
    PLANCHES.flatMap(([x, z, l, , ep]) => Array.from({ length: 24 }, (_, i) => {
      const px = x - l / 2 + 0.05 + Math.floor(i / 2) * ((l - 0.1) / 11);
      const pz = z + (i % 2 ? 0.055 : -0.055);
      return { x: px, z: pz, y: poser('littoral', px, pz), e: 0.9 + (i % 5) * 0.06, a: i, avant: ep ? 0 : 1, apres: 1 };
    })),
  );
  const verte = une('herbe-littoral', () => herbesDe('littoral', 520, 5, (x, z) => (x > 2.0 && h(x, z, 1) > 0.03 && !PLANCHES.some(([a, b, l, p]) => Math.abs(x - a) < l / 2 && Math.abs(z - b) < p / 2) && !(z < -1.4 && x > 2.8) ? [1, 1] : null)));
  const oyats = une('oyats', () => herbesDe('littoral', 170, 6, (x, z) => (x > -0.4 && x < 1.6 && h(x, z, 0) > 0.25 ? (z > 0.5 ? [1, 1] : [0.5, 1]) : null)));
  return (
    <>
      <Ecume ligne={cote} t={t} />
      <Touffes type="chou" l={choux} />
      <Touffes type="verte" l={verte} />
      <Touffes type="herbe" l={oyats} />
      <SableAuVent />
      {[[-1.55, 1.15, 0.25], [-1.3, 1.55, 0.1], [-1.6, 1.95, 0.32]].map(([x, z, a], i) => (
        <Pirogue key={i} variante={i} position={[x, h(x, z, 1) + 0.0, z]} rotation={[0.12, a, 0]} />
      ))}
      <FlotteurPirogue x={-4.3} z={-1.6} />
      <Habitant qui="homme" allure={1} teint={1} pose="debout" detail={detail} taille={PERSONNE} position={[-1.0, h(-1.0, 1.35, 1), 1.35]} rotation={[0, 2.8, 0]} phase={1} />
      <Habitant qui="homme" allure={2} teint={3} pose="montrer" detail={detail} taille={PERSONNE} position={[-0.95, h(-0.95, 1.75, 1), 1.75]} rotation={[0, 3.3, 0]} phase={3} />
      <Habitant qui="femme" allure={2} teint={0} pose="accroupi" detail={detail} taille={PERSONNE} position={[4.35, h(4.35, 0.34, 1), 0.34]} rotation={[0, 0.6, 0]} phase={2} />
    </>
  );
}
/** Pirogue en mer, bercée par les vagues, avec son pêcheur. */
function FlotteurPirogue({ x, z, rive = false }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame(() => {
    if (!anime || !ref.current) return;
    const t = TEMPS.value;
    ref.current.position.y = -0.02 + Math.sin(t * 1.3) * 0.012;
    ref.current.rotation.z = Math.sin(t * 1.1) * 0.04;
    ref.current.rotation.x = Math.sin(t * 0.8 + 1) * 0.05;
    ref.current.position.x = x + Math.sin(t * 0.09) * (rive ? 0.7 : 0.35);
  });
  return (
    <group ref={ref} position={[x, -0.02, z]} rotation={[0, 0.3, 0]}>
      <Pirogue variante={1} />
      <Habitant qui="homme" allure={0} teint={4} pose="debout" detail="loin" taille={PERSONNE * 0.92} position={[-0.12, 0.045, 0]} />
    </group>
  );
}

function Vallee({ t, detail }) {
  const h = FONCTIONS.vallee.h;
  const riz = une('riz', () =>
    CASIERS.flatMap(([x, z, l, p], c) => Array.from({ length: 78 }, (_, i) => {
      const px = x - l / 2 + 0.05 + (i % 13) * ((l - 0.1) / 12);
      const pz = z - p / 2 + 0.07 + Math.floor(i / 13) * ((p - 0.14) / 5);
      return { x: px, z: pz, y: 0.07, e: 0.8 + ((i * 7 + c * 3) % 10) * 0.035, a: i, avant: 0, apres: 1 };
    })),
  );
  const typha = une('typha', () => {
    const r = alea(12);
    return Array.from({ length: 200 }, () => {
      const x = -5.6 + r() * 9.9;
      const s = r() > 0.24 ? 1 : -1;
      const z = axeFleuve(x) + s * (0.6 + r() * 0.24);
      return { x, z, y: Math.max(-0.1, h(x, z, 1)), e: 0.7 + r() * 0.5, a: r() * 6, avant: r() < 0.06 ? 1 : 0, apres: Math.abs(x - CANAL.x) < 0.2 ? 0 : 1 };
    });
  });
  const plaine = une('herbe-vallee', () => herbesDe('vallee', 620, 15, (x, z) => (Math.abs(z - axeFleuve(x)) > 1.0 && h(x, z, 0) < 0.35 ? [1, h(x, z, 1) > 0.12 && !CASIERS.some(([a, b, l, p]) => Math.abs(x - a) < l / 2 + 0.1 && Math.abs(z - b) < p / 2 + 0.1) ? 1 : 0] : null)));
  return (
    <>
      {/* Lame d'eau des casiers. */}
      <Present avant={0} apres={1}>
        {CASIERS.map(([x, z, l, p]) => (
          <mesh key={`${x}${z}`} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.093, z]} renderOrder={2}>
            <planeGeometry args={[l, p]} />
            <meshPhysicalMaterial color="#7fa3a0" transparent opacity={0.55} roughness={0.06} clearcoat={1} />
          </mesh>
        ))}
        <Barrage position={[4.75, 0, axeFleuve(4.75)]} longueur={1.9} />
      </Present>
      <Touffes type="riz" l={riz} />
      <Touffes type="typha" l={typha} />
      <Touffes type="verte" l={plaine} />
      <FlotteurPirogue x={-3.4} z={axeFleuve(-3.4)} rive />
      <Habitant qui="femme" allure={1} teint={2} pose="debout" detail={detail} taille={PERSONNE} position={[-0.45, h(-0.45, -2.6, 1), -2.6]} rotation={[0, -1.4, 0]} phase={2} />
      {t === 1 && <Habitant qui="homme" allure={2} teint={1} pose="debout" detail={detail} taille={PERSONNE} position={[-2.73, 0.17, 2.36]} rotation={[0, -1.2, 0]} phase={4} />}
    </>
  );
}

const TROUPEAU = [[0.0, 0.85, 0.3], [0.28, 1.12, 0.8], [0.55, 0.8, -0.4], [-0.22, 1.18, 2.6], [0.72, 1.12, 0.1], [0.1, 1.42, -0.8], [0.45, 1.42, 3.4], [-0.35, 0.78, 1.7], [0.9, 0.85, 2.2]];
function Savane({ detail }) {
  const h = FONCTIONS.savane.h;
  const { qualite } = useAmbiance();
  const herbe = une('herbe-savane', () =>
    herbesDe('savane', 1250, 25, (x, z) => {
      const y = h(x, z, 0);
      if (y > 0.4 || y < 0.06 || Math.abs(z - (0.35 - 0.33 * x + 0.35 * Math.sin(x * 0.7))) < 0.15) return null;
      return [1, Math.hypot(x - 2.75, z + 2.4) < 1.5 ? 0 : 1];
    }),
  );
  return (
    <>
      <Touffes type="herbe" l={herbe} />
      {TROUPEAU.slice(0, qualite === 'haute' ? 9 : 5).map(([x, z, a], i) => (
        <Mouton key={i} detail="loin" robe={i % 3 === 1 ? 'pie' : 'touabire'} anim={i % 2 ? 'broute' : 'rumine'} phase={i} position={[x, h(x, z, 1), z]} rotation={[0, a, 0]} scale={0.172} />
      ))}
      <Habitant qui="homme" allure={1} teint={2} pose="debout" detail={detail} taille={PERSONNE} position={[1.12, h(1.12, 1.2, 1), 1.2]} rotation={[0, 2.9, 0]} phase={1} />
      <Habitant qui="femme" allure={3} teint={0} pose="accroupi" detail={detail} taille={PERSONNE} position={[4.65, h(4.65, 0.2, 1), 0.2]} rotation={[0, -1.4, 0]} phase={2} />
    </>
  );
}

function Ville({ t, detail }) {
  const h = FONCTIONS.ville.h;
  const pied = (z) => falaise(z) - 0.14;
  const herbe = une('herbe-ville', () => herbesDe('ville', 460, 35, (x, z) => (h(x, z, 0) > 0.75 ? [1, 1] : h(x, z, 0) > 0.48 && Math.abs(z - route(x)) > 0.35 && x > 1.5 ? [1, 0] : null)));
  const voie = (x, sens) => {
    const z = route(x) + sens * 0.095;
    return [h(x, z, 1) + 0.005, z];
  };
  return (
    <>
      <Ecume ligne={pied} t={t} amplitude={0.18} />
      <Touffes type="herbe" l={herbe} />
      <Present avant={0.0} apres={1}>
        <Circulation voie={voie} l={L} de={-3} />
        {/* Bandes blanches de la chaussée. */}
        {Array.from({ length: 17 }, (_, i) => -2.8 + i * 0.53).map((x) => (
          <mesh key={x} position={[x, h(x, route(x), 1) + 0.006, route(x)]} rotation={[-Math.PI / 2, 0, -Math.atan(0.176 * Math.cos(x * 0.55 - 0.4)) * -1]}>
            <planeGeometry args={[0.2, 0.014]} />
            <meshStandardMaterial color="#f3f1e8" roughness={0.8} polygonOffset polygonOffsetFactor={-2} />
          </mesh>
        ))}
      </Present>
      {[[-1.1, 1.55, 'femme', 0], [0.35, 1.62, 'homme', 1], [2.9, 1.75, 'enfant', 2], [3.15, 1.75, 'femme', 3]].map(([x, z, qui, a], i) => (
        <Habitant key={i} qui={qui} allure={a} teint={a} pose={i === 2 ? 'marche' : 'debout'} detail={detail} taille={PERSONNE} position={[x, h(x, z, 1), z]} rotation={[0, i - 1, 0]} phase={i} />
      ))}
    </>
  );
}
const SCENES = { littoral: Littoral, vallee: Vallee, savane: Savane, ville: Ville };

/** Maquette complète d'un paysage à une époque, sans les repères. */
export function MaquettePaysage({ lieu, epoque }) {
  const t = epoque === 'avant' ? 0 : 1;
  const f = FONCTIONS[lieu];
  const Scene = SCENES[lieu];
  return (
    <DeuxEpoques cible={t}>
      <BlocTerrain l={L} p={P} bas={BAS} hauteur={f.h} couleur={f.c} couches={COUCHES[lieu]} eau={COULEUR_EAU[lieu]} />
      <NappeEau l={L} p={P} hauteur={f.h} teinte={f.e} courant={lieu === 'vallee' ? [-0.03, 0.004] : lieu === 'savane' ? [0.004, 0.004] : [-0.014, 0.006]} />
      <Bosquets arbres={ARBRES_POSES[lieu]} />
      <Batiments liste={BATIMENTS[lieu]} sol={f.h} />
      <Scene t={t} detail="loin" />
    </DeuxEpoques>
  );
}

/** Épingle d'un élément : jaune avant le relevé, puis de la couleur de la catégorie choisie. */
const OU = new THREE.Vector3();
function Epingle({ haut, couleur, choisi, ok }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const e = choisi ? 1.35 : 1;
  useFrame(({ camera }) => {
    if (!ref.current) return;
    // Vue du sol : l'épingle proche rapetisse pour ne pas cacher le paysage.
    const loin = camera.position.distanceTo(ref.current.getWorldPosition(OU));
    ref.current.scale.setScalar(e * Math.min(1, Math.max(0.16, loin / 12)));
    ref.current.position.y = haut + (choisi && anime ? Math.abs(Math.sin(TEMPS.value * 3)) * 0.06 : 0);
  });
  return (
    <group ref={ref} position={[0, haut, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[0.135, 24, 18]} />
        <meshPhysicalMaterial color={couleur} roughness={0.25} clearcoat={0.8} emissive={couleur} emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, -0.18, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.075, 0.23, 18]} />
        <meshPhysicalMaterial color={couleur} roughness={0.3} emissive={couleur} emissiveIntensity={0.2} />
      </mesh>
      {ok && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.175, 0.02, 8, 32]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}
function Repere({ e, lieu, choix, choisi, juste, plan, onSelect }) {
  const y = hauteur(lieu, e.pos[0], e.pos[1], 1);
  return (
    <Interactif position={[e.pos[0], 0, e.pos[1]]} onSelect={onSelect} nom={choix || choisi ? e.nom : 'Élément à relever'} hauteurNom={e.haut + 0.3} halo={false} actif={choisi}>
      <mesh position={[0, (Math.max(0, y) + e.haut) / 2, 0]}>
        <cylinderGeometry args={[e.rayon * 0.75, e.rayon * 0.75, Math.max(0.2, e.haut - Math.max(0, y)), 14]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
      <Epingle haut={e.haut} couleur={choix ? COULEUR_CATEGORIE[choix] : '#ffc527'} choisi={choisi} ok={juste} />
      {choisi && (
        <>
          <group position={[0, Math.max(0, y) + 0.05, 0]}>
            <Halo rayon={e.rayon} actif />
          </group>
          <Etiquette position={[0, e.haut + 0.34, 0]} variante="cu-tag cu-tag--choisi">
            {e.nom}
            {plan ? ` · ${planDe(e)}` : ''}
          </Etiquette>
        </>
      )}
    </Interactif>
  );
}

/** Point de vue de chaque paysage au niveau du sol (la maquette vue par un marcheur). */
const AU_SOL = {
  littoral: { position: [-0.9, 0.78, 4.35], cible: [-0.35, 0.42, -1.4] },
  vallee: { position: [0.9, 0.82, 4.4], cible: [0.3, 0.32, -1.4] },
  savane: { position: [0.6, 0.78, 4.4], cible: [0.1, 0.5, -1.4] },
  ville: { position: [0.1, 1.2, 4.5], cible: [0.35, 1.05, -1.4] },
};
export function cadragePaysage(lieu, point) {
  return (aspect) => {
    const a = Math.max(0.45, aspect);
    if (point === 'ciel') {
      const d = Math.max(P / 0.64, L / (0.6 * a));
      return { position: [0.2, NIVEAU + d, 0.6], cible: [0.2, NIVEAU, 0] };
    }
    if (point === 'sol') {
      const { position: p, cible: c } = AU_SOL[lieu];
      return { position: [p[0], p[1] + NIVEAU, p[2] + (a < 0.8 ? 0.9 : 0)], cible: [c[0], c[1] + NIVEAU, c[2]] };
    }
    const d = Math.max(13.6, 20.4 / a);
    return { position: [d * 0.09, NIVEAU + d * 0.56, d * 0.83], cible: [0.45, NIVEAU - 0.95, 0.2] };
  };
}
/** Les deux maquettes comparées sont côte à côte dans un cadre large, l'une devant l'autre sinon. */
const LARGE = 1.35;
export const cadrageComparer = (aspect) => {
  const a = Math.max(0.45, aspect);
  if (a < LARGE) {
    const d = Math.max(25, 19 / a);
    return { position: [0, NIVEAU + d * 0.72, d * 0.7 + 0.8], cible: [0, NIVEAU - 0.3, 1.6] };
  }
  const d = Math.max(20, 37 / a);
  return { position: [0, NIVEAU + d * 0.6, d * 0.8], cible: [0, NIVEAU, 0.6] };
};

export default function Paysages3D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra?.element ?? null);
  const { lieu, epoque, point } = m;
  return (
    <group position={[0, NIVEAU, 0]}>
      <MaquettePaysage key={lieu} lieu={lieu} epoque={epoque} />
      {elementsVisibles(lieu, epoque).map((e) => (
        <Repere key={`${lieu}-${e.id}`} e={e} lieu={lieu} choix={m.releves[lieu]?.[e.id] ?? null} juste={releveJuste(m, lieu, e.id)} choisi={choisi === e.id} plan={point === 'sol'} onSelect={() => actions.choisirElement(e.id)} />
      ))}
    </group>
  );
}

export function Comparer3D({ store, actions }) {
  const comparaison = useStore(store, (s) => s.montage.comparaison);
  const epoque = useStore(store, (s) => s.montage.epoque);
  const taille = useThree((s) => s.size);
  const marge = taille.width >= 560 ? 142 : 0;
  const pos = (taille.width - marge) / Math.max(1, taille.height) < LARGE ? [[0, NIVEAU, -4.7], [0, NIVEAU, 4.7]] : [[-6.5, NIVEAU, 0], [6.5, NIVEAU, 0]];
  return comparaison.map((lieu, i) => (
    <Interactif key={lieu} position={pos[i]} nom={`Ouvrir : ${PAYSAGES[lieu].nom}`} hauteurNom={2.9} halo={false} onSelect={() => actions.choisirLieu(lieu)}>
      <MaquettePaysage lieu={lieu} epoque={epoque} />
      <Etiquette position={[-L * 0.28, 0.35, P / 2 - 0.75]} variante="cu-tag cu-tag--choisi">
        <strong>{PAYSAGES[lieu].nom}</strong> · {NOM_EPOQUE[epoque].toLowerCase()}
      </Etiquette>
    </Interactif>
  ));
}

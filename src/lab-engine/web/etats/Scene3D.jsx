'use client';
// Station « changements d'état » : un bécher sur sa plaque chauffante ou dans un bain froid, un
// thermomètre, un couvercle glacé, et un écran qui trace la température en fonction du temps.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { MASSE, TABLE_FUSION } from '@/lab-engine/models/etats/modele';
import { Etiquette, Interactif, Laboratoire, Particules, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Ebullition, PlaqueChauffante, useVerre } from '../svt3d/verrerie';
import { Moniteur, VerreMontre, dessinerGraphe, geoCube, materiauGlace } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { BalanceElectronique, GrandBecher, Statif, ThermometreVerre } from '../paillasse/verres';
import Phenomenes from './Phenomenes3D';

const SUR_PLAQUE = [0, 0.56, -0.1];
const DANS_BAIN = [-2.15, 0.06, 0.35];
const EAU = '#cfe8f5';

/** Glaçons : empilés tant que tout est solide, puis ils flottent en rapetissant. */
function Glacons({ solide, niveau }) {
  const ref = useRef();
  const places = useMemo(() => {
    const r = alea(12);
    return Array.from({ length: 7 }, (_, i) => {
      const a = i < 4 ? i * 1.571 + 0.4 : (i - 4) * 2.09 + 0.1;
      const d = i < 4 ? 0.2 : 0.155;
      return { x: Math.cos(a) * d, z: Math.sin(a) * d, y: i < 4 ? 0.15 : 0.41, ry: r() * 1.5, rx: (r() - 0.5) * 0.3, ph: r() * 6 };
    });
  }, []);
  const { anime } = useAmbiance();
  const temps = useRef(0);
  const o = useMemo(() => new THREE.Object3D(), []);
  const poser = () => {
    const s = 0.262 * Math.cbrt(Math.max(1e-4, solide));
    const flotte = Math.min(1, (1 - solide) * 4);
    places.forEach((p, i) => {
      const yf = niveau - s * 0.32 + (i >= 4 ? s * 0.55 * solide : 0) + 0.012 * Math.sin(temps.current * 1.6 + p.ph);
      o.position.set(p.x, p.y * (1 - flotte) + yf * flotte, p.z);
      o.rotation.set(p.rx, p.ry + 0.05 * flotte * Math.sin(temps.current * 0.7 + p.ph), p.rx);
      o.scale.setScalar(s);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  };
  useEffect(poser);
  useFrame((_, dt) => {
    if (!anime || solide > 0.999) return;
    temps.current += Math.min(dt, 0.05);
    poser();
  });
  return <instancedMesh ref={ref} args={[geoCube(), materiauGlace(), 7]} castShadow frustumCulled={false} renderOrder={2} />;
}

/** Solide en bloc (cire blanche, glace reformée) qui fond par ses bords. */
function Bloc({ solide, glace, hauteur }) {
  const k = Math.cbrt(Math.max(0, solide));
  if (solide <= 0.002) return null;
  return (
    <mesh position={[0, 0.03 + (hauteur * k) / 2 + (glace ? (1 - k) * hauteur * 0.9 : 0), 0]} scale={[k, k, k]} castShadow renderOrder={2} material={glace ? materiauGlace() : undefined}>
      <cylinderGeometry args={[0.395, 0.38, hauteur, 40, 3]} />
      {!glace && <meshStandardMaterial color="#f7f4ea" roughness={0.6} />}
    </mesh>
  );
}

function Bain({ actif }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.6 });
  const ref = useRef();
  useEffect(() => {
    const r = alea(33);
    const o = new THREE.Object3D();
    for (let i = 0; i < 46; i++) {
      const a = r() * 6.28;
      const d = 0.56 + r() * 0.24;
      o.position.set(Math.cos(a) * d, 0.1 + r() * 0.42, Math.sin(a) * d);
      o.rotation.set(r() * 3, r() * 3, r() * 3);
      o.scale.setScalar(0.15 + r() * 0.08);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <group position={[DANS_BAIN[0], 0, DANS_BAIN[2]]}>
      <mesh position={[0, 0.32, 0]} material={verre} renderOrder={7}>
        <cylinderGeometry args={[0.95, 0.92, 0.64, 48, 1, true]} />
      </mesh>
      <mesh position={[0, 0.015, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.92, 0.92, 0.03, 48]} />
        <meshPhysicalMaterial color="#dcebf2" roughness={0.1} transparent opacity={0.5} />
      </mesh>
      <instancedMesh ref={ref} args={[geoCube(), materiauGlace(), 46]} castShadow frustumCulled={false} />
      {actif && <Etiquette position={[0, -0.08, 1.05]}>glace et sel, −20 °C</Etiquette>}
    </group>
  );
}

/** Couvercle glacé sur son statif : la vapeur s'y liquéfie, l'eau coule dans le bécher de la balance. */
function Couvercle({ pose, bout }) {
  const ref = useRef();
  const but = pose ? 0 : 1;
  const v = useRef(but);
  const placer = () => {
    ref.current.position.set(0.02, 2.0 + 0.55 * v.current, -0.1);
    ref.current.rotation.set(0, -1.5 * v.current, 0);
  };
  useEffect(placer);
  useFrame((_, dt) => {
    if (Math.abs(but - v.current) < 0.002) return;
    v.current += (but - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 5));
    placer();
  });
  const verre = useVerre({ opacite: 0.2, bord: 0.7 });
  return (
    <group position={[-0.95, 0, -0.75]}>
      <Statif h={3.1} socle={[0.9, 0.7]} />
      <group ref={ref}>
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.18, 0.18, 0.18]} />
          <meshStandardMaterial color="#8d2f2a" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[0.26, 0, 0.18]} rotation={[0, -0.6, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.56, 12]} />
          <meshStandardMaterial color="#cfd4da" metalness={0.9} roughness={0.3} />
        </mesh>
        <group position={[0.95, 0, 0.75]} rotation={[0, 0, -0.16]}>
          <VerreMontre r={0.62} position={[0, -0.12, 0]} />
          <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.6, 0.02, 8, 48]} />
            <meshStandardMaterial color="#cfd4da" metalness={0.9} roughness={0.3} />
          </mesh>
          {[[-0.2, 0.1], [0.12, -0.16], [0.2, 0.18], [-0.05, -0.02], [-0.22, -0.2]].map(([x, z], i) => (
            <mesh key={i} geometry={geoCube()} material={materiauGlace()} position={[x, 0.08 + (i === 3 ? 0.18 : 0), z]} rotation={[0.2 * i, i, 0.1]} scale={0.24} castShadow />
          ))}
        </group>
        {/* tube qui conduit les gouttes */}
        <mesh position={[2.02, -0.34, 0.8]} rotation={[0, 0, 1.28]} material={verre} renderOrder={7}>
          <cylinderGeometry args={[0.045, 0.045, 1.05, 16, 1, true]} />
        </mesh>
      </group>
      {pose && bout && (
        <Particules
          nombre={16}
          taille={0.075}
          couleur="#9fd2f2"
          opacite={0.95}
          graine={5}
          init={(i, p, r, premier) => {
            p.s = premier ? r() : 0;
            p.v = 0.35 + r() * 0.25;
          }}
          maj={(p, dt) => {
            p.s += p.v * dt;
            const a = Math.min(1, p.s / 0.8);
            const b = Math.max(0, p.s - 0.8) / 0.2;
            p.x = 1.55 + 0.98 * a;
            p.y = 1.83 - 0.3 * a - 0.75 * b * b;
            p.z = 0.7;
            return p.s < 1;
          }}
        />
      )}
    </group>
  );
}

function Chauffe({ m, r, sel, actions }) {
  const { corps } = r;
  const becher = useRef();
  const but = m.mode === 'froid' ? DANS_BAIN : SUR_PLAQUE;
  const pos = useRef([...but]);
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 3.2);
    const p = pos.current;
    const d = Math.hypot(but[0] - p[0], but[2] - p[2]);
    for (const i of [0, 2]) p[i] += (but[i] - p[i]) * k;
    p[1] += ((d > 0.25 ? 1.05 : but[1]) - p[1]) * k * 1.4;
    becher.current.position.set(...p);
  });
  const total = r.masseSolide + r.masseLiquide;
  const solide = r.masseSolide / Math.max(1e-6, total);
  const eau = corps.id === 'eau';
  const refait = eau && m.courbe.some((p) => p.T > 0.4);
  const niveau = (total / 250) * (solide >= 1 ? 0 : 0.2 + 0.8 * Math.min(1, (1 - solide) * 2.2));
  const h = 0.02 + niveau * 1.05 * 0.86;
  const bout = r.phase === 'ebullition';
  const tMax = Math.max(12, Math.ceil(m.t / 60 / 6) * 6);
  const axeY = eau ? { min: -20, max: 120, pas: 20 } : { min: 0, max: 120, pas: 20 };
  const reperes = [];
  if (m.paliers.fusion?.juste) reperes.push({ y: corps.fusion, texte: `palier ${corps.fusion} °C`, couleur: '#7fd3ff' });
  if (m.paliers.ebullition?.juste) reperes.push({ y: corps.ebullition, texte: `palier ${corps.ebullition} °C`, couleur: '#ffb35c' });
  const points = [...m.courbe.map((p) => [p.t / 60, p.T]), [m.t / 60, r.T]];
  return (
    <>
      <Interactif nom="Plaque chauffante" rayon={1.05} hauteurNom={0.9} halo={false} actif={sel === 'plaque-chauffante'} onSelect={() => actions.voir('plaque-chauffante')}>
        <PlaqueChauffante scale={10} allumee={m.mode === 'chauffe'} />
      </Interactif>
      <Interactif nom="Bain froid" position={[0, 0, 0]} halo={false} hauteurNom={0.9} actif={sel === 'bain-froid'} onSelect={() => actions.voir('bain-froid')}>
        <Bain actif={m.mode === 'froid'} />
      </Interactif>
      <Interactif nom="Couvercle froid" halo={false} hauteurNom={2.5} actif={sel === 'couvercle-froid'} onSelect={() => actions.voir('couvercle-froid')}>
        <Couvercle pose={m.couvercle && m.mode !== 'froid'} bout={bout} />
      </Interactif>
      <group ref={becher} position={SUR_PLAQUE}>
        <Interactif nom="Bécher et thermomètre" halo={false} hauteurNom={1.4} actif={sel === 'thermometre-labo'} onSelect={() => actions.voir('thermometre-labo')}>
          <GrandBecher niveau={niveau} couleur={eau ? EAU : '#f3e8c4'} opacite={eau ? 0.42 : 0.55} />
          {eau && !refait ? solide > 0.002 && <Glacons solide={solide} niveau={h} /> : <Bloc solide={solide} glace={eau} hauteur={(total / 250) * 0.95} />}
          {bout && (
            <group scale={10}>
              <Ebullition rayon={0.036} hauteur={h / 10} force={1.4} vapeur={!m.couvercle} />
            </group>
          )}
          <group position={[-0.12, 0.12, 0.08]} rotation={[0, 0, 0.12]}>
            <ThermometreVerre T={r.T} l={2.1} />
          </group>
        </Interactif>
        <Etiquette position={[-0.72, 0.62, 0.3]} variante="fg-mesure">{`${fr(r.T, 1)} °C${r.changement ? ` · ${r.changement.split(',')[0]}` : ''}`}</Etiquette>
      </group>
      <Interactif nom="Balance" position={[1.95, 0, 0.15]} rayon={1.2} halo={false} hauteurNom={1.4} actif={sel === 'balance-labo'} onSelect={() => actions.voir('balance-labo')}>
        <BalanceElectronique texte={fr(m.recueilli, 1)}>
          <GrandBecher rayon={0.32} h={0.72} vmax={100} niveau={m.recueilli / 100} couleur={EAU} />
        </BalanceElectronique>
      </Interactif>
      <Interactif nom="Écran de mesure" position={[1.75, 0, -1.75]} halo={false} hauteurNom={3} actif={sel === 'ecran-mesure'} onSelect={() => actions.voir('ecran-mesure')}>
        <Moniteur
          l={3.3}
          h={2.15}
          pied={1.0}
          cle={`${m.corps}|${points.length}|${Math.round(m.t)}|${reperes.length}`}
          dessiner={(g, l, ht) => dessinerGraphe(g, l, ht, { axeX: { min: 0, max: tMax, pas: tMax > 24 ? 6 : tMax > 12 ? 3 : 2 }, axeY, titreX: 'temps (min)', titreY: `température (°C), ${corps.nom}`, reperes, series: [{ points, couleur: '#ff6b57' }, { points: points.slice(-1), couleur: '#ffffff', ronds: 9, l: 0 }] })}
        />
      </Interactif>
      <Interactif nom="Températures de fusion" position={[-2.75, 0, -1.6]} rotation={[0, 0.35, 0]} halo={false} hauteurNom={2.2} actif={sel === 'table-fusion'} onSelect={() => actions.voir('table-fusion')}>
        <Moniteur
          l={1.75}
          h={1.35}
          pied={0.3}
          cle={m.corps}
          dessiner={(g, l, ht) => {
            g.fillStyle = '#fdfbf4';
            g.fillRect(0, 0, l, ht);
            g.fillStyle = '#0a2257';
            g.fillRect(0, 0, l, ht * 0.2);
            g.fillStyle = '#ffffff';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.font = `800 ${ht * 0.095}px system-ui, sans-serif`;
            g.fillText('Température de fusion', l / 2, ht * 0.105, l * 0.94);
            TABLE_FUSION.forEach(([n, T], i) => {
              const y = ht * (0.32 + i * 0.18);
              g.fillStyle = i % 2 ? '#eef3fb' : '#ffffff';
              g.fillRect(0, y - ht * 0.09, l, ht * 0.18);
              g.fillStyle = '#16203a';
              g.font = `700 ${ht * 0.1}px system-ui, sans-serif`;
              g.textAlign = 'left';
              g.fillText(n, l * 0.06, y);
              g.textAlign = 'right';
              g.fillText(`${T} °C`, l * 0.94, y);
            });
          }}
        />
      </Interactif>
    </>
  );
}

const vueChauffe = (a) => ({ position: [0.35, 3.5, Math.max(9.4, 8.6 / a)], cible: [0.3, a < 1 ? 1.4 : 1.15, -0.2] });
const vuePhenomenes = (a) => ({ position: [0.28, a < 1 ? 8.5 : 6.4, Math.max(9.4, 9.2 / a)], cible: [0.28, 0.1, 0.15] });

export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche && m.poste === 'chauffe', (dt) => actions.passer(dt * 12));
  const chauffe = m.poste === 'chauffe';
  return (
    <SceneSVT api={api} cadrage={chauffe ? vueChauffe : vuePhenomenes} label={chauffe ? `Paillasse : ${r.corps.nom}, ${fr(r.T, 1)} °C, ${fr(MASSE - m.vapeur, 0)} g` : 'Table des huit phénomènes'} controles={{ min: 2, max: 16, polaire: 1.5 }} distanceVise={4}>
      <Laboratoire key={m.poste} table={chauffe ? [13, 9] : [14, 10]} plateau={chauffe ? 'resine' : 'bois'} etendueOmbres={6} soleil={[-0.45, 0.8, 0.5]} />
      {chauffe ? <Chauffe m={m} r={r} sel={sel} actions={actions} /> : <Phenomenes m={m} actions={actions} />}
    </SceneSVT>
  );
}

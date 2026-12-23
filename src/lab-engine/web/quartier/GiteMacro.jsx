'use client';
// Seau d'eau oublié, agrandi 50 fois et vu en coupe (SVT 6e, L9) : œufs, larves, nymphes puis
// adultes se succèdent en une dizaine de jours ; on peut couvrir ou vider le seau. À côté, une
// femelle anophèle géante dont on touche les parties.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { OEUFS_GITE, peuplement, stadeMoustique } from '@/lab-engine/models/quartier/atelier';
import { Etiquette, Exterieur, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { rythme, useCommandes } from '../svt3d/commandes';
import { Neem } from '../svt3d/flore';
import { ANCRES_ANOPHELE, Anophele, Larve, Nymphe, Oeufs, PARTIES_ANOPHELE } from '../svt3d/moustiques';
import { MurEnceinte } from '../svt3d/objets';
import { bois, repeter, sol, vaguelettes } from '../svt3d/textures';
import { Nuee, fondre } from '../svt3d/village';
import { materiauVerre } from '../svt3d/verrerie';

const T = 0.75;
const BLOC = { x: -0.92, l: 2.1, h: 0.62, p: 1.15 };
const GEANT = { x: 1.08, z: 0.12, e: 2.05 };
export const cadrageGite = (aspect) => {
  const d = Math.max(4.4, 6 / Math.max(0.55, aspect));
  return { position: [-0.1, T + 0.35 + d * 0.34, d * 0.94], cible: [-0.1, T + 0.32, 0] };
};

/** Valeur affichée qui rejoint `cible` à `vitesse` unités par seconde, par paliers de `pas`. */
function usePaliers(cible, vitesse, pas) {
  const { anime } = useAmbiance();
  const v = useRef(cible);
  const [vu, setVu] = useState(cible);
  useFrame((_, dt) => {
    if (v.current === cible) return;
    const d = Math.min(dt, 0.05) * vitesse * rythme();
    v.current = !anime || Math.abs(cible - v.current) <= d || (pas > 0.1 && cible < v.current) ? cible : v.current + Math.sign(cible - v.current) * d;
    const q = v.current === cible ? cible : Math.round(v.current / pas) * pas;
    if (q !== vu) setVu(q);
  });
  return vu;
}

function Table() {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 5, 2.4), roughness: 0.85 }), []);
  const pied = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('fonce'), 0.3, 1) }), []);
  return (
    <>
      <mesh position={[0.1, T - 0.04, 0]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[4.3, 0.08, 1.8]} />
      </mesh>
      {[-1.9, 2.1].flatMap((x) => [-0.8, 0.8].map((z) => (
        <mesh key={`${x}${z}`} position={[x, (T - 0.08) / 2, z]} material={pied} castShadow>
          <boxGeometry args={[0.1, T - 0.08, 0.1]} />
        </mesh>
      )))}
    </>
  );
}

/** Eau du seau en coupe : volume transparent, surface ridée, dépôt de terre et de feuilles au fond. */
function EauCoupe({ niveau }) {
  const { l, h, p } = BLOC;
  const mats = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(2.4, 1.3);
    n.needsUpdate = true;
    return {
      volume: new THREE.MeshPhysicalMaterial({ color: '#9fc4c0', transparent: true, opacity: 0.2, roughness: 0.1, depthWrite: false, envMapIntensity: 0.4 }),
      surface: new THREE.MeshPhysicalMaterial({ color: '#c6dedb', transparent: true, opacity: 0.16, roughness: 0.08, envMapIntensity: 0.5, normalMap: n, normalScale: new THREE.Vector2(0.25, 0.25), depthWrite: false, side: THREE.DoubleSide }),
      depot: new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 1.4, 0.8), color: '#8c7350' }),
    };
  }, []);
  useFrame((_, dt) => {
    mats.surface.normalMap.offset.x += Math.min(dt, 0.05) * 0.012;
  });
  const depot = useMemo(() => {
    const g = new THREE.PlaneGeometry(l - 0.02, p - 0.02, 50, 26);
    g.rotateX(-Math.PI / 2);
    const q = g.attributes.position;
    const r = alea(6);
    const b = Array.from({ length: 9 }, () => [(r() - 0.5) * l, (r() - 0.5) * p, 0.1 + r() * 0.25, 0.02 + r() * 0.03]);
    for (let i = 0; i < q.count; i++) q.setY(i, 0.02 + b.reduce((s, [x, z, R, k]) => s + k * Math.exp(-(((q.getX(i) - x) ** 2 + (q.getZ(i) - z) ** 2) / (R * R))), 0));
    g.computeVertexNormals();
    return g;
  }, [l, p]);
  const H = h * niveau;
  return (
    <>
      <mesh geometry={depot} material={mats.depot} receiveShadow />
      {niveau > 0.03 && (
        <>
          <mesh position={[0, H / 2, 0]} material={mats.volume} renderOrder={2}>
            <boxGeometry args={[l - 0.01, H, p - 0.01]} />
          </mesh>
          <mesh position={[0, H, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.surface} renderOrder={6}>
            <planeGeometry args={[l - 0.01, p - 0.01]} />
          </mesh>
        </>
      )}
    </>
  );
}

/** Parois du seau (plastique), vitre à l'avant. */
function Seau() {
  const { l, h, p } = BLOC;
  const H = h + 0.34;
  const geo = useMemo(() => {
    const b = (x, y, z) => new THREE.BoxGeometry(x, y, z);
    return fondre([
      [b(l + 0.1, 0.05, p + 0.1), '#5f86a3', [0, -0.025, 0]],
      [b(l + 0.1, H, 0.05), '#8fb3cb', [0, H / 2, -p / 2 - 0.025]],
      [b(0.05, H, p), '#84a9c2', [-l / 2 - 0.025, H / 2, 0]],
      [b(0.05, H, p), '#84a9c2', [l / 2 + 0.025, H / 2, 0]],
      [b(l + 0.16, 0.05, 0.1), '#a9c8dc', [0, H, -p / 2 - 0.03]],
      [b(0.1, 0.05, p + 0.05), '#a9c8dc', [-l / 2 - 0.03, H, 0]],
      [b(0.1, 0.05, p + 0.05), '#a9c8dc', [l / 2 + 0.03, H, 0]],
    ]);
  }, [l, p, H]);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.3 }), []);
  const verre = useMemo(() => materiauVerre({ opacite: 0.06, bord: 0.3 }), []);
  return (
    <>
      <mesh geometry={geo} material={mat} castShadow receiveShadow />
      <mesh position={[0, H / 2 - 0.1, p / 2 + 0.008]} material={verre} renderOrder={9}>
        <boxGeometry args={[l + 0.08, H - 0.2, 0.012]} />
      </mesh>
    </>
  );
}

/** Couvercle qui descend sur le seau. */
function Couvercle({ pose }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const y = BLOC.h + 0.38;
  useFrame((_, dt) => {
    if (!ref.current) return;
    const b = pose ? y : y + 1.6;
    ref.current.position.y += (b - ref.current.position.y) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 5) : 1);
    ref.current.visible = ref.current.position.y < y + 1.4;
  });
  return (
    <group ref={ref} position={[0, y + 1.6, 0]}>
      <mesh castShadow>
        <boxGeometry args={[BLOC.l + 0.2, 0.05, BLOC.p + 0.16]} />
        <meshPhysicalMaterial color="#3e86c4" roughness={0.4} transparent opacity={0.88} />
      </mesh>
      <mesh position={[0, 0.06, 0]} castShadow>
        <boxGeometry args={[0.4, 0.06, 0.1]} />
        <meshStandardMaterial color="#2c6aa0" />
      </mesh>
    </group>
  );
}

const PLACES = (() => {
  const r = alea(23);
  // Grille lâche : personne ne se chevauche.
  const l = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) l.push({ x: (i - 2.5) * 0.355 + (r() - 0.5) * 0.09, z: (j - 1.5) * 0.25 + (r() - 0.5) * 0.07, a: r() * 6.28, f: r(), ordre: r() });
  return l.sort((a, b) => a.ordre - b.ordre);
})();

function Habitants({ g, jour }) {
  const p = peuplement({ ...g, jour: Math.floor(jour + 0.001) });
  const y = BLOC.h;
  const s = stadeMoustique(jour).id;
  if (g.eau === 'videe' || (g.eau === 'couverte' && g.depuis === 0)) return null;
  const taille = s === 'larve' ? 0.2 + 0.6 * Math.min(1, (jour - 2) / 6) : 0.85;
  const vols = p.adulte;
  return (
    <>
      {s === 'oeuf' && (
        <group position={[0, y + 0.004, 0]}>
          <Oeufs nombre={OEUFS_GITE} rayon={0.46} graine={5} taille={1.7} />
        </group>
      )}
      {s === 'larve' && PLACES.slice(0, p.larve).map((q, i) => <Larve key={i} position={[q.x, y - 0.01, q.z]} rotation={[0, q.a, 0]} scale={taille} phase={q.f} plonge={0.32} />)}
      {s === 'nymphe' && PLACES.slice(0, p.nymphe).map((q, i) => <Nymphe key={i} position={[q.x, y - 0.01, q.z]} rotation={[0, q.a, 0]} scale={taille} phase={q.f} />)}
      {/* Quelques adultes viennent de sortir et sèchent leurs ailes ; les autres s'envolent. */}
      {s === 'adulte' && PLACES.slice(0, p.prisonniers ? 5 : 3).map((q, i) => <Anophele key={i} position={[q.x * 1.1, y + 0.005, q.z]} rotation={[0, q.a, 0]} scale={0.8} ombre={false} />)}
      {vols > 3 && <Nuee trajets={PLACES.slice(3, vols).map((q, i) => ({ de: [q.x, y + 0.5, q.z], vers: [q.x * 2 + (i % 2 ? 1 : -1) * 1.2, 1.9 + (i % 3) * 0.3, -1 - q.z] }))} taille={1.3} />}
    </>
  );
}

const CORPS = ['yeux', 'thorax', 'abdomen'];
/** Femelle anophèle géante : chaque partie se touche. */
function Geante({ choisie, vues, actions }) {
  const legendes = useCommandes((s) => s.legendes);
  const ref = useRef();
  const Partie = useMemo(
    () =>
      function Partie({ id, children }) {
        return (
          <group
            onClick={(e) => {
              e.stopPropagation();
              if (id !== 'corps') return actions.partie(id);
              const x = ref.current.worldToLocal(e.point.clone()).x;
              const d = (k) => Math.abs(ANCRES_ANOPHELE[k][0] - x) - (k === 'abdomen' ? 0.06 : 0);
              return actions.partie([...CORPS].sort((a, b) => d(a) - d(b))[0]);
            }}
          >
            {children}
          </group>
        );
      },
    [actions],
  );
  return (
    <group position={[GEANT.x, 0, GEANT.z]}>
      <mesh position={[0, 0.03, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.74, 0.78, 0.06, 64]} />
        <meshStandardMaterial color="#e6ddcd" roughness={0.75} />
      </mesh>
      <group ref={ref} position={[0, 0.06, 0]} rotation={[0, -0.35, 0]} scale={GEANT.e}>
        <Anophele Partie={Partie} choisie={choisie} />
        {Object.keys(PARTIES_ANOPHELE).map((k) => (
          <Etiquette key={k} position={ANCRES_ANOPHELE[k].map((v, i) => v + (i === 1 ? 0.03 : 0))} visible={legendes || choisie === k} variante={`cu-tag${choisie === k ? ' cu-tag--choisi' : ''}`}>
            {PARTIES_ANOPHELE[k].nom}
          </Etiquette>
        ))}
      </group>
      <Etiquette position={[0, 0.0, 0.86]} variante="cu-tag">
        anophèle femelle agrandie : {vues.length}/{Object.keys(PARTIES_ANOPHELE).length} parties
      </Etiquette>
    </group>
  );
}

export default function GiteMacro({ store, actions, api }) {
  const g = useStore(store, (s) => s.montage.atelier);
  const extra = useStore(store, (s) => s.extra) ?? {};
  const jour = usePaliers(g.jour, 2.2, 0.25);
  const niveau = usePaliers(g.eau === 'videe' ? 0 : 1, 0.8, 0.04);
  const s = stadeMoustique(g.jour);
  const p = peuplement(g);
  const { regard, vueAtelier = 0 } = extra;
  useEffect(() => {
    if (!api?.current || !vueAtelier) return;
    if (regard === 'seau') api.current.viser([BLOC.x, T + 0.45, 0], 2.9, [0.05, 0.5, 1]);
    else if (regard === 'moustique') api.current.viser([GEANT.x, T + 0.45, GEANT.z], 2.3, [0.05, 0.4, 1]);
    else api.current.recentrer();
  }, [regard, vueAtelier, api]);
  const texte = p.adulte ? `${p.adulte} moustiques se sont envolés` : p.prisonniers ? `${p.prisonniers} adultes enfermés sous le couvercle` : g.eau === 'videe' ? 'seau vidé : plus rien ne peut vivre' : g.eau === 'couverte' && g.depuis === 0 ? 'seau couvert : aucune ponte' : `${p.oeuf || p.larve || p.nymphe} ${s.nom}`;
  return (
    <>
      <Exterieur soleil={[-0.4, 0.8, 0.55]} etendueOmbres={4.5} sol="sable" cible={[0, 0.6, 0]} intensite={3.5} />
      <MurEnceinte position={[0, 0, -4.4]} longueur={16} hauteur={1.8} />
      <Neem position={[-5.4, 0, -5.6]} graine={12} scale={0.8} />
      <Table />
      <group position={[0, T, 0]}>
        <Interactif position={[BLOC.x, 0.05, 0]} onSelect={() => actions.regarder('seau')} nom="Seau oublié, vu en coupe" hauteurNom={1.15} halo={false}>
          <Seau />
          <EauCoupe niveau={niveau} />
          <Habitants g={g} jour={jour} />
          <Couvercle pose={g.eau === 'couverte'} />
        </Interactif>
        <Etiquette position={[BLOC.x, 1.35, 0]} variante="cu-tag cu-tag--choisi">
          <strong>Jour {g.jour}</strong> {texte}
        </Etiquette>
        <Geante choisie={extra.partie ?? null} vues={g.parties} actions={actions} />
      </group>
    </>
  );
}

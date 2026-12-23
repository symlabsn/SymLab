'use client';
// Laboratoire d'identification en 3D : sur la paillasse, la collection naturaliste (dix casiers
// garnis de coton, étiquetés), le plateau d'observation tournant sous une loupe éclairante (posé
// sur un négatoscope pour la radiographie) et la maquette des cinq milieux de vie, où viennent se
// ranger les animaux placés par l'élève.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { MILIEUX, NOM_MILIEU, SPECIMENS, bienPlace, specimen } from '@/lab-engine/models/classification/modele';
import { AnimauxProches } from '../svt3d/animaux-legers';
import { Etiquette, Interactif, Laboratoire, SceneSVT, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { Araignee, Cloporte, Criquet, Escargot, Roussette, SQUELETTE_MARGOUILLAT, SQUELETTE_ROUSSETTE, SQUELETTE_TILAPIA, SQUELETTE_TISSERIN, Squelette, Tilapia, Tisserin, VerDeTerre, useRadiographie } from '../svt3d/especes';
import { Grenouille, Lezard } from '../svt3d/faune';
import { Herbes, Neem } from '../svt3d/flore';
import { Eau, Pierre } from '../svt3d/objets';
import { bois, coton, metalBrosse, repeter, sol } from '../svt3d/textures';

/** Modèle 3D de chaque spécimen (taille réelle, tête vers +x) et ses échelles d'affichage. */
const MODELES = {
  'chauve-souris': { C: Roussette, casier: 0.17, plateau: 0.52, squelette: SQUELETTE_ROUSSETTE, rot: Math.PI / 2, incl: 0.7, haut: 0.05 },
  tisserin: { C: Tisserin, casier: 0.8, plateau: 2.1, squelette: SQUELETTE_TISSERIN },
  margouillat: { C: Lezard, casier: 0.23, plateau: 0.55, squelette: SQUELETTE_MARGOUILLAT },
  grenouille: { C: Grenouille, casier: 1.35, plateau: 3.2, squelette: { sculpture: 'grenouille-squelette' } },
  tilapia: { C: Tilapia, casier: 0.46, plateau: 1.1, squelette: SQUELETTE_TILAPIA },
  criquet: { C: Criquet, casier: 2.0, plateau: 3.9, rot: -0.3 },
  araignee: { C: Araignee, casier: 2.6, plateau: 6 },
  cloporte: { C: Cloporte, casier: 5.5, plateau: 13 },
  escargot: { C: Escargot, casier: 0.9, plateau: 2.1 },
  ver: { C: VerDeTerre, casier: 0.8, plateau: 2.5 },
};
/** Où pointent les étiquettes de la loupe (repère du spécimen, taille réelle), dans l'ordre des indices. */
const REPERES = {
  'chauve-souris': [[-0.03, 0.044, 0], [0.03, 0.04, -0.27], [0.073, 0.062, 0.0165]],
  tisserin: [[-0.012, 0.079, 0.018], [0.066, 0.085, 0], [0.0, 0.016, 0.0098]],
  margouillat: [[-0.02, 0.047, 0], [0.1, 0.006, 0.06], [-0.3, 0.011, 0.005]],
  grenouille: [[-0.004, 0.027, 0], [0.006, 0.0012, 0.052], [0.008, 0.02, 0.016]],
  tilapia: [[0.0, 0.1, 0.02], [-0.03, 0.135, 0], [0.068, 0.07, 0.02]],
  criquet: [[0.005, 0.002, 0.0098], [0.0156, 0.0172, 0], [0.0378, 0.0207, 0.006]],
  araignee: [[0.0086, 0.012, 0.0099], [-0.0082, 0.0126, 0], [0.0088, 0.0085, 0]],
  cloporte: [[-0.001, 0.0005, 0.0042], [0.0, 0.0024, 0], [0.0086, 0.0012, 0.0039]],
  escargot: [[0.045, 0.021, 0.01], [-0.02, 0.05, 0.014], [0.077, 0.0487, 0.0126]],
  ver: [[-0.055, 0.006, 0.002], [0.055, 0.006, 0.004], [0.0, 0.006, 0.0]],
};

const COLLECTION = { x: -0.5, z: -0.34, l: 0.175, p: 0.235 };
const casier = (i) => [COLLECTION.x + ((i % 5) - 2) * COLLECTION.l, 0.03, COLLECTION.z + (Math.floor(i / 5) - 0.5) * COLLECTION.p];
const PLATEAU = [0.06, 0.075, 0.32];
const MAQUETTE = { x: 0.72, z: -0.3 };
/** Zones de la maquette des milieux (centre relatif à la maquette). */
const ZONES = { mare: [-0.17, 0.2], fleuve: [0.24, 0.0], sol: [-0.2, -0.2], savane: [0.0, 0.24], arbre: [0.02, -0.24] };

function Specimen({ id, echelle, actif = true, radio = false, orienter = false }) {
  const M = MODELES[id];
  const ref = useRef();
  useRadiographie(ref, radio);
  const C = M.C;
  return (
    <group scale={echelle} rotation-y={orienter ? (M.rot ?? -0.45) : 0} position-y={orienter ? (M.haut ?? 0) * echelle : 0}>
      <group rotation-z={orienter ? (M.incl ?? 0) : 0}>
        <group ref={ref}>
          <AnimauxProches actif={actif}>
            <C actif={actif} />
          </AnimauxProches>
        </group>
        {radio && M.squelette && <Squelette {...M.squelette} />}
      </group>
    </group>
  );
}

/** Étiquette imprimée d'un casier (numéro et nom), en texture. */
function useEtiquette(n, nom) {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 72;
    const g = c.getContext('2d');
    g.fillStyle = '#f6f0e0';
    g.fillRect(0, 0, 256, 72);
    g.strokeStyle = '#7a5a3a';
    g.lineWidth = 3;
    g.strokeRect(4, 4, 248, 64);
    g.fillStyle = '#2b1f14';
    g.font = 'bold 26px Georgia, serif';
    g.fillText(`${n}.`, 14, 44);
    g.font = 'italic 22px Georgia, serif';
    g.fillText(nom.length > 17 ? `${nom.slice(0, 16)}…` : nom, 52, 44);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [n, nom]);
}

function Casier({ i, s, pose, onPoser }) {
  const p = casier(i);
  const etiquette = useEtiquette(i + 1, s.nom.replace(/ \(.*\)/, ''));
  return (
    <Interactif position={p} onSelect={onPoser} nom={`${i + 1}. ${s.nom}`} rayon={0.1} hauteurNom={0.12} halo={false}>
      <mesh position={[0, 0.004, 0.03]} receiveShadow>
        <boxGeometry args={[COLLECTION.l - 0.02, 0.008, COLLECTION.p - 0.08]} />
        <meshStandardMaterial {...repeter(coton(), 1, 1)} color="#f4f1ea" roughness={0.95} />
      </mesh>
      {!pose && (
        <group position={[0, 0.008, 0.035]} rotation={[0, 0.35, 0]}>
          <Specimen id={s.id} echelle={MODELES[s.id].casier} actif={false} />
        </group>
      )}
      {pose && (
        <mesh position={[0, 0.0095, 0.035]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.035, 0.04, 32]} />
          <meshBasicMaterial color="#c9a227" transparent opacity={0.7} />
        </mesh>
      )}
      <mesh position={[0, 0.01, -COLLECTION.p / 2 + 0.03]} rotation={[-Math.PI / 2 + 0.25, 0, 0]}>
        <planeGeometry args={[0.15, 0.042]} />
        <meshStandardMaterial map={etiquette} roughness={0.8} />
      </mesh>
    </Interactif>
  );
}

/** Boîte de collection en bois : fond, parois, cloisons, couvercle vitré relevé. */
function BoiteCollection() {
  const tex = useMemo(() => repeter(bois('fonce'), 1, 1), []);
  const L = COLLECTION.l * 5 + 0.04;
  const P = COLLECTION.p * 2 + 0.04;
  const h = 0.06;
  return (
    <group position={[COLLECTION.x, 0, COLLECTION.z]}>
      <mesh position={[0, 0.0125, 0]} receiveShadow castShadow>
        <boxGeometry args={[L, 0.025, P]} />
        <meshStandardMaterial {...tex} />
      </mesh>
      {[
        [0, h / 2, P / 2 - 0.01, L, h, 0.02],
        [0, h / 2, -P / 2 + 0.01, L, h, 0.02],
        [L / 2 - 0.01, h / 2, 0, 0.02, h, P],
        [-L / 2 + 0.01, h / 2, 0, 0.02, h, P],
        [0, h / 2 - 0.01, 0, L - 0.02, h - 0.02, 0.01],
        ...[-1.5, -0.5, 0.5, 1.5].map((k) => [k * COLLECTION.l, h / 2 - 0.01, 0, 0.01, h - 0.02, P - 0.02]),
      ].map(([x, y, z, a, b, c], k) => (
        <mesh key={k} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[a, b, c]} />
          <meshStandardMaterial {...tex} />
        </mesh>
      ))}
      {/* Couvercle vitré relevé contre le fond */}
      <group position={[0, h, -P / 2]} rotation={[-1.25, 0, 0]}>
        <mesh position={[0, 0, -P / 2]}>
          <boxGeometry args={[L, 0.012, P]} />
          <meshPhysicalMaterial color="#e8f1f4" roughness={0.04} clearcoat={1} transparent opacity={0.22} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}

/** Plateau d'observation : socle-négatoscope, disque tournant, loupe éclairante sur bras. */
function Plateau({ loupe, radio, children, etiquettes = null }) {
  const { anime } = useAmbiance();
  const disque = useRef();
  const metal = useMemo(() => repeter(metalBrosse(), 1, 1), []);
  useFrame(() => {
    if (anime && disque.current) disque.current.rotation.y = TEMPS.value * 0.25;
  });
  return (
    <group position={[PLATEAU[0], 0, PLATEAU[2]]}>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.06, 0.5]} />
        <meshStandardMaterial color="#3a4048" roughness={0.45} metalness={0.4} {...metal} />
      </mesh>
      <mesh position={[0, 0.0605, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.56, 0.44]} />
        <meshStandardMaterial color={radio ? '#0d1b2c' : '#cfd6de'} emissive={radio ? '#16324f' : '#000000'} emissiveIntensity={radio ? 0.8 : 0} roughness={0.3} />
      </mesh>
      <group ref={disque} position={[0, 0.062, 0]}>
        <mesh position={[0, 0.006, 0]} receiveShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.012, 64]} />
          <meshPhysicalMaterial color={radio ? '#0a1626' : '#dde1e6'} roughness={0.35} clearcoat={0.3} />
        </mesh>
        <group position={[0, 0.013, 0]}>
          {children}
          {etiquettes}
        </group>
      </group>
      {/* Bras articulé et loupe éclairante */}
      <group position={[0.24, 0, -0.26]} rotation={[0, -0.74, 0]}>
        <mesh position={[0, 0.012, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.08, 0.024, 32]} />
          <meshStandardMaterial color="#20252c" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.009, 0.009, 0.48, 12]} />
          <meshStandardMaterial color="#5d646d" roughness={0.3} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.49, 0.17]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 0.34, 12]} />
          <meshStandardMaterial color="#5d646d" roughness={0.3} metalness={0.8} />
        </mesh>
        <group position={[0, 0.46, 0.35]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.085, 0.016, 16, 48]} />
            <meshStandardMaterial color="#2f343a" emissive={loupe ? '#fff3d6' : '#000000'} emissiveIntensity={loupe ? 1.6 : 0} roughness={0.35} metalness={0.3} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.008, 48]} />
            <meshPhysicalMaterial color="#ffffff" roughness={0.02} clearcoat={1} transparent opacity={0.18} depthWrite={false} />
          </mesh>
          {loupe && <pointLight position={[0, -0.05, 0]} intensity={0.5} distance={0.9} decay={2} color="#fff4dd" />}
        </group>
      </group>
    </group>
  );
}

/** Maquette des cinq milieux, avec les animaux déjà placés. */
function Maquette({ c, onPlacer, actif }) {
  const solTex = useMemo(() => repeter(sol('terreau'), 0.5, 0.5), []);
  const sable = useMemo(() => repeter(sol('savane'), 0.5, 0.5), []);
  const boisTex = useMemo(() => repeter(bois('fonce'), 0.5, 0.5), []);
  const herbe = useMemo(() => (r) => [ZONES.savane[0] + (r() - 0.5) * 0.3, ZONES.savane[1] + (r() - 0.5) * 0.16], []);
  const ranges = (m) => SPECIMENS.filter((s) => c.milieux[s.id] === m);
  return (
    <group position={[MAQUETTE.x, 0, MAQUETTE.z]}>
      <mesh position={[0, 0.015, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.72, 0.03, 0.74]} />
        <meshStandardMaterial {...boisTex} />
      </mesh>
      <mesh position={[0, 0.031, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.68, 0.7]} />
        <meshStandardMaterial {...sable} />
      </mesh>
      {/* sol humide : terreau sombre, pierre plate, feuilles mortes */}
      <mesh position={[ZONES.sol[0], 0.033, ZONES.sol[1]]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.13, 32]} />
        <meshStandardMaterial {...solTex} color="#7a6450" />
      </mesh>
      <Pierre position={[ZONES.sol[0] - 0.05, 0.04, ZONES.sol[1] - 0.04]} rayon={0.045} graine={3} type="basalte" />
      {/* mare et fleuve */}
      <Eau rayon={0.1} position={[ZONES.mare[0], 0.034, ZONES.mare[1]]} couleur="#3d5a44" />
      <mesh position={[ZONES.fleuve[0] + 0.05, 0.034, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 0.7]} />
        <meshPhysicalMaterial color="#3f6f86" roughness={0.08} clearcoat={1} transparent opacity={0.9} />
      </mesh>
      <Herbes zone={herbe} nombre={260} hauteur={[0.02, 0.06]} largeur={0.003} teintes="seche" graine={4} />
      {/* arbre : neem miniature */}
      <Neem position={[ZONES.arbre[0] - 0.08, 0.03, ZONES.arbre[1] - 0.04]} scale={0.055} graine={7} densite={0.8} />
      {MILIEUX.map((m) => {
        const [x, z] = ZONES[m];
        const n = ranges(m);
        return (
          <group key={m}>
            <Interactif position={[x, 0.035, z]} onSelect={() => onPlacer(m)} nom={NOM_MILIEU[m]} rayon={0.1} hauteurNom={0.08} desactive={!actif}>
              <mesh visible={false}>
                <cylinderGeometry args={[0.11, 0.11, 0.04, 16]} />
              </mesh>
            </Interactif>
            {n.map((s, k) => (
              <group key={s.id} position={[x + (k - (n.length - 1) / 2) * 0.07, m === 'arbre' ? 0.22 : 0.036, z + (m === 'arbre' ? 0.04 : 0.02)]} rotation={[0, 0.6, 0]}>
                <Specimen id={s.id} echelle={MODELES[s.id].casier * 0.55} actif={false} />
                <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.028, 0.032, 24]} />
                  <meshBasicMaterial color={bienPlace(c, s.id) ? '#34c759' : '#ff3b30'} />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
}

function Contenu({ store, actions, api }) {
  const c = useStore(store, (s) => s.montage);
  const s = c.courant ? specimen(c.courant) : null;
  const premier = useRef(true);
  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    if (c.courant) api.current?.viser?.([PLATEAU[0], 0.14, PLATEAU[2]], c.loupe ? 0.62 : 0.95);
  }, [c.courant, c.loupe, api]);
  const M = s ? MODELES[s.id] : null;
  return (
    <>
      <Laboratoire table={[3.0, 1.9]} etendueOmbres={2.2} soleil={[-0.4, 0.85, 0.5]} />
      <BoiteCollection />
      {SPECIMENS.map((x, i) => (
        <Casier key={x.id} i={i} s={x} pose={c.courant === x.id} onPoser={() => actions.poser(x.id)} />
      ))}
      <Plateau
        loupe={c.loupe}
        radio={c.radiographie}
        etiquettes={
          s && c.loupe
            ? REPERES[s.id].map((p, k) => {
                const v = new THREE.Vector3(...p).applyEuler(new THREE.Euler(0, M.rot ?? -0.45, M.incl ?? 0, 'YZX'));
                return (
                  <Etiquette key={k} position={[v.x * M.plateau, (v.y + (M.haut ?? 0)) * M.plateau, v.z * M.plateau]} variante="sv-etiquette--valeur">
                    {s.indices[k]}
                  </Etiquette>
                );
              })
            : null
        }
      >
        {s && <Specimen key={s.id} id={s.id} echelle={M.plateau} radio={c.radiographie} orienter />}
      </Plateau>
      {s && (
        <Etiquette position={[PLATEAU[0], 0.02, PLATEAU[2] + 0.3]} variante="sv-etiquette--station">
          {s.nom} · taille réelle ≈ {String(s.tailleCm).replace('.', ',')} cm
        </Etiquette>
      )}
      <Maquette c={c} onPlacer={actions.placer} actif={!!s} />
      <Etiquette position={[COLLECTION.x, 0.36, COLLECTION.z - 0.4]}>Collection naturaliste</Etiquette>
      <Etiquette position={[MAQUETTE.x, 0.36, MAQUETTE.z - 0.3]}>Milieux de vie</Etiquette>
    </>
  );
}

const cadrage = (aspect) => {
  const d = Math.max(1.8, 0.98 / (0.344 * Math.max(0.45, aspect)));
  return { position: [0.08, d * 0.72, d * 0.66 + 0.25], cible: [0.08, 0.0, -0.1] };
};

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Laboratoire d’identification en 3D : collection naturaliste, plateau d’observation et maquette des milieux" controles={{ min: 0.25, max: 8, polaire: 1.35 }} distanceVise={0.9} exposition={0.78}>
      <Contenu store={store} actions={actions} api={api} />
    </SceneSVT>
  );
}

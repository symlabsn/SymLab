'use client';
// « Dans le sol » (SVT 6e, L10) : un bloc de terre très agrandi, vu en coupe, où un œuf d'ascaris
// mûrit ou non selon l'humidité, la chaleur et l'ombre ; à côté, le corps transparent dont on
// touche les organes, et deux vers adultes en vraie grandeur devant une règle.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { dureeMaturation, maturation, stadeOeuf } from '@/lab-engine/models/quartier/atelier';
import { ORGANES } from '@/lab-engine/models/quartier/chaine';
import { Etiquette, Exterieur, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { useCommandes } from '../svt3d/commandes';
import { ANCRES_CORPS, Ascaris, CorpsTransparent, Grains, OeufGeant, OeufsEntiers, PresentoirCorps } from '../svt3d/corps';
import { Neem } from '../svt3d/flore';
import { MurEnceinte } from '../svt3d/objets';
import { repeter, sol } from '../svt3d/textures';
import { T, Table, usePaliers } from './commun3d';

const BLOC = { x: -0.88, l: 1.7, h: 0.92, p: 0.7 };
const VERS = { x: 0.62, z: 0.6 };
const CORPS = { x: 0.98, z: -0.2 };
export const cadrageSol = (aspect) => {
  const d = Math.max(4.5, 6.1 / Math.max(0.55, aspect));
  return { position: [-0.15, T + 0.45 + d * 0.3, d * 0.95], cible: [-0.15, T + 0.45, 0] };
};

// Grains serrés autour d'une cavité où se trouve l'œuf ; quelques œufs entiers plus petits.
const { grains, oeufs, gouttes } = (() => {
  const r = alea(41);
  const g = [];
  const libre = (x, y) => (x / 0.36) ** 2 + ((y - 0.45) / 0.42) ** 2 > 1;
  for (let i = 0; i < 2600 && g.length < 420; i++) {
    const R = 0.035 + r() * r() * 0.1;
    const x = (r() - 0.5) * (BLOC.l - R * 1.6);
    const y = R * 0.7 + r() * (BLOC.h - R * 1.6);
    const z = BLOC.p / 2 - 0.02 - r() * 0.24;
    if (!libre(x * 0.92, y) || g.some(([a, b, c, S]) => (a - x) ** 2 + (b - y) ** 2 + (c - z) ** 2 < ((R + S) * 0.68) ** 2)) continue;
    g.push([x, y, z, R]);
  }
  const o = [[-0.62, 0.62, 0.1], [0.63, 0.28, 0.11], [0.6, 0.7, 0.09], [-0.58, 0.2, 0.1]].map(([x, y, R]) => [x, y, BLOC.p / 2 + 0.02, R]);
  const d = g.filter((_, i) => i % 4 === 0).map(([x, y, z, R]) => [x + R * 0.8, y - R * 0.5, z + R * 0.55, R * 0.32]);
  return { grains: g, oeufs: o, gouttes: d };
})();

function Gouttes() {
  const ref = useRef();
  useEffect(() => {
    const m = new THREE.Matrix4();
    gouttes.forEach(([x, y, z, R], i) => ref.current.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(R * 1.5, R, R * 1.1))));
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, gouttes.length]}>
      <sphereGeometry args={[1, 18, 12]} />
      <meshPhysicalMaterial color="#8fc6e6" roughness={0.04} clearcoat={1} transparent opacity={0.62} envMapIntensity={1.5} />
    </instancedMesh>
  );
}

/** Soleil et feuillage au-dessus du bloc : l'ombre protège l'œuf. */
function DessusDuSol({ ombre, chaud }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const feuilles = useMemo(() => {
    const r = alea(9);
    return Array.from({ length: 46 }, () => [(r() - 0.5) * 1.75, 0.2 + r() * 0.22, (r() - 0.5) * 0.7, r() * 6, 0.09 + r() * 0.07]);
  }, []);
  const geo = useMemo(() => {
    const f = new THREE.Shape();
    f.moveTo(0, -1);
    f.quadraticCurveTo(0.62, -0.2, 0, 1);
    f.quadraticCurveTo(-0.62, -0.2, 0, -1);
    const g = new THREE.ShapeGeometry(f, 10);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.abs(p.getX(i)) * 0.4 - p.getY(i) ** 2 * 0.18);
    g.computeVertexNormals();
    return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5c9436', side: THREE.DoubleSide, roughness: 0.65 }), []);
  useFrame((_, dt) => {
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 5) : 1;
    ref.current.position.y += ((ombre ? 0 : 1.6) - ref.current.position.y) * k;
    ref.current.visible = ref.current.position.y < 1.4;
  });
  return (
    <group position={[0, BLOC.h, 0]}>
      <group ref={ref}>
        {feuilles.map(([x, y, z, a, s], i) => (
          <mesh key={i} geometry={geo} material={mat} position={[x, y, z]} rotation={[-1.1 + (i % 5) * 0.16, a, a * 2]} scale={s} castShadow />
        ))}
        <mesh position={[0, 0.27, -0.05]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.014, 0.02, 1.7, 8]} />
          <meshStandardMaterial color="#7a5a36" roughness={0.9} />
        </mesh>
      </group>
      {!ombre && (
        <>
          <mesh position={[-0.6, 0.6, -0.25]}>
            <sphereGeometry args={[0.13, 32, 20]} />
            <meshBasicMaterial color={chaud ? '#ffd34a' : '#fff0b8'} toneMapped={false} />
          </mesh>
          <pointLight position={[-0.45, 0.55, 0.3]} intensity={chaud ? 3.4 : 2} distance={2.4} color="#ffe2a0" />
        </>
      )}
    </group>
  );
}

/** Thermomètre planté dans le bloc. */
function Thermometre({ chaud }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    const b = chaud ? 0.36 : 0.17;
    ref.current.scale.y += (b - ref.current.scale.y) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 3) : 1);
  });
  return (
    <group position={[-BLOC.l / 2 - 0.09, 0.12, BLOC.p / 2]}>
      <mesh position={[0, 0.3, -0.02]} castShadow>
        <boxGeometry args={[0.13, 0.66, 0.02]} />
        <meshStandardMaterial color="#f7f3ea" roughness={0.5} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[0.038, 0.08 + i * 0.055, -0.008]}>
          <boxGeometry args={[i % 2 ? 0.02 : 0.034, 0.005, 0.003]} />
          <meshBasicMaterial color="#33415c" />
        </mesh>
      ))}
      <mesh position={[0, 0.02, 0]}>
        <sphereGeometry args={[0.032, 20, 14]} />
        <meshPhysicalMaterial color="#d3262b" roughness={0.2} clearcoat={1} />
      </mesh>
      <group ref={ref} position={[0, 0.03, 0]} scale={[1, chaud ? 0.36 : 0.17, 1]}>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 1, 12]} />
          <meshPhysicalMaterial color="#d3262b" roughness={0.2} clearcoat={1} />
        </mesh>
      </group>
    </group>
  );
}

function BlocSol({ s, jour }) {
  const { l, h, p } = BLOC;
  const mats = useMemo(() => ({ fond: new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 1.6, 0.9) }), bac: new THREE.MeshStandardMaterial({ color: '#7a5532', roughness: 0.85 }) }), []);
  useEffect(() => {
    mats.fond.color.set(s.humide ? '#4a3625' : '#a98760');
  }, [s.humide, mats]);
  const m = maturation({ ...s, jour });
  const bloque = dureeMaturation(s) === Infinity;
  return (
    <>
      <mesh position={[0, h / 2, -0.14]} material={mats.fond} castShadow receiveShadow>
        <boxGeometry args={[l, h, p - 0.28]} />
      </mesh>
      <mesh position={[0, -0.005, 0.02]} material={mats.bac} castShadow receiveShadow>
        <boxGeometry args={[l + 0.1, 0.05, p + 0.14]} />
      </mesh>
      <Grains places={grains} mouille={s.humide} />
      {s.humide && <Gouttes />}
      <OeufsEntiers places={oeufs} />
      <group position={[0, 0.46, p / 2 - 0.1]}>
        <OeufGeant maturation={m} fletrie={bloque ? Math.min(1, jour / 21) : 0} scale={0.36} />
      </group>
      <DessusDuSol ombre={s.ombre} chaud={s.chaud} />
      <Thermometre chaud={s.chaud} />
    </>
  );
}

/** Corps transparent posé sur la table : chaque organe se touche. */
function Corps({ choisi, vus, actions }) {
  const legendes = useCommandes((x) => x.legendes);
  const Partie = useMemo(
    () =>
      function Partie({ id, children }) {
        return (
          <group
            onClick={(ev) => {
              ev.stopPropagation();
              actions.partie(id);
            }}
          >
            {children}
          </group>
        );
      },
    [actions],
  );
  return (
    <group position={[CORPS.x, 0, CORPS.z]}>
      <PresentoirCorps l={0.92} h={1.36} />
      <group rotation={[0, -Math.PI / 2, 0]} position={[0, 0.04, 0]}>
        <CorpsTransparent vers={4} choisi={choisi} Partie={Partie} />
        {Object.keys(ORGANES).map((k) => (
          <Etiquette key={k} position={ANCRES_CORPS[k]} visible={legendes || choisi === k} variante={`cu-tag${choisi === k ? ' cu-tag--choisi' : ''}`}>
            {ORGANES[k].nom}
          </Etiquette>
        ))}
      </group>
      <Etiquette position={[0, 0.2, 0.3]} variante="cu-tag">
        le corps : {vus.length}/{Object.keys(ORGANES).length} organes
      </Etiquette>
    </group>
  );
}

/** Plateau avec une femelle et un mâle en vraie grandeur, devant une règle de 30 cm. */
function Vers() {
  const map = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1200;
    c.height = 120;
    const x = c.getContext('2d');
    x.fillStyle = '#f6e7b4';
    x.fillRect(0, 0, 1200, 120);
    x.fillStyle = '#2a2f3c';
    x.font = 'bold 30px sans-serif';
    x.textAlign = 'center';
    for (let i = 0; i <= 300; i++) {
      const u = 30 + (i / 300) * 1140;
      x.fillRect(u, 0, i % 10 ? 1.4 : 2.6, i % 10 ? (i % 5 ? 20 : 30) : 44);
      if (i % 50 === 0) x.fillText(String(i / 10), u, 84);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  return (
    <>
      <mesh position={[0, 0.008, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.44, 0.016, 0.24]} />
        <meshPhysicalMaterial color="#23405f" roughness={0.45} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, 0.019, 0.085]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.316, 0.032]} />
        <meshStandardMaterial map={map} roughness={0.6} />
      </mesh>
      <Ascaris position={[0, 0.02, -0.05]} graine={2} />
      <Ascaris sexe="male" position={[0, 0.02, 0.025]} graine={4} />
    </>
  );
}

export default function SolMacro({ store, actions, api }) {
  const s = useStore(store, (x) => x.montage.atelier);
  const extra = useStore(store, (x) => x.extra) ?? {};
  const jour = usePaliers(s.jour, 5, 0.5);
  const { regard, vueAtelier = 0 } = extra;
  useEffect(() => {
    if (!api?.current || !vueAtelier) return;
    if (regard === 'oeuf') api.current.viser([BLOC.x, T + 0.52, 0.1], 2.7, [0.05, 0.22, 1]);
    else if (regard === 'corps') api.current.viser([CORPS.x, T + 0.9, CORPS.z], 1.55, [-0.05, 0.12, 1]);
    else if (regard === 'vers') api.current.viser([VERS.x, T + 0.02, VERS.z], 0.85, [0, 0.95, 0.75]);
    else api.current.recentrer();
  }, [regard, vueAtelier, api]);
  const m = maturation(s);
  const bloque = dureeMaturation(s) === Infinity;
  return (
    <>
      <Exterieur soleil={[-0.4, 0.8, 0.55]} etendueOmbres={4.5} sol="sable" cible={[0, 0.6, 0]} intensite={3.4} />
      <MurEnceinte position={[0, 0, -4.4]} longueur={16} hauteur={1.8} />
      <Neem position={[-5.4, 0, -5.6]} graine={12} scale={0.8} />
      <Table />
      <group position={[0, T, 0]}>
        <Interactif position={[BLOC.x, 0.03, 0]} onSelect={() => actions.regarder('oeuf')} nom="Terre très agrandie, vue en coupe" hauteurNom={0.98} halo={false}>
          <BlocSol s={s} jour={jour} />
        </Interactif>
        <Etiquette position={[BLOC.x, 1.62, 0]} variante="cu-tag cu-tag--choisi">
          <strong>Jour {s.jour}</strong> {bloque && s.jour ? `sol ${s.humide ? 'en plein soleil' : 'sec'} : l’œuf ne mûrit pas` : stadeOeuf(m)}
        </Etiquette>
        <Corps choisi={extra.partie ?? null} vus={s.parties} actions={actions} />
        <Interactif position={[VERS.x, 0, VERS.z]} rotation={[0, -0.12, 0]} onSelect={() => actions.regarder('vers')} nom="Ascaris adultes en vraie grandeur : femelle, puis mâle" hauteurNom={0.16} halo={false}>
          <Vers />
        </Interactif>
      </group>
    </>
  );
}

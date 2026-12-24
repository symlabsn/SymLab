'use client';
// Deux appareils de proportionnalité à côté d'un grand tableau graphique : la pompe qui remplit un
// bidon gradué, et le treuil d'un puits vu en coupe, dont le seau descend quand on tourne.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { nombre } from '@/lab-engine/models/lineaire/moteur';
import { valeur } from '@/lab-engine/models/rationnels/fraction';
import { TableauGraphique } from '../commun/TableauGraphique';
import { useAnime } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { fbm2 } from '../svt3d/bruit';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { bois, enduit, fabriquer, metalBrosse, repeter, sol } from '../svt3d/textures';
import { Maison } from '../svt3d/village';
import { CarRapide, Moto } from '../svt3d/vehicules';
import { useEcran } from '../svt3d/verrerie';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const peint = (c) => mat(`p${c}`, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.2 }));
const caoutchouc = () => mat('caoutchouc', () => new THREE.MeshStandardMaterial({ color: '#17191c', roughness: 0.7 }));
const acier = () => mat('acier', () => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#b9c0c6', metalness: 0.85, roughness: 0.35 }));
const beton = () => mat('beton', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#bdb9b0'), 4, 3), roughness: 0.95 }));
const brun = () => mat('brun', () => new THREE.MeshStandardMaterial({ ...repeter(bois('sombre'), 1, 1.5), roughness: 0.85 }));

// ——— Pompe et bidon ——————————————————————————————————————————————————————————————————————————

const BIDON = { l: 0.56, h: 0.92, p: 0.36 };
function useVersement(x, vitesse = 1.6) {
  const v = useRef(x);
  const ref = useRef({ v: x, coule: false });
  useAnime((t, dt) => {
    const d = x - v.current;
    v.current = t ? v.current + Math.sign(d) * Math.min(Math.abs(d), dt * vitesse) : x;
    ref.current.v = v.current;
    ref.current.coule = d > 0.02 && t > 0;
  });
  return ref;
}
function Bidon({ x, max, uni }) {
  const etat = useVersement(x);
  const eau = useRef();
  const jet = useRef();
  const tex = useEcran(
    (c, l, h) => {
      c.clearRect(0, 0, l, h);
      c.fillStyle = '#12233f';
      c.textAlign = 'right';
      c.textBaseline = 'middle';
      for (let k = 0; k <= max; k++) {
        const y = h - (k / max) * h * 0.9 - 4;
        c.fillRect(0, y - 3, k % 2 ? 46 : 80, 6);
        if (k % 2 === 0) {
          c.font = '800 46px system-ui, sans-serif';
          c.fillText(String(k), 170, y);
        }
      }
    },
    `${max}`,
    { largeur: 180, hauteur: 640 },
  );
  useAnime(() => {
    const k = etat.current.v / max;
    if (eau.current) {
      eau.current.scale.y = Math.max(0.002, k * 0.9);
      eau.current.visible = k > 0.003;
    }
    if (jet.current) jet.current.visible = etat.current.coule;
  });
  const { l, h, p } = BIDON;
  return (
    <group position={[0.92, 0.12, 0.42]}>
      <mesh ref={eau} geometry={mat('g-eau', () => new THREE.BoxGeometry(BIDON.l - 0.04, BIDON.h, BIDON.p - 0.04).translate(0, BIDON.h / 2, 0))}>
        <meshPhysicalMaterial color={uni === 'gazole' ? '#d9a13a' : '#e8762c'} transparent opacity={0.85} roughness={0.1} />
      </mesh>
      <mesh position={[0, h / 2, 0]} castShadow renderOrder={3}>
        <boxGeometry args={[l, h, p]} />
        <meshPhysicalMaterial color="#f6f1dc" transparent opacity={0.28} roughness={0.25} clearcoat={0.6} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-l / 2 + 0.16, h / 2, p / 2 + 0.004]} renderOrder={4}>
        <planeGeometry args={[0.26, h]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0.12, h + 0.05, 0]} material={peint('#f6f1dc')} castShadow>
        <cylinderGeometry args={[0.075, 0.09, 0.11, 24]} />
      </mesh>
      <mesh position={[-0.14, h + 0.03, 0]} rotation={[0, 0, 0]} material={peint('#e7dfc2')} castShadow>
        <torusGeometry args={[0.11, 0.028, 10, 24, Math.PI]} />
      </mesh>
      <mesh ref={jet} position={[0.12, h * 0.62, 0]} visible={false}>
        <cylinderGeometry args={[0.012, 0.016, h * 0.8, 10]} />
        <meshPhysicalMaterial color="#f0a24c" transparent opacity={0.8} roughness={0.1} />
      </mesh>
      {/* Pistolet posé dans le goulot. */}
      <group position={[0.12, h + 0.1, 0]} rotation={[0, 0, -0.5]}>
        <mesh material={acier()} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 14]} />
        </mesh>
        <mesh position={[0, 0.2, 0]} material={peint('#1d2126')} castShadow>
          <boxGeometry args={[0.09, 0.17, 0.08]} />
        </mesh>
        <mesh position={[-0.1, 0.24, 0]} rotation={[0, 0, 0.5]} material={peint('#1d2126')} castShadow>
          <boxGeometry args={[0.2, 0.05, 0.06]} />
        </mesh>
      </group>
    </group>
  );
}
function Pompe({ m, r, actions, actif }) {
  const e = useEcran(
    (c, l, h) => {
      c.fillStyle = '#0d1512';
      c.fillRect(0, 0, l, h);
      c.textBaseline = 'middle';
      for (const [i, t, v] of [[0, 'VOLUME (L)', fr(m.x, 1)], [1, 'PRIX (F)', nombre(r.y)]]) {
        c.fillStyle = '#7f988c';
        c.textAlign = 'left';
        c.font = '700 34px system-ui, sans-serif';
        c.fillText(t, 26, h * (0.14 + i * 0.5));
        c.fillStyle = '#ffb347';
        c.textAlign = 'right';
        c.font = '700 92px ui-monospace, monospace';
        c.fillText(v, l - 24, h * (0.35 + i * 0.5));
      }
    },
    `${m.x}${m.poste}`,
    { largeur: 512, hauteur: 330 },
  );
  const tuyau = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.34, 1.35, 0.05], [0.62, 1.2, 0.1], [0.7, 0.75, 0.2], [0.74, 1.05, 0.4], [0.84, 1.42, 0.42], [0.96, 1.4, 0.42]].map((p) => new THREE.Vector3(...p))), 50, 0.026, 10), []);
  const c = m.poste === 'gazole' ? '#1f63c4' : '#c8352a';
  return (
    <Interactif nom={r.poste.nom} hauteurNom={2.25} rayon={0.8} actif={actif} onSelect={() => actions.voir('pompe-volume')}>
      <mesh position={[0.35, 0.06, 0.15]} material={beton()} receiveShadow castShadow>
        <boxGeometry args={[2.3, 0.12, 1.5]} />
      </mesh>
      <mesh position={[0, 1.02, 0]} material={peint('#f4f5f3')} castShadow receiveShadow>
        <boxGeometry args={[0.72, 1.82, 0.5]} />
      </mesh>
      <mesh position={[0, 0.45, 0.01]} material={peint(c)} castShadow>
        <boxGeometry args={[0.74, 0.7, 0.5]} />
      </mesh>
      <mesh position={[0, 1.98, 0]} material={peint(c)} castShadow>
        <boxGeometry args={[0.86, 0.2, 0.58]} />
      </mesh>
      <mesh position={[0, 1.42, 0.255]}>
        <planeGeometry args={[0.6, 0.42]} />
        <meshBasicMaterial map={e} toneMapped={false} />
      </mesh>
      <mesh geometry={tuyau} material={caoutchouc()} castShadow />
      <Bidon x={m.x} max={r.poste.xMax} uni={m.poste} />
    </Interactif>
  );
}

function Station({ m, r, actions, sel }) {
  const toit = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f3f4f1', roughness: 0.5, clearcoat: 0.3 }), []);
  return (
    <>
      <Exterieur soleil={[-0.42, 0.7, 0.62]} etendueOmbres={7} brume={[30, 110]} />
      <mesh position={[0, 0.005, 0.5]} rotation={[-Math.PI / 2, 0, 0]} material={beton()} receiveShadow>
        <planeGeometry args={[16, 9]} />
      </mesh>
      {/* Auvent de la station, derrière. */}
      <group position={[0, 0, -4.4]}>
        <mesh position={[0, 3.7, 0]} material={toit} castShadow receiveShadow>
          <boxGeometry args={[10, 0.45, 4]} />
        </mesh>
        <mesh position={[0, 3.7, 2.02]} material={peint(m.poste === 'gazole' ? '#1f63c4' : '#c8352a')}>
          <boxGeometry args={[10.02, 0.16, 0.03]} />
        </mesh>
        {[-3.6, 3.6].map((x) => (
          <mesh key={x} position={[x, 1.75, 0]} material={toit} castShadow>
            <cylinderGeometry args={[0.16, 0.16, 3.5, 24]} />
          </mesh>
        ))}
        <CarRapide position={[1.6, 0, 0.2]} rotation={[0, 0.06, 0]} />
      </group>
      <group position={[-2.35, 0, 0.35]}>
        <Pompe m={m} r={r} actions={actions} actif={sel === 'pompe-volume'} />
        <Habitant qui="homme" allure={1} pose="montrer" position={[-0.95, 0, 0.1]} rotation={[0, -0.75, 0]} />
      </group>
      <Moto couleur="#1f7a5a" position={[-0.55, 0.01, -1.7]} rotation={[0, 0.2, 0]} />
      <Neem position={[-7.5, 0, -5]} />
      <Baobab position={[9, 0, -12]} scale={0.9} />
    </>
  );
}

// ——— Puits en coupe ——————————————————————————————————————————————————————————————————————————

/** Un mètre de profondeur fait 0,42 unité ; un tour d'enroulement se voit sur le tambour. */
const P = 0.42;
const FOND = 12.4 * P;
const texCoupe = () =>
  fabriquer(
    'coupe-terrain',
    (u, v, o) => {
      const w = v + (fbm2(u * 6, v * 3, { octaves: 3 }) - 0.0) * 0.05;
      const n = fbm2(u * 40, v * 40, { periode: 40, octaves: 4 });
      const c = w < 0.12 ? [0.66, 0.5, 0.3] : w < 0.42 ? [0.72, 0.42, 0.24] : w < 0.72 ? [0.8, 0.66, 0.42] : [0.58, 0.55, 0.47];
      const k = 0.86 + n * 0.3;
      o.c = c.map((x) => x * k);
      o.h = 0.5 + n * 0.5;
      o.r = 1;
    },
    { relief: 2.4, repeter: false, largeur: 1024, hauteur: 512 },
  );
const texMoellon = () =>
  fabriquer(
    'moellon',
    (u, v, o) => {
      const r = Math.floor(v * 16);
      const x = (u * 8 + (r % 2) * 0.5) % 1;
      const y = (v * 16) % 1;
      const j = Math.min(1, Math.min(x, 1 - x, y, 1 - y) * 9);
      const n = fbm2(u * 30, v * 30, { periode: 30, octaves: 3 });
      const k = (0.62 + n * 0.25) * (0.55 + 0.45 * j);
      o.c = [k * 0.98, k * 0.94, k * 0.86];
      o.h = j * 0.7 + n * 0.3;
      o.r = 0.95;
    },
    { relief: 3 },
  );
function Treuil({ m, r, actions, actif }) {
  const seau = useRef();
  const corde = useRef();
  const axe = useRef();
  const etat = useVersement(m.x, 2.4);
  const a = valeur(r.poste.a);
  useAnime(() => {
    const y = 0.95 + a * etat.current.v * P;
    if (seau.current) seau.current.position.y = y;
    if (corde.current) {
      corde.current.position.y = (1.75 + y + 0.42) / 2;
      corde.current.scale.y = Math.max(0.01, 1.75 - y - 0.42);
    }
    if (axe.current) axe.current.rotation.x = etat.current.v * Math.PI * 2;
  });
  const regle = useEcran(
    (c, l, h) => {
      c.fillStyle = '#fbfcfa';
      c.fillRect(0, 0, l, h);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      for (let k = 0; k <= 12; k++) {
        const y = 40 + (k / 12) * (h - 80);
        c.fillStyle = k % 2 ? '#c22f25' : '#1553c1';
        if (k < 12) c.fillRect(0, y, 26, (h - 80) / 12);
        c.fillStyle = '#12233f';
        c.fillRect(26, y - 4, 46, 8);
        if (k % 2 === 0) {
          c.font = '800 62px system-ui, sans-serif';
          c.fillText(k ? `−${k}` : '0', 132, y);
        }
      }
    },
    'regle-puits',
    { largeur: 200, hauteur: 1400 },
  );
  const puitsMat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(texMoellon(), 2, 3), side: THREE.BackSide }), []);
  const margelle = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(texMoellon(), 2, 0.4), side: THREE.DoubleSide }), []);
  return (
    <Interactif nom={r.poste.nom} hauteurNom={2.4} halo={false} actif={actif} onSelect={() => actions.voir('treuil-puits')}>
      {/* Demi-puits ouvert vers l'élève. */}
      <mesh position={[0, -FOND / 2, 0]} rotation={[0, Math.PI / 2, 0]} material={puitsMat} receiveShadow>
        <cylinderGeometry args={[0.78, 0.78, FOND, 40, 1, true, 0, Math.PI]} />
      </mesh>
      <mesh position={[0, 0.32, 0]} rotation={[0, Math.PI / 2, 0]} material={margelle} castShadow receiveShadow>
        <cylinderGeometry args={[0.86, 0.9, 0.64, 40, 1, true, 0, Math.PI]} />
      </mesh>
      <mesh position={[0, 0.64, 0]} rotation={[-Math.PI / 2, 0, 0]} material={beton()} castShadow>
        <ringGeometry args={[0.74, 0.94, 40, 1, 0, Math.PI]} />
      </mesh>
      <mesh position={[0, -FOND + 0.12, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.77, 40, 0, Math.PI]} />
        <meshPhysicalMaterial color="#2f6f86" roughness={0.05} clearcoat={1} />
      </mesh>
      <mesh position={[0.62, -FOND / 2 + 0.05, 0.03]}>
        <planeGeometry args={[0.36, 12 * P * (1400 / 1320)]} />
        <meshBasicMaterial map={regle} toneMapped={false} />
      </mesh>
      {/* Portique, tambour et manivelle. */}
      {[-1.02, 1.02].map((x) => (
        <mesh key={x} position={[x, 1, -0.05]} material={brun()} castShadow>
          <boxGeometry args={[0.12, 2.1, 0.12]} />
        </mesh>
      ))}
      <group ref={axe} position={[0, 1.8, -0.05]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={brun()} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 1.9, 28]} />
        </mesh>
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} position={[-0.22 + i * 0.055, 0, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <torusGeometry args={[0.145, 0.026, 8, 24]} />
            <meshStandardMaterial color="#d8c48f" roughness={0.95} />
          </mesh>
        ))}
        <mesh position={[1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={acier()} castShadow>
          <cylinderGeometry args={[0.028, 0.028, 0.36, 14]} />
        </mesh>
        <mesh position={[1.36, 0.2, 0]} material={acier()} castShadow>
          <boxGeometry args={[0.04, 0.44, 0.05]} />
        </mesh>
        <mesh position={[1.5, 0.4, 0]} rotation={[0, 0, Math.PI / 2]} material={peint('#c8352a')} castShadow>
          <cylinderGeometry args={[0.038, 0.038, 0.26, 16]} />
        </mesh>
      </group>
      <mesh ref={corde} position={[0, 1, 0.08]}>
        <cylinderGeometry args={[0.014, 0.014, 1, 8]} />
        <meshStandardMaterial color="#d8c48f" roughness={0.95} />
      </mesh>
      <group ref={seau} position={[0, 0.95, 0.08]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.15, 0.32, 28, 1, true]} />
          <meshPhysicalMaterial color="#202327" roughness={0.45} clearcoat={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.15, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.02, 24]} />
          <meshStandardMaterial color="#202327" />
        </mesh>
        <mesh position={[0, 0.16, 0]} castShadow>
          <torusGeometry args={[0.2, 0.012, 8, 28, Math.PI]} />
          <meshStandardMaterial color="#8f979d" metalness={0.8} roughness={0.35} />
        </mesh>
        <Etiquette position={[-0.62, -0.02, 0.1]} variante="fg-aire">{`${nombre(r.y)} m`}</Etiquette>
      </group>
      <Etiquette position={[1.45, 2.42, 0]} variante="fg-mesure">{`${m.x} tour${m.x > 1 ? 's' : ''}`}</Etiquette>
    </Interactif>
  );
}
const herbe = (r) => [(r() - 0.5) * 15, -1.3 - r() * 4];
function Coupe({ m, r, actions, sel }) {
  const terre = useMemo(() => new THREE.MeshStandardMaterial({ ...texCoupe() }), []);
  const dessus = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('terre'), 12, 8), roughness: 1 }), []);
  // Paroi verticale, avec l'ouverture du puits.
  const paroi = useMemo(() => {
    const [g0, d0, bas] = [PX - 0.78, PX + 0.78, -FOND - 0.5];
    const s = new THREE.Shape([[-9, bas], [9, bas], [9, 0], [d0, 0], [d0, -FOND], [g0, -FOND], [g0, 0], [-9, 0]].map((p) => new THREE.Vector2(...p)));
    const g = new THREE.ShapeGeometry(s);
    const p = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 9) / 18, 1 + p.getY(i) / (FOND + 0.5));
    return g;
  }, []);
  return (
    <>
      <Exterieur soleil={[-0.38, 0.6, 0.72]} etendueOmbres={9} solVisible={false} brume={[30, 110]} cible={[0, -1.5, 0]} />
      <mesh position={[0, 0, -30]} rotation={[-Math.PI / 2, 0, 0]} material={dessus} receiveShadow>
        <planeGeometry args={[90, 60]} />
      </mesh>
      <mesh geometry={paroi} material={terre} receiveShadow />
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 27, -FOND / 2 - 0.25, 0]} material={terre}>
          <planeGeometry args={[36, FOND + 0.5]} />
        </mesh>
      ))}
      <mesh position={[0, -FOND - 0.5, 20]} rotation={[-Math.PI / 2, 0, 0]} material={dessus} receiveShadow>
        <planeGeometry args={[90, 40]} />
      </mesh>
      <group position={[PX, 0, -0.002]}>
        <Treuil m={m} r={r} actions={actions} actif={sel === 'treuil-puits'} />
        <Habitant qui="femme" allure={0} pose="puiser" position={[1.75, 0, -0.55]} rotation={[0, -2.6, 0]} />
      </group>
      <Maison n={2} position={[-5.2, 0, -6]} rotation={[0, 0.3, 0]} />
      <Neem position={[1.2, 0, -7.5]} graine={5} />
      <Baobab position={[7.4, 0, -9]} scale={0.85} />
      <Herbes zone={herbe} nombre={300} />
    </>
  );
}
const PX = -2.1;

const POSES = { pompe: { position: [1.55, 1.95, 0.1], rotation: [0, -0.1, 0] }, puits: { position: [1.75, -2.2, 0.28], rotation: [0, -0.05, 0] } };
const vues = {
  pompe: (aspect) => ({ position: [0.2, 2.1, Math.max(8.9, 9.4 / aspect)], cible: [0.2, 1.4, 0] }),
  puits: (aspect) => ({ position: [0, 0.4, Math.max(13.2, 10.4 / aspect)], cible: [-0.1, -1.2, 0] }),
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const p = r.poste;
  const pompe = p.appareil === 'pompe';
  const k = m.trace;
  const bout = k === null ? 0 : Math.min(p.axeX.max, k ? Math.abs((k > 0 ? p.axeY.max : p.axeY.min) / k) : p.axeX.max);
  const cote = pompe ? 1 : -1;
  return (
    <SceneSVT key={p.appareil} api={api} cadrage={vues[p.appareil]} label={`${p.nom} et tableau graphique`} controles={{ min: 2, max: 22, polaire: 1.6 }}>
      {pompe ? <Station m={m} r={r} actions={actions} sel={sel} /> : <Coupe m={m} r={r} actions={actions} sel={sel} />}
      <TableauGraphique
        monde={POSES[p.appareil]}
        axeX={p.axeX}
        axeY={p.axeY}
        l={pompe ? 2.55 : 3}
        h={pompe ? 2.2 : 2.6}
        marge={pompe ? 0.62 : 0.42}
        pieds={pompe ? 0.7 : 1.4}
        titreX={`${p.nomX} (${p.ux})`}
        titreY={`${p.nomY} (${p.uy})`}
        onTouche={() => actions.voir('tableau-graphique')}
        points={[
          ...m.points.map((o, i) => ({ x: valeur(o.x), y: valeur(o.y), couleur: o.source === 'somme' ? '#8e44ad' : '#1553c1', label: i >= m.points.length - 2 ? `(${nombre(o.x)} ; ${nombre(o.y)})` : null, variante: o.source === 'somme' ? 'fg-aire' : 'fg-mesure', ecart: [0.05, 0.2 * cote, 0.05] })),
          { x: m.x, y: valeur(r.y), couleur: '#f07b22', r: 0.042 },
        ]}
        droites={k === null ? [] : [{ de: [0, 0], vers: [bout, k * bout], couleur: m.traceJuste ? '#1f9d4d' : '#d2422f' }]}
        poignee={{ x: p.poignee, y: (k ?? valeur({ n: p.axeY.max + p.axeY.min, d: 4 }) / p.poignee) * p.poignee, onGlisse: (_x, y) => actions.tracer(y), onTouche: () => actions.voir('cordon-droite'), couleur: m.traceJuste ? '#1f9d4d' : '#f0a51e' }}
      />
    </SceneSVT>
  );
}

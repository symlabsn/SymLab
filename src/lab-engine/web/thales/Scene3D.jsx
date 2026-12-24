'use client';
// Trois chantiers en plein air : les ombres du jalon et de l'arbre, la visée au-dessus du fleuve,
// l'étal pliant. Les ombres au sol sont celles de la lumière de la scène.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { HEURES, JALON, LARGEUR, OBJETS, etal, fleuve, ombre } from '@/lab-engine/models/thales/modele';
import { useSuivi } from '../cadre/pieces';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { Eau } from '../commun/eau';
import { Ardoise, Mangue, matBois } from '../commun/marche';
import { AntenneTreillis, JalonRaye, Minaret, Piquet, Ronier, Ruban, Trait } from '../commun/mesures';
import { Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { sol, repeter } from '../svt3d/textures';
import { Pirogue } from '../svt3d/vehicules';
import { Maison } from '../svt3d/village';

const PHI = 0.42; // le soleil éclaire un peu de face
const SOLEIL_ETAL = [-0.45, 0.75, 0.5];
const Lettre = ({ p, children, v = 'fg-mesure' }) => <Etiquette position={p} variante={v}>{children}</Etiquette>;

function rapports(r) {
  return r.rapports.map((k) => [`${k.nom} = ${k.haut === null || k.bas === null ? '?' : `${fr(k.haut)}/${fr(k.bas)} ≈ ${fr(Math.round(k.valeur * 1000) / 1000)}`}`, 74, r.ok ? '#8ff0a8' : '#ffd873']);
}
// ——— Les ombres —————————————————————————————————————————————————————————————————————————————
function Ombres({ m, r, actions, sel }) {
  const o = ombre(m);
  const H = o.AB;
  const xO = -o.OA;
  const xM = -m.jalon;
  const bout = xM - o.ombreJalon;
  const plan = useMemo(() => planHorizontal(0), []);
  const glisse = (p) => actions.jalon(-(p.x * Math.cos(PHI) + p.z * Math.sin(PHI)));
  const z = 0.9;
  return (
    <group rotation={[0, -PHI, 0]}>
{m.objet === 'ronier' ? <Ronier h={H} /> : m.objet === 'antenne' ? <AntenneTreillis h={H} /> : <Minaret h={H} />}
      <Interactif nom="Jalon de 1,50 m" position={[xM, 0, 0]} hauteurNom={2} halo={false} actif={sel === 'jalon-thales'} onSelect={() => actions.voir('jalon-thales')}>
        <Glisser plan={plan} onGlisse={glisse} onTouche={() => actions.voir('jalon-thales')}>
          <JalonRaye h={JALON} r={0.055} />
          <mesh position={[0, 0.75, 0]} visible={false}>
            <cylinderGeometry args={[0.45, 0.45, 1.7, 10]} />
          </mesh>
          <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.26, 0.36, 36]} />
            <meshBasicMaterial color="#ffb21c" toneMapped={false} />
          </mesh>
        </Glisser>
      </Interactif>
      <Habitant qui="femme" allure={3} pose="montrer" position={[xM + 0.15, 0, -1.1]} rotation={[0, -1.7, 0]} />
      <Trait a={[xO, 0.03, 0]} b={[0, H, 0]} r={0.035} couleur="#ffd23a" opacite={0.9} />
      <Trait a={[bout, 0.03, 0]} b={[xM, JALON, 0]} r={0.028} couleur={r.ok ? '#33d07a' : '#ff7a4a'} />
      <Trait a={[0, 0.03, 0]} b={[0, H, 0]} r={0.03} couleur="#58b7ff" tirets={0.5} />
      <mesh position={[bout, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.13, 24]} />
        <meshBasicMaterial color={r.ok ? '#33d07a' : '#ff7a4a'} toneMapped={false} />
      </mesh>
      <mesh position={[xO, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.17, 0.25, 32]} />
        <meshBasicMaterial color="#1553c1" toneMapped={false} />
      </mesh>
      {m.metre && (
        <>
          <Ruban a={[xO, z]} b={[0, z]} />
          <Ruban a={[xO, z - 0.4]} b={[xM, z - 0.4]} />
          <Lettre p={[xO * 0.32, 0.1, z + 0.5]} v="fg-aire">{`OA = ${fr(o.OA)} m`}</Lettre>
          <Lettre p={[(xO + xM) / 2 - 0.4, 0.1, z + 0.5]} v="fg-diagonale">{`OM = ${fr(o.OM)} m`}</Lettre>
        </>
      )}
      <Lettre p={[xO - 0.45, 0.3, 0]}>O</Lettre>
      <Lettre p={[xM + 0.5, 0.25, 0.2]}>M</Lettre>
      <Lettre p={[xM - 0.1, JALON + 0.35, 0]}>N</Lettre>
      <Lettre p={[0.75, 0.3, 0.6]}>A</Lettre>
      <Lettre p={[0.3, H + 0.4, 0]}>{m.resolues.includes(`hauteur:${m.objet}`) ? `B : ${fr(H)} m` : 'B'}</Lettre>
      <group position={[xO * 0.45, 0, 1.6 + H * 0.52]} rotation={[0, PHI, 0]} scale={H / 10}>
        <Ardoise l={4.2} h={1.4} lignes={rapports(r)} position={[0, 0.8, 0]} rotation={[-0.2, 0, 0]} />
      </group>
    </group>
  );
}
// ——— Le fleuve ———————————————————————————————————————————————————————————————————————————————
const RIVE = LARGEUR / 2;
function Rives() {
  const geo = useMemo(() => {
    const pente = (s) => {
      const g = new THREE.PlaneGeometry(150, 2.4, 90, 3).rotateX(-Math.PI / 2);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const v = (p.getZ(i) + 1.2) / 2.4;
        p.setY(i, -0.95 * v + 0.05 * Math.sin(p.getX(i) * 1.7) * v);
        p.setZ(i, s * (RIVE - 0.35 - v * (1.7 + 0.35 * Math.sin(p.getX(i) * 0.6))));
      }
      if (s < 0) g.setIndex(Array.from(g.index.array).reverse());
      g.computeVertexNormals();
      return g;
    };
    return [pente(1), pente(-1)];
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 40, 1), color: '#b89a72', roughness: 0.95, side: THREE.DoubleSide }), []);
  return geo.map((g, i) => <mesh key={i} geometry={g} material={mat} receiveShadow />);
}
function Fleuve({ m, r, actions, sel }) {
  const f = fleuve(m);
  // O à l'origine de la rive ; B et A du côté des x positifs, D et E du côté des x négatifs.
  const x0 = -3;
  const O = [x0, RIVE];
  const B = [x0 + m.ob, RIVE];
  const D = [x0 - m.od, RIVE];
  const E = [D[0], RIVE + m.de];
  const visee = [x0 + (LARGEUR * m.od) / m.de, -RIVE];
  const plan = useMemo(() => planHorizontal(0), []);
  const su = m.resolues.some((k) => k.startsWith('largeur:'));
  return (
    <group>
      <Eau taille={[150, 25]} couleur="#4f8b8c" maille={5} position={[0, -0.5, 0]} />
      <Rives />
      <Neem position={[B[0], 0, -RIVE - 0.6]} graine={3} scale={1.4} />
      <Ronier h={8} position={[B[0] - 9, 0, -RIVE - 6]} graine={5} />
      <Ronier h={9.5} position={[B[0] + 7, 0, -RIVE - 8]} graine={8} />
      <Maison n={2} position={[B[0] - 15, 0, -RIVE - 7]} rotation={[0, 0.3, 0]} />
      <Pirogue position={[B[0] - 7, -0.42, -1]} rotation={[0, 0.2, 0]}>
        <Habitant qui="homme" allure={3} pose="assis" position={[-2.4, 0.2, 0]} />
      </Pirogue>
      <Piquet position={[O[0], 0, O[1]]} couleur="#f0a51e" e={1.7} />
      <Piquet position={[B[0], 0, B[1]]} couleur="#2f6fb0" e={1.7} />
      <Piquet position={[D[0], 0, D[1]]} couleur="#2f6fb0" e={1.7} />
      <Interactif nom="Piquet de visée E" position={[E[0], 0, E[1]]} hauteurNom={2.6} halo={false} actif={sel === 'piquets-visee'} onSelect={() => actions.voir('piquets-visee')}>
        <Glisser plan={plan} onGlisse={(p) => actions.piquet('de', p.z - RIVE)} onTouche={() => actions.voir('piquets-visee')}>
          <Piquet couleur="#d2281e" e={1.7} />
          <mesh position={[0, 1, 0]} visible={false}>
            <cylinderGeometry args={[0.8, 0.8, 2.4, 10]} />
          </mesh>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.45, 0.62, 36]} />
            <meshBasicMaterial color="#ffb21c" toneMapped={false} />
          </mesh>
        </Glisser>
      </Interactif>
      <Habitant qui="homme" allure={0} pose="montrer" position={[E[0] - 0.7, 0, E[1] + 1.1]} rotation={[0, 0.9, 0]} taille={1.25} />
      <Trait a={[E[0], 1.5, E[1]]} b={[visee[0], 1.5, visee[1]]} r={0.07} couleur={r.ok ? '#33d07a' : '#ff7a4a'} tirets={1.1} />
      <Trait a={[D[0], 0.05, D[1]]} b={[B[0], 0.05, B[1]]} r={0.06} couleur="#ffd23a" />
      <Trait a={[B[0], 0.05, B[1]]} b={[B[0], 0.05, -RIVE]} r={0.06} couleur="#58b7ff" tirets={0.9} />
      <Trait a={[D[0], 0.05, D[1]]} b={[E[0], 0.05, E[1]]} r={0.06} couleur="#58b7ff" />
      <Lettre p={[O[0] + 0.9, 0.9, O[1] + 0.7]}>O</Lettre>
      <Lettre p={[B[0] + 1, 0.5, B[1] + 0.6]}>B</Lettre>
      <Lettre p={[B[0] + 1.2, 1, -RIVE + 0.4]}>A</Lettre>
      <Lettre p={[D[0] - 1.1, 0.6, D[1]]}>D</Lettre>
      <Lettre p={[E[0] - 1.1, 0.5, E[1]]}>E</Lettre>
      <Lettre p={[(O[0] + B[0]) / 2 + 0.8, 0.3, RIVE + 0.9]} v="fg-aire">{`OB = ${m.ob} m`}</Lettre>
      <Lettre p={[(O[0] + D[0]) / 2, 0.3, RIVE - 1.4]} v="fg-aire">{`OD = ${m.od} m`}</Lettre>
      <Lettre p={[D[0] + 1.9, 0.3, RIVE + m.de / 2 + 0.6]} v="fg-diagonale">{`DE = ${fr(m.de)} m`}</Lettre>
      <Lettre p={[B[0] + 1.6, 0.4, 0]} v="fg-aire">{su ? 'AB = 24 m' : 'AB = ?'}</Lettre>
      {!f.aligne && <Lettre p={[visee[0], 2.5, -RIVE]} v="fg-diagonale">visée</Lettre>}
      <Ardoise l={6.6} h={2.5} lignes={rapports(r)} position={[B[0] + 1.5, 1.9, RIVE + 6.2]} rotation={[-0.25, -0.1, 0]} />
    </group>
  );
}
// ——— L'étal pliant ——————————————————————————————————————————————————————————————————————————
function PiedEtal({ a, b, z }) {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  return (
    <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z]} rotation={[0, 0, Math.atan2(dy, dx)]} material={matBois('clair')} castShadow receiveShadow>
      <boxGeometry args={[Math.hypot(dx, dy) + 0.05, 0.055, 0.04]} />
    </mesh>
  );
}
function Etalage({ m, r, actions, sel }) {
  const e = etal(m);
  const s = 0.021; // 1 cm du modèle
  const P = ([x, y]) => [x * s, (y - e.B[1]) * s];
  const [A, B, C, E, O] = [P(e.A), P(e.B), P(e.C), P(e.E), P([0, 0])];
  const pente = (e.pente * Math.PI) / 180;
  const milieu = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
  const fruit = useRef();
  // La mangue roule vers le côté le plus bas ; elle reste au milieu quand le plateau est horizontal.
  useSuivi(e.parallele ? 0 : -Math.sign(e.pente), (v) => {
    if (!fruit.current) return;
    fruit.current.position.x = v * 1.05;
    fruit.current.rotation.z = -v * 9;
  }, 1.6);
  return (
    <group>
      <group scale={0.62}>
      <Interactif nom="Étal pliant" position={[0, 0, 0]} hauteurNom={3.4} halo={false} actif={sel === 'etal-pliant'} onSelect={() => actions.voir('etal-pliant')}>
        {[-0.55, 0.55].map((z) => (
          <group key={z}>
            <PiedEtal a={A} b={B} z={z} />
            <PiedEtal a={C} b={E} z={z * 0.9} />
            <mesh position={[O[0], O[1], z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.16, 16]} />
              <meshStandardMaterial color="#b98a2c" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>
        ))}
        <group position={[milieu[0], milieu[1] + 0.05, 0]} rotation={[0, 0, pente]}>
          <mesh material={matBois('fonce')} castShadow receiveShadow>
            <boxGeometry args={[3, 0.06, 1.35]} />
          </mesh>
          <group ref={fruit} position={[0, 0.13, 0.35]}>
            <Mangue scale={1.5} />
          </group>
        </group>
      </Interactif>
      <Trait a={[B[0], B[1] + 0.03, 0.62]} b={[E[0], E[1] + 0.03, 0.62]} r={0.018} couleur="#58b7ff" />
      <Trait a={[A[0], A[1], 0.75]} b={[C[0], C[1], 0.75]} r={0.018} couleur={r.ok ? '#33d07a' : '#ff7a4a'} />
      <Lettre p={[A[0] + 0.2, A[1] + 0.3, 0.7]}>A</Lettre>
      <Lettre p={[C[0] - 0.2, C[1] + 0.3, 0.7]}>C</Lettre>
      <Lettre p={[B[0] - 0.22, B[1] + 0.1, 0.7]}>B</Lettre>
      <Lettre p={[E[0] + 0.22, E[1] + 0.1, 0.7]}>E</Lettre>
      <Lettre p={[O[0], O[1] + 0.28, 0.7]}>O</Lettre>
      <Lettre p={[(O[0] + B[0]) / 2 - 0.4, (O[1] + B[1]) / 2, 0.7]} v="fg-aire">72</Lettre>
      <Lettre p={[(O[0] + E[0]) / 2 + 0.4, (O[1] + E[1]) / 2, 0.7]} v="fg-aire">60</Lettre>
      <Lettre p={[(O[0] + A[0]) / 2 + 0.4, (O[1] + A[1]) / 2, 0.7]} v="fg-aire">60</Lettre>
      <Lettre p={[(O[0] + C[0]) / 2 - 0.4, (O[1] + C[1]) / 2, 0.7]} v="fg-diagonale">{`${m.oc}`}</Lettre>
      <Ardoise l={1.9} h={0.85} lignes={rapports(r)} position={[1.75, 0.95, -1.35]} rotation={[-0.05, -0.2, 0]} />
      <mesh position={[1.75, 0.27, -1.4]} material={matBois('fonce')}>
        <boxGeometry args={[0.08, 0.55, 0.06]} />
      </mesh>
      </group>
      <Habitant qui="homme" allure={2} pose="debout" position={[-1.45, 0, -0.6]} rotation={[0, -1.1, 0]} />
      <Maison n={1} position={[3.6, 0, -6.5]} rotation={[0, -0.3, 0]} />
      <Neem position={[-4.4, 0, -5]} graine={4} />
    </group>
  );
}

const herbesLoin = (q) => {
  const a = q() * Math.PI * 2;
  const r = 12 + q() * 16;
  return [Math.cos(a) * r - 4, Math.sin(a) * r - 6];
};
const TROU = [150, LARGEUR];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const { mode, objet, heure } = m;
  const k = HEURES[heure].k;
  const soleil = useMemo(() => (mode === 'ombre' ? [k * Math.cos(PHI), 1, k * Math.sin(PHI)] : SOLEIL_ETAL), [mode, k]);
  const cadrage = useMemo(() => {
    if (mode === 'etal') return (a) => { const d = Math.max(1, 1 / a); return { position: [0.2, 1.6 * d, 3.9 * d], cible: [0.05, 0.86, 0] }; };
    if (mode === 'fleuve') return (a) => { const d = Math.max(1, 1.02 / a); return { position: [-1 * d, 25 * d, 42 * d], cible: [2.2, 0, 3.5] }; };
    const H = OBJETS[objet].h;
    const L = H * k;
    const e = Math.max(H * 1.2, L + 3.4);
    const y = Math.max(1.1 * H - 0.545 * e, 0.36 * H);
    return (a) => { const d = Math.max(1, 0.98 / a) * e; return { position: [-L * 0.42 + 0.5, H * 0.42 + d * 0.16, d * 1.5], cible: [-L * 0.42 + 0.9, y, 0] }; };
  }, [mode, objet, k]);
  const portee = mode === 'ombre' ? Math.max(OBJETS[objet].h, OBJETS[objet].h * k) + 2 : mode === 'fleuve' ? 22 : 5;
  return (
    <SceneSVT api={api} cadrage={cadrage} label={mode === 'ombre' ? 'Ombres du jalon et de l’objet à mesurer' : mode === 'fleuve' ? 'Visée au-dessus du fleuve' : 'Étal pliant réglable'} controles={{ min: 2, max: 90, polaire: 1.5 }} fov={40}>
      <Exterieur key={mode} soleil={soleil} etendueOmbres={portee} cible={mode === 'ombre' ? [-3, 0, 0] : [0, 0, 0]} brume={mode === 'fleuve' ? [70, 230] : [45, 170]} trou={mode === 'fleuve' ? TROU : null} solVisible />
      {mode === 'ombre' && (
        <>
          <Ombres m={m} r={r} actions={actions} sel={sel} />
          <Maison n={1} position={[6.5, 0, -11]} rotation={[0, -0.5, 0]} />
          <Baobab position={[-13, 0, -21]} graine={4} scale={1.6} />
          <Herbes zone={herbesLoin} nombre={420} hauteur={[0.2, 0.55]} />
        </>
      )}
      {mode === 'fleuve' && <Fleuve m={m} r={r} actions={actions} sel={sel} />}
      {mode === 'etal' && <Etalage m={m} r={r} actions={actions} sel={sel} />}
    </SceneSVT>
  );
}

'use client';
// Le réseau alimentaire en 3D réaliste (SV6-03) : un coin de savane sénégalaise en saison sèche,
// avec ses êtres vivants modelés et animés (criquets qui sautent, souris qui trottinent, poules
// qui picorent, margouillats sur les pierres, vipère qui rampe, épervier qui guette), le champ de
// mil, la litière et le bois mort des décomposeurs. Toucher un être vivant puis celui qui le mange
// pose une flèche : la matière y circule du mangé vers le mangeur. Chaque population affiche son
// effectif (modèle) : quand l'élève en change une et fait passer les saisons, le nombre d'animaux
// visibles, l'herbe et le mil suivent la cascade d'effets.
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { EFFECTIF, ETRES, effectif, effetsAction, relation, trajectoire, variation } from '@/lab-engine/models/reseau/modele';
import { Exterieur, Interactif, Particules, SceneSVT, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { Lezard } from '../svt3d/faune';
import { Criquet } from '../svt3d/especes';
import { Baobab, Champignons, Herbes, Neem, zoneTouffes } from '../svt3d/flore';
import { herbes } from '../svt3d/geometrie';
import { alea, fbm2 } from '../svt3d/bruit';
import { Cailloux, Pierre, Sol, reliefSol } from '../svt3d/objets';
import { ArbreSec, BoisMort, BottesMil, ChampMil, Epervier, Litiere, PERCHOIR_ARBRE_SEC, Poule, Serpent, Souris, Termitiere, cheminSinueux } from '../svt3d/savane';

// ——— Plan de la savane (mètres) ————————————————————————————————————————————————————————————

const TERRAIN = [16, 11];
const hauteur = reliefSol({ l: TERRAIN[0], p: TERRAIN[1], creux: [], relief: 0.03 });
const ARBRE = [-0.6, 0, -2.4];
const PERCHE = [ARBRE[0] + PERCHOIR_ARBRE_SEC[0], PERCHOIR_ARBRE_SEC[1], ARBRE[2] + PERCHOIR_ARBRE_SEC[2]];

/** Centre de chaque station (là où vivent les individus). */
export const STATIONS = {
  herbe: [-2.3, 0, 1.55],
  mil: [2.85, 0, -0.1],
  criquet: [-1.05, 0, 0.55],
  souris: [1.3, 0, 1.25],
  poule: [0.15, 0, 0.15],
  margouillat: [-2.3, 0, -0.85],
  serpent: [1.2, 0, -1.3],
  epervier: [PERCHE[0], 0, PERCHE[2]],
  decomposeurs: [-0.25, 0, 2.2],
};
/** Point d'attache des flèches et des étiquettes (au-dessus de chaque station). */
export const ANCRES = {
  herbe: [-2.3, 0.55, 1.55],
  mil: [2.2, 1.25, 0.9],
  criquet: [-1.05, 0.4, 0.55],
  souris: [1.3, 0.3, 1.25],
  poule: [0.15, 0.55, 0.15],
  margouillat: [-2.3, 0.55, -0.85],
  serpent: [1.2, 0.3, -1.3],
  epervier: [PERCHE[0], PERCHE[1] + 0.5, PERCHE[2]],
  decomposeurs: [-0.25, 0.45, 2.2],
};
const RAYON_STATION = { herbe: 1.1, mil: 1.2, criquet: 0.55, souris: 0.5, poule: 0.65, margouillat: 0.6, serpent: 0.8, epervier: 0.5, decomposeurs: 0.75 };
const COULEUR_ROLE = { producteur: '#3f9a4a', herbivore: '#e0a400', omnivore: '#d9772b', carnivore: '#c0392b', decomposeur: '#8b5a2b' };

/** Nombre d'individus montrés pour une population relative (au moins un tant qu'elle existe). */
const montres = (base, x, max = base * 2) => (x <= 0 ? 0 : Math.min(max, Math.max(1, Math.round(base * x))));

/** Points de vie autour d'une station (tirage fixe). */
function points(centre, n, rayon, graine) {
  const r = alea(graine);
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + r() * 0.8;
    const d = rayon * (0.35 + r() * 0.65);
    return [centre[0] + Math.cos(a) * d, centre[2] + Math.sin(a) * d * 0.8];
  });
}

// ——— Herbe de la savane (densité selon la population) —————————————————————————————————————

function zoneHerbe(r) {
  const a = r() * Math.PI * 2;
  const d = Math.sqrt(r());
  return [STATIONS.herbe[0] + Math.cos(a) * d * 1.3, STATIONS.herbe[2] + Math.sin(a) * d * 0.9];
}
const MAX_BRINS = 3600;

function HerbeSavane({ x, brulee }) {
  const { qualite } = useAmbiance();
  const n = qualite === 'haute' ? MAX_BRINS : Math.round(MAX_BRINS * 0.55);
  const geo = useMemo(() => herbes({ nombre: n, zone: zoneHerbe, hauteur: [0.18, 0.55], largeur: 0.02, teintes: ['#a7a052', '#c4b26a', '#b99d58', '#8e9142', '#d2c084', '#7f8f3a'], graine: 31, sol: hauteur }), [n]);
  const brules = useMemo(() => herbes({ nombre: Math.round(n * 0.5), zone: zoneHerbe, hauteur: [0.03, 0.09], largeur: 0.018, teintes: ['#1c1814', '#2b241c', '#3a3026'], graine: 32, sol: hauteur }), [n]);
  const mat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.88 });
    return m;
  }, []);
  // La densité suit la population d'herbe (1,6 fois plus au maximum).
  const part = Math.min(1, Math.max(0, x) / 1.6);
  geo.setDrawRange(0, Math.floor((geo.index.count / 24) * part) * 24);
  if (brulee)
    return (
      <>
        <mesh geometry={brules} material={mat} receiveShadow />
        <mesh position={[STATIONS.herbe[0], 0.012, STATIONS.herbe[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.6, 1.15, 1]} renderOrder={1}>
          <planeGeometry args={[2, 2]} />
          <meshStandardMaterial map={texBrulis()} transparent roughness={1} depthWrite={false} />
        </mesh>
      </>
    );
  return <mesh geometry={geo} material={mat} receiveShadow castShadow />;
}

/** Sol brûlé : tache charbonneuse aux bords irréguliers, cendres grises (texture calculée). */
let brulis = null;
function texBrulis() {
  if (brulis) return brulis;
  const n = 256;
  const c = document.createElement('canvas');
  c.width = c.height = n;
  const x = c.getContext('2d');
  const img = x.createImageData(n, n);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const u = i / n - 0.5;
      const v = j / n - 0.5;
      const d = Math.hypot(u, v) * 2;
      const bord = 0.78 + fbm2(u * 5 + 3, v * 5, { octaves: 4 }) * 0.35;
      const a = Math.max(0, Math.min(1, (bord - d) / 0.12));
      const cendre = fbm2(u * 22 + 7, v * 22, { octaves: 3 });
      const g = cendre > 0.25 ? 120 + cendre * 90 : 28 + (cendre + 1) * 18;
      const k = (j * n + i) * 4;
      img.data[k] = g;
      img.data[k + 1] = g * 0.92;
      img.data[k + 2] = g * 0.86;
      img.data[k + 3] = a * (cendre > 0.25 ? 200 : 235);
    }
  x.putImageData(img, 0, 0);
  brulis = new THREE.CanvasTexture(c);
  brulis.colorSpace = THREE.SRGBColorSpace;
  return brulis;
}

function Fumee({ actif }) {
  const c = STATIONS.herbe;
  return (
    <Particules
      nombre={70}
      taille={0.9}
      couleur="#6c6660"
      opacite={0.35}
      actif={actif}
      graine={4}
      init={(i, p, r, premier) => {
        p.x = c[0] + (r() - 0.5) * 2.0;
        p.z = c[2] + (r() - 0.5) * 1.4;
        p.y = premier ? r() * 2.5 : 0.1;
        p.vx = 0.12 + r() * 0.1;
        p.vy = 0.35 + r() * 0.3;
        p.vz = -0.05;
        p.vie = 5 + r() * 3;
        p.age = premier ? r() * p.vie : 0;
      }}
      maj={(p, dt) => {
        p.age += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        return p.age < p.vie;
      }}
    />
  );
}

// ——— Animaux en mouvement ————————————————————————————————————————————————————————————————

/** Criquet qui saute de touffe en touffe. */
function CriquetSauteur({ home, graine }) {
  const ref = useRef();
  // État lu par le criquet à chaque image : les pattes sauteuses se détendent pendant le bond.
  const etat = useMemo(() => ({ saut: 0 }), []);
  const { anime } = useAmbiance();
  const pts = useMemo(() => points([home[0], 0, home[1]], 5, 0.3, graine), [home, graine]);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const periode = 2.6 + (graine % 5) * 0.3;
    const t = anime ? TEMPS.value + graine * 0.77 : 0;
    const k = Math.floor(t / periode);
    const f = (t % periode) / periode;
    const a = pts[k % pts.length];
    const b = pts[(k + 1) % pts.length];
    const saut = Math.max(0, (f - 0.82) / 0.18);
    etat.saut = saut;
    const x = a[0] + (b[0] - a[0]) * saut;
    const z = a[1] + (b[1] - a[1]) * saut;
    g.position.set(x, hauteur(x, z) + Math.sin(saut * Math.PI) * 0.28, z);
    g.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    g.rotation.z = saut > 0 ? 0.35 * Math.cos(saut * Math.PI) : 0;
  });
  return (
    <group ref={ref}>
      <Criquet scale={5} etat={etat} />
    </group>
  );
}

/** Souris qui trottine par petites courses, puis s'arrête. */
function SourisTrottine({ home, graine }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const pts = useMemo(() => points([home[0], 0, home[1]], 4, 0.35, graine), [home, graine]);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const periode = 2.2 + (graine % 3) * 0.4;
    const t = anime ? TEMPS.value + graine * 1.3 : 0;
    const k = Math.floor(t / periode);
    const f = (t % periode) / periode;
    const a = pts[k % pts.length];
    const b = pts[(k + 1) % pts.length];
    const c = Math.min(1, Math.max(0, (f - 0.55) / 0.3));
    const e = c * c * (3 - 2 * c);
    const x = a[0] + (b[0] - a[0]) * e;
    const z = a[1] + (b[1] - a[1]) * e;
    g.position.set(x, hauteur(x, z) + (c > 0 && c < 1 ? Math.abs(Math.sin(t * 30)) * 0.01 : 0), z);
    g.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
  });
  return (
    <group ref={ref}>
      <Souris scale={3.2} />
    </group>
  );
}

/** Poule qui marche lentement puis picore. */
function PouleQuiPicore({ home, graine }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const anim = useMemo(() => ({ picore: 1, pas: 0, phase: graine }), [graine]);
  const pts = useMemo(() => points([home[0], 0, home[1]], 4, 0.45, graine), [home, graine]);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const periode = 6 + (graine % 3);
    const t = anime ? TEMPS.value + graine * 2.1 : 0;
    const k = Math.floor(t / periode);
    const f = (t % periode) / periode;
    const a = pts[k % pts.length];
    const b = pts[(k + 1) % pts.length];
    const m = Math.min(1, Math.max(0, (f - 0.6) / 0.4));
    const x = a[0] + (b[0] - a[0]) * m;
    const z = a[1] + (b[1] - a[1]) * m;
    g.position.set(x, hauteur(x, z), z);
    const cap = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    g.rotation.y = m > 0 ? cap : Math.atan2(-(a[1] - pts[(k + pts.length - 1) % pts.length][1]), a[0] - pts[(k + pts.length - 1) % pts.length][0]);
    anim.picore = anime ? (m > 0 && m < 1 ? 0 : 1) : 0.3;
    anim.pas = m > 0 && m < 1 ? t * 9 : 0;
  });
  return (
    <group ref={ref}>
      <Poule anim={anim} scale={1.15} />
    </group>
  );
}

// ——— Flèches : la matière circule du mangé vers le mangeur ——————————————————————————————————

const COULEUR_FLUX = { alimentaire: '#1d6ff2', decomposition: '#9a6532', mineraux: '#22a157' };

function Flux({ de, vers, type, eteint, alerte }) {
  const { anime } = useAmbiance();
  const grains = useRef([]);
  const data = useMemo(() => {
    const A = new THREE.Vector3(...ANCRES[de]);
    const B = new THREE.Vector3(...ANCRES[vers]);
    const d = A.distanceTo(B);
    const dir = B.clone().sub(A).normalize();
    const a = A.clone().add(dir.clone().multiplyScalar(0.28));
    const b = B.clone().sub(dir.clone().multiplyScalar(0.32));
    const m = a.clone().add(b).multiplyScalar(0.5);
    m.y += 0.35 + d * 0.16;
    const courbe = new THREE.QuadraticBezierCurve3(a, m, b);
    const geo = new THREE.TubeGeometry(courbe, 48, 0.022, 8, false);
    const fin = courbe.getPointAt(0.985);
    const t = courbe.getTangentAt(0.985);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), t);
    return { courbe, geo, fin, q, longueur: courbe.getLength() };
  }, [de, vers]);
  const couleur = eteint ? '#9aa0a6' : alerte ? '#e0453a' : COULEUR_FLUX[type];
  useFrame(() => {
    const v = 0.55 / data.longueur;
    grains.current.forEach((g, k) => {
      if (!g) return;
      const u = anime && !eteint ? (TEMPS.value * v + k / 3) % 1 : (k + 0.5) / 3;
      data.courbe.getPointAt(Math.min(0.97, u), g.position);
      g.visible = !eteint;
    });
  });
  return (
    <group>
      <mesh geometry={data.geo}>
        <meshStandardMaterial color={couleur} roughness={0.35} metalness={0.05} emissive={couleur} emissiveIntensity={0.35} transparent opacity={eteint ? 0.45 : 0.92} />
      </mesh>
      <mesh position={data.fin} quaternion={data.q}>
        <coneGeometry args={[0.07, 0.19, 16]} />
        <meshStandardMaterial color={couleur} roughness={0.35} emissive={couleur} emissiveIntensity={0.35} transparent opacity={eteint ? 0.45 : 1} />
      </mesh>
      {[0, 1, 2].map((k) => (
        <mesh key={k} ref={(el) => (grains.current[k] = el)}>
          <sphereGeometry args={[0.042, 12, 8]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

// ——— Étiquettes de population ————————————————————————————————————————————————————————————

const fr = (v) => (v >= 1000 ? Math.round(v).toLocaleString('fr-FR') : String(v).replace('.', ','));

function Badge({ id, x, choisi, prive, saison, actif, onToucher }) {
  const e = ETRES.find((y) => y.id === id);
  const v = variation(x);
  const unite = EFFECTIF[id].unite === 't' ? ' t' : '';
  return (
    <Html position={ANCRES[id].map((c, i) => (i === 1 ? c + 0.32 : c))} center zIndexRange={[25, 0]}>
      <button
        type="button"
        className={`rs-badge${choisi ? ' is-choisi' : ''}${prive ? ' is-prive' : ''}${x <= 0 ? ' is-disparu' : ''}`}
        data-etre3d={id}
        onClick={(ev) => {
          ev.stopPropagation();
          onToucher(id);
        }}
      >
        <span className="rs-badge-nom">
          <i style={{ background: COULEUR_ROLE[e.role] }} aria-hidden="true" />
          {e.nom}
        </span>
        <span className="rs-badge-pop">
          {x <= 0 ? 'disparu' : `${fr(effectif(id, x))}${unite}`}
          {actif && saison > 0 && x > 0 && v !== 0 && <b className={v > 0 ? 'is-hausse' : 'is-baisse'}>{`${v > 0 ? '+' : '−'}${Math.abs(v)} %`}</b>}
        </span>
        {prive && x > 0 && <span className="rs-badge-alerte">privé de nourriture</span>}
      </button>
    </Html>
  );
}

// ——— Décor ———————————————————————————————————————————————————————————————————————————————

/** Touffes d'herbe sèche éparses sur toute la savane (loin des stations). */
function centresTouffes() {
  const r = alea(41);
  const c = [];
  while (c.length < 46) {
    const x = (r() - 0.5) * 15;
    const z = (r() - 0.5) * 10.5;
    if (Object.values(STATIONS).some((p) => Math.hypot(p[0] - x, p[2] - z) < 1.05)) continue;
    if (x > 1.6 && x < 4.2 && z > -1.8 && z < 1.6) continue;
    c.push([x, z, 0.6 + r() * 0.8]);
  }
  return c;
}

function Decor() {
  const zoneCailloux = useMemo(() => (r) => [(r() - 0.5) * 15, (r() - 0.5) * 10], []);
  const touffes = useMemo(() => zoneTouffes(centresTouffes(), 0.22), []);
  return (
    <>
      <Sol l={TERRAIN[0]} p={TERRAIN[1]} hauteur={hauteur} type="savane" tuile={1.7} />
      <Herbes zone={touffes} nombre={2800} hauteur={[0.14, 0.42]} teintes="seche" graine={44} sol={hauteur} />
      <Cailloux zone={zoneCailloux} nombre={70} graine={9} />
      <Baobab position={[-5.2, 0, -4.2]} graine={7} scale={0.85} />
      <Neem position={[5.6, 0, -4.4]} graine={21} densite={0.8} />
      <Baobab position={[8.5, 0, -8.5]} graine={12} scale={0.7} />
      <Termitiere position={[-3.9, 0, -1.9]} hauteur={1.5} />
      <ArbreSec position={ARBRE} />
    </>
  );
}

// ——— Contenu ——————————————————————————————————————————————————————————————————————————————

/** Annule le décalage de la station : les enfants sont placés en coordonnées de la scène. */
const Monde = ({ id, children }) => <group position={[-STATIONS[id][0], 0, -STATIONS[id][2]]}>{children}</group>;

const BASE = { criquet: 7, souris: 4, poule: 3, margouillat: 3, serpent: 2 };

/** Où regarder (et de combien près) pour observer chaque être vivant. */
const VUE_PROCHE = {
  herbe: [[-2.3, 0.2, 1.55], 2.6],
  mil: [[2.6, 0.85, 0.2], 3.2],
  criquet: [[-1.05, 0.08, 0.55], 1.5],
  souris: [[1.3, 0.05, 1.25], 1.3],
  poule: [[0.15, 0.25, 0.15], 1.7],
  margouillat: [[-2.3, 0.2, -0.85], 1.6],
  serpent: [[1.2, 0.05, -1.3], 1.9],
  epervier: [[PERCHE[0], PERCHE[1] + 0.2, PERCHE[2]], 1.5],
  decomposeurs: [[-0.25, 0.15, 2.2], 1.8],
};

function Contenu({ store, actions, api }) {
  const r = useStore(store, (s) => s.montage);
  const observe = useStore(store, (s) => s.extra?.observe ?? null);
  const vol = useStore(store, (s) => s.extra?.vol ?? 0);
  useEffect(() => {
    if (observe && VUE_PROCHE[observe]) api?.current?.viser?.(...VUE_PROCHE[observe]);
  }, [observe, vol, api]);
  const pops = useMemo(() => trajectoire(r.action, r.saison), [r.action, r.saison]);
  const x = pops[pops.length - 1];
  const e = useMemo(() => effetsAction(r.action), [r.action]);
  const toucher = (id) => actions.toucher(id);

  const homes = useMemo(
    () => ({
      criquet: points(STATIONS.criquet, BASE.criquet * 2, 1.0, 3),
      souris: points(STATIONS.souris, BASE.souris * 2, 0.5, 5),
      poule: points(STATIONS.poule, BASE.poule * 2, 0.7, 7),
      margouillat: [[-2.32, -0.82], [-1.82, -1.2], [-2.77, -1.15], [-2.05, -0.43], [-2.65, -0.47], [-1.5, -0.75]],
    }),
    [],
  );
  const champ = useMemo(() => {
    const r0 = alea(17);
    const pl = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) pl.push([2.0 + i * 0.38 + (r0() - 0.5) * 0.1, -1.45 + j * 0.38 + (r0() - 0.5) * 0.1]);
    // Pieds en plus (quand le mil augmente), entre les rangs.
    for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) if (r0() < 0.6) pl.push([2.19 + i * 0.38, -1.26 + j * 0.38]);
    // Ordre mélangé : quand le mil diminue, les pieds disparaissent un peu partout.
    const base = pl.slice(0, 48);
    for (let i = base.length - 1; i > 0; i--) {
      const k = Math.floor(r0() * (i + 1));
      [base[i], base[k]] = [base[k], base[i]];
    }
    return [...base, ...pl.slice(48)];
  }, []);
  const chemins = useMemo(() => [cheminSinueux({ rx: 0.75, rz: 0.42, ondes: 8, amplitude: 0.07 }), cheminSinueux({ rx: 0.5, rz: 0.32, ondes: 6, amplitude: 0.05, phase: 1.4 })], []);

  const n = {
    criquet: montres(BASE.criquet, x.criquet),
    souris: montres(BASE.souris, x.souris),
    poule: montres(BASE.poule, x.poule),
    margouillat: montres(BASE.margouillat, x.margouillat),
    serpent: montres(1.5, x.serpent, 2),
    epervier: x.epervier <= 0 ? 0 : x.epervier >= 1.25 ? 2 : 1,
    champignons: montres(4, x.decomposeurs, 7),
  };
  const fleches = r.fleches.map((f) => ({ ...f, type: relation(f.de, f.vers) }));
  const station = (id, enfants, props = {}) => (
    <Interactif key={id} position={[STATIONS[id][0], 0, STATIONS[id][2]]} onSelect={() => toucher(id)} actif={r.selection === id} rayon={RAYON_STATION[id]} {...props}>
      {enfants}
    </Interactif>
  );
  const local = (id, [px, pz]) => [px - STATIONS[id][0], pz - STATIONS[id][2]];

  return (
    <>
      <Exterieur soleil={[-0.45, 0.78, 0.4]} etendueOmbres={9} sol="savane" trou={TERRAIN} />
      <Decor />

      {/* Producteurs */}
      {station(
        'herbe',
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 0.4, 24]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>,
        { halo: true },
      )}
      <HerbeSavane x={x.herbe} brulee={x.herbe <= 0} />
      <Fumee actif={x.herbe <= 0 && r.saison <= 2} />
      {station(
        'mil',
        <mesh position={[0, 0.7, 0]}>
          <boxGeometry args={[2.2, 1.4, 3.0]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>,
        { halo: false },
      )}
      <ChampMil places={champ} nombre={Math.round(48 * Math.min(champ.length / 48, x.mil))} recolte={x.mil <= 0} echelle={0.78} />
      {x.mil <= 0 && <BottesMil position={[1.75, 0, 0.75]} rotation={[0, 0.5, 0]} />}

      {/* Consommateurs */}
      {station(
        'criquet',
        <Monde id="criquet">
          {homes.criquet.slice(0, n.criquet).map((h, i) => (
            <CriquetSauteur key={i} home={h} graine={i + 1} />
          ))}
        </Monde>,
      )}
      {station(
        'souris',
        <Monde id="souris">
          {homes.souris.slice(0, n.souris).map((h, i) => (
            <SourisTrottine key={i} home={h} graine={i + 2} />
          ))}
        </Monde>,
      )}
      {station(
        'poule',
        <Monde id="poule">
          {homes.poule.slice(0, n.poule).map((h, i) => (
            <PouleQuiPicore key={i} home={h} graine={i + 3} />
          ))}
        </Monde>,
      )}
      {station(
        'margouillat',
        <>
          {[[0, 0, 0.3, 3], [0.48, -0.35, 0.25, 5], [-0.45, -0.3, 0.23, 8], [0.25, 0.42, 0.19, 2], [-0.35, 0.38, 0.21, 6], [0.8, 0.1, 0.19, 9]].map(([px, pz, rr, g], i) => (
            <Pierre key={i} position={[px, 0, pz]} rayon={rr} graine={g} type="laterite" />
          ))}
          {homes.margouillat.slice(0, n.margouillat).map((h, i) => {
            const [lx, lz] = local('margouillat', h);
            return <Lezard key={i} position={[lx, 0.15, lz]} rotation={[0, 0.6 + i * 1.9, 0]} scale={2.1} male={i % 2 === 0} />;
          })}
        </>,
      )}
      {station(
        'serpent',
        chemins.slice(0, n.serpent).map((c, i) => <Serpent key={i} chemin={c} depart={i * 0.4} longueur={1.1} rayon={0.038} position={i ? [0.2, 0, 0.1] : [0, 0, 0]} />),
      )}
      {station(
        'epervier',
        <>
          {n.epervier > 0 && <Epervier position={[0, PERCHE[1] + 0.005, 0]} rotation={[0, 0.5, 0]} scale={1.8} />}
          {n.epervier > 1 && <Epervier position={[-0.85, PERCHE[1] + 0.38, -0.35]} rotation={[0, -0.6, 0]} scale={1.7} />}
          <mesh position={[-0.3, PERCHE[1] - 0.2, 0]}>
            <boxGeometry args={[1.4, 1.1, 0.8]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </>,
        { halo: true },
      )}

      {/* Décomposeurs : bois mort, litière, champignons */}
      {station(
        'decomposeurs',
        <>
          <BoisMort rotation={[0, 0.25, 0]} />
          <Litiere rayon={0.95} nombre={Math.round(110 * (1 + Math.max(0, 1 - x.decomposeurs) * 1.6))} />
          {[[-0.25, 0.12, 0.18], [0.2, -0.13, 0.16], [0.4, 0.15, 0.1], [-0.5, -0.12, 0.05], [0.05, 0.22, 0.06], [0.6, -0.18, 0.1], [-0.15, -0.3, 0.05]].slice(0, n.champignons).map(([px, pz, py], i) => (
            <Champignons key={i} position={[px, py, pz]} graine={i + 3} nombre={3 + (i % 2)} scale={1.4} />
          ))}
        </>,
      )}

      {/* Flèches posées par l'élève */}
      {fleches.map((f) => (
        <Flux key={`${f.de}-${f.vers}`} de={f.de} vers={f.vers} type={f.type} eteint={x[f.de] <= 0} alerte={e.prives.includes(f.vers) && f.type === 'alimentaire'} />
      ))}

      {/* Populations */}
      {ETRES.map((y) => (
        <Badge key={y.id} id={y.id} x={x[y.id]} choisi={r.selection === y.id} prive={e.prives.includes(y.id)} saison={r.saison} actif={!!r.action} onToucher={toucher} />
      ))}
    </>
  );
}

const cadrage = (aspect) => {
  const d = Math.max(7.4, 4.3 / (0.344 * Math.max(0.5, aspect)));
  return { position: [0.25, d * 0.64, d * 0.77 - 0.4], cible: [0.15, 0.45, -0.4] };
};

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Savane sénégalaise en 3D : les êtres vivants du réseau alimentaire et leurs populations" controles={{ min: 1, max: 30, polaire: 1.4 }}>
      <Contenu store={store} actions={actions} api={api} />
    </SceneSVT>
  );
}

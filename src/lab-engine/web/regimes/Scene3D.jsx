'use client';
// Atelier « régimes alimentaires » en 3D réaliste (SVT 5e, L3). Quatre postes : la bouche (l'élève
// ouvre la mâchoire, donne un aliment et le fait mâcher), le tube digestif (une bouchée avance dans
// le corps transparent), la piste (les intestins déroulés le long d'une piste graduée) et le face à
// face (deux têtes à la même taille pour chercher une convergence).
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { INFO, INFO_ALIMENT, PISTE, estDeroule, rapport, taille } from '@/lab-engine/models/regimes/modele';
import { Etiquette, Exterieur, Interactif, Particules, SceneSVT, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { Criquet } from '../svt3d/especes';
import { Baobab, Herbes, Neem, zoneTouffes } from '../svt3d/flore';
import { feuille, rocher } from '../svt3d/geometrie';
import { mergeSimple, tube } from '../svt3d/faune';
import { Cailloux, Pierre, Sol, reliefSol } from '../svt3d/objets';
import { BRANCHE } from '../svt3d/sculpture/epervier';
import { Termitiere } from '../svt3d/savane';
import { ecorce, feuilleNervures, repeter } from '../svt3d/textures';
import { Animal, Bouchee, REGLAGES, SurOs, organeDe, useMache } from './animaux';
import { metres } from './affichage';

const SOLEIL = [-0.5, 0.72, 0.6];

// ——— Décor ——————————————————————————————————————————————————————————————————————————————————————

const TERRAIN = [14, 10];
const hauteur = reliefSol({ l: TERRAIN[0], p: TERRAIN[1], creux: [], relief: 0.02 });
const HERBE_LOIN = zoneTouffes([[-3.4, -1.8, 1.2], [-1.6, -2.4, 1.4], [0.8, -2.6, 1.4], [3.2, -2, 1.3], [4.6, -0.6, 1.2], [-4.6, 0.2, 1.1], [2.6, 2.6, 1], [-2.8, 2.6, 1.1], [0, 3.6, 1.2], [5, 2.6, 1]], 0.4);
const CAILLOUX = (r) => [(r() - 0.5) * 12, (r() - 0.5) * 8];
function Decor() {
  return (
    <>
      <Sol l={TERRAIN[0]} p={TERRAIN[1]} hauteur={hauteur} creux={[]} type="savane" />
      <Herbes zone={HERBE_LOIN} nombre={2200} hauteur={[0.12, 0.42]} teintes="seche" graine={4} />
      <Cailloux zone={CAILLOUX} nombre={46} />
      <Baobab position={[-3, 0, -13]} graine={6} densite={0.8} scale={0.9} />
      <Neem position={[-9.5, 0, -4.4]} graine={9} densite={0.8} />
      <Termitiere position={[2.9, 0, -3.6]} hauteur={1.2} />
      <Pierre position={[-2.6, 0, -1.7]} rayon={0.32} graine={4} />
      <Pierre position={[3.4, 0, 1.2]} rayon={0.22} graine={7} type="basalte" />
    </>
  );
}

// ——— Ce qui porte chaque animal ———————————————————————————————————————————————————————————————————

/** Branche horizontale de l'épervier (mètres, vraie grandeur). */
function Perchoir() {
  const geo = useMemo(() => {
    const [x, y, r] = BRANCHE;
    return mergeSimple([tube([[x - 0.012, y - 0.004, -0.3], [x, y, -0.1], [x, y, 0.1], [x + 0.008, y + 0.008, 0.3]], r * 1.15, r * 0.95, 14, 26), tube([[x, y, -0.2], [x - 0.05, y + 0.07, -0.26], [x - 0.07, y + 0.13, -0.27]], r * 0.55, r * 0.25, 8, 10)]);
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(ecorce('brune'), 2, 5), color: '#b3a08a', roughness: 0.95 }), []);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow />;
}
/** Grande feuille de mil sous le criquet (il est agrandi 26 fois). */
function FeuilleMil() {
  const geo = useMemo(() => {
    const g = feuille({ longueur: 0.16, largeur: 0.034, forme: 'lame', courbure: 0.06, pli: 0.12, segL: 30, segW: 12, ondulation: 0.02 });
    g.computeBoundingBox();
    const b = g.boundingBox;
    const c = b.getCenter(new THREE.Vector3());
    g.translate(-c.x, -b.max.y, -c.z);
    if (b.max.z - b.min.z > b.max.x - b.min.x) g.rotateY(Math.PI / 2);
    return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...feuilleNervures(), color: '#8fb34d', side: THREE.DoubleSide, roughness: 0.6 }), []);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow position={[0, 0.0006, 0]} />;
}
/** Avant-bras humain sous le moustique : peau fine, plis et poils clairsemés. */
function Peau() {
  const { geo, poils } = useMemo(() => {
    const g = new THREE.CapsuleGeometry(0.42, 1.6, 24, 64);
    g.rotateZ(Math.PI / 2);
    const p = g.attributes.position;
    const c = new Float32Array(p.count * 3);
    const base = new THREE.Color('#7d4f33');
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const n = fbm2(x * 9, z * 9 + y * 5);
      p.setY(i, y * 0.82 + n * 0.004);
      const k = 0.92 + n * 0.22;
      c.set([base.r * k, base.g * k, base.b * k], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.computeVertexNormals();
    const r = alea(9);
    const t = [];
    for (let i = 0; i < 46; i++) {
      const x = (r() - 0.5) * 1.5;
      const a = (r() - 0.5) * 1.6;
      const [y, z] = [Math.cos(a) * 0.42 * 0.82, Math.sin(a) * 0.42];
      t.push(tube([[x, y, z], [x + 0.03, y + 0.045, z * 1.06], [x + 0.09, y + 0.07, z * 1.1]], 0.0022, 0.0007, 5, 6));
    }
    return { geo: g, poils: mergeSimple(t) };
  }, []);
  return (
    <group position={[0, -0.345, 0]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial vertexColors roughness={0.55} sheen={0.4} sheenColor="#d79b78" />
      </mesh>
      <mesh geometry={poils}>
        <meshStandardMaterial color="#2a1a12" roughness={0.6} />
      </mesh>
    </group>
  );
}
const SUPPORT = { epervier: Perchoir, criquet: FeuilleMil, moustique: Peau };
/** Hauteur des pieds de l'animal dans la scène (m) : les petits sont montés à hauteur des yeux. */
const POSE = { epervier: 0.75, criquet: 0.95, moustique: 0.75, poule: 0 };
const versScene = (id, p, y0 = POSE[id] ?? 0) => [p[0] * REGLAGES[id].k, p[1] * REGLAGES[id].k + y0, p[2] * REGLAGES[id].k];

// ——— Aliments ———————————————————————————————————————————————————————————————————————————————————

/** Nombre de morceaux visibles selon la part de taille restante. */
const morceaux = (part) => Math.max(1, Math.min(14, Math.round(1 / part ** 1.4)));

function geoAliment(type) {
  const r = alea(12);
  if (type === 'herbe') {
    const l = [];
    for (let i = 0; i < 30; i++) {
      const a = (r() - 0.5) * 0.9;
      const b = (r() - 0.5) * 0.7;
      const L = 0.75 + r() * 0.5;
      l.push(tube([[-0.45, (r() - 0.5) * 0.1, (r() - 0.5) * 0.16], [0, b * 0.18, a * 0.16], [L - 0.4, b * 0.5 - 0.12 * r(), a * 0.5]], 0.017, 0.004, 4, 6));
    }
    return mergeSimple(l);
  }
  const g = rocher(0.5, 3, { aplati: 0.62, detail: 4, rugosite: 0.22 });
  const p = g.attributes.position;
  const c = new Float32Array(p.count * 3);
  const rouge = new THREE.Color('#8e2018');
  const gras = new THREE.Color('#e9d3c0');
  const C = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const n = fbm2(x * 6 + z * 2, y * 7);
    const fil = Math.abs(Math.sin((y * 11 + n * 3 + z * 3) * 1.4));
    C.copy(rouge).multiplyScalar(0.85 + n * 0.5).lerp(gras, fil < 0.12 ? 0.75 : y > 0.24 ? 0.55 : 0);
    c.set([C.r, C.g, C.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}

/**
 * L'aliment donné : entier devant la bouche, puis porté entre les dents pendant les coups de
 * mâchoire ; ses morceaux ont la taille calculée par le modèle. Ensuite il est avalé.
 */
function Aliment({ r, mache, part }) {
  const { offert, broye, taille: T } = REGLAGES[r.animal].mange;
  const { anime } = useAmbiance();
  const type = r.aliment;
  const geo = useMemo(() => (type === 'herbe' || type === 'viande' ? geoAliment(type) : null), [type]);
  useEffect(() => () => geo?.dispose(), [geo]);
  const groupe = useRef();
  const avant = useRef(1);
  const partFin = useRef(1);
  if (partFin.current !== part) {
    avant.current = r.coups <= 10 ? 1 : partFin.current;
    partFin.current = part;
  }
  const eclats = useMemo(() => {
    const h = alea(21);
    return Array.from({ length: 14 }, () => ({ d: [(h() - 0.5) * 1.1, (h() - 0.5) * 0.5, (h() - 0.5) * 0.9], a: [h() * 6, h() * 6, h() * 6] }));
  }, []);
  const grains = type === 'graines';
  useFrame(() => {
    if (!groupe.current) return;
    const { x } = mache.current;
    const enCours = r.coups > 0;
    // Avancée dans la bouche : devant tant que rien n'est mâché, entre les dents pendant le geste.
    const v = enCours ? Math.min(1, x < 1 ? x * 6 : 1) : 0;
    const g = groupe.current;
    for (let q = 0; q < 3; q++) g.position.setComponent(q, offert[q] + (broye[q] - offert[q]) * v);
    if (!enCours && anime) g.position.y += Math.sin(TEMPS.value * 2) * T * 0.04;
    const p = avant.current + (partFin.current - avant.current) * (enCours ? x : 0);
    const n = grains ? 14 : morceaux(p);
    const serre = 0.35 + 0.65 * (1 - v);
    // Avalé : les morceaux glissent vers la gorge à la fin du geste.
    const fin = enCours ? Math.max(0, (x - 0.9) / 0.1) : 0;
    g.position.x -= fin * T * 0.7;
    g.children.forEach((m, i) => {
      const e = eclats[i];
      m.visible = i < n && fin < 0.98;
      if (!m.visible) return;
      const s = grains ? 0.13 * (0.7 + 0.3 * p) * (1 - v * 0.2) : Math.max(0.13, p) * (n === 1 ? 1 : 0.95) * (1 - 0.3 * v);
      const o = n === 1 ? 0 : grains ? 0.42 : 0.55 * serre;
      m.position.set(e.d[0] * o * T, e.d[1] * o * T, e.d[2] * o * T);
      if (n > 1 || grains) m.rotation.set(e.a[0] * (type === 'herbe' ? 0.12 : 1), e.a[1] * (type === 'herbe' ? 0.15 : 1), e.a[2] * (type === 'herbe' ? 0.12 : 1));
      else m.rotation.set(0, 0, 0);
      m.scale.setScalar(s * T);
    });
  });
  const mat =
    type === 'herbe' ? <meshStandardMaterial color="#7fa53a" roughness={0.7} side={THREE.DoubleSide} /> : type === 'graines' ? <meshPhysicalMaterial color="#d9b765" roughness={0.45} clearcoat={0.3} /> : <meshPhysicalMaterial vertexColors roughness={0.38} clearcoat={0.55} />;
  if (type === 'insecte')
    return (
      <group ref={groupe}>
        {eclats.map((_, i) => (
          <group key={i}>
            {i === 0 && part > 0.8 ? (
              <Criquet scale={16} position={[0, -0.18, 0]} />
            ) : (
              <mesh castShadow>
                <capsuleGeometry args={[0.16, 0.5, 6, 12]} />
                <meshPhysicalMaterial color={i % 3 ? '#6e6a2e' : '#8a5a2c'} roughness={0.45} clearcoat={0.4} />
              </mesh>
            )}
          </group>
        ))}
      </group>
    );
  if (type === 'sang')
    return (
      <mesh position={offert} scale={T * 0.32}>
        <sphereGeometry args={[1, 28, 20]} />
        <meshPhysicalMaterial color="#8a0d0d" roughness={0.1} clearcoat={1} />
      </mesh>
    );
  return (
    <group ref={groupe}>
      {eclats.map((_, i) => (
        <mesh key={i} geometry={geo ?? undefined} castShadow>
          {!geo && <sphereGeometry args={[0.5, 14, 10]} />}
          {mat}
        </mesh>
      ))}
    </group>
  );
}

/** Miettes qui tombent de la bouche pendant le geste. */
function Miettes({ mache, id, couleur }) {
  const { broye, offert, taille: T } = REGLAGES[id].mange;
  const o = [0, 1, 2].map((q) => broye[q] + (offert[q] - broye[q]) * 0.45);
  return (
    <Particules
      nombre={26}
      taille={T * 0.055 * REGLAGES[id].k}
      couleur={couleur}
      opacite={0.95}
      init={(i, p, r) => {
        p.x = o[0] + (r() - 0.5) * T * 0.5;
        p.y = o[1] - T * 0.12;
        p.z = o[2] + (r() - 0.5) * T * 0.6;
        p.vx = (r() - 0.3) * T * 0.5;
        p.vy = 0;
        p.vz = (r() - 0.5) * T * 0.5;
        p.age = 0;
        p.vie = 0.4 + r() * 0.7;
        if (mache.current.x >= 0.92 || mache.current.x < 0.08) p.y = -99;
      }}
      maj={(p, dt) => {
        p.age += dt;
        p.vy -= T * 9 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        return p.age < p.vie;
      }}
    />
  );
}
const COULEUR_MIETTE = { herbe: '#6f9431', viande: '#a02b20', graines: '#e3c77a', insecte: '#7c6a34' };

// ——— Poste 1 : la bouche ————————————————————————————————————————————————————————————————————————

/** Bouton « ? » posé sur un outil ; une fois touché, il montre son nom. */
function Repere({ outil, vu, choisi, onClick }) {
  return (
    <Html center zIndexRange={[24, 0]}>
      <button type="button" className={`ra-repere${vu ? ' is-vu' : ''}${choisi ? ' is-choisi' : ''}`} data-outil={outil.id} aria-label={vu ? outil.nom : 'Outil à identifier'} onClick={onClick}>
        {vu ? outil.nom : '?'}
      </button>
    </Html>
  );
}

function PosteBouche({ r, choisi, actions }) {
  const id = r.animal;
  const g = REGLAGES[id];
  const mache = useMache({ coups: r.coups, mouvement: r.mouvement, ouverture: r.ouverture, lateral: r.lateral, animal: id });
  // La peau de l'enfant sculpté n'a pas de bouche ouvrante : on passe au crâne dès qu'elle s'ouvre.
  const couche = id === 'homme' && (r.ouverture > 0.03 || r.coups > 0 || r.aliment) ? 'crane' : r.couche;
  const Support = SUPPORT[id];
  const t0 = r.aliment ? INFO_ALIMENT[r.aliment].taille : 1;
  const t = r.aliment ? taille(id, r.aliment, r.mouvement, r.coups) : null;
  const part = t === null || !t0 ? 1 : t / t0;
  const vus = r.reperes[id] ?? [];
  // Sous la peau, seules les dents de devant se voient, et bouche ouverte ; le reste, sur le crâne.
  const montre = (o) => couche === 'crane' || !g.pieces || g.pieces === 'toutes' || (r.ouverture > 0.25 && g.pieces.includes(o));
  return (
    <group position={[0, POSE[id] ?? 0, 0]} scale={g.k}>
      {Support && <Support />}
      <Animal id={id} couche={couche} mache={mache} choisi={choisi} plein={id === 'moustique' && r.aliment === 'sang' ? 1 : 0} onPiece={(p) => actions.reperer(p)} />
      {r.aliment && g.mange && <Aliment key={`${id}${r.aliment}`} r={r} mache={mache} part={part} />}
      {r.aliment && r.aliment !== 'sang' && g.mange && r.coups > 0 && t !== null && <Miettes mache={mache} id={id} couleur={COULEUR_MIETTE[r.aliment]} />}
      {INFO[id].outils
        .filter((o) => montre(o.id))
        .map((o) => {
          const [p, os] = g.ancres[o.id];
          return (
            <SurOs key={o.id} p={p} os={os} id={id} mache={mache}>
              <Repere outil={o} vu={vus.includes(o.id)} choisi={choisi === o.id} onClick={() => actions.reperer(o.id)} />
            </SurOs>
          );
        })}
    </group>
  );
}

// ——— Poste 2 : le tube digestif —————————————————————————————————————————————————————————————————

const RAYON_BOUCHEE = { vache: 0.03, lion: 0.026, homme: 0.0085, poule: 0.0062, epervier: 0.0032, criquet: 0.00085 };
function PosteDigestion({ r, actions }) {
  const id = r.animal;
  const g = REGLAGES[id];
  const etape = INFO[id].digestion[r.etape];
  const mache = useMache({ coups: 0, mouvement: null, ouverture: 0, lateral: 0, animal: id, rumine: etape.id === 'rumination' });
  const Support = SUPPORT[id];
  const organe = organeDe(etape.id, id);
  return (
    <group position={[0, POSE[id] ?? 0, 0]} scale={g.k}>
      {Support && <Support />}
      <Animal id={id} couche="digestif" mache={mache} organe={organe === 'bouche' || organe === 'rumination' ? null : organe} plein={id === 'moustique' && r.etape > 0 ? 1 : 0} dense={false} onPiece={(p) => actions.organe(p)} />
      {id !== 'moustique' && <Bouchee id={id} etape={r.etape} aliment={{ herbivore: 'herbe', carnivore: 'viande', omnivore: 'graines' }[INFO[id].regime]} rayon={RAYON_BOUCHEE[id]} />}
      <Etiquette position={[g.corps[0], g.corps[1] + g.dCorps * 0.2, 0]} variante="cu-tag cu-tag--choisi">
        {r.etape + 1}. {etape.nom}
      </Etiquette>
    </group>
  );
}

// ——— Poste 3 : la piste ————————————————————————————————————————————————————————————————————————

/** Réduction de la piste : 50 m de piste sur 10 unités de scène. */
const KP = 0.2;
const COULOIR = 0.62;
const L_PISTE = 50;
const zCouloir = (i) => (i - (PISTE.length - 1) / 2) * COULOIR;
const SEG = 260;
/** Intestin posé au sol, un peu ondulé ; il se déroule de gauche à droite. */
function Intestin({ longueur, deroule, rayon, z }) {
  const { anime } = useAmbiance();
  const geo = useMemo(() => {
    const r = alea(3);
    const n = Math.max(6, Math.round(longueur * 5));
    const pts = Array.from({ length: n + 1 }, (_, i) => new THREE.Vector3((longueur * i) / n, rayon, (r() - 0.5) * 0.07));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), SEG, rayon, 9, false);
  }, [longueur, rayon]);
  useEffect(() => () => geo.dispose(), [geo]);
  const u = useRef(0);
  const bout = useRef();
  useFrame((_, dt) => {
    const c = deroule ? 1 : 0;
    const d = c - u.current;
    u.current = anime ? u.current + Math.sign(d) * Math.min(Math.abs(d), Math.min(dt, 0.06) / (0.8 + longueur * 0.32)) : c;
    geo.setDrawRange(0, Math.floor(u.current * SEG) * 54);
    if (bout.current) {
      // Le rouleau qui se vide avance avec le bout.
      const reste = 1 - u.current;
      bout.current.position.set(longueur * u.current, 0.02 + 0.13 * Math.sqrt(reste), 0);
      bout.current.rotation.z = -u.current * longueur * 8;
      bout.current.scale.setScalar(Math.max(0.001, Math.sqrt(reste)) * Math.min(1, 0.35 + longueur * 0.15));
    }
  });
  return (
    <group position={[0, 0.012, z]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color="#e08e7b" roughness={0.42} clearcoat={0.5} />
      </mesh>
      <group ref={bout}>
        {[0.05, 0.085, 0.12].map((R) => (
          <mesh key={R} castShadow>
            <torusGeometry args={[R, 0.022, 10, 28]} />
            <meshPhysicalMaterial color="#d57f6d" roughness={0.42} clearcoat={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
function Piste({ graduations, unite }) {
  const geo = useMemo(() => new THREE.PlaneGeometry(L_PISTE * KP + 1.9, PISTE.length * COULOIR + 0.2).rotateX(-Math.PI / 2), []);
  return (
    <group>
      <mesh geometry={geo} position={[(L_PISTE * KP) / 2 - 0.55, 0.006, 0]} receiveShadow>
        <meshStandardMaterial color="#b5583c" roughness={0.95} />
      </mesh>
      {Array.from({ length: PISTE.length + 1 }, (_, i) => (
        <mesh key={i} position={[(L_PISTE * KP) / 2 - 0.55, 0.009, zCouloir(i) - COULOIR / 2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[L_PISTE * KP + 1.9, 0.018]} />
          <meshStandardMaterial color="#fbf6ec" />
        </mesh>
      ))}
      {graduations.map(({ x, t }) => (
        <group key={t} position={[x, 0, 0]}>
          <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.022, PISTE.length * COULOIR]} />
            <meshStandardMaterial color="#fbf6ec" />
          </mesh>
          <Etiquette position={[0, 0.16, -(PISTE.length * COULOIR) / 2 - 0.12]} variante="cu-tag">
            {t} {unite}
          </Etiquette>
        </group>
      ))}
    </group>
  );
}
function PostePiste({ r, regle, actions }) {
  // « corps » : tous les animaux ramenés à la même longueur de corps ; 1 corps = 0,45 unité.
  const memeCorps = regle === 'corps';
  const CORPS = 0.45;
  const graduations = memeCorps ? [0, 5, 10, 15, 20].map((n) => ({ x: n * CORPS, t: n })) : [0, 10, 20, 30, 40, 50].map((n) => ({ x: n * KP, t: n }));
  const calme = useRef({ x: 1, o: 0, l: 0 });
  return (
    <group>
      <Piste graduations={graduations} unite={memeCorps ? 'corps' : 'm'} />
      {PISTE.map((a, i) => {
        const L = INFO[a].intestin;
        const fait = estDeroule(r, a);
        // L'animal est dessiné à l'échelle de la piste ; les tout petits sont agrandis pour rester visibles.
        const corps = memeCorps ? CORPS : Math.max(0.2, INFO[a].corps * KP);
        const k = corps / INFO[a].corps;
        const longueur = memeCorps ? rapport(a) * CORPS : L * KP;
        // L'étiquette suit le bout de l'intestin, sans sortir de l'image pour la vache.
        const bout = Math.min(5.6, Math.max(0.35, longueur + 0.25));
        return (
          <group key={a} position={[0, 0, 0]}>
            <Interactif position={[-corps * 0.62 - 0.16, 0, zCouloir(i)]} onSelect={() => actions.derouler(a)} nom={INFO[a].nom} rayon={0.26} hauteurNom={0.75}>
              <group scale={k}>
                <Animal id={a} mache={calme} dense={false} />
              </group>
            </Interactif>
            <Intestin key={regle} longueur={longueur} deroule={fait} rayon={memeCorps ? 0.026 : 0.022} z={zCouloir(i)} />
            <Etiquette position={[fait ? bout : 0.42, 0.14, zCouloir(i)]} variante={`cu-tag${fait ? ' cu-tag--choisi' : ''}`}>
              {fait ? (memeCorps ? `${INFO[a].nom} : ${String(rapport(a)).replace('.', ',')} fois le corps` : `${INFO[a].nom} : ${metres(L)}`) : `${INFO[a].nom} ?`}
            </Etiquette>
          </group>
        );
      })}
    </group>
  );
}

// ——— Poste 4 : face à face ——————————————————————————————————————————————————————————————————————

/** Agrandissement pour que toutes les têtes aient la même taille à l'écran. */
const TETE_M = { vache: 0.52, lion: 0.42, homme: 0.23, poule: 0.085, epervier: 0.055, criquet: 0.0135, moustique: 0.13 };
const CENTRE_TETE = { ...Object.fromEntries(Object.entries(REGLAGES).map(([a, g]) => [a, g.tete])), homme: [0.03, 1.15, 0], criquet: [0.0258, 0.0068, 0], moustique: [0.09, 0.075, 0] };
function Tete({ id, cote, r, mache, choisi, actions }) {
  const k = 0.62 / TETE_M[id];
  const c = CENTRE_TETE[id];
  const Support = SUPPORT[id];
  return (
    <group position={[cote * 0.4 - 0.03, 1.05, 0]} rotation={[0, cote > 0 ? Math.PI : 0, 0]}>
      <group scale={k}>
        <group position={[-c[0], -c[1], 0]}>
          {Support && <Support />}
          <Animal id={id} couche={r.couche} mache={mache} choisi={choisi} plein={0} dense={false} onPiece={() => actions.voirAnimal(id)} />
        </group>
      </group>
    </group>
  );
}
function PosteDuo({ r, choisi, actions }) {
  const a = useMache({ coups: 0, mouvement: null, ouverture: INFO[r.animal].mouvements.length ? r.ouverture : 0, lateral: INFO[r.animal].mouvements.includes('lateral') ? r.lateral : 0, animal: r.animal });
  const b = useMache({ coups: 0, mouvement: null, ouverture: INFO[r.second].mouvements.length ? r.ouverture : 0, lateral: INFO[r.second].mouvements.includes('lateral') ? r.lateral : 0, animal: r.second });
  return (
    <>
      <Tete key={`g${r.animal}`} id={r.animal} cote={-1} r={r} mache={a} choisi={choisi} actions={actions} />
      <Tete key={`d${r.second}`} id={r.second} cote={1} r={r} mache={b} choisi={null} actions={actions} />
      <Etiquette position={[-0.45, 1.62, 0]} variante="cu-tag cu-tag--choisi">
        {INFO[r.animal].nom}
      </Etiquette>
      <Etiquette position={[0.45, 1.62, 0]} variante="cu-tag cu-tag--choisi">
        {INFO[r.second].nom}
      </Etiquette>
    </>
  );
}

// ——— Scène ——————————————————————————————————————————————————————————————————————————————————————

const cadrageDe = (poste, id) => (aspect) => {
  const a = Math.max(0.5, aspect);
  const g = REGLAGES[id];
  if (poste === 'piste') {
    // Depuis la ligne de départ, derrière les animaux : la piste file vers l'horizon.
    const e = Math.max(1, 1.2 / a);
    return { position: [1.7 - 5.2 * e, 0.1 + 2.5 * e, 3.3 * e], cible: [1.7, 0, -0.35] };
  }
  if (poste === 'duo') {
    const d = Math.max(2.1, 2.45 / a);
    return { position: [0, 1.12 + d * 0.1, d], cible: [0, 1.06, 0] };
  }
  const large = poste === 'digestion';
  const c = versScene(id, large ? g.corps : g.tete);
  const d = (large ? g.dCorps : g.dTete) * g.k * (large ? (a < 1 ? 1.24 / a : 0.95) : Math.max(0.95, 1.0 / Math.min(1.1, a)));
  // Les commandes occupent la droite de l'image : l'animal se décale à gauche, surtout sur téléphone.
  if (large) c[0] += (a < 1 ? 0.09 : 0.035) * g.dCorps * g.k;
  const dir = large ? [0.12, 0.12, 1] : id === 'criquet' ? [0.95, 0.12, 0.62] : id === 'moustique' ? [0.35, 0.16, 1] : [0.66, 0.1, 0.8];
  const n = Math.hypot(...dir);
  return { position: c.map((v, q) => v + (dir[q] / n) * d), cible: c };
};

export default function Scene3D({ store, actions, api }) {
  const r = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra?.outil ?? null);
  const regle = useStore(store, (s) => s.extra?.regle ?? 'reelle');
  const cadrage = useMemo(() => cadrageDe(r.poste, r.animal), [r.poste, r.animal]);
  const piste = r.poste === 'piste';
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Régimes alimentaires en 3D : bouche, tube digestif et intestins des animaux" controles={{ min: 0.3, max: 16, polaire: 1.56 }} distanceVise={2} exposition={0.95}>
      <Exterieur soleil={SOLEIL} etendueOmbres={piste ? 6.5 : 3.2} sol="savane" trou={TERRAIN} intensite={3.1} brume={[24, 95]} cible={piste ? [4, 0, 0] : [0, 0.8, 0]} />
      {piste ? (
        <>
          <Sol l={TERRAIN[0]} p={TERRAIN[1]} hauteur={() => 0} creux={[]} type="savane" />
          <PostePiste r={r} regle={regle} actions={actions} />
        </>
      ) : (
        <Decor />
      )}
      {r.poste === 'bouche' && <PosteBouche key={r.animal} r={r} choisi={choisi} actions={actions} />}
      {r.poste === 'digestion' && <PosteDigestion key={r.animal} r={r} actions={actions} />}
      {r.poste === 'duo' && <PosteDuo r={r} choisi={choisi} actions={actions} />}
    </SceneSVT>
  );
}

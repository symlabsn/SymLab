'use client';
// Moteur de rendu réaliste des ateliers de SVT : lumière du soleil et du ciel, ombres douces,
// éclairage d'ambiance calculé (aucune image téléchargée), brume d'horizon, salle de sciences en
// arrière-plan floue, caméra qui vole vers ce que l'élève choisit, survol et sélection, vent,
// particules. Les animations s'arrêtent si l'élève demande moins de mouvement (réglage du
// système), quand la scène sort de l'écran ou quand l'onglet est caché.
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, PerformanceMonitor, useCursor } from '@react-three/drei';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { alea, fbm2 } from './bruit';
import { rythme, useCommandes } from './commandes';
import { bois, fondLaboratoire, fondSalle, fondSavane, repeter, sol } from './textures';

// ——— Temps, vent, qualité ———————————————————————————————————————————————————————————————

/** Horloge partagée par les matériaux animés (vent, eau). En secondes. */
export const TEMPS = { value: 0 };

const Contexte = createContext({ anime: true, qualite: 'haute' });
/** { anime, qualite } : anime = false si l'élève a demandé moins de mouvement. */
export const useAmbiance = () => useContext(Contexte);

function useMoinsDeMouvement() {
  const [reduit, setReduit] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const maj = () => setReduit(m.matches);
    maj();
    m.addEventListener?.('change', maj);
    return () => m.removeEventListener?.('change', maj);
  }, []);
  return reduit;
}

/** Qualité imposée (essais, captures) : localStorage « symlab:qualite » = haute ou basse. */
function qualiteImposee() {
  try {
    const q = window.localStorage.getItem('symlab:qualite');
    return q === 'haute' || q === 'basse' ? q : null;
  } catch {
    return null;
  }
}

function qualiteDepart() {
  if (typeof window === 'undefined') return 'haute';
  const imposee = qualiteImposee();
  if (imposee) return imposee;
  const petit = window.matchMedia('(max-width: 899px)').matches;
  const faible = (navigator.hardwareConcurrency ?? 4) <= 4 || (navigator.deviceMemory ?? 4) <= 3;
  return petit || faible ? 'basse' : 'haute';
}

/**
 * Ajoute le vent à un matériau : les sommets bougent selon l'attribut `aSouple` (0 à la base,
 * 1 à la pointe) de la géométrie. Sans cet attribut, rien ne bouge.
 */
export function avecVent(materiau, force = 0.06, cle = 'vent') {
  const uForce = { value: force };
  materiau.onBeforeCompile = (s) => {
    s.uniforms.uTemps = TEMPS;
    s.uniforms.uForce = uForce;
    s.vertexShader = `attribute float aSouple;\nuniform float uTemps;\nuniform float uForce;\n${s.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float souple = aSouple * aSouple;
      #ifdef USE_INSTANCING
      vec4 mondeV = modelMatrix * instanceMatrix * vec4(position, 1.0);
      #else
      vec4 mondeV = modelMatrix * vec4(position, 1.0);
      #endif
      float rafale = sin(uTemps * 0.9 + mondeV.x * 0.25) * 0.5 + 0.5;
      transformed.x += (sin(uTemps * 2.3 + mondeV.x * 1.7 + mondeV.z * 1.3) * 0.55 + rafale * 0.9) * uForce * souple;
      transformed.z += cos(uTemps * 1.9 + mondeV.z * 1.9 + mondeV.x) * 0.45 * uForce * souple;`,
    )}`;
  };
  materiau.customProgramCacheKey = () => `${cle}-${force}`;
  materiau.userData.force = uForce;
  return materiau;
}

/**
 * Ondulation (nage, reptation, queue qui bat) : à partir de x = debut et vers x = fin, les
 * sommets se balancent de côté (axe z), d'autant plus qu'ils sont loin du début.
 */
export function onduler(materiau, { debut = 0, fin = -1, amplitude = 0.02, frequence = 8, vitesse = 6, phase = 0, puissance = 2 } = {}) {
  const f = (x) => x.toFixed(4);
  materiau.onBeforeCompile = (s) => {
    s.uniforms.uTemps = TEMPS;
    s.vertexShader = `uniform float uTemps;\n${s.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float od = clamp((${f(debut)} - position.x) / ${f(debut - fin)}, 0.0, 1.0);
      transformed.z += sin(uTemps * ${f(vitesse)} + position.x * ${f(frequence)} + ${f(phase)}) * ${f(amplitude)} * pow(od, ${f(puissance)});`,
    )}`;
  };
  materiau.customProgramCacheKey = () => `ond-${debut}-${fin}-${amplitude}-${frequence}-${vitesse}-${phase}-${puissance}`;
  return materiau;
}

// ——— Ciel et éclairage ———————————————————————————————————————————————————————————————————

const CIEL_VERT = `varying vec3 vDir; void main() { vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }`;
const CIEL_FRAG = `
uniform vec3 uSoleil; uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSol; uniform float uIntensite; uniform float uDisque; uniform float uSrgb;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float y = d.y;
  vec3 ciel = mix(uHorizon, uZenith, pow(clamp(y, 0.0, 1.0), 0.45));
  vec3 sol = mix(uHorizon * 0.85, uSol, pow(clamp(-y, 0.0, 1.0), 0.35));
  vec3 c = y > 0.0 ? ciel : sol;
  float s = max(dot(d, normalize(uSoleil)), 0.0);
  c += vec3(1.0, 0.92, 0.78) * (pow(s, 6.0) * 0.35 + pow(s, 64.0) * 0.8) * step(0.0, y + 0.05);
  c += vec3(1.0, 0.97, 0.9) * pow(s, 2400.0) * uDisque;
  c *= uIntensite;
  if (uSrgb > 0.5) c = mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  gl_FragColor = vec4(c, 1.0);
}`;

function materiauCiel(soleil, { zenith = '#5f8fcf', horizon = '#e9e2d2', solCouleur = '#b49870', intensite = 1, disque = 30, srgb = false } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSoleil: { value: new THREE.Vector3(...soleil) },
      uZenith: { value: new THREE.Color(zenith) },
      uHorizon: { value: new THREE.Color(horizon) },
      uSol: { value: new THREE.Color(solCouleur) },
      uIntensite: { value: intensite },
      uDisque: { value: disque },
      uSrgb: { value: srgb ? 1 : 0 },
    },
    vertexShader: CIEL_VERT,
    fragmentShader: CIEL_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
}

/** Éclairage d'ambiance (reflets, lumière diffuse) calculé à partir d'un ciel ou d'une salle. */
/** Ciel clair de saison sèche : à passer à <Exterieur ciel={CIEL_CLAIR} />. */
export const CIEL_CLAIR = { zenith: '#4a8bd6', horizon: '#e4ebe9', solCouleur: '#cbb58d', brume: '#e6e2d4' };
const NUIT = { zenith: '#0b1630', horizon: '#26365c', solCouleur: '#141a26' };
export function EnvironnementCalcule({ type, soleil, intensite = 1, nuit = false }) {
  const { gl, scene } = useThree();
  const cle = soleil?.join(',');
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    let rt;
    let jeter = () => {};
    if (type === 'salle') {
      const s = new RoomEnvironment();
      rt = pmrem.fromScene(s, 0.04);
      jeter = () => s.traverse((o) => o.geometry?.dispose());
    } else {
      const s = new THREE.Scene();
      const g = new THREE.SphereGeometry(10, 48, 24);
      const m = materiauCiel(cle.split(',').map(Number), { intensite: 1.15, disque: nuit ? 0 : 60, ...(nuit ? NUIT : {}) });
      s.add(new THREE.Mesh(g, m));
      rt = pmrem.fromScene(s, 0.02);
      jeter = () => {
        g.dispose();
        m.dispose();
      };
    }
    scene.environment = rt.texture;
    scene.environmentIntensity = intensite;
    return () => {
      scene.environment = null;
      rt.dispose();
      pmrem.dispose();
      jeter();
    };
  }, [gl, scene, type, cle, intensite, nuit]);
  return null;
}

export function Soleil({ direction, intensite = 3.2, etendue = 8, cible = [0, 0, 0], couleur = '#fff1dc' }) {
  const { qualite } = useAmbiance();
  const lum = useRef();
  const pos = useMemo(() => new THREE.Vector3(...direction).normalize().multiplyScalar(30).add(new THREE.Vector3(...cible)), [direction, cible]);
  useEffect(() => {
    if (!lum.current) return;
    lum.current.target.position.set(...cible);
    lum.current.target.updateMatrixWorld();
  }, [cible]);
  const carte = qualite === 'haute' ? 2048 : 1024;
  return (
    <directionalLight
      ref={lum}
      position={pos}
      intensity={intensite}
      color={couleur}
      castShadow
      shadow-mapSize={[carte, carte]}
      shadow-bias={-0.0004}
      shadow-normalBias={0.025}
      shadow-camera-left={-etendue}
      shadow-camera-right={etendue}
      shadow-camera-top={etendue}
      shadow-camera-bottom={-etendue}
      shadow-camera-near={1}
      shadow-camera-far={70}
    />
  );
}

/**
 * Plein air au Sénégal en saison sèche : ciel légèrement voilé, soleil d'après-midi, sol
 * sableux à perte de vue, silhouettes d'arbres dans la brume. `nuit` : ciel sombre et clair de lune.
 */
export function Exterieur({ soleil = [-0.55, 0.62, 0.55], etendueOmbres = 8, sol: typeSol = 'sable', horizon = true, brume = [30, 115], solVisible = true, trou = null, cible = [0, 0, 0], intensite = 4.2, nuit = false, ciel: teintes = null }) {
  const ciel = useMemo(() => materiauCiel(soleil, { disque: 0, ...(nuit ? NUIT : (teintes ? { ...teintes, srgb: true } : {})) }), [soleil, nuit, teintes]);
  const solTex = useMemo(() => repeter(sol(typeSol), 0.25), [typeSol]);
  // Grand sol plat (texture d'un carreau tous les 4 m), percé au besoin d'un rectangle centré où
  // la scène pose son propre terrain en relief.
  const solGeo = useMemo(() => {
    const forme = new THREE.Shape();
    forme.absarc(0, 0, 120, 0, Math.PI * 2, false);
    if (trou) {
      const [l, p] = trou;
      const h = new THREE.Path();
      h.moveTo(-l / 2, -p / 2);
      h.lineTo(l / 2, -p / 2);
      h.lineTo(l / 2, p / 2);
      h.lineTo(-l / 2, p / 2);
      h.lineTo(-l / 2, -p / 2);
      forme.holes.push(h);
    }
    const g = new THREE.ShapeGeometry(forme, 96);
    g.rotateX(-Math.PI / 2);
    // Variation de teinte à grande échelle : le motif de la texture ne se voit pas se répéter.
    const pos = g.attributes.position;
    const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const k = 0.93 + 0.12 * fbm2(pos.getX(i) * 0.18 + 3, pos.getZ(i) * 0.18, { octaves: 3 });
      col.set([k, k * 0.97, k * 0.93], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [trou]);
  const fond = useMemo(() => {
    const t = fondSavane().clone();
    t.repeat.set(3, 1);
    t.needsUpdate = true;
    return t;
  }, []);
  return (
    <>
      <EnvironnementCalcule type="ciel" soleil={soleil} intensite={nuit ? 1.5 : 0.5} nuit={nuit} />
      <fog attach="fog" args={[nuit ? '#1b2847' : (teintes?.brume ?? '#e4dccb'), brume[0], brume[1]]} />
      <mesh material={ciel} renderOrder={-10} frustumCulled={false}>
        <sphereGeometry args={[400, 32, 16]} />
      </mesh>
      <Soleil direction={soleil} etendue={etendueOmbres} cible={cible} intensite={nuit ? 1.15 : intensite} couleur={nuit ? '#a9c3ff' : undefined} />
      <hemisphereLight args={nuit ? ['#7f9ad6', '#3a3f55', 0.55] : ['#d8e6ff', '#c2a06c', 0.32]} />
      {solVisible && (
        <mesh geometry={solGeo} position={[0, trou ? 0 : -0.02, 0]} receiveShadow>
          <meshStandardMaterial {...solTex} normalScale={[0.8, 0.8]} vertexColors />
        </mesh>
      )}
      {horizon && (
        <mesh position={[0, 5.5, 0]}>
          <cylinderGeometry args={[68, 68, 16, 64, 1, true]} />
          <meshBasicMaterial map={fond} transparent side={THREE.BackSide} depthWrite={false} fog color={nuit ? '#2a3a60' : '#ffffff'} />
        </mesh>
      )}
    </>
  );
}

/**
 * Salle de sciences : paillasse en bois, lumière de fenêtre, salle floue derrière (comme sur
 * une photographie). `moderne` : laboratoire clair et bleuté, rayonnages éclairés ; `plateau` :
 * 'bois', 'resine' (noire) ou 'verre' (paillasse claire et brillante).
 */
export function Laboratoire({ table = [7, 4], hauteurTable = 0, fond = true, lampe = null, soleil = [-0.45, 0.8, 0.4], etendueOmbres = 5, teinteBois = 'clair', plateau = 'bois', moderne = false, tour = 1 }) {
  const tex = useMemo(() => (plateau === 'resine' ? { color: '#30363d', roughness: 0.34, metalness: 0.05 } : plateau === 'verre' ? { color: '#a9c0de', roughness: 0.27, metalness: 0.1 } : repeter(bois(teinteBois), Math.max(1, table[0] / 0.55), Math.max(0.6, table[1] / 0.55))), [table, teinteBois, plateau]);
  const fondTex = useMemo(() => (moderne ? fondLaboratoire() : fondSalle()), [moderne]);
  return (
    <>
      <EnvironnementCalcule type="salle" intensite={moderne ? 0.42 : 0.55} />
      <color attach="background" args={[moderne ? '#a9c9ec' : '#d9dfe5']} />
      <Soleil direction={soleil} intensite={moderne ? 1.75 : 2.4} etendue={etendueOmbres} couleur={moderne ? '#f4f8ff' : '#fff6e8'} />
      <hemisphereLight args={moderne ? ['#dcebff', '#5f86bd', 0.42] : ['#eef3ff', '#9c8366', 0.45]} />
      {lampe}
      <mesh position={[0, hauteurTable - 0.12, 0]} receiveShadow castShadow>
        <boxGeometry args={[table[0], 0.24, table[1]]} />
        <meshStandardMaterial {...tex} />
      </mesh>
      {fond && !moderne && (
        <mesh position={[0, 3.2, -9]}>
          <planeGeometry args={[34, 17]} />
          <meshBasicMaterial map={fondTex} toneMapped={false} color="#e9e9e9" />
        </mesh>
      )}
      {/* Laboratoire moderne : les rayonnages font le tour de la salle (`tour` l'agrandit pour les grandes maquettes). */}
      {fond && moderne && (
        <mesh position={[0, 0.5, 0]} rotation={[0, (Math.PI * 9) / 8, 0]} scale={tour}>
          <cylinderGeometry args={[3.4, 3.4, 3.8, 48, 1, true]} />
          <meshBasicMaterial map={fondTex} toneMapped={false} side={THREE.BackSide} />
        </mesh>
      )}
    </>
  );
}

// ——— Caméra ————————————————————————————————————————————————————————————————————————————

/**
 * Pilote de caméra : recentrer (cadrage adapté à la largeur de l'écran), zoomer, et voler en
 * douceur vers un point choisi (viser). L'élève peut toujours tourner autour librement.
 * `cadrage(aspect)` renvoie { position, cible }.
 */
/** Largeur (px) de la colonne « matériel » posée à gauche de la scène sur ordinateur. */
const COLONNE = 142;
export function Pilote({ api, cadrage, vise = null, distanceVise = 3, colonne = true }) {
  const { camera, controls, size, invalidate } = useThree();
  const vol = useRef(null);
  const premier = useRef(true);
  const voler = useCallback(
    (pos, cible) => {
      vol.current = { pos: new THREE.Vector3(...pos), cible: new THREE.Vector3(...cible) };
      invalidate();
    },
    [invalidate],
  );
  const marge = colonne && size.width >= 560 ? COLONNE : 0;
  // La scène remplit tout le cadre ; son centre est décalé vers la droite de la colonne de matériel.
  useEffect(() => {
    if (marge) camera.setViewOffset(size.width, size.height, -marge / 2, 0, size.width, size.height);
    else camera.clearViewOffset();
    invalidate();
  }, [camera, marge, size.width, size.height, invalidate]);
  const recentrer = useCallback(
    (direct = false) => {
      const { position, cible } = cadrage((size.width - marge) / Math.max(1, size.height));
      if (direct && controls) {
        camera.position.set(...position);
        controls.target.set(...cible);
        controls.update();
        vol.current = null;
        invalidate();
      } else voler(position, cible);
    },
    [cadrage, marge, size.width, size.height, camera, controls, voler, invalidate],
  );
  useEffect(() => {
    if (!controls) return;
    recentrer(premier.current);
    premier.current = false;
  }, [controls, recentrer]);
  useEffect(() => {
    if (!api) return;
    api.current = {
      zoom: (q) => {
        const t = controls?.target ?? new THREE.Vector3();
        const d = camera.position.clone().sub(t).multiplyScalar(q);
        const l = Math.min(controls?.maxDistance ?? 60, Math.max(controls?.minDistance ?? 0.5, d.length()));
        voler(t.clone().add(d.setLength(l)).toArray(), t.toArray());
      },
      recentrer: () => recentrer(false),
      // `depuis` impose l'angle de vue (vecteur du point visé vers la caméra) ; sinon l'angle est gardé.
      viser: (p, distance = distanceVise, depuis = null) => {
        const t = controls?.target ?? new THREE.Vector3();
        const dir = depuis ? new THREE.Vector3(...depuis).normalize() : camera.position.clone().sub(t).normalize();
        if (dir.y < 0.35) dir.y = 0.35;
        dir.normalize();
        const c = new THREE.Vector3(...p);
        voler(c.clone().add(dir.multiplyScalar(distance)).toArray(), c.toArray());
      },
    };
  }, [api, camera, controls, recentrer, voler, distanceVise]);
  useEffect(() => {
    if (vise && api?.current) api.current.viser(vise);
  }, [vise, api]);
  useEffect(() => {
    if (!controls) return undefined;
    const stop = () => {
      vol.current = null;
    };
    controls.addEventListener('start', stop);
    return () => controls.removeEventListener('start', stop);
  }, [controls]);
  useFrame((_, dt) => {
    if (!vol.current || !controls) return;
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 5);
    camera.position.lerp(vol.current.pos, k);
    controls.target.lerp(vol.current.cible, k);
    controls.update();
    if (camera.position.distanceTo(vol.current.pos) < 0.005 && controls.target.distanceTo(vol.current.cible) < 0.005) vol.current = null;
    invalidate();
  });
  return null;
}

// ——— Survol, sélection, étiquettes ————————————————————————————————————————————————————————

/** Anneau lumineux posé au sol sous un objet survolé ou choisi. */
export function Halo({ rayon = 0.5, actif = false, hauteur = 0.015, couleur }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame(({ clock, invalidate }) => {
    if (!ref.current) return;
    const p = anime ? 1 + Math.sin(clock.elapsedTime * 4) * 0.06 : 1;
    ref.current.scale.setScalar(p);
    if (anime && actif) invalidate();
  });
  return (
    <mesh ref={ref} position={[0, hauteur, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={5}>
      <ringGeometry args={[rayon * 0.9, rayon, 64]} />
      <meshBasicMaterial color={couleur ?? (actif ? '#ffcf3a' : '#7fb4ff')} transparent opacity={actif ? 0.95 : 0.7} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** Étiquette lisible posée dans la scène (nom d'un objet, valeur lue). */
export function Etiquette({ position, children, variante = '', visible = true }) {
  if (!visible) return null;
  return (
    <Html position={position} center zIndexRange={[20, 0]} className={`sv-etiquette ${variante}`}>
      {children}
    </Html>
  );
}

/**
 * Objet que l'on peut survoler et toucher : curseur main, halo au sol, nom au survol.
 */
export function Interactif({ children, onSelect, nom, rayon = 0.5, actif = false, position, rotation, hauteurNom = 0.6, halo = true, desactive = false, surligne = null, ...props }) {
  const [survol, setSurvol] = useState(false);
  const legendes = useCommandes((s) => s.legendes);
  useCursor(survol && !desactive);
  return (
    <group
      position={position}
      rotation={rotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        setSurvol(true);
      }}
      onPointerOut={() => setSurvol(false)}
      onClick={(e) => {
        e.stopPropagation();
        if (!desactive) onSelect?.(e);
      }}
      {...props}
    >
      {children}
      {halo && (survol || actif) && !desactive && <Halo rayon={rayon} actif={actif} />}
      {surligne && !actif && <Halo rayon={rayon * 1.08} couleur={surligne} actif />}
      {nom && (legendes || (survol && !actif)) && (
        <Html position={[0, hauteurNom, 0]} center zIndexRange={[30, 0]} className={`sv-etiquette sv-etiquette--survol${legendes ? ' sv-etiquette--legende' : ''}`}>
          {nom}
        </Html>
      )}
    </group>
  );
}

// ——— Particules (poussière, gouttes, bulles, vapeur, pollen…) ——————————————————————————————

let rondCache = null;
function texRond() {
  if (rondCache) return rondCache;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(255,255,255,0.6)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  rondCache = new THREE.CanvasTexture(c);
  return rondCache;
}

/**
 * Nuage de particules. `init(i, p, r)` place la particule p ({x, y, z, vx, vy, vz, age, vie});
 * `maj(p, dt, r)` la fait évoluer et renvoie false pour la faire renaître (init rappelé).
 */
export function Particules({ nombre = 100, init, maj, taille = 0.05, couleur = '#ffffff', opacite = 0.8, additif = false, graine = 1, actif = true, ordre = 0 }) {
  const r = useMemo(() => alea(graine), [graine]);
  const { anime } = useAmbiance();
  const etat = useMemo(() => {
    const ps = Array.from({ length: nombre }, (_, i) => {
      const p = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, vie: 1, i };
      init(i, p, r, true);
      return p;
    });
    const pos = new Float32Array(nombre * 3);
    return { ps, pos };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nombre, r]);
  const geo = useRef();
  useFrame((_, dt) => {
    if (!geo.current) return;
    const d = Math.min(dt, 0.05) * rythme();
    etat.ps.forEach((p, k) => {
      if (actif && anime && !maj(p, d, r)) init(p.i, p, r, false);
      etat.pos[k * 3] = p.x;
      etat.pos[k * 3 + 1] = actif ? p.y : -999;
      etat.pos[k * 3 + 2] = p.z;
    });
    geo.current.attributes.position.needsUpdate = true;
  });
  return (
    <points frustumCulled={false} renderOrder={ordre}>
      <bufferGeometry ref={geo}>
        <bufferAttribute attach="attributes-position" args={[etat.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial map={texRond()} size={taille} color={couleur} transparent opacity={opacite} depthWrite={false} blending={additif ? THREE.AdditiveBlending : THREE.NormalBlending} sizeAttenuation />
    </points>
  );
}

// ——— Scène ————————————————————————————————————————————————————————————————————————————————

/**
 * Ombres sur les appareils modestes : la carte d'ombres n'est redessinée qu'une image sur trois
 * (une sur huit si l'appareil peine encore). Une scène immobile la redessine à chaque image demandée.
 */
function OmbresEspacees({ eco }) {
  const { anime, qualite } = useAmbiance();
  const gl = useThree((s) => s.gl);
  const n = useRef(0);
  useEffect(() => {
    gl.shadowMap.autoUpdate = qualite === 'haute';
    gl.shadowMap.needsUpdate = true;
  }, [gl, qualite]);
  useFrame(() => {
    if (qualite !== 'haute' && (!anime || n.current++ % (eco ? 8 : 3) === 0)) gl.shadowMap.needsUpdate = true;
  });
  return null;
}

function Horloge() {
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    if (anime) TEMPS.value += Math.min(dt, 0.1) * rythme();
  });
  return null;
}

/**
 * Toile 3D réaliste d'un atelier de SVT.
 * - `cadrage(aspect)` : { position, cible } de la vue d'ensemble ;
 * - `controles` : limites de la caméra ;
 * - `anime` : scène vivante (animaux, vent, eau) — false pour une scène immobile.
 */
export function SceneSVT({ children, api, cadrage, label, anime = true, fov = 38, controles = {}, exposition = 1, distanceVise, colonne = true }) {
  const reduit = useMoinsDeMouvement();
  const [qualite, setQualite] = useState(qualiteDepart);
  // eco : la qualité basse ne suffit pas, moins de pixels et ombres plus rares.
  const [eco, setEco] = useState(false);
  const ralenti = ({ fps }) => {
    if (qualiteImposee()) return;
    if (qualite === 'haute') setQualite('basse');
    else if (fps < 26) setEco(true);
  };
  const [visible, setVisible] = useState(true);
  const boite = useRef(null);
  useEffect(() => {
    const el = boite.current;
    if (!el) return undefined;
    let dansEcran = true;
    const maj = () => setVisible(dansEcran && document.visibilityState !== 'hidden');
    const io = new IntersectionObserver(([e]) => {
      dansEcran = e.isIntersecting;
      maj();
    });
    io.observe(el);
    document.addEventListener('visibilitychange', maj);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', maj);
    };
  }, []);
  const vivant = anime && !reduit;
  const ctx = useMemo(() => ({ anime: vivant, qualite }), [vivant, qualite]);
  const dpr = qualite === 'haute' ? [1, 1.75] : eco ? 0.85 : [1, 1.25];
  return (
    <div ref={boite} className="sv-toile" data-scene-realiste="oui">
      <Canvas
        frameloop={vivant && visible ? 'always' : 'demand'}
        shadows
        dpr={dpr}
        camera={{ position: [0, 6, 9], fov, near: 0.03, far: 900 }}
        gl={{ antialias: true, alpha: false, toneMappingExposure: exposition, powerPreference: 'high-performance' }}
        aria-label={label}
      >
        <Contexte.Provider value={ctx}>
          <PerformanceMonitor key={qualite} onDecline={ralenti} />
          <OmbresEspacees eco={eco} />
          <Horloge />
          {children}
          <OrbitControls makeDefault enableDamping dampingFactor={0.12} minDistance={controles.min ?? 1.5} maxDistance={controles.max ?? 40} maxPolarAngle={controles.polaire ?? 1.42} minPolarAngle={controles.polaireMin ?? 0.05} enablePan={controles.pan ?? true} />
          {cadrage && <Pilote api={api} cadrage={cadrage} distanceVise={distanceVise} colonne={colonne} />}
        </Contexte.Provider>
      </Canvas>
    </div>
  );
}

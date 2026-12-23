'use client';
// Maquettes de cellules (bibliothèque SVT), comme les modèles en résine d'une salle de SVT :
// cellule végétale d'épiderme d'oignon (paroi, membrane, cytoplasme, grande vacuole, noyau et
// nucléole), cellule animale de la joue (membrane, cytoplasme, noyau), entaillées d'un quart pour
// montrer l'intérieur ; cellule de pointe de racine qui se divise, étape par étape (chromosomes,
// fuseau, nouvelle paroi, deux cellules filles). Chaque maquette est posée sur un socle.
// Échelle : 1 unité = 1 m (maquettes de 20 à 34 cm).
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three-stdlib';
import { useAmbiance } from './Ambiance';
import { revolution } from './geometrie';
import { useVerre } from './verrerie';

/**
 * Matériau « coupé » : plans de coupe locaux (le quart retiré est du côté positif de tous les
 * plans). Là où l'on voit une face intérieure à travers l'entaille, on calcule le point où le
 * regard entre dans la matière (sur le plan de coupe) : la tranche est éclairée et texturée comme
 * une vraie surface pleine, un peu brillante, comme une maquette en résine. `matiere` : 'gelee'
 * (lisse), 'grains' (cytoplasme), 'marbre' (noyau) ou 'fibres' (paroi).
 */
function materiauCoupe({ couleur, coupe, matiere = 'gelee', rugosite = 0.42, plans }) {
  const m = new THREE.MeshPhysicalMaterial({ color: couleur, roughness: rugosite, clearcoat: 0.55, clearcoatRoughness: 0.28, side: THREE.DoubleSide, clippingPlanes: plans, clipIntersection: true });
  const c = new THREE.Color(coupe);
  const eq = plans.map(() => new THREE.Vector4());
  m.onBeforeRender = () => plans.forEach((p, i) => eq[i].set(p.normal.x, p.normal.y, p.normal.z, p.constant));
  m.onBeforeCompile = (s) => {
    s.uniforms.uCoupe = { value: c };
    s.uniforms.uPlansCoupe = { value: eq };
    s.uniforms.uEclat = { value: m.userData.eclat };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPosMonde;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvPosMonde = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uCoupe; uniform vec3 uEclat; uniform vec4 uPlansCoupe[${plans.length}];
        varying vec3 vPosMonde;
        float hCoupe(vec3 q) { q = fract(q * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.x + q.y) * q.z); }
        float bCoupe(vec3 q) {
          vec3 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hCoupe(i), hCoupe(i + vec3(1,0,0)), f.x), mix(hCoupe(i + vec3(0,1,0)), hCoupe(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(hCoupe(i + vec3(0,0,1)), hCoupe(i + vec3(1,0,1)), f.x), mix(hCoupe(i + vec3(0,1,1)), hCoupe(i + vec3(1,1,1)), f.x), f.y), f.z);
        }`,
      )
      .replace(
        '#include <dithering_fragment>',
        `#include <dithering_fragment>
        if (!gl_FrontFacing) {
          vec3 dir = normalize(vPosMonde - cameraPosition);
          float tq = 1e6; vec3 nq = vec3(0.0, 1.0, 0.0);
          for (int i = 0; i < ${plans.length}; i++) {
            float dn = dot(uPlansCoupe[i].xyz, dir);
            float t = -(dot(uPlansCoupe[i].xyz, cameraPosition) + uPlansCoupe[i].w) / dn;
            if (dn < 0.0 && t > 0.0 && t < tq) { tq = t; nq = uPlansCoupe[i].xyz; }
          }
          vec3 q = cameraPosition + dir * min(tq, distance(vPosMonde, cameraPosition));
          vec3 col = uCoupe; vec3 rel = vec3(0.0);
          float g = bCoupe(q * 130.0) * 0.6 + bCoupe(q * 340.0) * 0.4;
          ${
            matiere === 'grains'
              ? 'float gr = smoothstep(0.66, 0.8, bCoupe(q * 420.0)); float gm = smoothstep(0.72, 0.84, bCoupe(q * 210.0 + 7.0)); col *= 0.93 + 0.14 * g; col = mix(col, col * vec3(0.86, 0.74, 0.55), gr * 0.55); col = mix(col, col * vec3(1.1, 1.07, 1.0), gm * 0.7);'
              : matiere === 'marbre'
                ? 'float mb = smoothstep(0.42, 0.62, bCoupe(q * 260.0 + 3.0 * bCoupe(q * 120.0))); col = mix(col * 0.72, col * 1.12, mb);'
                : matiere === 'fibres'
                  ? 'col *= 0.9 + 0.18 * bCoupe(vec3(q.x * 60.0, q.y * 900.0, q.z * 900.0));'
                  : 'col *= 0.97 + 0.06 * g;'
          }
          float e = 0.0008;
          rel = vec3(bCoupe((q + vec3(e, 0, 0)) * 300.0), bCoupe((q + vec3(0, e, 0)) * 300.0), bCoupe((q + vec3(0, 0, e)) * 300.0)) - bCoupe(q * 300.0);
          vec3 n = normalize(nq - rel * ${matiere === 'gelee' ? '0.05' : '0.28'});
          vec3 l = normalize(vec3(-0.5, 0.85, 0.5));
          float d = max(dot(n, l), 0.0);
          float sp = pow(max(dot(n, normalize(l - dir)), 0.0), ${matiere === 'gelee' ? '70.0' : '38.0'});
          col = col * (0.5 + 0.62 * d) + vec3(${matiere === 'gelee' ? '0.32' : '0.1'}) * sp + uEclat * 0.3;
          gl_FragColor = linearToOutputTexel(vec4(col, 1.0));
        }`,
      );
  };
  m.userData.eclat = new THREE.Color('#000000');
  m.customProgramCacheKey = () => `coupe-${matiere}-${plans.length}`;
  return m;
}
/** Surligne une structure (dehors et sur la tranche). */
function surligner(mat, oui) {
  mat.emissive.set('#ffd54a');
  mat.emissiveIntensity = oui ? 0.35 : 0;
  mat.userData.eclat.set(oui ? '#ffc020' : '#000000');
}

/** Plans de coupe locaux recalculés en repère monde à chaque image (la maquette peut bouger). */
function usePlans(locaux) {
  const groupe = useRef();
  const plans = useMemo(() => locaux.map(() => new THREE.Plane()), [locaux]);
  const { gl } = useThree();
  useEffect(() => {
    gl.localClippingEnabled = true;
  }, [gl]);
  useFrame(() => {
    const g = groupe.current;
    if (!g) return;
    g.updateWorldMatrix(true, false);
    locaux.forEach((p, i) => plans[i].copy(p).applyMatrix4(g.matrixWorld));
  });
  return [groupe, plans];
}

const PROFIL_SOCLE = [[0, 0], [0.5, 0], [0.515, 0.008], [0.5, 0.02], [0.47, 0.03], [0.44, 0.032], [0, 0.032]];

/** Socle de maquette : plateau rond laqué, tige chromée et coupelle. */
function Socle({ hauteur = 0.16, largeur = 0.22, children }) {
  const geo = useMemo(() => revolution(PROFIL_SOCLE.map(([r, y]) => [r * largeur * 0.72, y * 0.8]), 72), [largeur]);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color="#1b2433" roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.15} />
      </mesh>
      <mesh position={[0, hauteur / 2 + 0.02, 0]} castShadow>
        <cylinderGeometry args={[0.006, 0.006, hauteur, 24]} />
        <meshStandardMaterial color="#c9ced4" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.016, 0.014, 32]} />
        <meshStandardMaterial color="#c9ced4" metalness={0.9} roughness={0.22} />
      </mesh>
      {children}
    </group>
  );
}

/** Points d'ancrage des structures numérotées (repère de chaque maquette, centre de la cellule). */
export const ANCRES = {
  vegetale: {
    paroi: [0.1, -0.03, 0.066],
    membrane: [-0.03, 0.0, 0.057],
    cytoplasme: [0.01, 0.043, 0.0],
    noyau: [-0.13, 0.004, 0.01],
    vacuole: [0.085, 0.0, 0.016],
  },
  animale: {
    membrane: [-0.152, 0.012, -0.03],
    cytoplasme: [0.1, 0.0, 0.0],
    noyau: [0.022, 0.0, 0.0],
  },
};

const COUPE_QUART_HAUT = [new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)];
const COUPE_QUART_COTE = [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)];

/** Maquette de cellule végétale (épiderme d'oignon) entaillée. Centre de la cellule à `centre`. */
export function MaquetteVegetale({ centre = [0, 0.26, 0], surligne = null, children, ...props }) {
  const [groupe, plans] = usePlans(COUPE_QUART_HAUT);
  const g = useMemo(
    () => ({
      paroi: new RoundedBoxGeometry(0.34, 0.12, 0.13, 6, 0.022),
      membrane: new RoundedBoxGeometry(0.326, 0.106, 0.118, 6, 0.016),
      cyto: new RoundedBoxGeometry(0.318, 0.098, 0.11, 6, 0.013),
      vacuole: new RoundedBoxGeometry(0.25, 0.074, 0.085, 6, 0.03),
    }),
    [],
  );
  const m = useMemo(
    () => ({
      paroi: materiauCoupe({ couleur: '#bccf7a', coupe: '#8fae45', plans, matiere: 'fibres', rugosite: 0.5 }),
      membrane: materiauCoupe({ couleur: '#e58f72', coupe: '#e0694a', plans }),
      cyto: materiauCoupe({ couleur: '#f2e4bd', coupe: '#efcf86', plans, matiere: 'grains' }),
      vacuole: materiauCoupe({ couleur: '#b9d6f1', coupe: '#7db9ea', plans, rugosite: 0.12 }),
      noyau: materiauCoupe({ couleur: '#8d6db8', coupe: '#8a5fc4', plans, matiere: 'marbre' }),
      nucleole: materiauCoupe({ couleur: '#4f3480', coupe: '#5b3d8f', plans }),
    }),
    [plans],
  );
  useEffect(() => () => Object.values(m).forEach((x) => x.dispose()), [m]);
  for (const [s, mat] of [['paroi', m.paroi], ['membrane', m.membrane], ['cytoplasme', m.cyto], ['vacuole', m.vacuole], ['noyau', m.noyau]]) surligner(mat, surligne === s);
  return (
    <group {...props}>
      <Socle hauteur={centre[1] - 0.08} largeur={0.3} />
      <group ref={groupe} position={centre}>
        <mesh geometry={g.paroi} material={m.paroi} castShadow />
        <mesh geometry={g.membrane} material={m.membrane} />
        <mesh geometry={g.cyto} material={m.cyto} />
        <mesh geometry={g.vacuole} material={m.vacuole} position={[0.025, 0, 0]} />
        <mesh material={m.noyau} position={[-0.128, 0, 0]} scale={[1, 0.95, 1.05]}>
          <sphereGeometry args={[0.024, 40, 28]} />
        </mesh>
        <mesh material={m.nucleole} position={[-0.124, 0.004, 0.004]}>
          <sphereGeometry args={[0.008, 24, 16]} />
        </mesh>
        {children}
      </group>
    </group>
  );
}

/** Contour irrégulier d'une cellule de la joue (cellule aplatie). */
function geoCelluleJoue(rx, ry, rz, graine = 0) {
  const g = new THREE.SphereGeometry(1, 72, 36);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const a = Math.atan2(z, x);
    const k = 1 + 0.07 * Math.sin(3 * a + 1 + graine) + 0.045 * Math.sin(5 * a + 2.3 + graine) + 0.025 * Math.sin(9 * a + 0.4);
    // Bords amincis, centre bombé autour du noyau.
    const plat = 0.75 + 0.25 * (1 - Math.hypot(x, z));
    p.setXYZ(i, x * rx * k, y * ry * plat, z * rz * k);
  }
  g.computeVertexNormals();
  return g;
}

/** Maquette de cellule animale (cellule de la joue), aplatie, entaillée d'un quart. */
export function MaquetteAnimale({ centre = [0, 0.24, 0], surligne = null, children, ...props }) {
  const [groupe, plans] = usePlans(COUPE_QUART_COTE);
  const g = useMemo(() => ({ membrane: geoCelluleJoue(0.16, 0.05, 0.14), cyto: geoCelluleJoue(0.153, 0.044, 0.133) }), []);
  const m = useMemo(
    () => ({
      membrane: materiauCoupe({ couleur: '#ec9f8b', coupe: '#e0694a', plans }),
      cyto: materiauCoupe({ couleur: '#f6dccb', coupe: '#f3b99a', plans, matiere: 'grains' }),
      noyau: materiauCoupe({ couleur: '#8d6db8', coupe: '#8a5fc4', plans, matiere: 'marbre' }),
      nucleole: materiauCoupe({ couleur: '#4f3480', coupe: '#5b3d8f', plans }),
    }),
    [plans],
  );
  useEffect(() => () => Object.values(m).forEach((x) => x.dispose()), [m]);
  for (const [s, mat] of [['membrane', m.membrane], ['cytoplasme', m.cyto], ['noyau', m.noyau]]) surligner(mat, surligne === s);
  return (
    <group {...props}>
      <Socle hauteur={centre[1] - 0.05} largeur={0.28} />
      <group ref={groupe} position={centre} rotation={[0.35, 0, 0]}>
        <mesh geometry={g.membrane} material={m.membrane} castShadow />
        <mesh geometry={g.cyto} material={m.cyto} />
        <mesh material={m.noyau} position={[0.01, 0.004, -0.005]} scale={[1.08, 0.72, 1]}>
          <sphereGeometry args={[0.03, 40, 28]} />
        </mesh>
        <mesh material={m.nucleole} position={[0.016, 0.004, 0.0]}>
          <sphereGeometry args={[0.008, 20, 14]} />
        </mesh>
        {children}
      </group>
    </group>
  );
}

// ——— Division ————————————————————————————————————————————————————————————————————————————

const lisse = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/** Chromosomes de la maquette : longueur d'une chromatide et teinte. */
const CHROMOSOMES = [
  { l: 0.05, c: '#5a2479' },
  { l: 0.05, c: '#5a2479' },
  { l: 0.032, c: '#6b2c8c' },
  { l: 0.032, c: '#6b2c8c' },
];
/** Position et orientation de chaque chromatide (k, côté s = ±1) à chaque étape (0 à 5). */
function poseChromatide(k, s, e) {
  const ch = CHROMOSOMES[k];
  const dispers = [
    [0.012, 0.018, -0.01],
    [-0.016, -0.012, 0.014],
    [0.018, -0.016, -0.008],
    [-0.01, 0.016, 0.016],
  ][k];
  const equateur = [
    [0, 0.03, 0.018],
    [0, -0.026, -0.016],
    [0, 0.008, -0.03],
    [0, -0.004, 0.032],
  ][k];
  const pole = (x) => [x, equateur[1] * 0.55, equateur[2] * 0.55];
  switch (e) {
    case 0:
    case 1:
      return { p: [dispers[0] + s * 0.0045, dispers[1], dispers[2]], r: [0.6 * k, 0.8 + k, s * 0.22 + k * 0.7], visible: e === 1 ? 1 : 0, l: ch.l };
    case 2:
      return { p: [equateur[0] + s * 0.0048, equateur[1], equateur[2]], r: [0, 0, s * 0.18], visible: 1, l: ch.l };
    case 3:
      return { p: pole(s * 0.058), r: [0, 0, s * 0.55], visible: 1, l: ch.l };
    case 4:
      return { p: pole(s * 0.07), r: [0, 0, s * 0.35], visible: 0.75, l: ch.l * 0.8 };
    default:
      return { p: pole(s * 0.05), r: [0, 0, s * 0.2], visible: 0, l: ch.l * 0.6 };
  }
}

/** Valeurs continues de la scène de division pour une étape (interpolées entre deux étapes). */
function etatDivision(e) {
  return {
    enveloppe: [1, 0.85, 0, 0, 0.75, 1][e],
    nucleole: [1, 0.25, 0, 0, 0.3, 1][e],
    chromatine: [1, 0.25, 0, 0, 0.35, 1][e],
    fuseau: [0, 0.15, 1, 1, 0.35, 0][e],
    plaque: [0, 0, 0, 0.05, 0.6, 1][e],
    noyaux: [0, 0, 0, 0, 1, 1][e],
    xNoyau: [0, 0, 0, 0, 0.07, 0.05][e],
  };
}

function Chromatide({ k, s, etape, depuis, progres, materiau }) {
  const ref = useRef();
  const geo = useMemo(() => new THREE.CapsuleGeometry(0.0048, 0.04, 6, 12), []);
  useFrame(() => {
    const a = poseChromatide(k, s, depuis);
    const b = poseChromatide(k, s, etape);
    const t = lisse(progres.current);
    const o = ref.current;
    if (!o) return;
    o.position.set(...mix3(a.p, b.p, t));
    o.rotation.set(...mix3(a.r, b.r, t));
    const l = mix(a.l, b.l, t);
    const v = mix(a.visible, b.visible, t);
    o.scale.set(Math.max(0.001, v), (l / 0.04) * Math.max(0.001, v), Math.max(0.001, v));
    o.visible = v > 0.02;
  });
  return <mesh ref={ref} geometry={geo} material={materiau} castShadow />;
}

/**
 * Cellule de pointe de racine qui se divise (étape 0 à 5). La transition entre deux étapes dure
 * 1,4 s (instantanée en mouvement réduit). Paroi et cytoplasme transparents pour voir le noyau.
 */
export function MaquetteDivision({ etape = 0, centre = [0, 0.24, 0], onEtiquettes, ...props }) {
  const { anime } = useAmbiance();
  const precedent = useRef(etape);
  const depuis = useRef(etape);
  const progres = useRef(1);
  if (precedent.current !== etape) {
    depuis.current = precedent.current;
    precedent.current = etape;
    progres.current = anime ? 0 : 1;
  }
  const verre = useVerre({ teinte: '#e8f3d6', opacite: 0.14, bord: 0.6 });
  const g = useMemo(() => ({ paroi: new RoundedBoxGeometry(0.2, 0.19, 0.19, 5, 0.018), cyto: new RoundedBoxGeometry(0.188, 0.178, 0.178, 5, 0.014) }), []);
  const mats = useMemo(
    () => ({
      cyto: new THREE.MeshStandardMaterial({ color: '#f1e6c9', transparent: true, opacity: 0.22, depthWrite: false, roughness: 0.6 }),
      enveloppe: new THREE.MeshPhysicalMaterial({ color: '#b79ad8', transparent: true, opacity: 0.3, depthWrite: false, roughness: 0.3, clearcoat: 0.5 }),
      chromatine: new THREE.MeshStandardMaterial({ color: '#9b7cc6', transparent: true, opacity: 0.55, depthWrite: false, roughness: 0.7 }),
      nucleole: new THREE.MeshStandardMaterial({ color: '#4f3480', transparent: true, roughness: 0.5 }),
      chromosome: new THREE.MeshStandardMaterial({ color: '#57206f', roughness: 0.45, emissive: '#2a0a3a', emissiveIntensity: 0.2 }),
      fuseau: new THREE.LineBasicMaterial({ color: '#7c8aa6', transparent: true, opacity: 0.6 }),
      plaque: new THREE.MeshStandardMaterial({ color: '#c3cf86', roughness: 0.6, transparent: true, opacity: 0.85, side: THREE.DoubleSide }),
    }),
    [],
  );
  // Fibres du fuseau : des deux pôles vers l'équateur.
  const fuseau = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const y = Math.cos(a) * 0.034;
      const z = Math.sin(a) * 0.034;
      for (const s of [-1, 1]) pts.push(new THREE.Vector3(s * 0.085, 0, 0), new THREE.Vector3(0, y, z));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);
  const refs = useRef({});
  useFrame((_, dt) => {
    if (progres.current < 1) progres.current = Math.min(1, progres.current + Math.min(dt, 0.05) / 1.4);
    const t = lisse(progres.current);
    const a = etatDivision(depuis.current);
    const b = etatDivision(etape);
    const v = (cle) => mix(a[cle], b[cle], t);
    const r = refs.current;
    mats.enveloppe.opacity = 0.3 * v('enveloppe');
    mats.chromatine.opacity = 0.55 * v('chromatine');
    mats.nucleole.opacity = v('nucleole');
    mats.fuseau.opacity = 0.6 * v('fuseau');
    if (r.noyau) {
      r.noyau.visible = v('enveloppe') > 0.02 && v('noyaux') < 0.5;
      const sc = 1 - 0.15 * v('noyaux');
      r.noyau.scale.setScalar(sc);
    }
    if (r.fuseau) r.fuseau.visible = v('fuseau') > 0.02;
    if (r.plaque) {
      const p = v('plaque');
      r.plaque.visible = p > 0.02;
      r.plaque.scale.set(1, Math.max(0.001, p), Math.max(0.001, p));
    }
    for (const s of [-1, 1]) {
      const n = r[`noyau${s}`];
      if (!n) continue;
      const k = v('noyaux');
      n.visible = k > 0.02;
      n.position.x = s * v('xNoyau');
      n.scale.setScalar(Math.max(0.001, k));
    }
  });
  useEffect(() => () => Object.values(mats).forEach((x) => x.dispose()), [mats]);
  useEffect(() => {
    onEtiquettes?.(refs.current);
  }, [onEtiquettes]);
  return (
    <group {...props}>
      <Socle hauteur={centre[1] - 0.095} largeur={0.26} />
      <group position={centre}>
        <mesh geometry={g.paroi} material={verre} />
        <mesh geometry={g.cyto} material={mats.cyto} />
        <group ref={(el) => (refs.current.noyau = el)}>
          <mesh material={mats.enveloppe}>
            <sphereGeometry args={[0.048, 40, 28]} />
          </mesh>
          <mesh material={mats.chromatine}>
            <sphereGeometry args={[0.044, 32, 24]} />
          </mesh>
          <mesh material={mats.nucleole} position={[0.008, 0.01, 0.006]}>
            <sphereGeometry args={[0.011, 20, 14]} />
          </mesh>
        </group>
        {[-1, 1].map((s) => (
          <group key={s} ref={(el) => (refs.current[`noyau${s}`] = el)} position={[s * 0.06, 0, 0]}>
            <mesh material={mats.enveloppe}>
              <sphereGeometry args={[0.032, 32, 22]} />
            </mesh>
            <mesh material={mats.chromatine}>
              <sphereGeometry args={[0.029, 28, 20]} />
            </mesh>
            <mesh material={mats.nucleole} position={[s * 0.004, 0.006, 0.004]}>
              <sphereGeometry args={[0.008, 16, 12]} />
            </mesh>
          </group>
        ))}
        <lineSegments ref={(el) => (refs.current.fuseau = el)} geometry={fuseau} material={mats.fuseau} />
        <mesh ref={(el) => (refs.current.plaque = el)} material={mats.plaque} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.178, 0.178]} />
        </mesh>
        {CHROMOSOMES.map((_, k) => [-1, 1].map((s) => <Chromatide key={`${k}${s}`} k={k} s={s} etape={etape} depuis={depuis.current} progres={progres} materiau={mats.chromosome} />))}
      </group>
    </group>
  );
}

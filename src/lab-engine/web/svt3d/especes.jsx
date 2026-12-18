'use client';
// Spécimens d'une collection naturaliste (bibliothèque SVT) : roussette, tisserin, tilapia,
// criquet, araignée, cloporte, escargot achatine, ver de terre. Corps modelés d'une seule pièce,
// dimensions réelles en mètres, museau ou tête vers +x, posés sur y = 0. Chaque vertébré a un
// squelette simplifié (colonne vertébrale, crâne, membres) que montre la radiographie.
import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, onduler, useAmbiance } from './Ambiance';
import { corps, degrade, feuille, profil, placer as placerGeo } from './geometrie';
import { chitine, ecailles, pelage, peauTachetee, plumage, repeter } from './textures';
import { lisse } from './bruit';
import { mergeSimple, tube } from './faune';
import { Ossature } from './ossature';
import { attribuerReflet, materiauPlumage } from './peaux';
import { lierOs, useSculpture } from './sculpture/charger';
import { OS_CLOPORTE } from './sculpture/cloporte';
import { OEIL as OEIL_CRIQUET, OS_CRIQUET } from './sculpture/criquet';
import { OS_ARAIGNEE, YEUX as YEUX_ARAIGNEE } from './sculpture/araignee';

const oeil = (r, couleur = '#0b0b0b') => (
  <>
    <sphereGeometry args={[r, 16, 12]} />
    <meshPhysicalMaterial color={couleur} roughness={0.05} clearcoat={1} />
  </>
);

/** Couleur par sommet le long d'un tube (anneaux de pattes, bandes). */
function tubeColore(points, r0, r1, couleur, radial = 8, segments = 14) {
  return corps({ points, rayons: (t) => [r0 + (r1 - r0) * t, r0 + (r1 - r0) * t], radial, segments, haut: [0.3, 1, 0.2], couleur });
}

// ——— Radiographie ———————————————————————————————————————————————————————————————————————

const MATERIAU_RADIO = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  uniforms: { couleur: { value: new THREE.Color('#8fc2ff') } },
  // Les morceaux de three prennent en charge les animaux à ossature (SkinnedMesh) : la radio
  // suit alors leur pose courante au lieu de leur pose de repos.
  vertexShader: `#include <common>
    #include <skinning_pars_vertex>
    varying vec3 vN; varying vec3 vV;
    void main() {
      #include <skinbase_vertex>
      #include <beginnormal_vertex>
      #include <skinnormal_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
      vN = normalize(normalMatrix * objectNormal); vV = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `uniform vec3 couleur; varying vec3 vN; varying vec3 vV;
    void main() {
      float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
      gl_FragColor = vec4(couleur, 0.1 + f * 0.6);
    }`,
});
const MATERIAU_OS = new THREE.MeshBasicMaterial({ color: '#f2f7ff', toneMapped: false });

/**
 * Remplace, tant que `actif`, les matériaux des maillages du groupe par un matériau « rayons X »
 * (contours lumineux, intérieur transparent), et les rend ensuite.
 */
export function useRadiographie(ref, actif) {
  // Les animaux sculptés arrivent après coup (fichier chargé) : on revérifie à chaque image que
  // tous les maillages du groupe portent le matériau radio, et on rend les leurs à l'arrêt.
  const originaux = useRef(new Map());
  const appliquer = () => {
    ref.current?.traverse((o) => {
      if (!o.isMesh || o.userData.os || o.material === MATERIAU_RADIO) return;
      originaux.current.set(o, [o.material, o.castShadow]);
      o.material = MATERIAU_RADIO;
      o.castShadow = false;
    });
  };
  useFrame(() => {
    if (actif) appliquer();
  });
  useLayoutEffect(() => {
    if (actif) appliquer();
    const memo = originaux.current;
    return () => {
      memo.forEach(([m, c], o) => {
        o.material = m;
        o.castShadow = c;
      });
      memo.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actif]);
}

/** Squelette : os en tubes (listes de points) et crâne (ellipsoïde). */
export function Squelette({ os = [], crane = null, vertebres = null }) {
  const geos = useMemo(() => {
    const g = os.map(([pts, r]) => tube(pts, r, r * 0.8, 8, Math.max(6, pts.length * 4)));
    if (vertebres) {
      // Colonne en vertèbres séparées le long de la courbe.
      const [pts, n, r] = vertebres;
      const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
      for (let i = 0; i < n; i++) {
        const p = c.getPointAt(i / (n - 1));
        const k = 1 - (i / (n - 1)) * 0.55;
        const s = new THREE.SphereGeometry(1, 10, 8);
        s.scale(r * 0.9 * k, r * k, r * k);
        s.translate(p.x, p.y, p.z);
        g.push(s);
      }
    }
    if (crane) {
      const [p, rr] = crane;
      const s = new THREE.SphereGeometry(1, 18, 14);
      s.scale(...rr);
      s.translate(...p);
      g.push(s);
    }
    return g.length ? mergeSimple(g) : null;
  }, [os, crane, vertebres]);
  if (!geos) return null;
  return <mesh geometry={geos} material={MATERIAU_OS} userData={{ os: true }} renderOrder={3} />;
}

// ——— Cloporte ———————————————————————————————————————————————————————————————————————————

/** Cloporte (≈ 1,6 cm) : carapace en 7 plaques, 14 pattes, 2 antennes. */
let GEO_CLOPORTE = null;
let MAT_CLOPORTE = null;
/** Cloporte en primitives, affiché si le modèle sculpté ne se charge pas. */
function CloporteProcedural({ marche = false, phase = 0, ...props }) {
  const { anime } = useAmbiance();
  const pattesRef = useRef();
  // Géométrie et matériaux partagés : une boîte à choix en montre vingt.
  const geos = useMemo(() => (GEO_CLOPORTE ??= geometrieCloporte()), []);
  const mats = useMemo(
    () =>
      (MAT_CLOPORTE ??= {
        corps: new THREE.MeshStandardMaterial({ vertexColors: true, ...repeter(chitine(), 3, 2), roughness: 0.45, metalness: 0.02 }),
        patte: new THREE.MeshStandardMaterial({ color: '#4f4d49', roughness: 0.6 }),
      }),
    [],
  );
  useFrame(() => {
    if (!marche || !anime || !pattesRef.current) return;
    pattesRef.current.position.x = Math.sin(TEMPS.value * 22 + phase) * 0.00025;
  });
  return (
    <group {...props}>
      <mesh geometry={geos.c} material={mats.corps} castShadow receiveShadow />
      <mesh ref={pattesRef} geometry={geos.pattes} material={mats.patte} />
      <mesh geometry={geos.autres} material={mats.patte} castShadow />
    </group>
  );
}

let clopPartage = null;
function preparerCloporte(donnees) {
  if (clopPartage?.donnees === donnees) return clopPartage;
  const geo = lierOs(donnees, (n) => Object.keys(OS_CLOPORTE).indexOf(n) + 1);
  const b = donnees.base;
  // Yeux noirs : lisses et brillants (ni granules ni reflet satiné).
  attribuerReflet(geo, (x, y, z, i) => [0, lisse(0.12, 0.06, (b[i * 4] + b[i * 4 + 1] + b[i * 4 + 2]) / 765)]);
  clopPartage = {
    donnees,
    geo,
    cuticule: materiauPlumage({ motif: 'chitine', echelle: 150, force: 0.3, bosse: 0.45, roughness: 0.7, sheen: 0.08, sheenColor: new THREE.Color('#9aa0a8') }),
  };
  return clopPartage;
}

function cloporteSculpte(donnees) {
  const p = preparerCloporte(donnees);
  const oss = new Ossature();
  oss.os('racine', null, [0, 0, 0]);
  for (const [nom, pos] of Object.entries(OS_CLOPORTE)) oss.os(nom, nom === 'corps' ? 'racine' : 'corps', pos);
  oss.finir();
  const peau = oss.peau(p.geo, p.cuticule);
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0], peau);
  const repos = Object.fromEntries(Object.entries(oss.par).map(([n, o]) => [n, o.position.clone()]));
  return { groupe, os: oss.par, repos };
}

/**
 * Cloporte (≈ 13 mm) sculpté : plaques en tuiles, antennes coudées, sept paires de pattes. En
 * marche, les pattes vont et viennent en deux groupes alternés et les antennes tâtent le sol.
 */
export function Cloporte({ marche = false, phase = 0, ...props }) {
  const { anime } = useAmbiance();
  const { donnees, erreur } = useSculpture('cloporte');
  const modele = useMemo(() => (donnees ? cloporteSculpte(donnees) : null), [donnees]);
  useFrame(() => {
    if (!modele) return;
    const { pattesA, pattesB, antenneG, antenneD } = modele.os;
    const R = modele.repos;
    const t = TEMPS.value + phase;
    if (!anime) {
      pattesA.position.copy(R.pattesA);
      pattesB.position.copy(R.pattesB);
      antenneG.rotation.set(0, 0, 0);
      antenneD.rotation.set(0, 0, 0);
      return;
    }
    if (marche) {
      // Deux groupes de pattes en opposition : l'un pousse au sol, l'autre revient levé.
      const a = t * 22;
      for (const [o, r, f] of [[pattesA, R.pattesA, 0], [pattesB, R.pattesB, Math.PI]]) {
        o.position.set(r.x + Math.sin(a + f) * 0.00032, r.y + Math.max(0, Math.cos(a + f)) * 0.00016, r.z);
      }
    }
    // Antennes : balayage lent, petits tapotements vers le sol.
    antenneG.rotation.set(0, Math.sin(t * 2.3) * 0.22 + 0.05, Math.sin(t * 7.1) * 0.12 - 0.05);
    antenneD.rotation.set(0, Math.sin(t * 2.3 + 1.4) * 0.22 - 0.05, Math.sin(t * 6.3 + 0.7) * 0.12 - 0.05);
  });
  if (erreur) return <CloporteProcedural marche={marche} phase={phase} {...props} />;
  return <group {...props}>{modele && <primitive object={modele.groupe} />}</group>;
}

function geometrieCloporte() {
    const base = profil([[0, 0.0016, 0.0009], [0.08, 0.0034, 0.0019], [0.3, 0.0046, 0.0026], [0.62, 0.0045, 0.0025], [0.86, 0.0032, 0.0017], [1, 0.0012, 0.0008]]);
    const plaque = (t) => {
      const f = (t * 9.5) % 1;
      return 0.9 + 0.1 * lisse(0, 0.85, f);
    };
    const gris = new THREE.Color('#45474b');
    const clair = new THREE.Color('#77786f');
    const sombre = new THREE.Color('#26272a');
    const c = corps({
      points: [[0.0085, 0.0021, 0], [0.004, 0.0024, 0], [0, 0.0025, 0], [-0.004, 0.0024, 0], [-0.0085, 0.0019, 0]],
      rayons: (t) => {
        const [a, b] = base(t);
        const k = plaque(t);
        return [a * k, b * k];
      },
      segments: 90,
      radial: 22,
      forme: (a) => (Math.sin(a) < 0 ? 0.28 : 1),
      couleur: (t, a) => {
        const f = (t * 9.5) % 1;
        const col = gris.clone().lerp(clair, lisse(0.82, 0.98, f) * 0.7).lerp(sombre, lisse(0.3, 1, Math.abs(Math.cos(a))) * 0.25);
        return [col.r, col.g, col.b];
      },
    });
    const pattes = [];
    for (const s of [1, -1])
      for (let i = 0; i < 7; i++) {
        const x = 0.0052 - i * 0.0016;
        pattes.push(tube([[x, 0.0012, 0.0026 * s], [x + 0.0004, 0.0016, 0.0046 * s], [x + 0.0008, 0.0002, 0.0058 * s]], 0.00034, 0.0002, 5, 6));
      }
    const autres = [];
    for (const s of [1, -1]) {
      autres.push(tube([[0.0082, 0.0019, 0.0009 * s], [0.0105, 0.003, 0.0026 * s], [0.0132, 0.0024, 0.0048 * s], [0.0152, 0.0012, 0.0064 * s]], 0.00034, 0.0002, 5, 12));
      autres.push(tube([[-0.0082, 0.0012, 0.0012 * s], [-0.0098, 0.001, 0.0018 * s], [-0.0108, 0.0008, 0.0022 * s]], 0.0003, 0.00018, 5, 5));
    }
    return { c, pattes: mergeSimple(pattes), autres: mergeSimple(autres) };
}

// ——— Criquet ————————————————————————————————————————————————————————————————————————————

let criqPartage = null;
function preparerCriquet(donnees) {
  if (criqPartage?.donnees === donnees) return criqPartage;
  const geo = lierOs(donnees, (n) => Object.keys(OS_CRIQUET).indexOf(n) + 1);
  // Yeux composés : lisses et brillants.
  attribuerReflet(geo, (x, y, z) => {
    const d = Math.hypot((x - OEIL_CRIQUET[0]) / 0.0024, (y - OEIL_CRIQUET[1]) / 0.0032, (Math.abs(z) - OEIL_CRIQUET[2]) / 0.0018);
    return [0, lisse(1.15, 0.9, d)];
  });
  criqPartage = {
    donnees,
    geo,
    cuticule: materiauPlumage({ motif: 'chitine', echelle: 70, force: 0.22, bosse: 0.35, roughness: 0.6, sheen: 0.1, sheenColor: new THREE.Color('#d8c89a'), clearcoat: 0.18, clearcoatRoughness: 0.5 }),
  };
  return criqPartage;
}

function criquetSculpte(donnees) {
  const p = preparerCriquet(donnees);
  const oss = new Ossature();
  oss.os('racine', null, [0, 0, 0]);
  const parent = { corps: 'racine', tibiaG: 'femurG', tibiaD: 'femurD', antenneG: 'tete', antenneD: 'tete' };
  for (const [nom, pos] of Object.entries(OS_CRIQUET)) oss.os(nom, parent[nom] ?? 'corps', pos);
  oss.finir();
  const peau = oss.peau(p.geo, p.cuticule);
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0], peau);
  return { groupe, os: oss.par };
}

/**
 * Criquet (≈ 6 cm) sculpté. `etat` (objet modifié par la scène) : `saut` de 0 à 1 pendant un
 * bond ; les pattes sauteuses se détendent d'un coup, restent tendues en vol, puis se replient.
 */
export function Criquet({ etat = null, ...props }) {
  const { anime } = useAmbiance();
  const { donnees, erreur } = useSculpture('criquet');
  const modele = useMemo(() => (donnees ? criquetSculpte(donnees) : null), [donnees]);
  const graine = useMemo(() => Math.random() * 10, []);
  useFrame(() => {
    if (!modele) return;
    const { tibiaG, tibiaD, femurG, femurD, antenneG, antenneD, tete } = modele.os;
    const saut = anime ? (etat?.saut ?? 0) : 0;
    // Détente : rapide au départ, repli à la fin du vol.
    const e = saut > 0 ? lisse(0, 0.12, saut) * (1 - lisse(0.8, 1, saut)) : 0;
    for (const t of [tibiaG, tibiaD]) t.rotation.z = -1.95 * e;
    for (const f of [femurG, femurD]) f.rotation.z = 0.25 * e;
    const t = anime ? TEMPS.value + graine : 0;
    antenneG.rotation.set(0, Math.sin(t * 1.7) * 0.15, Math.sin(t * 2.9) * 0.1 - 0.25 * e);
    antenneD.rotation.set(0, Math.sin(t * 1.7 + 1) * 0.15, Math.sin(t * 2.6 + 2) * 0.1 - 0.25 * e);
    tete.rotation.y = anime ? Math.sin(Math.floor(t / 2.1) * 1.7) * 0.12 : 0;
  });
  if (erreur) return <CriquetProcedural {...props} />;
  return <group {...props}>{modele && <primitive object={modele.groupe} />}</group>;
}

/** Criquet en primitives, affiché si le modèle sculpté ne se charge pas. */
function CriquetProcedural(props) {
  const geos = useMemo(() => {
    const couleur = degrade([[0, '#55602a'], [0.22, '#5f6b2e'], [0.3, '#6e6230'], [0.5, '#7a6a38'], [1, '#655630']], { ventre: '#b3a265', ventreForce: 0.6 });
    const c = corps({
      points: [[0.031, 0.011, 0], [0.026, 0.0125, 0], [0.018, 0.012, 0], [0.008, 0.0115, 0], [-0.006, 0.0105, 0], [-0.02, 0.0095, 0], [-0.03, 0.009, 0]],
      rayons: (t) => {
        const [a, b] = profil([[0, 0.002, 0.0024], [0.07, 0.0052, 0.0064], [0.15, 0.0054, 0.0066], [0.2, 0.0046, 0.0056], [0.26, 0.006, 0.0074], [0.4, 0.0059, 0.0072], [0.48, 0.005, 0.0058], [0.8, 0.0036, 0.0042], [1, 0.0012, 0.0012]])(t);
        const anneau = t > 0.45 ? 0.94 + 0.06 * lisse(0, 0.8, (t * 22) % 1) : 1;
        return [a * anneau, b * anneau];
      },
      segments: 80,
      radial: 18,
      couleur,
      forme: (a) => (Math.sin(a) < 0 ? 0.85 : 1),
    });
    const pattes = [];
    for (const s of [1, -1]) {
      pattes.push(tube([[0.016, 0.0085, 0.004 * s], [0.019, 0.006, 0.009 * s], [0.021, 0.0005, 0.011 * s], [0.024, 0, 0.012 * s]], 0.0008, 0.0005, 6, 10));
      pattes.push(tube([[0.007, 0.0085, 0.0045 * s], [0.006, 0.006, 0.0105 * s], [0.003, 0.0005, 0.013 * s], [0.0, 0, 0.0135 * s]], 0.0008, 0.0005, 6, 10));
    }
    const fem = [];
    for (const s of [1, -1]) {
      fem.push(corps({ points: [[0.001, 0.0095, 0.0055 * s], [-0.009, 0.0165, 0.0085 * s], [-0.021, 0.0195, 0.0095 * s]], rayons: profil([[0, 0.0016, 0.0022], [0.3, 0.0026, 0.0034], [1, 0.0009, 0.0011]]), segments: 20, radial: 10 }));
      fem.push(tube([[-0.021, 0.0195, 0.0095 * s], [-0.011, 0.009, 0.0105 * s], [-0.002, 0.0012, 0.011 * s], [0.004, 0, 0.0112 * s]], 0.0007, 0.0005, 6, 12));
    }
    const ailes = [];
    for (const s of [1, -1]) {
      const a = feuille({ longueur: 0.046, largeur: 0.0072, forme: 'lame', courbure: 0.03, pli: 0.2, segL: 12, segW: 4 });
      ailes.push(placerGeo(a, { position: [0.012, 0.0162, 0.0012 * s], rotation: [0, -Math.PI / 2, s * 0.35] }));
    }
    const antennes = [1, -1].map((s) => tube([[0.029, 0.0155, 0.0016 * s], [0.035, 0.0215, 0.0045 * s], [0.042, 0.0245, 0.0075 * s], [0.05, 0.025, 0.0105 * s]], 0.00045, 0.0003, 5, 12));
    return { c, pattes: mergeSimple(pattes), fem: mergeSimple(fem), ailes: mergeSimple(ailes), antennes: mergeSimple(antennes) };
  }, []);
  const mats = useMemo(() => {
    const t = repeter(chitine(), 4, 2);
    return {
      corps: new THREE.MeshStandardMaterial({ vertexColors: true, ...t, roughness: 0.42 }),
      patte: new THREE.MeshStandardMaterial({ color: '#5f5f2c', ...t, roughness: 0.5 }),
      femur: new THREE.MeshStandardMaterial({ color: '#6e6a34', ...repeter(chitine(), 2, 6), roughness: 0.45 }),
      aile: new THREE.MeshStandardMaterial({ color: '#7d6c40', roughness: 0.6, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }),
    };
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geos.c} material={mats.corps} castShadow receiveShadow />
      <mesh geometry={geos.pattes} material={mats.patte} castShadow />
      <mesh geometry={geos.fem} material={mats.femur} castShadow />
      <mesh geometry={geos.ailes} material={mats.aile} castShadow />
      <mesh geometry={geos.antennes} material={mats.patte} />
      {[1, -1].map((s) => (
        <mesh key={s} position={[0.0265, 0.0148, 0.0046 * s]} scale={[0.8, 1.15, 0.7]}>
          {oeil(0.0024, '#3b2a1a')}
        </mesh>
      ))}
    </group>
  );
}

// ——— Araignée ———————————————————————————————————————————————————————————————————————————

let araiPartagee = null;
function preparerAraignee(donnees) {
  if (araiPartagee?.donnees === donnees) return araiPartagee;
  const geo = lierOs(donnees, (n) => Object.keys(OS_ARAIGNEE).indexOf(n) + 1);
  // Yeux : lisses et très brillants.
  attribuerReflet(geo, (x, y, z) => {
    let p = 0;
    for (const [c, r] of YEUX_ARAIGNEE) p = Math.max(p, lisse(r * 1.5, r * 1.05, Math.hypot(x - c[0], y - c[1], Math.abs(z) - c[2])));
    return [0, p];
  });
  araiPartagee = {
    donnees,
    geo,
    poils: materiauPlumage({ motif: 'poils', echelle: 160, force: 0.35, bosse: 0.5, roughness: 0.82, sheen: 0.45, sheenRoughness: 0.45, sheenColor: new THREE.Color('#b39c78') }),
  };
  return araiPartagee;
}

/** Araignée-loup (corps ≈ 2,3 cm) sculptée : huit yeux, pattes annelées, abdomen marqué ; elle respire. */
export function Araignee(props) {
  const { anime } = useAmbiance();
  const { donnees, erreur } = useSculpture('araignee');
  const modele = useMemo(() => {
    if (!donnees) return null;
    const p = preparerAraignee(donnees);
    const oss = new Ossature();
    oss.os('racine', null, [0, 0, 0]);
    oss.os('corps', 'racine', OS_ARAIGNEE.corps);
    oss.os('abdomen', 'corps', OS_ARAIGNEE.abdomen);
    oss.finir();
    const groupe = new THREE.Group();
    groupe.add(oss.liste[0], oss.peau(p.geo, p.poils));
    return { groupe, os: oss.par };
  }, [donnees]);
  useFrame(() => {
    if (!modele) return;
    const b = anime ? Math.sin(TEMPS.value * 2.2) : 0;
    modele.os.abdomen.scale.set(1 + b * 0.012, 1 + b * 0.02, 1 + b * 0.015);
  });
  if (erreur) return <AraigneeProcedurale {...props} />;
  return <group {...props}>{modele && <primitive object={modele.groupe} />}</group>;
}

/** Araignée en primitives, affichée si le modèle sculpté ne se charge pas. */
function AraigneeProcedurale(props) {
  const geos = useMemo(() => {
    const ceph = new THREE.SphereGeometry(1, 24, 16);
    ceph.scale(0.0046, 0.0028, 0.0039);
    ceph.translate(0.0042, 0.0066, 0);
    const abd = new THREE.SphereGeometry(1, 32, 24);
    abd.scale(0.0068, 0.0054, 0.0056);
    abd.translate(-0.0062, 0.0082, 0);
    // Chevrons clairs sur l'abdomen (couleurs par sommet).
    const col = [];
    const p = abd.attributes.position;
    const fonce = new THREE.Color('#2c2119');
    const clair = new THREE.Color('#b79a6c');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) + 0.0062;
      const y = p.getY(i) - 0.0082;
      const z = p.getZ(i);
      const dessus = lisse(0.0, 0.004, y);
      const chevron = Math.abs(Math.sin((x * 900 + Math.abs(z) * 500))) > 0.75 ? 1 : 0;
      const c = fonce.clone().lerp(clair, dessus * chevron * lisse(0.0035, 0.0, Math.abs(z)) * 0.9);
      col.push(c.r, c.g, c.b);
    }
    abd.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const pc = [];
    for (let i = 0; i < ceph.attributes.position.count; i++) pc.push(0.24, 0.17, 0.12);
    ceph.setAttribute('color', new THREE.Float32BufferAttribute(pc, 3));
    const anneaux = (t) => {
      const f = (t * 4.5) % 1;
      const c = new THREE.Color('#4a3424').lerp(new THREE.Color('#1c140e'), lisse(0.7, 0.9, f));
      return [c.r, c.g, c.b];
    };
    const pattes = [];
    const angles = [0.62, 1.15, 1.95, 2.45];
    angles.forEach((a, i) => {
      for (const s of [1, -1]) {
        const ax = 0.0068 - i * 0.0017;
        const A = new THREE.Vector3(ax, 0.0058, 0.0028 * s);
        const d = new THREE.Vector3(Math.cos(a), 0, Math.sin(a) * s);
        const L = i === 0 || i === 3 ? 1.15 : 1;
        const K = A.clone().addScaledVector(d, 0.0085 * L).add(new THREE.Vector3(0, 0.0072, 0));
        const M = A.clone().addScaledVector(d, 0.0165 * L).add(new THREE.Vector3(0, 0.0036, 0));
        const T = A.clone().addScaledVector(d, 0.0225 * L).setY(0.0003);
        pattes.push(tubeColore([A.toArray(), K.toArray(), M.toArray(), T.toArray()], 0.00062, 0.00028, anneaux, 6, 22));
      }
    });
    for (const s of [1, -1]) pattes.push(tubeColore([[0.0082, 0.0058, 0.0014 * s], [0.011, 0.0065, 0.0026 * s], [0.0124, 0.0035, 0.0032 * s]], 0.0005, 0.0004, anneaux, 6, 8));
    const yeux = [];
    for (const [x, y, z, r] of [[0.0083, 0.0082, 0.0011, 0.00062], [0.0083, 0.0082, -0.0011, 0.00062], [0.0086, 0.0074, 0.0021, 0.0004], [0.0086, 0.0074, -0.0021, 0.0004], [0.0078, 0.0088, 0.0016, 0.00035], [0.0078, 0.0088, -0.0016, 0.00035], [0.0087, 0.0069, 0.0006, 0.0003], [0.0087, 0.0069, -0.0006, 0.0003]]) {
      const e = new THREE.SphereGeometry(r, 10, 8);
      e.translate(x, y, z);
      yeux.push(e);
    }
    return { corps: mergeSimple([ceph, abd]), pattes: mergeSimple(pattes), yeux: mergeSimple(yeux) };
  }, []);
  const mats = useMemo(() => ({
    corps: new THREE.MeshStandardMaterial({ vertexColors: true, ...repeter(chitine(), 2, 2), roughness: 0.5 }),
    pattes: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }),
    yeux: new THREE.MeshPhysicalMaterial({ color: '#050505', roughness: 0.02, clearcoat: 1 }),
  }), []);
  return (
    <group {...props}>
      <mesh geometry={geos.corps} material={mats.corps} castShadow receiveShadow />
      <mesh geometry={geos.pattes} material={mats.pattes} castShadow />
      <mesh geometry={geos.yeux} material={mats.yeux} />
    </group>
  );
}

// ——— Escargot achatine ——————————————————————————————————————————————————————————————————

/** Coquille spiralée (spirale logarithmique), axe le long de +y local, ouverture en bas. */
function coquille({ tours = 5.2, expansion = 1.58, rho = 0.0026, tau = 3.4, seg = 220, radial = 22 }) {
  const beta = Math.log(expansion) / (Math.PI * 2);
  const tmax = tours * Math.PI * 2;
  const pos = [];
  const col = [];
  const idx = [];
  const base = new THREE.Color('#7b4a22');
  const clair = new THREE.Color('#d9b884');
  const sommet = new THREE.Color('#efe3c8');
  const c = new THREE.Color();
  for (let i = 0; i <= seg; i++) {
    const th = (i / seg) * tmax;
    const g = Math.exp(beta * th);
    const D = rho * g * 1.02;
    const r = rho * g;
    const Z = -tau * rho * g;
    const ux = Math.cos(th);
    const uz = Math.sin(th);
    for (let j = 0; j <= radial; j++) {
      const ph = (j / radial) * Math.PI * 2;
      const x = (D + r * Math.cos(ph)) * ux;
      const z = (D + r * Math.cos(ph)) * uz;
      const y = Z + r * Math.sin(ph);
      pos.push(x, y, z);
      const flamme = 0.5 + 0.5 * Math.sin(th * 9 + Math.sin(ph) * 2.2 + Math.sin(th * 2.3) * 1.5);
      c.copy(base).lerp(clair, lisse(0.45, 0.85, flamme) * 0.75).lerp(sommet, lisse(0.3, 0, i / seg));
      col.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < seg; i++)
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = a + radial + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Escargot achatine (≈ 12 cm) : coquille spiralée, pied musclé, 4 tentacules. */
export function Escargot({ actif = true, ...props }) {
  const { anime } = useAmbiance();
  const tete = useRef();
  const geos = useMemo(() => {
    const couleur = degrade([[0, '#7a6a5a'], [0.4, '#6a5a4b'], [1, '#5b4c40']], { ventre: '#a89a8a', ventreForce: 0.5 });
    const pied = corps({
      points: [[0.066, 0.011, 0], [0.05, 0.0135, 0], [0.025, 0.0125, 0], [-0.01, 0.009, 0], [-0.045, 0.0055, 0], [-0.06, 0.003, 0]],
      rayons: profil([[0, 0.006, 0.006], [0.12, 0.011, 0.01], [0.3, 0.0125, 0.0105], [0.65, 0.011, 0.0075], [1, 0.002, 0.0015]]),
      segments: 60,
      radial: 22,
      couleur,
      forme: (a) => (Math.sin(a) < 0 ? 0.35 : 1),
    });
    const tent = [];
    for (const s of [1, -1]) {
      tent.push(tube([[0.062, 0.017, 0.004 * s], [0.07, 0.03, 0.007 * s], [0.077, 0.04, 0.011 * s]], 0.0017, 0.0011, 8, 12));
      tent.push(tube([[0.068, 0.009, 0.004 * s], [0.075, 0.007, 0.007 * s], [0.08, 0.005, 0.009 * s]], 0.0014, 0.0009, 8, 8));
    }
    return { pied, tent: mergeSimple(tent), coq: coquille({}) };
  }, []);
  const mats = useMemo(() => ({
    peau: new THREE.MeshPhysicalMaterial({ vertexColors: true, ...repeter(peauTachetee(), 4, 2), normalScale: new THREE.Vector2(1.6, 1.6), roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
    tent: new THREE.MeshPhysicalMaterial({ color: '#6c5d4f', roughness: 0.35, clearcoat: 0.8 }),
    coq: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
  }), []);
  useFrame(() => {
    if (!anime || !actif || !tete.current) return;
    tete.current.rotation.y = Math.sin(TEMPS.value * 0.8) * 0.12;
  });
  return (
    <group {...props}>
      <mesh geometry={geos.pied} material={mats.peau} castShadow receiveShadow />
      <group ref={tete} position={[0.06, 0, 0]}>
        <group position={[-0.06, 0, 0]}>
          <mesh geometry={geos.tent} material={mats.tent} castShadow />
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.077, 0.0405, 0.011 * s]}>
              {oeil(0.0019, '#2a2420')}
            </mesh>
          ))}
        </group>
      </group>
      <mesh geometry={geos.coq} material={mats.coq} position={[-0.038, 0.066, 0]} rotation={[0, 0.4, 0.8]} scale={0.82} castShadow receiveShadow />
    </group>
  );
}

// ——— Ver de terre ———————————————————————————————————————————————————————————————————————

/** Ver de terre (≈ 15 cm) : corps annelé, clitellum, peau humide ; il ondule en rampant. */
export function VerDeTerre({ actif = true, ...props }) {
  const geos = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const x = 0.075 - (i / 16) * 0.15;
      pts.push([x, 0.0034, Math.sin(i * 0.7) * 0.012]);
    }
    const rose = new THREE.Color('#a8665a');
    const brun = new THREE.Color('#7c4a42');
    const clit = new THREE.Color('#c98a6e');
    return corps({
      points: pts,
      rayons: (t) => {
        const r = 0.0034 * lisse(0, 0.06, t) * lisse(1, 0.85, t) + 0.0008;
        const anneau = 0.94 + 0.06 * Math.abs(Math.cos(t * Math.PI * 110));
        const cl = 1 + 0.22 * lisse(0.2, 0.24, t) * lisse(0.34, 0.3, t);
        return [r * anneau * cl, r * anneau * cl];
      },
      segments: 320,
      radial: 14,
      couleur: (t, a) => {
        const c = brun.clone().lerp(rose, 0.5 + 0.5 * Math.cos(a - Math.PI / 2)).lerp(clit, lisse(0.2, 0.24, t) * lisse(0.34, 0.3, t));
        return [c.r, c.g, c.b];
      },
    });
  }, []);
  const mat = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 });
    if (actif) onduler(m, { debut: 0.075, fin: -0.075, amplitude: 0.004, frequence: 40, vitesse: 1.4, puissance: 0 });
    return m;
  }, [actif]);
  return (
    <group {...props}>
      <mesh geometry={geos} material={mat} castShadow receiveShadow />
    </group>
  );
}

// ——— Tilapia ————————————————————————————————————————————————————————————————————————————

const PROFIL_TILAPIA = profil([[0, 0.004, 0.007], [0.06, 0.012, 0.024], [0.2, 0.021, 0.047], [0.42, 0.023, 0.052], [0.68, 0.016, 0.033], [0.86, 0.007, 0.015], [1, 0.005, 0.013]]);
const X0_TILAPIA = 0.125;
const LONG_TILAPIA = 0.215;
const Y_TILAPIA = 0.07;

/** Texture des nageoires : rayons sombres sur une membrane translucide. */
function texNageoire() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0, 'rgba(70,80,72,0.55)');
  grad.addColorStop(1, 'rgba(90,100,90,0.95)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 64);
  g.strokeStyle = 'rgba(40,44,40,0.9)';
  g.lineWidth = 2;
  for (let x = 4; x < 256; x += 9) {
    g.beginPath();
    g.moveTo(x, 64);
    g.lineTo(x + 2, 0);
    g.stroke();
  }
  g.fillStyle = 'rgba(160,60,50,0.35)';
  g.fillRect(0, 0, 256, 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Nageoire : surface entre une base (sur le corps) et un bord libre, uv u le long de la base. */
function nageoire(base, bord, seg = 24) {
  const cb = new THREE.CatmullRomCurve3(base.map((p) => new THREE.Vector3(...p)));
  const cf = new THREE.CatmullRomCurve3(bord.map((p) => new THREE.Vector3(...p)));
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= seg; i++) {
    const u = i / seg;
    const a = cb.getPointAt(u);
    const b = cf.getPointAt(u);
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
    uv.push(u, 1, u, 0);
    if (i < seg) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Tilapia (≈ 25 cm) : corps comprimé à écailles, nageoires rayonnées, opercule, gros œil. */
export function Tilapia({ nage = false, ...props }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const geos = useMemo(() => {
    const couleur = (t, a) => {
      const barre = 0.5 + 0.5 * Math.sin(t * 22);
      const dos = new THREE.Color('#3a4538');
      const flanc = new THREE.Color('#6c7766');
      const ventre = new THREE.Color('#c9cbbf');
      const s = Math.sin(a);
      const c = flanc.clone().lerp(dos, lisse(0.2, 0.9, s)).lerp(ventre, lisse(-0.3, -0.9, s));
      c.lerp(dos, lisse(0.6, 1, barre) * 0.12 * lisse(0.15, 0.3, t) * lisse(0.85, 0.7, t));
      return [c.r, c.g, c.b];
    };
    const c = corps({
      points: [[X0_TILAPIA, Y_TILAPIA - 0.002, 0], [0.09, Y_TILAPIA + 0.004, 0], [0.03, Y_TILAPIA + 0.004, 0], [-0.04, Y_TILAPIA, 0], [-0.09, Y_TILAPIA - 0.001, 0]],
      rayons: PROFIL_TILAPIA,
      segments: 80,
      radial: 28,
      couleur,
    });
    // Hauteur du dos et du ventre en fonction de x (le corps est presque droit).
    const t = (x) => Math.min(1, Math.max(0, (X0_TILAPIA - x) / LONG_TILAPIA));
    const yDos = (x) => Y_TILAPIA + 0.003 + PROFIL_TILAPIA(t(x))[1] * 0.97;
    const yVentre = (x) => Y_TILAPIA + 0.002 - PROFIL_TILAPIA(t(x))[1] * 0.95;
    const xs = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
    const dorsaleBase = xs(0.07, -0.075, 9).map((x) => [x, yDos(x) - 0.002, 0]);
    const dorsaleBord = xs(0.07, -0.075, 9).map((x, i) => [x - 0.006, yDos(x) + (i < 6 ? 0.02 + (i % 2) * 0.003 : 0.026 - (i - 6) * 0.002), 0]);
    const anale = nageoire(xs(-0.02, -0.075, 6).map((x) => [x, yVentre(x) + 0.002, 0]), xs(-0.02, -0.075, 6).map((x, i) => [x - 0.008, yVentre(x) - 0.016 - i * 0.0015, 0]), 16);
    const caudale = nageoire([[-0.088, Y_TILAPIA + 0.012, 0], [-0.092, Y_TILAPIA, 0], [-0.088, Y_TILAPIA - 0.012, 0]], [[-0.135, Y_TILAPIA + 0.035, 0], [-0.142, Y_TILAPIA, 0], [-0.135, Y_TILAPIA - 0.034, 0]], 20);
    const pairs = [];
    for (const s of [1, -1]) {
      pairs.push(nageoire([[0.072, Y_TILAPIA - 0.006, 0.02 * s], [0.066, Y_TILAPIA - 0.016, 0.019 * s]], [[0.04, Y_TILAPIA - 0.002, 0.034 * s], [0.035, Y_TILAPIA - 0.022, 0.03 * s]], 10));
      pairs.push(nageoire([[0.062, yVentre(0.062) + 0.003, 0.008 * s], [0.052, yVentre(0.052) + 0.003, 0.009 * s]], [[0.03, yVentre(0.03) - 0.016, 0.016 * s], [0.022, yVentre(0.022) - 0.008, 0.014 * s]], 10));
    }
    const opercules = [1, -1].map((s) => {
      const g = new THREE.TorusGeometry(0.03, 0.0009, 6, 24, 1.6);
      g.rotateZ(-0.8);
      g.translate(0.05, Y_TILAPIA, 0.0);
      g.scale(1, 1, 1);
      return placerGeo(g, { position: [0, 0, 0.0205 * s] });
    });
    return { c, dorsale: nageoire(dorsaleBase, dorsaleBord, 30), anale, caudale, pairs: mergeSimple(pairs), opercules: mergeSimple(opercules) };
  }, []);
  const mats = useMemo(() => {
    const e = repeter(ecailles(22), 4, 2.5);
    const tex = texNageoire();
    return {
      corps: new THREE.MeshPhysicalMaterial({ vertexColors: true, normalMap: e.normalMap, normalScale: new THREE.Vector2(0.25, 0.25), roughness: 0.36, metalness: 0.22, clearcoat: 0.7, clearcoatRoughness: 0.2, iridescence: 0.25 }),
      nageoire: new THREE.MeshStandardMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, roughness: 0.5, depthWrite: false }),
      ligne: new THREE.MeshStandardMaterial({ color: '#3d453b', roughness: 0.5 }),
    };
  }, []);
  useFrame(() => {
    if (!nage || !anime || !ref.current) return;
    ref.current.rotation.y = Math.sin(TEMPS.value * 3) * 0.05;
  });
  return (
    <group {...props}>
      <group ref={ref}>
        <mesh geometry={geos.c} material={mats.corps} castShadow receiveShadow />
        <mesh geometry={geos.dorsale} material={mats.nageoire} castShadow />
        <mesh geometry={geos.anale} material={mats.nageoire} />
        <mesh geometry={geos.caudale} material={mats.nageoire} castShadow />
        <mesh geometry={geos.pairs} material={mats.nageoire} />
        <mesh geometry={geos.opercules} material={mats.ligne} />
        {[1, -1].map((s) => (
          <group key={s} position={[0.1, Y_TILAPIA + 0.008, 0.0145 * s]}>
            <mesh>{oeil(0.0072, '#b8913a')}</mesh>
            <mesh position={[0, 0, 0.0035 * s]}>{oeil(0.0045, '#050505')}</mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
export const SQUELETTE_TILAPIA = {
  vertebres: [[[0.07, Y_TILAPIA + 0.006, 0], [0.0, Y_TILAPIA + 0.004, 0], [-0.088, Y_TILAPIA, 0]], 26, 0.0034],
  crane: [[0.098, Y_TILAPIA + 0.004, 0], [0.026, 0.024, 0.013]],
  os: [
    ...[0.05, 0.035, 0.02, 0.005, -0.01, -0.025, -0.04].flatMap((x) => [
      [[[x, Y_TILAPIA + 0.005, 0], [x - 0.006, Y_TILAPIA + 0.034, 0]], 0.0008],
      [[[x, Y_TILAPIA + 0.003, 0], [x - 0.004, Y_TILAPIA - 0.028, 0.004]], 0.0008],
    ]),
  ],
};

// ——— Tisserin gendarme ——————————————————————————————————————————————————————————————————

/** Tisserin gendarme mâle (≈ 15 cm) : masque noir, corps jaune, ailes et queue en plumes. */
export function Tisserin({ actif = true, ...props }) {
  const { anime } = useAmbiance();
  const tete = useRef();
  const geos = useMemo(() => {
    const noir = new THREE.Color('#151311');
    const jaune = new THREE.Color('#efc21c');
    const roux = new THREE.Color('#b8862a');
    const dos = new THREE.Color('#6d5a1c');
    const c = corps({
      points: [[0.053, 0.081, 0], [0.04, 0.084, 0], [0.025, 0.078, 0], [0.008, 0.068, 0], [-0.015, 0.06, 0], [-0.04, 0.054, 0], [-0.052, 0.05, 0]],
      rayons: profil([[0, 0.006, 0.006], [0.12, 0.0135, 0.0145], [0.24, 0.0148, 0.016], [0.36, 0.013, 0.0145], [0.58, 0.0215, 0.024], [0.85, 0.016, 0.017], [1, 0.006, 0.005]]),
      segments: 60,
      radial: 24,
      couleur: (t, a) => {
        const s = Math.sin(a);
        const col = jaune.clone();
        if (t < 0.3) col.copy(noir).lerp(roux, lisse(0.2, 0.3, t) * lisse(0.2, 0.9, s));
        else col.lerp(roux, lisse(0.3, 0.42, t) * lisse(0.6, 0.95, s) * 0.5);
        col.lerp(dos, lisse(0.45, 0.6, t) * lisse(0.3, 0.9, s) * 0.55);
        if (t < 0.22 && s < 0.4) col.copy(noir);
        return [col.r, col.g, col.b];
      },
    });
    const plume = (L, W) => feuille({ longueur: L, largeur: W, forme: 'lame', courbure: 0.08, pli: 0.12, segL: 8, segW: 3 });
    const ailesN = [];
    const ailesJ = [];
    for (const s of [1, -1])
      for (let k = 0; k < 6; k++) {
        const g = placerGeo(plume(0.058 - k * 0.004, 0.011), { position: [0.012 - k * 0.003, 0.074 - k * 0.0018, (0.0185 - k * 0.0006) * s], rotation: [0, -Math.PI / 2 + s * 0.08, s * (0.55 - k * 0.04)] });
        (k % 2 ? ailesJ : ailesN).push(g);
      }
    const queue = [];
    for (let k = -2; k <= 2; k++) queue.push(placerGeo(plume(0.045, 0.01), { position: [-0.042, 0.058, k * 0.0035], rotation: [0, -Math.PI / 2 + k * 0.06, 0.25] }));
    const pattes = [];
    for (const s of [1, -1]) {
      pattes.push(tube([[0.004, 0.045, 0.008 * s], [0.0, 0.028, 0.009 * s], [0.004, 0.004, 0.01 * s]], 0.0016, 0.0011, 6, 10));
      for (const [dx, dz] of [[0.014, 0], [0.011, 0.005], [0.011, -0.005], [-0.01, 0]]) pattes.push(tube([[0.004, 0.004, 0.01 * s], [0.004 + dx * 0.6, 0.0018, (0.01 + dz * 0.6) * s], [0.004 + dx, 0.001, (0.01 + dz) * s]], 0.0008, 0.0005, 5, 5));
    }
    const bec = new THREE.ConeGeometry(0.0062, 0.02, 16);
    bec.rotateZ(-Math.PI / 2);
    bec.translate(0.062, 0.0795, 0);
    return { c, ailesN: mergeSimple(ailesN), ailesJ: mergeSimple(ailesJ), queue: mergeSimple(queue), pattes: mergeSimple(pattes), bec };
  }, []);
  const mats = useMemo(() => {
    const p = repeter(plumage(), 4, 6);
    return {
      corps: new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: p.normalMap, roughnessMap: p.roughnessMap, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 0.8 }),
      aileN: new THREE.MeshStandardMaterial({ color: '#2a241b', ...repeter(plumage(), 1, 2), roughness: 0.7, side: THREE.DoubleSide }),
      aileJ: new THREE.MeshStandardMaterial({ color: '#c9a226', ...repeter(plumage(), 1, 2), roughness: 0.7, side: THREE.DoubleSide }),
      queue: new THREE.MeshStandardMaterial({ color: '#6b6230', ...repeter(plumage(), 1, 2), roughness: 0.7, side: THREE.DoubleSide }),
      patte: new THREE.MeshStandardMaterial({ color: '#b89a8a', ...repeter(ecailles(12), 1, 3), roughness: 0.55 }),
      bec: new THREE.MeshPhysicalMaterial({ color: '#1b1a19', roughness: 0.25, clearcoat: 0.6 }),
    };
  }, []);
  useFrame(() => {
    if (!anime || !actif || !tete.current) return;
    const t = TEMPS.value;
    tete.current.rotation.y = Math.sin(t * 1.3) * 0.25 + (Math.sin(t * 0.37) > 0.8 ? 0.4 : 0);
  });
  return (
    <group {...props}>
      <mesh geometry={geos.c} material={mats.corps} castShadow receiveShadow />
      <mesh geometry={geos.ailesN} material={mats.aileN} castShadow />
      <mesh geometry={geos.ailesJ} material={mats.aileJ} castShadow />
      <mesh geometry={geos.queue} material={mats.queue} castShadow />
      <mesh geometry={geos.pattes} material={mats.patte} castShadow />
      <group ref={tete} position={[0.04, 0.08, 0]}>
        <group position={[-0.04, -0.08, 0]}>
          <mesh geometry={geos.bec} material={mats.bec} castShadow />
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.047, 0.0855, 0.0098 * s]}>
              {oeil(0.0026, '#8a1414')}
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
export const SQUELETTE_TISSERIN = {
  vertebres: [[[0.036, 0.08, 0], [0.018, 0.072, 0], [0.0, 0.065, 0], [-0.03, 0.057, 0], [-0.046, 0.054, 0]], 18, 0.0025],
  crane: [[0.042, 0.083, 0], [0.012, 0.0105, 0.0105]],
  os: [
    [[[0.055, 0.0795, 0], [0.068, 0.079, 0]], 0.002],
    ...[1, -1].flatMap((s) => [
      [[[0.004, 0.068, 0.012 * s], [0.002, 0.046, 0.009 * s], [0.0, 0.028, 0.009 * s], [0.004, 0.006, 0.01 * s]], 0.0011],
      [[[0.012, 0.072, 0.014 * s], [-0.005, 0.07, 0.019 * s], [-0.03, 0.066, 0.017 * s], [-0.045, 0.062, 0.016 * s]], 0.0011],
    ]),
    [[[0.012, 0.064, 0.012], [0.006, 0.062, 0], [0.012, 0.064, -0.012]], 0.0012],
  ],
};

// ——— Roussette (chauve-souris frugivore) ————————————————————————————————————————————————

/** Membrane d'aile : éventail de triangles depuis le poignet, bord de fuite festonné. */
function membrane(points, centre) {
  const pos = [];
  const C = new THREE.Vector3(...centre);
  for (let i = 0; i < points.length - 1; i++) {
    const a = new THREE.Vector3(...points[i]);
    const b = new THREE.Vector3(...points[i + 1]);
    // Feston : le milieu du bord est ramené vers le poignet.
    const m = a.clone().add(b).multiplyScalar(0.5).lerp(C, 0.14);
    pos.push(...C.toArray(), ...a.toArray(), ...m.toArray(), ...C.toArray(), ...m.toArray(), ...b.toArray());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/** Roussette paillée (Eidolon) ailes déployées (≈ 18 cm de corps, 70 cm d'envergure). */
export function Roussette(props) {
  const geos = useMemo(() => {
    const paille = new THREE.Color('#c79a55');
    const brun = new THREE.Color('#5c3f29');
    const c = corps({
      points: [[0.1, 0.03, 0], [0.085, 0.032, 0], [0.065, 0.034, 0], [0.04, 0.032, 0], [0.0, 0.028, 0], [-0.04, 0.025, 0], [-0.07, 0.022, 0]],
      rayons: profil([[0, 0.004, 0.004], [0.08, 0.009, 0.009], [0.2, 0.017, 0.018], [0.27, 0.015, 0.016], [0.45, 0.028, 0.022], [0.75, 0.025, 0.019], [1, 0.006, 0.006]]),
      segments: 60,
      radial: 24,
      couleur: (t, a) => {
        const col = brun.clone().lerp(paille, lisse(0.22, 0.4, t) * lisse(0.8, 0.55, t) * lisse(-0.2, 0.6, Math.sin(a)));
        if (t < 0.06) col.set('#2a1d16');
        return [col.r, col.g, col.b];
      },
      forme: (a) => (Math.sin(a) < 0 ? 0.85 : 1),
    });
    const os = [];
    const mem = [];
    for (const s of [1, -1]) {
      const S = [0.03, 0.034, 0.022 * s];
      const E = [0.01, 0.04, 0.11 * s];
      const W = [0.05, 0.042, 0.19 * s];
      const F2 = [0.13, 0.036, 0.27 * s];
      const F3 = [0.085, 0.03, 0.36 * s];
      const F4 = [-0.02, 0.024, 0.335 * s];
      const F5 = [-0.065, 0.022, 0.22 * s];
      const H = [-0.04, 0.026, 0.02 * s];
      const A = [-0.07, 0.024, 0.05 * s];
      os.push(tube([S, E], 0.0032, 0.0026, 8, 8), tube([E, W], 0.0024, 0.0019, 8, 8));
      for (const F of [F2, F3, F4, F5]) os.push(tube([W, [(W[0] + F[0]) / 2, (W[1] + F[1]) / 2 + 0.003, (W[2] + F[2]) / 2], F], 0.0014, 0.0006, 6, 10));
      os.push(tube([W, [0.062, 0.046, 0.192 * s], [0.07, 0.043, 0.19 * s]], 0.0013, 0.0008, 6, 5));
      os.push(tube([H, A], 0.0022, 0.0016, 6, 6));
      mem.push(membrane([F2, F3, F4, F5, A], W));
      mem.push(membrane([A, H, S], E));
      mem.push(membrane([A, E], W));
      mem.push(membrane([S, E], W));
      mem.push(membrane([S, W, F2], [0.04, 0.04, 0.12 * s]));
    }
    const oreilles = [1, -1].map((s) => {
      const g = new THREE.ConeGeometry(0.006, 0.016, 12);
      g.rotateX(s * 0.4);
      g.rotateZ(-0.35);
      g.translate(0.072, 0.05, 0.011 * s);
      return g;
    });
    return { c, os: mergeSimple(os), mem: mergeSimple(mem), oreilles: mergeSimple(oreilles) };
  }, []);
  const mats = useMemo(() => ({
    corps: new THREE.MeshStandardMaterial({ vertexColors: true, ...repeter(pelage(), 2, 3), roughness: 0.85 }),
    os: new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: 0.6 }),
    mem: new THREE.MeshStandardMaterial({ color: '#3a271c', roughness: 0.62, side: THREE.DoubleSide, transparent: true, opacity: 0.93 }),
    oreille: new THREE.MeshStandardMaterial({ color: '#3c2a1f', roughness: 0.6 }),
  }), []);
  return (
    <group {...props}>
      <mesh geometry={geos.c} material={mats.corps} castShadow receiveShadow />
      <mesh geometry={geos.os} material={mats.os} castShadow />
      <mesh geometry={geos.mem} material={mats.mem} castShadow receiveShadow />
      <mesh geometry={geos.oreilles} material={mats.oreille} />
      {[1, -1].map((s) => (
        <mesh key={s} position={[0.088, 0.039, 0.0075 * s]}>
          {oeil(0.0034, '#120c08')}
        </mesh>
      ))}
    </group>
  );
}
export const SQUELETTE_ROUSSETTE = {
  vertebres: [[[0.06, 0.034, 0], [0.02, 0.031, 0], [-0.02, 0.027, 0], [-0.068, 0.023, 0]], 22, 0.0032],
  crane: [[0.078, 0.034, 0], [0.024, 0.011, 0.012]],
  os: [
    ...[1, -1].flatMap((s) => [
      [[[0.03, 0.034, 0.022 * s], [0.01, 0.04, 0.11 * s], [0.05, 0.042, 0.19 * s]], 0.0022],
      [[[0.05, 0.042, 0.19 * s], [0.13, 0.036, 0.27 * s]], 0.0011],
      [[[0.05, 0.042, 0.19 * s], [0.085, 0.03, 0.36 * s]], 0.0011],
      [[[0.05, 0.042, 0.19 * s], [-0.02, 0.024, 0.335 * s]], 0.0011],
      [[[0.05, 0.042, 0.19 * s], [-0.065, 0.022, 0.22 * s]], 0.0011],
      [[[-0.04, 0.026, 0.02 * s], [-0.07, 0.024, 0.05 * s]], 0.0016],
    ]),
    ...[0.03, 0.02, 0.01, 0.0].map((x) => [[[x, 0.03, 0.016], [x - 0.004, 0.018, 0], [x, 0.03, -0.016]], 0.001]),
  ],
};

/** Squelettes des deux animaux de la bibliothèque déjà existants (mêmes repères que leurs corps). */
/** Le margouillat sculpté porte son propre squelette, sur les mêmes articulations que sa peau. */
export { SQUELETTE_MARGOUILLAT } from './sculpture/lezard';
/** La grenouille sculptée porte son propre squelette, sur les mêmes articulations que sa peau. */
export { SQUELETTE_GRENOUILLE } from './sculpture/grenouille';

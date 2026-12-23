'use client';
// Animaux réalistes et vivants (bibliothèque SVT) : corps modelés d'une seule pièce, peau ou
// écailles texturées, pattes articulées, comportements simples (le margouillat fait ses
// « pompes », les fourmis suivent leur piste, la grenouille respire, les têtards nagent).
// Échelle : 1 unité = 1 m ; les petits animaux sont agrandis (paramètre echelle) pour être vus.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, onduler, useAmbiance } from './Ambiance';
import { corps, degrade, profil } from './geometrie';
import { chitine, ecailles, peauTachetee, repeter } from './textures';
import { alea, lisse } from './bruit';
import { ouvrable } from './anatomie';
import { Ossature } from './ossature';
import { attribuerReflet, materiauOeil, materiauPlumage, oeilOiseau, texOeilPupille } from './peaux';
import { lierOs, recolorer, useSculpture } from './sculpture/charger';
import { OS_LEZARD } from './sculpture/lezard';
import { OS_GRENOUILLE, PARENT_GRENOUILLE, articulationsArriere, articulationsAvant, partDos } from './sculpture/grenouille';

/** Tube effilé passant par des points (pattes, doigts, antennes). */
export function tube(points, r0, r1 = r0 * 0.6, radial = 8, segments = 10) {
  return corps({ points, rayons: (t) => [r0 + (r1 - r0) * t, r0 + (r1 - r0) * t], radial, segments, haut: [0.3, 1, 0.2] });
}

const oeilMat = () => new THREE.MeshStandardMaterial({ color: '#0b0b0b', roughness: 0.06, metalness: 0.1 });

// ——— Margouillat (agame des colons) —————————————————————————————————————————————————————

/** Margouillat simplifié (modelé en primitives), affiché si le modèle sculpté ne se charge pas. */
function LezardProcedural({ male = true, actif = true, ...props }) {
  const { anime } = useAmbiance();
  const racine = useRef();
  const geos = useMemo(() => {
    const couleur = male
      ? degrade([[0, '#c8461f'], [0.08, '#e47a35'], [0.12, '#d1652c'], [0.15, '#2f4c97'], [0.42, '#24397a'], [0.5, '#2d4688'], [0.58, '#d0863f'], [0.78, '#e0a35a'], [0.9, '#5a4234'], [1, '#2b221d']], { ventre: '#e3d2ae', ventreForce: 0.5 })
      : degrade([[0, '#8a6a48'], [0.15, '#7d6143'], [0.5, '#6d553c'], [1, '#4a3a2c']], { ventre: '#d8c7a3' });
    const corpsGeo = corps({
      points: [[0.175, 0.03, 0], [0.145, 0.036, 0], [0.11, 0.04, 0], [0.07, 0.04, 0], [0.02, 0.037, 0], [-0.04, 0.033, 0], [-0.08, 0.028, 0], [-0.14, 0.02, 0.012], [-0.22, 0.013, 0.02], [-0.3, 0.009, 0.004], [-0.38, 0.007, -0.02]],
      rayons: profil([[0, 0.004, 0.003], [0.025, 0.012, 0.009], [0.06, 0.019, 0.014], [0.1, 0.014, 0.012], [0.16, 0.022, 0.016], [0.27, 0.025, 0.016], [0.37, 0.018, 0.013], [0.43, 0.012, 0.01], [0.6, 0.0075, 0.0068], [0.8, 0.0045, 0.0042], [1, 0.0006, 0.0006]]),
      segments: 72,
      radial: 18,
      couleur,
      forme: (a) => (Math.sin(a) < 0 ? 0.82 : 1),
    });
    const pattes = [];
    const doigts = [];
    for (const s of [1, -1]) {
      // patte antérieure : épaule, coude, poignet
      pattes.push(tube([[0.075, 0.034, 0.014 * s], [0.085, 0.03, 0.045 * s], [0.095, 0.012, 0.055 * s], [0.1, 0.004, 0.06 * s]], 0.0065, 0.003));
      // patte postérieure : hanche, genou, cheville
      pattes.push(tube([[-0.055, 0.03, 0.013 * s], [-0.03, 0.03, 0.055 * s], [-0.05, 0.012, 0.07 * s], [-0.06, 0.004, 0.072 * s]], 0.0085, 0.0035));
      for (const [x, z, l, d] of [[0.1, 0.06, 0.018, 0.5], [-0.06, 0.072, 0.026, -0.4]])
        for (let k = 0; k < 5; k++) {
          const a = d + (k - 2) * 0.42;
          doigts.push(tube([[x, 0.004, z * s], [x + Math.cos(a) * l * 0.6, 0.003, (z + Math.sin(Math.abs(a)) * l * 0.3) * s + Math.sin(a) * l * 0.4 * s], [x + Math.cos(a) * l, 0.0015, (z + Math.sin(Math.abs(a)) * l * 0.5) * s + Math.sin(a) * l * 0.6 * s]], 0.0018, 0.0007, 5, 4));
        }
    }
    return { corpsGeo, pattes, doigts };
  }, [male]);
  const mats = useMemo(() => {
    const t = repeter(ecailles(16), 3, 30);
    const peau = new THREE.MeshStandardMaterial({ vertexColors: true, ...t, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.55 });
    onduler(peau, { debut: -0.1, fin: -0.38, amplitude: 0.025, frequence: 9, vitesse: 2.2 });
    const membre = new THREE.MeshStandardMaterial({ color: male ? '#2b3f80' : '#6e5640', ...repeter(ecailles(16), 2, 6), roughness: 0.6 });
    return { peau, membre };
  }, [male]);
  useFrame(() => {
    if (!racine.current || !anime || !actif) return;
    // Les « pompes » du margouillat : il se dresse sur ses pattes avant, puis redescend.
    const t = TEMPS.value % 5;
    const pompe = t < 2.4 ? Math.max(0, Math.sin((t / 2.4) * Math.PI * 3)) : 0;
    racine.current.rotation.z = pompe * 0.16;
    racine.current.position.y = pompe * 0.008;
  });
  return (
    <group {...props}>
      <group ref={racine}>
        <mesh geometry={geos.corpsGeo} material={mats.peau} castShadow receiveShadow />
        {geos.pattes.map((g, i) => (
          <mesh key={i} geometry={g} material={mats.membre} castShadow />
        ))}
        {geos.doigts.map((g, i) => (
          <mesh key={`d${i}`} geometry={g} material={mats.membre} />
        ))}
        {[1, -1].map((s) => (
          <mesh key={s} position={[0.142, 0.046, 0.0125 * s]} material={oeilMat()}>
            <sphereGeometry args={[0.0042, 12, 10]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Modèle sculpté (sculpture/lezard.js) : géométries mâle et femelle, matériaux partagés.
const lezardsPartages = new Map();
function preparerLezard(donnees, male) {
  const cle = male ? 'm' : 'f';
  const deja = lezardsPartages.get(cle);
  if (deja?.donnees === donnees) return deja;
  const geo = lierOs(donnees, (n) => Object.keys(OS_LEZARD).indexOf(n) + 1);
  if (!male) {
    // Femelle et jeune : brun, taches pâles sur le dos, flancs orangés, ventre crème.
    const brun = new THREE.Color('#7a5c3e');
    const sombre = new THREE.Color('#5a4330');
    const pale = new THREE.Color('#c9b48d');
    const orange = new THREE.Color('#c27a3c');
    const creme = new THREE.Color('#ddd0b0');
    const n = geo.attributes.normal;
    recolorer(geo, donnees, (x, y, z, b, i) => {
      const ny = n.getY(i);
      const c = brun.clone().lerp(sombre, lisse(0.3, 0.9, ny) * 0.5);
      const tache = lisse(0.55, 0.85, Math.sin(x * 260) * Math.sin(z * 520 + 1.3)) * lisse(0.4, 0.8, ny) * lisse(0.12, 0.1, x) * lisse(-0.2, -0.15, x);
      c.lerp(pale, tache * 0.8);
      c.lerp(orange, lisse(0.2, -0.1, ny) * lisse(0.1, 0.06, x) * lisse(-0.04, 0.0, x) * 0.6);
      c.lerp(creme, lisse(-0.25, -0.7, ny));
      c.lerp(sombre, lisse(-0.3, -0.36, x) * 0.6);
      if (b[2] < b[0] * 0.75 && b[0] < 0.3) c.copy(sombre).multiplyScalar(0.8);
      return c;
    });
  }
  attribuerReflet(geo, (x, y, z, i) => [0, lisse(0.0018, 0.0008, y)]);
  const part = {
    donnees,
    geo,
    peau: materiauPlumage({ motif: 'ecailles', echelle: 85, aniso: [1, 0.8], force: 0.28, bosse: 0.65, roughness: 0.62, sheen: 0.05, clearcoat: 0.15, clearcoatRoughness: 0.6 }),
    oeil: materiauOeil(male ? '#6b3a1c' : '#5a3b22', { anneau: '#d2a24a', rayonIris: 0.26, pupille: 0.08 }),
  };
  lezardsPartages.set(cle, part);
  return part;
}

function lezardSculpte(donnees, male) {
  const p = preparerLezard(donnees, male);
  const oss = new Ossature();
  oss.os('racine', null, [0, 0, 0]);
  oss.os('corps', 'racine', OS_LEZARD.corps);
  oss.os('tete', 'corps', OS_LEZARD.tete);
  oss.os('queue1', 'corps', OS_LEZARD.queue1);
  oss.os('queue2', 'queue1', OS_LEZARD.queue2);
  oss.finir();
  const peau = oss.peau(p.geo, p.peau);
  for (const s of [1, -1]) {
    const e = oeilOiseau(0.0034, s, p.oeil);
    e.position.set(0.1558 - OS_LEZARD.tete[0], 0.0421 - OS_LEZARD.tete[1], 0.0099 * s);
    e.rotation.y = 0.15 * s;
    oss.par.tete.add(e);
  }
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0], peau);
  return { groupe, os: oss.par };
}

/** Margouillat mâle (tête orange, corps bleu nuit) ou femelle (brune). Le museau vers +x. */
export function Lezard({ male = true, actif = true, ...props }) {
  const { anime } = useAmbiance();
  const racine = useRef();
  const { donnees, erreur } = useSculpture('lezard');
  const modele = useMemo(() => (donnees ? lezardSculpte(donnees, male) : null), [donnees, male]);
  useFrame(() => {
    if (!racine.current || !modele) return;
    const { tete, queue1, queue2 } = modele.os;
    if (!anime || !actif) {
      racine.current.rotation.z = 0;
      racine.current.position.y = 0;
      tete.rotation.z = 0;
      return;
    }
    // Les « pompes » du margouillat : il se dresse sur ses pattes avant et hoche la tête.
    const t = TEMPS.value % 5;
    const pompe = t < 2.4 ? Math.max(0, Math.sin((t / 2.4) * Math.PI * 3)) : 0;
    racine.current.rotation.z = pompe * 0.16;
    racine.current.position.y = pompe * 0.008;
    tete.rotation.z = pompe * 0.22;
    queue1.rotation.y = Math.sin(TEMPS.value * 0.9) * 0.08;
    queue2.rotation.y = Math.sin(TEMPS.value * 0.9 - 0.8) * 0.14;
  });
  if (erreur) return <LezardProcedural male={male} actif={actif} {...props} />;
  return (
    <group {...props}>
      <group ref={racine}>{modele && <primitive object={modele.groupe} />}</group>
    </group>
  );
}

// ——— Fourmis en colonne ———————————————————————————————————————————————————————————————————

/**
 * Colonne de fourmis le long d'une piste (liste de points au sol). Corps et pattes dessinés en
 * deux appels (instances) ; les pattes bougent en trépied comme chez une vraie fourmi.
 */
export function ColonneFourmis({ piste, nombre = 18, echelle = 5, vitesse = 0.05, graine = 3, porteuses = 0.35, sol }) {
  const { anime } = useAmbiance();
  const courbe = useMemo(() => new THREE.CatmullRomCurve3(piste.map((p) => new THREE.Vector3(p[0], p[1] ?? 0, p[2]))), [piste]);
  const longueur = useMemo(() => courbe.getLength(), [courbe]);
  const geos = useMemo(() => {
    const e = (rx, ry, rz, x, y) => {
      const g = new THREE.SphereGeometry(1, 14, 10);
      g.scale(rx, ry, rz);
      g.translate(x, y, 0);
      return g;
    };
    // Fourmi « Messor » noire : tête large à mandibules, thorax étroit, pétiole à nœud, gastre
    // ovale ; corps ≈ 3 cm avant l'échelle de la scène (une vraie fourmi fait 6 à 9 mm).
    const parties = [
      e(0.0066, 0.005, 0.0052, -0.0112, 0.0098), // gastre
      e(0.0014, 0.0022, 0.0014, -0.0036, 0.0084), // nœud du pétiole
      e(0.0024, 0.0011, 0.0011, -0.0018, 0.0078), // pétiole
      e(0.0062, 0.0029, 0.0027, 0.0034, 0.009), // thorax
      e(0.0018, 0.0016, 0.0016, 0.0076, 0.0094), // cou
      e(0.0043, 0.0036, 0.0047, 0.0118, 0.0096), // tête
    ];
    const mandibules = [1, -1].map((s) => tube([[0.0148, 0.0084, 0.0018 * s], [0.0172, 0.0078, 0.0016 * s], [0.0182, 0.0076, 0.0004 * s]], 0.0007, 0.0003, 5, 5));
    const antennes = [1, -1].map((s) => tube([[0.014, 0.0116, 0.0022 * s], [0.0158, 0.016, 0.0048 * s], [0.0168, 0.017, 0.0058 * s], [0.0222, 0.0144, 0.0092 * s]], 0.00055, 0.0004, 5, 8));
    const g = mergeSimple([...parties, ...mandibules, ...antennes]);
    // Une patte : de l'attache vers l'extérieur (+z), genou haut, puis tibia jusqu'au sol.
    const patte = tube([[0, 0, 0], [0, 0.0028, 0.005], [0.0, 0.0004, 0.0098], [0, -0.0078, 0.0136]], 0.00085, 0.00045, 5, 8);
    const miette = new THREE.DodecahedronGeometry(0.003, 0);
    return { corps: g, patte, miette };
  }, []);
  const mats = useMemo(() => {
    const t = repeter(chitine(), 2, 2);
    return {
      corps: new THREE.MeshStandardMaterial({ color: '#4a2414', ...t, roughness: 0.28, metalness: 0.05 }),
      patte: new THREE.MeshStandardMaterial({ color: '#3d1f12', roughness: 0.5 }),
      miette: new THREE.MeshStandardMaterial({ color: '#f1e8cf', roughness: 0.8 }),
    };
  }, []);
  const fourmis = useMemo(() => {
    const r = alea(graine);
    return Array.from({ length: nombre }, (_, i) => ({ s: i / nombre + r() * 0.02, sens: r() < 0.5 ? 1 : -1, cote: (r() - 0.5) * 0.04, phase: r() * 6, porte: r() < porteuses }));
  }, [nombre, graine]);
  const refCorps = useRef();
  const refPattes = useRef();
  const refMiettes = useRef();
  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), q: new THREE.Quaternion(), ql: new THREE.Quaternion(), p: new THREE.Vector3(), tg: new THREE.Vector3(), lat: new THREE.Vector3(), a: new THREE.Vector3(), Y: new THREE.Vector3(0, 1, 0), zero: new THREE.Vector3(0, 0, 0) }), []);
  const sc = useMemo(() => new THREE.Vector3(echelle, echelle, echelle), [echelle]);
  const placer = (t) => {
    const { m, q, ql, p, tg, lat, a, Y, zero } = tmp;
    let k = 0;
    fourmis.forEach((f, i) => {
      const s = (((f.s + (f.sens * t * vitesse) / longueur) % 1) + 1) % 1;
      courbe.getPointAt(s, p);
      if (sol) p.y += sol(p.x, p.z);
      courbe.getTangentAt(s, tg);
      if (f.sens < 0) tg.negate();
      const yaw = Math.atan2(-tg.z, tg.x);
      lat.set(-tg.z, 0, tg.x).normalize().multiplyScalar(f.cote + Math.sin(t * 3 + f.phase) * 0.004);
      p.add(lat);
      q.setFromAxisAngle(Y, yaw + Math.sin(t * 5 + f.phase) * 0.12);
      m.compose(p, q, sc);
      refCorps.current.setMatrixAt(i, m);
      a.set(0.021 * echelle, 0.009 * echelle, 0).applyQuaternion(q).add(p);
      m.compose(a, q, f.porte ? sc : zero);
      refMiettes.current.setMatrixAt(i, m);
      for (let j = 0; j < 6; j++) {
        const cote = j < 3 ? 1 : -1;
        const paire = j % 3;
        const groupe = (paire + (cote > 0 ? 0 : 1)) % 2;
        const b = anime ? Math.sin(t * 18 + f.phase + groupe * Math.PI) * 0.4 : 0;
        const ecart = (paire - 1) * 0.6;
        const alpha = cote > 0 ? ecart + b : Math.PI - ecart - b;
        ql.setFromAxisAngle(Y, alpha).premultiply(q);
        a.set((0.0036 + (paire - 1) * 0.0026) * echelle, 0.0078 * echelle, 0.0016 * cote * echelle).applyQuaternion(q).add(p);
        m.compose(a, ql, sc);
        refPattes.current.setMatrixAt(k++, m);
      }
    });
    refCorps.current.instanceMatrix.needsUpdate = true;
    refPattes.current.instanceMatrix.needsUpdate = true;
    refMiettes.current.instanceMatrix.needsUpdate = true;
  };
  useFrame(() => {
    if (refCorps.current) placer(anime ? TEMPS.value : 0);
  });
  return (
    <group>
      <instancedMesh ref={refCorps} args={[geos.corps, mats.corps, nombre]} castShadow frustumCulled={false} />
      <instancedMesh ref={refPattes} args={[geos.patte, mats.patte, nombre * 6]} frustumCulled={false} />
      <instancedMesh ref={refMiettes} args={[geos.miette, mats.miette, nombre]} castShadow frustumCulled={false} />
    </group>
  );
}

/** Fusion simple de géométries indexées (mêmes attributs position, normal, uv). */
export function mergeSimple(geos) {
  const pos = [];
  const nor = [];
  const uv = [];
  const col = [];
  const idx = [];
  // Les couleurs par sommet sont gardées si toutes les géométries en ont.
  const avecCouleur = geos.length > 0 && geos.every((g) => g.attributes.color);
  let base = 0;
  for (const g of geos) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const u = g.attributes.uv;
    const c = g.attributes.color;
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      nor.push(n.getX(i), n.getY(i), n.getZ(i));
      uv.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0);
      if (avecCouleur) col.push(c.getX(i), c.getY(i), c.getZ(i));
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + base);
    else for (let i = 0; i < p.count; i++) idx.push(i + base);
    base += p.count;
    g.dispose();
  }
  const r = new THREE.BufferGeometry();
  r.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  r.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  r.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (avecCouleur) r.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  r.setIndex(idx);
  return r;
}

// ——— Grenouille ——————————————————————————————————————————————————————————————————————————

/** Grenouille au repos : pattes repliées, gorge qui palpite, yeux dorés. Museau vers +x. */
function GrenouilleProcedurale({ teinte = '#6f8f3a', ...props }) {
  const { anime } = useAmbiance();
  const gorge = useRef();
  const corpsRef = useRef();
  const geos = useMemo(() => {
    const couleur = degrade([[0, teinte], [0.5, teinte], [1, '#5c6f33']], { ventre: '#efe6c6', ventreForce: 0.85 });
    const c = corps({
      points: [[0.038, 0.017, 0], [0.028, 0.021, 0], [0.012, 0.024, 0], [-0.006, 0.024, 0], [-0.022, 0.019, 0], [-0.032, 0.013, 0]],
      rayons: profil([[0, 0.006, 0.004], [0.12, 0.014, 0.009], [0.3, 0.019, 0.012], [0.55, 0.022, 0.0135], [0.8, 0.018, 0.012], [1, 0.004, 0.004]]),
      segments: 40,
      radial: 20,
      couleur,
      forme: (a) => (Math.sin(a) < 0 ? 0.7 : 1),
    });
    const m = [];
    for (const s of [1, -1]) {
      m.push(tube([[-0.018, 0.013, 0.014 * s], [-0.002, 0.012, 0.03 * s], [0.004, 0.008, 0.034 * s]], 0.0075, 0.005, 10));
      m.push(tube([[0.004, 0.008, 0.034 * s], [-0.016, 0.006, 0.036 * s], [-0.03, 0.004, 0.03 * s]], 0.005, 0.0032, 10));
      m.push(tube([[-0.03, 0.004, 0.03 * s], [-0.015, 0.002, 0.042 * s], [0.0, 0.0015, 0.05 * s]], 0.0028, 0.0018, 8));
      m.push(tube([[0.016, 0.012, 0.013 * s], [0.022, 0.006, 0.022 * s], [0.03, 0.0015, 0.02 * s]], 0.0035, 0.0022, 8));
      for (let k = 0; k < 4; k++) m.push(tube([[0.0, 0.0015, 0.05 * s], [0.006 + k * 0.002, 0.001, (0.055 + (k - 1.5) * 0.004) * s], [0.012 + k * 0.002, 0.001, (0.058 + (k - 1.5) * 0.007) * s]], 0.0012, 0.0008, 5, 5));
    }
    return { c, m };
  }, [teinte]);
  const mats = useMemo(() => {
    const t = repeter(peauTachetee(), 2, 3);
    return {
      peau: new THREE.MeshPhysicalMaterial({ vertexColors: true, ...t, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
      membre: new THREE.MeshPhysicalMaterial({ color: teinte, ...repeter(peauTachetee(), 1, 2), roughness: 0.35, clearcoat: 0.5 }),
      iris: new THREE.MeshPhysicalMaterial({ color: '#c99a2e', roughness: 0.08, clearcoat: 1 }),
      gorge: new THREE.MeshStandardMaterial({ color: '#efe3be', roughness: 0.4 }),
    };
  }, [teinte]);
  useFrame(() => {
    if (!anime) return;
    const t = TEMPS.value;
    if (gorge.current) gorge.current.scale.set(1, 0.7 + Math.max(0, Math.sin(t * 7)) * 0.6, 1);
    if (corpsRef.current) corpsRef.current.scale.set(1, 1 + Math.sin(t * 1.6) * 0.03, 1 + Math.sin(t * 1.6) * 0.02);
  });
  return (
    <group {...props}>
      <group ref={corpsRef}>
        <mesh geometry={geos.c} material={mats.peau} castShadow receiveShadow />
      </group>
      {geos.m.map((g, i) => (
        <mesh key={i} geometry={g} material={mats.membre} castShadow />
      ))}
      {[1, -1].map((s) => (
        <group key={s} position={[0.022, 0.027, 0.0105 * s]}>
          <mesh material={mats.iris}>
            <sphereGeometry args={[0.0055, 16, 12]} />
          </mesh>
          <mesh position={[0.003, 0.0006, 0.002 * s]} scale={[0.5, 0.35, 1]} material={oeilMat()}>
            <sphereGeometry args={[0.0042, 12, 8]} />
          </mesh>
        </group>
      ))}
      <mesh ref={gorge} position={[0.026, 0.009, 0]} material={mats.gorge}>
        <sphereGeometry args={[0.007, 12, 10]} />
      </mesh>
    </group>
  );
}

// Modèle sculpté (sculpture/grenouille.js) : une géométrie par teinte du dos, matériaux partagés.
const grenouillesPartagees = new Map();
function preparerGrenouille(donnees, teinte) {
  const deja = grenouillesPartagees.get(teinte);
  if (deja?.donnees === donnees) return deja;
  const geo = lierOs(donnees, (n) => Object.keys(OS_GRENOUILLE).indexOf(n) + 1);
  const ct = new THREE.Color(teinte).convertLinearToSRGB();
  const n = geo.attributes.normal;
  // Le dos sculpté est blanc : il prend la teinte demandée (taches et raie gardées).
  recolorer(geo, donnees, (x, y, z, b, i) => {
    const k = partDos(y, n.getY(i));
    return new THREE.Color().setRGB(b[0] * (1 + (ct.r - 1) * k), b[1] * (1 + (ct.g - 1) * k), b[2] * (1 + (ct.b - 1) * k), THREE.SRGBColorSpace);
  });
  attribuerReflet(geo);
  const part = {
    donnees,
    geo,
    peau: ouvrable(materiauPlumage({ motif: 'peau', echelle: 22, force: 0.35, bosse: 0.45, roughness: 0.46, sheen: 0, clearcoat: 0.32, clearcoatRoughness: 0.3 })),
    oeil: new THREE.MeshPhysicalMaterial({ map: texOeilPupille('#e0be5a', { axe: 'h', rayonIris: 0.92 }), roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.02 }),
  };
  grenouillesPartagees.set(teinte, part);
  return part;
}

function grenouilleSculptee(donnees, teinte) {
  const p = preparerGrenouille(donnees, teinte);
  const oss = new Ossature();
  oss.os('racine', null, [0, 0, 0]);
  for (const [n, p0] of Object.entries(OS_GRENOUILLE)) oss.os(n, PARENT_GRENOUILLE[n], p0);
  oss.finir();
  const peau = oss.peau(p.geo, p.peau);
  const yeux = [];
  for (const s of [1, -1]) {
    const e = oeilOiseau(0.0052, s, p.oeil);
    e.userData.piece = 'oeil';
    yeux.push(e);
    e.position.set(0.0224, 0.0262 - OS_GRENOUILLE.corps[1], 0.0104 * s);
    e.rotation.x = -0.55 * s;
    oss.par.corps.add(e);
  }
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0], peau);
  return { groupe, os: oss.par, oss, peaux: [{ mesh: peau, materiau: p.peau }], yeux };
}

// Saut : direction de chaque segment au repos et patte dépliée (côté gauche), dans le repère du corps.
const SEGMENTS_SAUT = (() => {
  const u = (a, b) => new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
  const cible = { cuisse: [-0.86, -0.3, 0.42], jambe: [-0.97, -0.2, 0.12], pied: [-0.95, -0.12, 0.28], bras: [-0.55, -0.62, 0.55], avantBras: [-0.45, -0.85, 0.2] };
  const l = [];
  for (const [s, c] of [[1, 'G'], [-1, 'D']]) {
    const r = articulationsArriere(s);
    const v = articulationsAvant(s);
    const repos = { cuisse: u(r.hanche, r.genou), jambe: u(r.genou, r.cheville), pied: u(r.talon, r.pied), bras: u(v.epaule, v.coude), avantBras: u(v.coude, v.main) };
    const parent = { jambe: 'cuisse', pied: 'jambe', avantBras: 'bras' };
    for (const n of Object.keys(repos)) l.push({ os: n + c, parent: parent[n] ? parent[n] + c : null, avant: n.toLowerCase().includes('bras'), q: new THREE.Quaternion().setFromUnitVectors(repos[n], new THREE.Vector3(cible[n][0], cible[n][1], cible[n][2] * s).normalize()) });
  }
  return l;
})();
const NEUTRE = new THREE.Quaternion();
/** Pose de saut : `arriere` et `avant` (0 : pliées, 1 : dépliées) ; chaque segment suit sa direction. */
function poserSaut(os, arriere, avant) {
  const monde = {};
  for (const x of SEGMENTS_SAUT) {
    const q = (monde[x.os] ??= new THREE.Quaternion()).slerpQuaternions(NEUTRE, x.q, x.avant ? avant : arriere);
    os[x.os].quaternion.copy(q);
    if (x.parent) os[x.os].quaternion.premultiply(monde[x.parent].clone().invert());
  }
}
const CYCLE_SAUT = 2.4;
// Points qui peuvent toucher le sol, par segment, dans le repère de l'os (doigts, talon, coude…).
const APPUIS = [[1, 'G'], [-1, 'D']].flatMap(([s, c]) => {
  const r = articulationsArriere(s);
  const v = articulationsAvant(s);
  const de = (os, l) => l.map((p) => [os + c, new THREE.Vector3(...p).sub(new THREE.Vector3(...OS_GRENOUILLE[os + c]))]);
  return [...de('jambe', [r.cheville]), ...de('pied', [r.talon, r.pied, ...r.bouts]), ...de('avantBras', [v.main, ...v.bouts])];
});
const _pt = new THREE.Vector3();
/** Hauteur du point le plus bas des pattes dans la pose courante. */
function pointBas(os) {
  let bas = Infinity;
  for (const [n, p] of APPUIS) {
    _pt.copy(p);
    for (let b = os[n]; b; b = b === os.corps ? null : b.parent) _pt.applyQuaternion(b.quaternion).add(b.position);
    bas = Math.min(bas, _pt.y);
  }
  return bas;
}

/** Grenouille de mare assise (≈ 7 cm) : elle respire et gonfle sa gorge. Le museau vers +x. */
export function Grenouille({ teinte = '#6f8f3a', saute = false, onModele, ...props }) {
  const { anime } = useAmbiance();
  const { donnees, erreur } = useSculpture('grenouille');
  const modele = useMemo(() => (donnees ? grenouilleSculptee(donnees, teinte) : null), [donnees, teinte]);
  useEffect(() => {
    onModele?.(modele);
  }, [modele, onModele]);
  useFrame(() => {
    if (!modele) return;
    const { corps: c, gorge } = modele.os;
    const t = anime ? TEMPS.value : 0;
    const g = anime ? Math.max(0, Math.sin(t * 7)) : 0;
    gorge.scale.set(1, 1 + g * 0.45, 1 + g * 0.12);
    c.scale.set(1, 1 + Math.sin(t * 1.6) * 0.03 * (anime ? 1 : 0), 1 + Math.sin(t * 1.6) * 0.02 * (anime ? 1 : 0));
    // Saut : elle se tasse, déplie d'un coup ses pattes arrière, vole, puis retombe sur ses pattes avant.
    const u = saute ? (anime ? (t % CYCLE_SAUT) / CYCLE_SAUT : 0.5) : 0;
    const tasse = lisse(0.28, 0.36, u) * lisse(0.4, 0.37, u);
    const detente = lisse(0.37, 0.43, u) * lisse(0.68, 0.56, u);
    const vol = u > 0.38 && u < 0.7 ? Math.sin((Math.PI * (u - 0.38)) / 0.32) : 0;
    poserSaut(modele.os, detente, lisse(0.38, 0.45, u) * lisse(0.6, 0.52, u));
    c.position.y = OS_GRENOUILLE.corps[1] - 0.003 * tasse + 0.03 * vol;
    c.rotation.z = 0.5 * lisse(0.36, 0.42, u) * lisse(0.58, 0.46, u) - 0.22 * lisse(0.52, 0.62, u) * lisse(0.74, 0.68, u);
    // Les pattes poussent sur le sol sans le traverser : le corps monte d'autant.
    if (saute) c.position.y += Math.max(0, 0.0009 - pointBas(modele.os));
  });
  if (erreur) return <GrenouilleProcedurale teinte={teinte} {...props} />;
  return <group {...props}>{modele && <primitive object={modele.groupe} />}</group>;
}

// ——— Têtards ——————————————————————————————————————————————————————————————————————————————

/** Têtards qui nagent en rond juste sous la surface. */
export function Tetards({ centre = [0, 0, 0], rayon = 0.4, nombre = 5, echelle = 2.5, graine = 2 }) {
  const { anime } = useAmbiance();
  const geo = useMemo(
    () =>
      corps({
        points: [[0.012, 0, 0], [0.004, 0, 0], [-0.006, 0, 0], [-0.016, 0, 0], [-0.03, 0, 0]],
        rayons: profil([[0, 0.003, 0.003], [0.15, 0.0065, 0.0058], [0.32, 0.006, 0.0055], [0.45, 0.0016, 0.0045], [0.7, 0.0008, 0.0035], [1, 0.0002, 0.0004]]),
        segments: 30,
        radial: 12,
        couleur: degrade([[0, '#2c2a22'], [0.4, '#3a3428'], [1, '#6b6250']]),
      }),
    [],
  );
  const liste = useMemo(() => {
    const r = alea(graine);
    return Array.from({ length: nombre }, () => ({ a: r() * Math.PI * 2, r: rayon * (0.3 + r() * 0.7), v: 0.25 + r() * 0.3, s: r() < 0.5 ? 1 : -1, p: r() * 6 }));
  }, [nombre, rayon, graine]);
  const mats = useMemo(() => liste.map((x) => onduler(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 }), { debut: -0.004, fin: -0.03, amplitude: 0.006, frequence: 140, vitesse: 16, phase: x.p, puissance: 1.2 })), [liste]);
  const refs = useRef([]);
  useFrame(() => {
    const t = anime ? TEMPS.value : 0;
    liste.forEach((x, i) => {
      const o = refs.current[i];
      if (!o) return;
      const a = x.a + x.s * t * x.v;
      o.position.set(centre[0] + Math.cos(a) * x.r, centre[1] - 0.025 - Math.sin(t + x.p) * 0.008, centre[2] + Math.sin(a) * x.r);
      o.rotation.y = -a - (x.s > 0 ? Math.PI / 2 : -Math.PI / 2);
    });
  });
  return (
    <group>
      {liste.map((x, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)} geometry={geo} material={mats[i]} scale={echelle} />
      ))}
    </group>
  );
}

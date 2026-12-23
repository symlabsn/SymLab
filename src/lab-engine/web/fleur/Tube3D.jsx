'use client';
// Pistil géant ouvert en long : les grains de pollen se posent sur le stigmate, germent, et leurs tubes
// descendent dans le style jusqu'aux ovules. De près, le gamète mâle rejoint le gamète femelle.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { GRAINS_MAX, OVULES, TUBE, arrivee } from '@/lab-engine/models/fleur/modele';
import { Suiveur } from '../anatomie/pieces';
import { membrane } from '../reproduction/gametes3d';
import { FondFlou } from '../respiration/decors';
import { peindre } from '../respiration/flux3d';
import { Exterieur, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3, lisse } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';

// ——— Repère : x suit le pistil, du stigmate (à gauche) au fond de l'ovaire (à droite) ———
const X0 = -2.3;
const X1 = -0.7;
const X2 = 2.0;
/** Millimètres parcourus depuis le stigmate → abscisse (l'ovaire est agrandi davantage que le style). */
const xDe = (mm) => (mm <= TUBE.style ? X0 + ((X1 - X0) * mm) / TUBE.style : X1 + ((X2 - X1) * (mm - TUBE.style)) / TUBE.ovaire);
const mmOvule = (i) => TUBE.style + (TUBE.ovaire * (i + 1)) / OVULES;
const R_OVULE = 0.1;
/** Les ovules sont serrés les uns contre les autres : ils sont plus hauts que larges. */
const ETROIT = 0.66;
/** Ovules en deux rangées, en haut et en bas de la loge. */
const placeOvule = (i) => [xDe(mmOvule(i)) - 0.02, (i % 2 ? -1 : 1) * 0.262, -0.07];
const micropyle = (i) => {
  const [x, y, z] = placeOvule(i);
  return [x - R_OVULE * 0.2, y - Math.sign(y) * R_OVULE * 1.0, z + 0.03];
};

export const cadrageTube = (pres) => (aspect) => {
  const etroit = aspect < 0.95;
  if (pres) {
    const [x, y] = placeOvule(0);
    const d = 1.15 * (etroit ? 0.85 / aspect : Math.max(1, 1.1 / aspect));
    const cible = [x + d * (etroit ? 0.06 : 0.02), y - d * (etroit ? 0.1 : 0.06), 0];
    return { position: [cible[0] - d * 0.06, cible[1] + d * 0.05, d], cible };
  }
  const d = 7.9 * (etroit ? 1.2 / aspect : Math.max(1, 1.3 / aspect));
  const cible = [etroit ? 0.42 : -0.38, -d * (etroit ? 0.1 : 0.07), 0];
  return { position: [cible[0] - d * 0.05, cible[1] + d * 0.17, d * 0.98], cible };
};
export const LIMITES_TUBE = { min: 0.35, max: 14 };

/** Après cette heure, tous les tubes sont arrivés. */
const HAUTE = 26;

/**
 * Pistil coupé en long, d'un seul tenant : chaque tranche est un demi-anneau (peau, tranche coupée,
 * paroi intérieure), si bien que le canal du style s'ouvre vraiment dans la loge de l'ovaire.
 */
const DEBUT = X0 - 0.06;
const FIN = X2 + 0.24;
const rayonDehors = (x) => {
  const style = 0.235 + 0.1 * lisse(X0 + 0.3, X0 - 0.05, x);
  const t = (x - (X1 - 0.16)) / (FIN - X1 + 0.16);
  const ovaire = t <= 0 ? 0 : 0.6 * Math.sin(Math.PI * Math.min(1, 0.02 + t * 0.98)) ** 0.36;
  return Math.max(x < X1 + 0.3 ? style : 0, ovaire, 0.02);
};
const rayonDedans = (x) => {
  const canal = x < X1 + 0.25 ? 0.13 : 0;
  const t = (x - (X1 - 0.03)) / (X2 + 0.1 - X1 + 0.03);
  const loge = t <= 0 || t >= 1 ? 0 : 0.475 * Math.sin(Math.PI * t) ** 0.36;
  return Math.min(Math.max(canal, loge, 0.004), rayonDehors(x) - 0.012);
};
function pistilOuvert() {
  const [n, m] = [180, 22];
  const [pos, col, idx] = [[], [], []];
  const c = new THREE.Color();
  const zones = [
    // [rayon, angle, sens des couleurs]
    ...Array.from({ length: m + 1 }, (_, j) => ['peau', Math.PI / 2 + (j / m) * Math.PI]),
    ['chair', 1.5 * Math.PI, 0],
    ['chair', 1.5 * Math.PI, 0.5],
    ['chair', 1.5 * Math.PI, 1],
    ...Array.from({ length: m + 1 }, (_, j) => ['creux', 1.5 * Math.PI - (j / m) * Math.PI]),
    ['chair', Math.PI / 2, 1],
    ['chair', Math.PI / 2, 0.5],
    ['chair', Math.PI / 2, 0],
  ];
  const teintes = { peau: [new THREE.Color('#c04a26'), new THREE.Color('#55852a')], chair: [new THREE.Color('#e8a46a'), new THREE.Color('#a9c866')], creux: [new THREE.Color('#f3dfa4'), new THREE.Color('#dfe9a6')] };
  for (let i = 0; i <= n; i++) {
    const x = DEBUT + ((FIN - DEBUT) * i) / n;
    const [R, r] = [rayonDehors(x), rayonDedans(x)];
    const o = lisse(X1 - 0.24, X1 + 0.06, x);
    for (const [zone, a, k = 0] of zones) {
      const q = zone === 'peau' ? R : zone === 'creux' ? r : R + (r - R) * k;
      const [y, z] = [Math.sin(a) * q, Math.cos(a) * q];
      pos.push(x, y, zone === 'chair' ? 0 : Math.min(0, z));
      const g = fbm3(x * 5, y * 5, z * 5 + 3);
      c.copy(teintes[zone][0]).lerp(teintes[zone][1], o).multiplyScalar(0.8 + 0.4 * g);
      col.push(c.r, c.g, c.b);
    }
  }
  const w = zones.length;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < w - 1; j++) {
      const a = i * w + j;
      idx.push(a, a + w, a + 1, a + 1, a + w, a + w + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function construire() {
  // Stigmate : dôme couvert de papilles collantes.
  const papilles = [];
  const r = alea(5);
  for (let i = 0; i < 190; i++) {
    const a = r() * Math.PI * 2;
    const e = Math.sqrt(r()) * 1.45;
    const d = new THREE.Vector3(-Math.cos(e), Math.sin(e) * Math.cos(a), Math.sin(e) * Math.sin(a));
    const g = new THREE.SphereGeometry(0.03 + r() * 0.012, 10, 8);
    g.scale(1.9, 1, 1);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), d));
    g.translate(X0 - 0.02 + d.x * 0.2, d.y * 0.36, d.z * 0.36);
    papilles.push(g);
  }
  const fils = [];
  for (let i = 0; i < OVULES; i++) {
    const [x, y, z] = placeOvule(i);
    const s = Math.sign(y);
    fils.push(tube([[x + 0.03, s * 0.47, z - 0.03], [x + 0.03, s * 0.4, z - 0.02], [x + 0.01, y + s * 0.07, z]], 0.02, 0.016, 8, 8));
  }
  const brosser = (g, a, b, k) => peindre(g, (x, y, z) => new THREE.Color(a).lerp(new THREE.Color(b), fbm3(x * k, y * k, z * k)));
  return {
    pistil: pistilOuvert(),
    stigmate: brosser(mergeSimple(papilles), '#d9c04e', '#f4e79c', 7),
    fils: brosser(mergeSimple(fils), '#b9cf74', '#dfe8a8', 9),
  };
}

/** Chemins des soixante grains : sur le stigmate, dans le canal du style, puis le long de la loge. */
function chemins() {
  const r = alea(12);
  return Array.from({ length: GRAINS_MAX }, (_, i) => {
    const a = i * 2.39996;
    const e = 0.18 + 1.12 * Math.sqrt((i + 0.5) / GRAINS_MAX);
    const n = [-Math.cos(e), Math.sin(e) * Math.cos(a), Math.abs(Math.sin(e) * Math.sin(a)) * 0.95 + 0.05];
    const grain = [X0 - 0.02 + n[0] * 0.27, n[1] * 0.44, n[2] * 0.4];
    const k = Math.min(i, OVULES - 1);
    const surplus = i >= OVULES;
    const y0 = (r() - 0.5) * 0.2;
    const s = k % 2 ? -1 : 1;
    const z = 0.02 + r() * 0.03;
    const [mx, my, mz] = micropyle(k);
    const pts = [
      [0, grain],
      [1.4, [X0 + 0.0, n[1] * 0.2, 0.05]],
      [4, [xDe(4), y0 * 0.9, z]],
      [10, [xDe(10), y0 + 0.02 * Math.sin(i), z]],
      [17, [xDe(17), y0 * 0.8 - 0.02 * Math.sin(i * 2), z]],
      [23, [xDe(23), y0 * 0.7 + s * 0.02, z]],
    ];
    const fin = mmOvule(k);
    if (surplus) pts.push([fin - 4, [xDe(fin - 4), s * 0.03, 0.03]], [fin, [xDe(fin) - 0.1, -s * (0.02 + (i - OVULES) * 0.003), 0.03]]);
    else {
      const m1 = Math.max(24, fin - 2.4);
      if (m1 > 24.2) pts.push([24.2, [xDe(24.2), s * 0.05, z]]);
      pts.push([m1 + 0.3, [Math.max(xDe(24.4), mx - 0.32), s * (0.05 + (i % 7) * 0.012), 0.02 - (i % 3) * 0.02]], [fin, [mx, my, mz]]);
    }
    return { grain, pts, fin };
  });
}
/** Point du chemin à une longueur donnée (mm), interpolation douce entre les repères. */
function surChemin(c, mm, v = new THREE.Vector3()) {
  const { pts, courbe, bornes } = c;
  if (!courbe) {
    c.courbe = new THREE.CatmullRomCurve3(pts.map(([, p]) => new THREE.Vector3(...p)), false, 'centripetal');
    c.bornes = pts.map(([m]) => m);
    return surChemin(c, mm, v);
  }
  const m = Math.min(Math.max(mm, 0), bornes[bornes.length - 1]);
  let i = 0;
  while (i < bornes.length - 2 && m > bornes[i + 1]) i++;
  return courbe.getPoint((i + (m - bornes[i]) / (bornes[i + 1] - bornes[i])) / (bornes.length - 1), v);
}
function geoTubes(ch) {
  const gs = [];
  const mms = [];
  const ns = [];
  ch.forEach((c, i) => {
    const n = 64;
    const pts = Array.from({ length: n + 1 }, (_, k) => surChemin(c, (k / n) * c.fin).toArray());
    const g = tube(pts, 0.0085, 0.0085, 7, n);
    // tube() répartit ses anneaux le long de la courbe : on retrouve la longueur par le point le plus proche.
    const p = g.attributes.position;
    const uv = g.attributes.uv;
    for (let k = 0; k < p.count; k++) {
      const u = uv ? (uv.getX(k) > 1 ? 1 : uv.getX(k)) : 0;
      let d = Infinity;
      let b = 0;
      const q0 = Math.max(0, Math.floor(u * n) - 12);
      for (let q = q0; q <= Math.min(n, q0 + 24); q++) {
        const e = (pts[q][0] - p.getX(k)) ** 2 + (pts[q][1] - p.getY(k)) ** 2 + (pts[q][2] - p.getZ(k)) ** 2;
        if (e < d) {
          d = e;
          b = q;
        }
      }
      mms.push((b / n) * c.fin);
      ns.push(i);
    }
    gs.push(g);
  });
  const g = mergeSimple(gs);
  g.setAttribute('aMm', new THREE.Float32BufferAttribute(mms, 1));
  g.setAttribute('aN', new THREE.Float32BufferAttribute(ns, 1));
  return g;
}

/** Repères des légendes. */
const LIEUX = {
  grain: [X0 - 0.27, 0.16, 0.32],
  stigmate: [X0 + 0.02, -0.34, 0.05],
  style: [-1.45, -0.19, 0],
  ovaire: [1.6, 0.53, 0],
  ovule: placeOvule(23),
  femelle: [placeOvule(0)[0] + 0.012, placeOvule(0)[1], 0.05],
  enveloppe: [placeOvule(0)[0] + 0.05, placeOvule(0)[1] + 0.075, 0.0],
};

export default function Tube3D({ f, choisi, calque, pres }) {
  const { anime } = useAmbiance();
  const { invalidate, size } = useThree();
  const g = useMemo(() => construire(), []);
  const ch = useMemo(() => chemins(), []);
  const tubes = useMemo(() => geoTubes(ch), [ch]);
  const u = useMemo(() => ({ uMm: { value: 0 }, uN: { value: 0 } }), []);
  const m = useMemo(() => {
    const chair = (o = {}) => new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.42, clearcoat: 0.5, ...o });
    const t = new THREE.MeshPhysicalMaterial({ color: '#8fd0f0', emissive: '#2f86c0', emissiveIntensity: 0.5, roughness: 0.25, clearcoat: 0.8 });
    t.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = `attribute float aMm;\nattribute float aN;\nvarying float vMm;\nvarying float vN;\n${s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvMm = aMm; vN = aN;')}`;
      s.fragmentShader = `uniform float uMm;\nuniform float uN;\nvarying float vMm;\nvarying float vN;\n${s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vMm > uMm || vN > uN - 0.5) discard;')}`;
    };
    t.customProgramCacheKey = () => 'tubes-polliniques';
    return {
      chair: chair(),
      creux: chair({ roughness: 0.55, clearcoat: 0.25, emissive: '#f4efb8', emissiveIntensity: 0.05 }),
      collant: chair({ roughness: 0.14, clearcoat: 1 }),
      tube: t,
      grain: new THREE.MeshStandardMaterial({ roughness: 0.65 }),
      male: new THREE.MeshPhysicalMaterial({ color: '#2b6fe0', emissive: '#2b6fe0', emissiveIntensity: 0.6, roughness: 0.3 }),
      ovule: membrane('#fbf6d2', { force: 0.8, fond: 0.34 }),
      gamete: new THREE.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.7, emissive: '#ffffff', emissiveIntensity: 0.04 }),
    };
  }, [u]);
  useEffect(() => () => [...Object.values(g), tubes, ...Object.values(m)].forEach((x) => x.dispose()), [g, tubes, m]);
  // Grain : sphère à trois sillons et fines aspérités.
  const geoGrain = useMemo(() => {
    const s = new THREE.SphereGeometry(0.043, 24, 18);
    const p = s.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const k = 1 - 0.14 * Math.max(0, Math.cos(a * 3)) ** 10 * (1 - (p.getY(i) / 0.043) ** 2) + 0.03 * Math.sin(a * 23) * Math.sin(p.getY(i) * 420);
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * 1.06, p.getZ(i) * k);
    }
    s.computeVertexNormals();
    return s;
  }, []);
  const refs = useRef({});
  const heure = useRef(f.heures);
  const outil = useMemo(() => ({ o: new THREE.Object3D(), v: new THREE.Vector3(), c: new THREE.Color(), a: new THREE.Color('#c0479a'), b: new THREE.Color('#ffb42e') }), []);
  const dernier = useRef('');
  useFrame((_, dt) => {
    heure.current = anime ? heure.current + (f.heures - heure.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 2.6)) : f.heures;
    if (Math.abs(heure.current - f.heures) < 0.004) heure.current = f.heures;
    const h = heure.current;
    const cle = `${h}|${f.grains}|${f.etranger}`;
    const { grains, males, ovules, gametes } = refs.current;
    if (!grains || (cle === dernier.current && !anime)) return;
    const change = cle !== dernier.current;
    dernier.current = cle;
    const mm = f.etranger ? -1 : Math.max(0, h - TUBE.germination) * TUBE.vitesse;
    u.uMm.value = mm;
    u.uN.value = f.etranger ? 0 : f.grains;
    const { o, v, c, a, b } = outil;
    const t = anime ? TEMPS.value : 0;
    for (let i = 0; i < GRAINS_MAX; i++) {
      const vu = i < f.grains;
      o.position.set(...ch[i].grain);
      o.rotation.set(i, i * 2, 0);
      o.scale.setScalar(vu ? 1 : 0);
      o.updateMatrix();
      grains.setMatrixAt(i, o.matrix);
      // Le gamète mâle voyage au bout du tube, puis rejoint le gamète femelle.
      const fini = i < OVULES ? lisse(0, 0.35, h - arrivee(i)) : 0;
      surChemin(ch[i], mm, v);
      if (fini > 0) {
        const [x, y, z] = placeOvule(i);
        v.lerp(outil.o.position.set(x, y, z), fini);
      }
      o.position.copy(v);
      o.scale.setScalar(vu && mm > 0.4 && fini < 1 && !(i >= OVULES && h > HAUTE) ? 1 : 0);
      o.updateMatrix();
      males.setMatrixAt(i, o.matrix);
    }
    for (let i = 0; i < OVULES; i++) {
      const k = !f.etranger && i < f.grains ? lisse(0.2, 0.7, h - arrivee(i)) : 0;
      o.position.set(...placeOvule(i));
      o.rotation.set(0, 0, 0);
      const bat = k > 0 && k < 1 ? 1 + 0.12 * Math.sin(k * Math.PI) : 1;
      o.scale.set(ETROIT * bat, (1 + 0.1 * k) * bat, (0.9 + 0.1 * k) * bat);
      o.updateMatrix();
      ovules.setMatrixAt(i, o.matrix);
      o.scale.setScalar((0.95 + 0.4 * k) * (1 + 0.03 * Math.sin(t * 1.6 + i)));
      o.updateMatrix();
      gametes.setMatrixAt(i, o.matrix);
      gametes.setColorAt(i, c.copy(a).lerp(b, k));
    }
    for (const x of [grains, males, ovules, gametes]) x.instanceMatrix.needsUpdate = true;
    gametes.instanceColor.needsUpdate = true;
    if (change) invalidate();
  });
  const teinte = f.etranger ? '#fff3bd' : '#f0b51e';
  useEffect(() => {
    m.grain.color.set(teinte);
  }, [m, teinte]);
  const ids = useMemo(() => {
    const l = pres ? ['femelle', 'enveloppe', ...(f.grains && !f.etranger && f.heures >= 13 ? ['male'] : [])] : ['stigmate', ...(f.grains ? ['grain'] : []), 'style', ...(f.grains && !f.etranger && f.heures >= 5 ? ['tube'] : []), 'ovaire', 'ovule'];
    if (size.width >= 600 || l.length <= 4) return l;
    const rang = (id) => (id === choisi ? 0 : f.vus.includes(id) ? 2 : 1);
    return [...l].sort((a, b) => rang(a) - rang(b)).slice(0, 4);
  }, [pres, f.grains, f.etranger, f.heures, f.vus, choisi, size.width]);
  const ancre = useCallback(
    (id, _oeil, sortie) => {
      const mm = Math.max(0, heure.current - TUBE.germination) * TUBE.vitesse;
      if (id === 'tube') surChemin(ch[Math.min(6, Math.max(0, f.grains - 1))], Math.min(mm, ch[Math.min(6, Math.max(0, f.grains - 1))].fin) * 0.7, sortie);
      else if (id === 'male') surChemin(ch[0], mm, sortie);
      else sortie.set(...LIEUX[id]);
      return true;
    },
    [ch, f.grains],
  );
  const inst = (nom) => (x) => {
    if (x) refs.current[nom] = x;
  };
  return (
    <>
      <Exterieur soleil={[-0.35, 0.7, 0.8]} etendueOmbres={3.6} cible={[0, 0, 0]} intensite={3.1} solVisible={false} horizon={false} />
      <FondFlou nom="corolle" />
      <pointLight position={[0.4, 1.4, 3]} intensity={7} distance={9} decay={1.6} color="#fff2dc" />
      <mesh geometry={g.pistil} material={m.chair} receiveShadow castShadow />
      <mesh geometry={g.stigmate} material={m.collant} castShadow receiveShadow />
      <mesh geometry={g.fils} material={m.creux} />
      <mesh geometry={tubes} material={m.tube} />
      <instancedMesh ref={inst('grains')} args={[geoGrain, m.grain, GRAINS_MAX]} castShadow frustumCulled={false} />
      <instancedMesh ref={inst('males')} args={[undefined, m.male, GRAINS_MAX]} frustumCulled={false}>
        <sphereGeometry args={[0.017, 14, 10]} />
      </instancedMesh>
      <instancedMesh ref={inst('gametes')} args={[undefined, m.gamete, OVULES]} frustumCulled={false}>
        <sphereGeometry args={[0.036, 20, 14]} />
      </instancedMesh>
      <instancedMesh ref={inst('ovules')} args={[undefined, m.ovule, OVULES]} renderOrder={4} frustumCulled={false}>
        <sphereGeometry args={[R_OVULE, 28, 20]} />
      </instancedMesh>
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}

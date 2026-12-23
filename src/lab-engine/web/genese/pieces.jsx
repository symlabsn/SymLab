'use client';
// Pièces de l'atelier « genèse d'un sol » : bloc dont le sol s'épaissit, plantes qui s'installent, pluie,
// eau qui ruisselle et emporte la terre.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { PROFONDEUR, former } from '@/lab-engine/models/genese/modele';
import { useLiberer } from '../fougere/pieces';
import { TEMPS, avecVent, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { bosseler, feuille, herbes } from '../svt3d/geometrie';
import { CM, Monolithe, geoDessus, geoRacines } from '../sols/monolithe';

const hexa = (h) => new THREE.Color(h);
const nuance = (a, b, t) => `#${hexa(a).lerp(hexa(b), Math.max(0, Math.min(1, t))).getHexString()}`;
export const PIERRE = '#a59a90';
/** Couches du modèle, avec leur aspect. */
export function aspects(s) {
  const vue = {
    litiere: { couleur: '#5e4122', cailloux: 0 },
    humifere: { couleur: nuance('#94754e', '#2c1e12', s.humus / 5.2), film: 0.05 },
    mineral: { couleur: '#b08d60', cailloux: 0.16 },
    accumulation: { couleur: nuance('#b98a54', '#8f4a2a', s.accumulation), argile: 0.35 * s.accumulation, cailloux: 0.05 },
    alteree: { couleur: '#a2835d', roche: 0.55, cailloux: 0.25 },
    mere: { couleur: '#8d857c', roche: 1 },
  };
  return s.couches.map((c) => ({ ...c, ...vue[c.id] }));
}
export const reliefPente = (pente) => (x, z) => (-x * pente) / 100 + 0.05 * fbm2(x * 0.9, z * 0.9 + 2);

/** Mousses et petites touffes, buisson : la vie s'installe quand il y a assez de terre. */
function geoBuisson(graine) {
  const r = alea(graine);
  const bois = [];
  const f = [];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4 + r();
    const h = 0.75 + r() * 0.5;
    const e = 0.35 + r() * 0.35;
    const pts = [[0, -0.05, 0], [Math.cos(a) * e * 0.4, h * 0.5, Math.sin(a) * e * 0.4], [Math.cos(a) * e, h, Math.sin(a) * e]];
    bois.push(tube(pts, 0.03, 0.01, 6, 14));
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    for (let k = 0; k < 15; k++) {
      const p = c.getPointAt(0.3 + 0.7 * r());
      f.push(
        feuille({ longueur: 0.2 + r() * 0.1, largeur: 0.11, courbure: 0.3, pli: 0.3, segL: 5, segW: 2 })
          .rotateX(-0.6 + r() * 0.9)
          .rotateY(r() * 6.28)
          .translate(p.x, p.y, p.z),
      );
    }
  }
  const g = mergeSimple(f);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    c.set('#48752a').lerp(hexa('#9cbc55'), 0.5 + 0.5 * fbm2(p.getX(i) * 5, p.getZ(i) * 5 + p.getY(i) * 3));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return { bois: mergeSimple(bois), f: g };
}
export function Plantes({ vif, relief, l, p, graine = 1 }) {
  const { qualite } = useAmbiance();
  const nb = qualite === 'haute' ? 2600 : 1300;
  const g = useMemo(() => {
    const r = alea(graine + 40);
    const touffes = Array.from({ length: 60 }, () => [(r() - 0.5) * (l - 0.3), (r() - 0.5) * (p - 0.3)]);
    const zone = (q) => {
      const [x, z] = touffes[Math.floor(q() * touffes.length)];
      const [a, k] = [q() * 6.28, Math.sqrt(q()) * 0.24];
      return [Math.max(-l / 2, Math.min(l / 2, x + Math.cos(a) * k)), Math.max(-p / 2, Math.min(p / 2, z + Math.sin(a) * k))];
    };
    const o = new THREE.Object3D();
    const mousses = Array.from({ length: 46 }, () => {
      const [x, z] = [(r() - 0.5) * (l - 0.4), (r() - 0.5) * (p - 0.4)];
      o.position.set(x, relief(x, z) - 0.01, z);
      o.rotation.y = r() * 6;
      const s = 0.12 + r() * 0.2;
      o.scale.set(s, s * 0.28, s);
      o.updateMatrix();
      return o.matrix.clone();
    });
    const buissons = [[-l * 0.3, p * 0.28], [l * 0.06, -p * 0.12], [l * 0.33, p * 0.22], [-l * 0.1, p * 0.36], [l * 0.2, -p * 0.34]].map(([x, z], i) => ({ x, z, y: relief(x, z), a: i * 1.3, e: 0.95 + 0.25 * (i % 3) }));
    return { herbe: herbes({ nombre: nb, zone, hauteur: [0.25, 0.75], largeur: 0.035, teintes: ['#6f9a34', '#8fae48', '#a9b85a', '#5c8a2c'], graine, sol: relief }), mousse: bosseler(new THREE.SphereGeometry(1, 18, 12), 0.25, 3, 2), mousses, buissons, b: geoBuisson(graine + 3), racines: geoRacines(buissons.filter((b) => b.z > p * 0.2).map((b) => [b.x, 60, 11, 0.028]), p / 2, graine + 7, l / 2 - 0.1) };
  }, [l, p, relief, nb, graine]);
  useEffect(() => () => [g.herbe, g.mousse, g.b.bois, g.b.f, g.racines].forEach((x) => x.dispose()), [g]);
  const m = useMemo(
    () => ({
      herbe: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), 0.06, 'herbe-genese'),
      f: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.65 }),
      bois: new THREE.MeshStandardMaterial({ color: '#7a6045', roughness: 0.85 }),
      mousse: new THREE.MeshStandardMaterial({ color: '#7f9f3c', roughness: 0.95 }),
      racine: new THREE.MeshStandardMaterial({ color: '#d8bd8c', roughness: 0.8 }),
    }),
    [],
  );
  useLiberer(m);
  const h = useRef();
  const ms = useRef();
  const bs = useRef([]);
  const ra = useRef();
  useFrame(() => {
    const { S, v } = vif.current;
    if (!h.current) return;
    const herbe = v * lisse(3, 24, S);
    h.current.visible = herbe > 0.01;
    h.current.geometry.setDrawRange(0, Math.floor((g.herbe.index.count * herbe) / 24) * 24);
    h.current.scale.y = 0.4 + 0.6 * lisse(4, 40, S);
    const mou = lisse(0.15, 2.5, S) * (1 - 0.85 * lisse(8, 28, S)) * Math.min(1, v * 1.6);
    ms.current.visible = mou > 0.01;
    ms.current.count = Math.ceil(46 * mou);
    bs.current.forEach((b, i) => {
      if (!b) return;
      const s = lisse(9 + i * 4, 40 + i * 5, S) * lisse(0.12 * i, 0.12 * i + 0.4, v) * g.buissons[i].e;
      b.visible = s > 0.02;
      b.scale.setScalar(Math.max(0.001, s));
    });
    const r = lisse(9, 40, S) * lisse(0, 0.4, v);
    ra.current.visible = r > 0.05;
    ra.current.scale.y = Math.max(0.01, Math.min(1.15, (S / 60) * 1.05) * r);
  });
  return (
    <group>
      <mesh ref={h} geometry={g.herbe} material={m.herbe} receiveShadow castShadow />
      <instancedMesh
        key={g.mousses.length + graine}
        ref={(x) => {
          ms.current = x;
          if (!x || x.userData.g === g) return;
          g.mousses.forEach((q, i) => x.setMatrixAt(i, q));
          x.instanceMatrix.needsUpdate = true;
          x.userData.g = g;
        }}
        args={[g.mousse, m.mousse, g.mousses.length]}
        frustumCulled={false}
        receiveShadow
      />
      {g.buissons.map((b, i) => (
        <group key={i} ref={(x) => void (bs.current[i] = x)} position={[b.x, b.y, b.z]} rotation={[0, b.a, 0]}>
          <mesh geometry={g.b.bois} material={m.bois} castShadow />
          <mesh geometry={g.b.f} material={m.f} castShadow receiveShadow />
        </group>
      ))}
      <mesh ref={ra} geometry={g.racines} material={m.racine} castShadow />
    </group>
  );
}

/** Averse : `force` de 0 à 1, sur un rectangle l × p, de `haut` jusqu'au sol. */
export function Pluie({ force, l, p, haut = 4.2, relief = () => 0, actif = true }) {
  const { anime } = useAmbiance();
  const N = 220;
  const ref = useRef();
  const g = useMemo(() => {
    const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3));
    return b;
  }, []);
  useEffect(() => () => g.dispose(), [g]);
  const gouttes = useMemo(() => {
    const r = alea(31);
    return Array.from({ length: N }, () => [(r() - 0.5) * l, (r() - 0.5) * p, r(), 0.8 + r() * 0.5]);
  }, [l, p]);
  useFrame(() => {
    if (!ref.current) return;
    const n = actif ? Math.round(N * Math.min(1, force)) : 0;
    ref.current.visible = n > 0;
    if (!n) return;
    const q = g.attributes.position;
    const t = anime ? TEMPS.value : 0.3;
    for (let i = 0; i < n; i++) {
      const [x, z, d, v] = gouttes[i];
      const bas = relief(x, z);
      const y = bas + (1 - ((d + t * v * 1.25) % 1)) * (haut - bas);
      q.setXYZ(i * 2, x, y, z);
      q.setXYZ(i * 2 + 1, x + 0.01, Math.min(haut, y + 0.2), z);
    }
    q.needsUpdate = true;
    g.setDrawRange(0, n * 2);
  });
  return (
    <lineSegments ref={ref} geometry={g} frustumCulled={false}>
      <lineBasicMaterial color="#d7ecfb" transparent opacity={0.6} depthWrite={false} />
    </lineSegments>
  );
}

/** Eau et grains de terre qui descendent la pente (vers +x) : `force` de 0 à 1, relue à chaque image. */
export function Ruissellement({ force, relief, l, p, baisse = () => 0, couleur = '#8a5a30' }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const N = 260;
  const ref = useRef();
  const g = useMemo(() => new THREE.IcosahedronGeometry(0.045, 1), []);
  useEffect(() => () => g.dispose(), [g]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const grains = useMemo(() => {
    const r = alea(77);
    return Array.from({ length: N }, () => [r(), (r() - 0.5) * (p - 0.15), 0.5 + r(), r() * 6]);
  }, [p]);
  useFrame(() => {
    const x = ref.current;
    if (!x) return;
    const n = Math.round(N * Math.max(0, Math.min(1, force())));
    x.count = n;
    x.visible = n > 0;
    if (!n) return;
    const t = anime ? TEMPS.value : 0.5;
    for (let i = 0; i < n; i++) {
      const [d, z, v, a] = grains[i];
      const u = (d + t * 0.16 * v) % 1.08;
      const X = -l / 2 + Math.min(1, u) * l;
      const Z = z + 0.12 * Math.sin(X * 2.3 + a);
      o.position.set(X, relief(X, Z) - baisse() + 0.03 - (u > 1 ? (u - 1) * 22 : 0), Z);
      o.rotation.set(t * 3 * v + a, a, 0);
      o.scale.setScalar(0.5 + 0.8 * v);
      o.updateMatrix();
      x.setMatrixAt(i, o.matrix);
    }
    x.instanceMatrix.needsUpdate = true;
    if (anime) invalidate();
  });
  return (
    <instancedMesh ref={ref} args={[g, undefined, N]} frustumCulled={false} castShadow>
      <meshStandardMaterial color={couleur} roughness={0.9} />
    </instancedMesh>
  );
}

/**
 * Bloc de roche dont le sol se forme. `milieu` et `annees` : consignes, rejointes en douceur (en passant par
 * tous les états intermédiaires). `choisi` : id de la couche mise en valeur.
 */
export function BlocGenese({ milieu, annees, l = 6, p = 3.6, graine = 4, choisi = null, onCouche, vif: vifExterne, pluie = false, haut }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const relief = useMemo(() => reliefPente(milieu.pente), [milieu.pente]);
  const dessus = useMemo(() => geoDessus({ l, p, relief }), [l, p, relief]);
  useEffect(() => () => dessus.dispose(), [dessus]);
  const interne = useRef({ S: 0, v: 0 });
  const vif = vifExterne ?? interne;
  const etat = useRef(null);
  const animer = useCallback(
    (mat, dt) => {
      const e = etat.current;
      const k = !e || !anime ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3.2);
      const suivant = e ? { a: e.a + (annees - e.a) * k, pl: e.pl + (milieu.pluie - e.pl) * k, v: e.v + (milieu.vegetation - e.v) * k, pe: e.pe + (milieu.pente - e.pe) * k, choisi, mat } : { a: annees, pl: milieu.pluie, v: milieu.vegetation, pe: milieu.pente, choisi, mat };
      const fini = Math.abs(suivant.a - annees) < 2 && Math.abs(suivant.pl - milieu.pluie) < 1 && Math.abs(suivant.v - milieu.vegetation) < 0.2 && Math.abs(suivant.pe - milieu.pente) < 0.05;
      if (fini) Object.assign(suivant, { a: annees, pl: milieu.pluie, v: milieu.vegetation, pe: milieu.pente });
      if (e && e.a === suivant.a && e.pl === suivant.pl && e.v === suivant.v && e.pe === suivant.pe && e.choisi === choisi && e.mat === mat) return false;
      etat.current = suivant;
      const s = former({ pluie: suivant.pl, vegetation: suivant.v, pente: suivant.pe }, suivant.a);
      Object.assign(vif.current, { S: s.epaisseur, v: suivant.v / 100, sol: s });
      const c = aspects(s);
      mat.peindre(c, 'naturel', 6);
      const q = choisi && c.find((x) => x.id === choisi);
      mat.u.uChoisi.value.set(...(q ? [q.de || -9, q.a] : [0, 0]));
      return !fini;
    },
    [annees, milieu, choisi, anime, vif],
  );
  useEffect(() => invalidate(), [animer, invalidate]);
  const clic = useCallback((cm) => onCouche?.((vif.current.sol?.couches ?? []).find((c) => cm < c.a)?.id ?? 'mere'), [onCouche, vif]);
  return (
    <group>
      <Monolithe l={l} p={p} prof={PROFONDEUR} relief={relief} pierre={PIERRE} graine={graine} amplitude={18} dessus={dessus} onProfondeur={onCouche && clic} animer={animer} />
      <Plantes vif={vif} relief={relief} l={l} p={p} graine={graine} />
      {pluie && <Pluie force={milieu.pluie / 1600} l={l} p={p} relief={relief} haut={haut ?? 3.6} />}
      <Ruissellement force={() => (vif.current.S > 0.5 || annees > 0 ? Math.min(1, Math.max(0, (milieu.pente - 1.5) / 14) * (1 - 0.94 * (milieu.vegetation / 100)) * (milieu.pluie / 700)) : 0)} relief={relief} l={l} p={p} />
    </group>
  );
}
export { CM };

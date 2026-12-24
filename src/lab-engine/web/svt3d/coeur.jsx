'use client';
// Cœur ouvert qui bat : sculpture (sculpture/anatomie/coeur-coupe.js) déformée au rythme du battement,
// quatre valvules mobiles, sang qui avance par à-coups. Unité du groupe : le centimètre.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { contractionO, contractionV, ouvertureAV, ouvertureArt } from '@/lab-engine/models/circulation/modele';
import { useAnime } from '../figures/Objets3D';
import { alea, lisse } from './bruit';
import { matHematie } from './cellules-sang';
import { globule } from './loupe';
import { useSculpture } from './sculpture/charger';
import { TRAJETS } from './sculpture/anatomie/coeur-trajets';

export const ROUGE = '#d62a24';
export const BLEU = '#4a5fae';
/** Emplacement (cm) des parties à toucher : [centre, rayon]. */
export const ZONES_COEUR = {
  od: [[-3.3, 3.8, 0], 1.5], vd: [[-1.4, -0.7, 0], 1.45], og: [[3.3, 3.95, 0], 1.35], vg: [[2.4, -0.7, 0], 1.3],
  cloison: [[0.75, -1.6, 0.1], 0.65], aorte: [[2.2, 8.6, -0.7], 1.5], ap: [[1.6, 6.4, 1.2], 1.0], vc: [[-3.85, 7.8, 0], 1.0], vp: [[5.9, 3.9, 0], 1.0],
};
const { smoothstep } = THREE.MathUtils;
/** Géométrie du cœur en cm, avec les déplacements de contraction des ventricules et des oreillettes. */
function preparer(geo) {
  const g = geo.clone();
  g.scale(100, 100, 100);
  const p = g.attributes.position;
  const dv = new Float32Array(p.count * 3);
  const dO = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    // ventricules : vers l'axe de leur cavité, d'autant plus qu'on est près d'elle ; la pointe remonte
    const w = (1 - smoothstep(y, 0.6, 2.4)) * smoothstep(z, -2.7, -1.4 + (x > 4.1 ? 9 : 0)) * (x < -4.15 ? 0 : 1);
    if (w > 0) {
      const u = Math.min(1, Math.max(0, (0.4 - y) / 3.5));
      const axes = [[-2.0 + 2.55 * u, 1.55 - u], [2.15 + 0.6 * u, 1.35 - 0.8 * u]];
      const [cx, R] = Math.hypot(x - axes[0][0], z) / axes[0][1] < Math.hypot(x - axes[1][0], z) / axes[1][1] ? axes[0] : axes[1];
      const d = Math.hypot(x - cx, z);
      const k = 0.42 * Math.exp(-Math.max(0, d - R * 0.9) / 0.55) + 0.06;
      dv.set([-(x - cx) * k * w, (0.05 - y) * 0.09 * w, -z * k * w], i * 3);
    }
    for (const [c, r] of [[[-3.3, 3.75], 1.6], [[3.25, 3.9], 1.4]]) {
      const d = Math.hypot(x - c[0], y - c[1], z);
      const v = Math.exp(-Math.max(0, d - r) / 0.35) * smoothstep(y, 2.2, 3) * 0.24;
      dO[i * 3] -= (x - c[0]) * v;
      dO[i * 3 + 1] -= (y - c[1]) * v;
      dO[i * 3 + 2] -= z * v;
    }
  }
  g.setAttribute('dV', new THREE.BufferAttribute(dv, 3));
  g.setAttribute('dO', new THREE.BufferAttribute(dO, 3));
  g.computeBoundingSphere();
  return g;
}
let pret = null;
function materiau() {
  const u = { uV: { value: 0 }, uO: { value: 0 } };
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.35 });
  const greffe = (s) => { Object.assign(s.uniforms, u); s.vertexShader = `attribute vec3 dV;attribute vec3 dO;uniform float uV;uniform float uO;\n${s.vertexShader}`.replace('#include <begin_vertex>', 'vec3 transformed = position + dV * uV + dO * uO;'); };
  m.onBeforeCompile = greffe;
  m.customProgramCacheKey = () => 'coeur-battant';
  const ombre = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  ombre.onBeforeCompile = greffe;
  ombre.customProgramCacheKey = () => 'coeur-battant-ombre';
  return { m, u, ombre };
}
/** Une valvule coupée en deux : petites voiles accrochées à l'anneau ; `sens` : direction de sortie du sang. */
const VALVES = [
  { id: 'tricuspide', c: [-2.5, 1.95], sens: [0.18, -1], r: 1.0, l: 1.35, av: true, cordes: [[-2.6, -0.1, -0.6], [-0.9, -1.0, -0.5]] },
  { id: 'mitrale', c: [2.72, 2.1], sens: [-0.05, -1], r: 0.9, l: 1.25, av: true, cordes: [[1.75, -1.0, -0.45], [2.95, -1.2, -0.5]] },
  { id: 'art-pulmonaire', c: [-0.97, 1.85], sens: [0.22, 1], r: 0.56, l: 0.75, av: false },
  { id: 'art-aorte', c: [1.04, 1.95], sens: [-0.24, 1], r: 0.59, l: 0.78, av: false },
];
const [NA, NL] = [9, 7];
function Valvule({ v, etat, fuite }) {
  const ref = useRef();
  const fils = useRef();
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f6e3c4', roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide, transparent: true, opacity: 0.94 }), []);
  const [geo, corde] = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(2 * NA * NL * 3), 3));
    const idx = [];
    for (let s = 0; s < 2; s++) for (let a = 0; a < NA - 1; a++) for (let l = 0; l < NL - 1; l++) { const i = s * NA * NL + a * NL + l; idx.push(i, i + 1, i + NL, i + 1, i + NL + 1, i + NL); }
    g.setIndex(idx);
    const c = new THREE.BufferGeometry();
    c.setAttribute('position', new THREE.BufferAttribute(new Float32Array(2 * 3 * 2 * 3), 3));
    return [g, c];
  }, []);
  const rot = Math.atan2(v.sens[1], v.sens[0]) - Math.PI / 2;
  useAnime(() => {
    const o = v.av ? etat.current.av : etat.current.art;
    const ferme = fuite ? Math.min(1 - o, 0.42) : 1 - o;
    const p = geo.attributes.position;
    for (let s = 0; s < 2; s++)
      for (let a = 0; a < NA; a++) {
        const t = (a / (NA - 1)) * (Math.PI / 2) * 0.98;
        const e = s ? 1 : -1;
        const [hx, hz] = [Math.cos(t), -Math.sin(t)];
        for (let l = 0; l < NL; l++) {
          const u = l / (NL - 1);
          // ouverte : la voile longe la paroi ; fermée : elle rejoint le centre en se bombant
          const ro = v.r * (1 - 0.16 * u);
          const rf = v.r * (1 - u * 0.985);
          const q = ro + (rf - ro) * ferme;
          const h = v.l * u * (1 - ferme) + ferme * v.l * (0.55 * u - 0.28 * Math.sin(Math.PI * u)) * (v.av ? 0.55 : 0.8);
          p.setXYZ(s * NA * NL + a * NL + l, e * hx * q, h, hz * q);
        }
      }
    p.needsUpdate = true;
    geo.computeVertexNormals();
    if (v.cordes) {
      const c = corde.attributes.position;
      const w = new THREE.Vector3();
      v.cordes.forEach((b, s) => [1, 4, 7].forEach((a, k) => {
        w.fromBufferAttribute(p, s * NA * NL + a * NL + NL - 1).applyMatrix4(ref.current.matrix);
        c.setXYZ((s * 3 + k) * 2, w.x, w.y, w.z);
        c.setXYZ((s * 3 + k) * 2 + 1, ...b);
      }));
      c.needsUpdate = true;
    }
  });
  return (
    <>
      <mesh ref={ref} geometry={geo} material={mat} position={[...v.c, -0.02]} rotation={[0, 0, rot]} frustumCulled={false} />
      {v.cordes && <lineSegments ref={fils} geometry={corde} frustumCulled={false}><lineBasicMaterial color="#fbeedd" /></lineSegments>}
    </>
  );
}
const courbe = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
const VD = [-1.7, -0.6, -0.35];
const VG = [2.35, -0.7, -0.35];
const T = TRAJETS;
/** Étapes du sang : veine puis oreillette, ventricule, artère, sortie ; rayon du passage. */
const PASSAGES = {
  droite: [
    { c: [courbe([...T.caveSup.map((p) => p), [-3.3, 3.7, -0.3]]), courbe([...T.caveInf, [-3.2, 3.8, -0.3]])], r: [0.5, 1.1] },
    { c: [courbe([[-3.25, 3.75, -0.3], [-2.55, 1.95, -0.3], VD])], r: [1.1, 0.75] },
    { c: [courbe([VD, [-1.45, 0.6, -0.25], [-0.95, 1.9, -0.2], [-0.75, 3.4, -0.2]])], r: [0.75, 0.42] },
    { c: [courbe([[-0.75, 3.4, -0.2], ...T.pulmonaire.slice(3), ...T.pulmonaireG.slice(1)]), courbe([[-0.75, 3.4, -0.2], ...T.pulmonaire.slice(3), ...T.pulmonaireD.slice(1)])], r: [0.42, 0.3] },
  ],
  gauche: [
    { c: [courbe([...T.veineH, [3.3, 3.95, -0.3]]), courbe([...T.veineB, [3.2, 3.8, -0.3]])], r: [0.28, 1.0] },
    { c: [courbe([[3.25, 3.9, -0.3], [2.75, 2.1, -0.3], VG])], r: [1.0, 0.65] },
    { c: [courbe([VG, [1.75, 0.6, -0.25], [1.05, 1.9, -0.2], [0.75, 3.4, -0.2]])], r: [0.65, 0.42] },
    { c: [courbe([[0.75, 3.4, -0.2], ...T.aorte.slice(3, 8)])], r: [0.42, 0.34] },
  ],
};
const etape = (q, p) => (q === 0 ? p : q === 1 ? lisse(0.4, 0.98, p) : q === 2 ? lisse(0.04, 0.38, p) : p);
function SangCoeur({ cote, etat, nombre = 150, couleur }) {
  const ref = useRef();
  const l = useMemo(() => { const g = alea(cote === 'droite' ? 3 : 8); return Array.from({ length: nombre }, (_, i) => ({ k: i % 4, d: g() * 0.05, a: g() * 6.283, r: Math.sqrt(g()), v: (g() - 0.5) * 0.86, s: 0.85 + g() * 0.3, q: g() * 6 })); }, [cote, nombre]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  useAnime(() => {
    const { temps, v: cv } = etat.current;
    l.forEach((b, i) => {
      const n = temps + 4 - b.d;
      const p = n - Math.floor(n);
      const e = (((Math.floor(n) + b.k) % 4) + 4) % 4;
      // avancée continue le long des quatre passages, le sang d'un même battement s'étale autour de son milieu
      const w = (e + etape(e, p) + b.v + 4) % 4;
      const q = Math.floor(w);
      const u = Math.min(0.999, Math.max(0.001, w - q));
      const s = PASSAGES[cote][q];
      s.c[i % s.c.length].getPoint(u, v);
      const R = (s.r[0] + (s.r[1] - s.r[0]) * u) * b.r * 0.86 * (1 - ((q === 2 && u < 0.5) || (q === 1 && u > 0.7) ? cv * 0.4 : 0));
      const bout = q === 0 ? Math.min(1, u * 9) : q === 3 ? Math.min(1, (1 - u) * 9) : 1;
      o.position.set(v.x + Math.cos(b.a) * R, v.y + Math.sin(b.a) * R * 0.85, v.z - Math.abs(Math.sin(b.a * 2.3)) * R * 0.35 + 0.12);
      o.rotation.set(b.q + temps * 2, b.a + temps, b.q * 2);
      o.scale.setScalar(Math.max(1e-4, 0.185 * b.s * bout));
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[globule(), matHematie(couleur), nombre]} frustumCulled={false} />;
}
/** Sang qui repasse du ventricule gauche vers l'oreillette quand la valvule ferme mal. */
function Reflux({ etat }) {
  const ref = useRef();
  const c = useMemo(() => courbe([VG, [2.7, 1.2, -0.1], [2.75, 2.2, -0.1], [3.4, 4.2, -0.1]]), []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime(() => {
    const p = ((etat.current.temps % 1) + 1) % 1;
    for (let i = 0; i < 16; i++) {
      const u = Math.min(1, Math.max(0, (p - i * 0.008) / 0.36));
      c.getPoint(u, o.position);
      o.position.x += Math.sin(i * 2.4) * 0.3 * u;
      o.position.y += Math.cos(i * 1.7) * 0.3 * u;
      o.scale.setScalar(u > 0.02 && p < 0.7 ? 0.17 * (1 - lisse(0.5, 0.7, p)) + 1e-4 : 1e-4);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[globule(), matHematie('#ffb02e'), 16]} frustumCulled={false} />;
}
/** `bpm`, `ralenti` (1 = vitesse réelle), `fige` : moment du battement (0 à 1) ou null. */
export function CoeurOuvert({ bpm = 70, ralenti = 1, fige = null, fuite = false, sang = true, ...props }) {
  const { donnees } = useSculpture('coeur-coupe');
  const geo = useMemo(() => (donnees ? (pret ??= preparer(donnees.geo)) : null), [donnees]);
  const { m, u, ombre } = useMemo(materiau, []);
  const etat = useRef({ temps: fige ?? 0, v: 0, av: 1, art: 0 });
  useAnime((_, dt) => {
    const e = etat.current;
    if (fige === null) e.temps += (dt >= 1 ? 0 : dt) * (bpm / 60) * ralenti;
    else { const d = (((fige - e.temps) % 1) + 1) % 1; e.temps += dt >= 1 ? d : Math.min(d, dt * 0.9); }
    const p = e.temps - Math.floor(e.temps);
    e.v = contractionV(p);
    e.av = ouvertureAV(p);
    e.art = ouvertureArt(p);
    u.uV.value = e.v;
    u.uO.value = contractionO(p);
  });
  if (!geo) return null;
  return (
    <group {...props}>
      <mesh geometry={geo} material={m} customDepthMaterial={ombre} castShadow receiveShadow />
      {VALVES.map((v) => <Valvule key={v.id} v={v} etat={etat} fuite={fuite && v.id === 'mitrale'} />)}
      {sang && <SangCoeur cote="droite" etat={etat} couleur={BLEU} />}
      {sang && <SangCoeur cote="gauche" etat={etat} couleur={ROUGE} />}
      {fuite && <Reflux etat={etat} />}
    </group>
  );
}

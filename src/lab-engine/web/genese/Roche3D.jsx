'use client';
// Un bloc de granite soumis au chaud et au froid, à l'eau, aux racines : il se fissure, se démonte en
// morceaux, et le sable et l'argile s'entassent dans deux bacs.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useLiberer, useVers } from '../fougere/pieces';
import { FondFlou } from '../respiration/decors';
import { Chevalet, useToile } from '../sols/pieces';
import { TEMPS, Exterieur, useAmbiance } from '../svt3d/Ambiance';
import { alea, clamp, fbm2, lisse, worley2 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { rocher, terrain } from '../svt3d/geometrie';
import { fabriquer, repeter, rgb, sol } from '../svt3d/textures';
import { Pluie } from './pieces';

const [LX, LY, LZ] = [4.6, 3, 3.2];
const N = [6, 4, 4];
export const cadrageRoche = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 12.2 * (etroit ? 1.06 / aspect : 1);
  const cible = [etroit ? -0.35 : 0.45, 1.55 - (aspect < 0.9 ? d * 0.1 : 0.5), 0.4];
  return { position: [cible[0] + d * 0.3, cible[1] + d * 0.3, cible[2] + d * 0.9], cible };
};
export const LIMITES_ROCHE = { min: 2, max: 26, polaire: 1.52 };

/** Granite : quartz gris, feldspath rose et blanc, mica noir. */
export function granite() {
  const T = ['#b9b3ab', '#d9d2c6', '#c79d8b', '#2f2c2b', '#a7a39d', '#e6dfd4', '#8f8a84', '#bf9484'].map(rgb);
  return fabriquer('granite', (u, v, o) => {
    const w = 0.35 * fbm2(u * 24, v * 24, { periode: 24, octaves: 2 });
    const [d1, d2, id] = worley2(u * 30 + w, v * 30 + w, 30, 5);
    const c = T[Math.floor(id * 7.99)];
    const j = lisse(0.0, 0.12, d2 - d1);
    const k = 0.86 + 0.2 * fbm2(u * 5, v * 5, { periode: 5 });
    o.c = c.map((x) => x * k * (0.82 + 0.18 * j));
    o.h = 0.5 + 0.25 * j - (id * 7.99 >= 3 && id * 7.99 < 4 ? 0.2 : 0) + 0.2 * fbm2(u * 9, v * 9, { periode: 9 });
    o.r = id * 7.99 >= 3 && id * 7.99 < 4 ? 0.35 : 0.75;
  }, { relief: 1.6 });
}

/** Bloc découpé en morceaux qui s'emboîtent ; chaque sommet connaît le centre de son morceau. */
function geoBloc() {
  const r = alea(12);
  const [nx, ny, nz] = N;
  const noeud = [];
  for (let i = 0; i <= nx; i++)
    for (let j = 0; j <= ny; j++)
      for (let k = 0; k <= nz; k++) {
        const bord = [i === 0 || i === nx, j === 0 || j === ny, k === 0 || k === nz];
        const g = [0.46, 0.4, 0.42];
        const q = [i, j, k].map((v, a) => ((v + (bord[a] ? 0 : (r() - 0.5) * 2 * g[a])) / N[a]) * [LX, LY, LZ][a] - (a === 1 ? 0 : [LX, LY, LZ][a] / 2));
        noeud.push(q);
      }
  const P = (i, j, k) => noeud[(i * (ny + 1) + j) * (nz + 1) + k];
  const pos = [];
  const cen = [];
  const inf = [];
  const uv = [];
  const pieces = [];
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++)
      for (let k = 0; k < nz; k++) {
        const s = [P(i, j, k), P(i + 1, j, k), P(i + 1, j, k + 1), P(i, j, k + 1), P(i, j + 1, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k + 1), P(i, j + 1, k + 1)];
        const c = [0, 1, 2].map((a) => s.reduce((t, q) => t + q[a], 0) / 8);
        // Les morceaux du dessus et des bords partent les premiers.
        const expose = 0.62 * (j / (ny - 1)) + 0.3 * Math.max(Math.abs(i - (nx - 1) / 2) / ((nx - 1) / 2), Math.abs(k - (nz - 1) / 2) / ((nz - 1) / 2)) + 0.14 * r();
        pieces.push({ expose, c });
        const n = pieces.length - 1;
        const face = (a, b, d, e, plan) => {
          // Faces subdivisées et légèrement bombées.
          const m = 4;
          const at = (u, v) => [0, 1, 2].map((q) => (s[a][q] * (1 - u) + s[b][q] * u) * (1 - v) + (s[e][q] * (1 - u) + s[d][q] * u) * v);
          for (let x = 0; x < m; x++)
            for (let y = 0; y < m; y++)
              for (const [u, v] of [[x, y], [x + 1, y], [x + 1, y + 1], [x, y], [x + 1, y + 1], [x, y + 1]]) {
                const q = at(u / m, v / m);
                pos.push(...q);
                cen.push(...c);
                inf.push(n, 0);
                uv.push(q[plan[0]] * 0.32 + n * 0.13, q[plan[1]] * 0.32);
              }
        };
        face(3, 2, 6, 7, [0, 1]);
        face(1, 0, 4, 5, [0, 1]);
        face(2, 1, 5, 6, [2, 1]);
        face(0, 3, 7, 4, [2, 1]);
        face(7, 6, 5, 4, [0, 2]);
        face(0, 1, 2, 3, [0, 2]);
      }
  const rang = pieces.map((_, i) => i).sort((a, b) => pieces[b].expose - pieces[a].expose);
  const seuil = [];
  rang.forEach((i, k) => (seuil[i] = (k + 0.5) / rang.length));
  for (let i = 0; i < inf.length; i += 2) [inf[i], inf[i + 1]] = [seuil[inf[i]], (inf[i] * 0.618) % 1];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aCentre', new THREE.Float32BufferAttribute(cen, 3));
  g.setAttribute('aInfo', new THREE.Float32BufferAttribute(inf, 2));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  g.userData.haut = (perdu) => {
    // Hauteur du morceau encore en place le plus haut, sous les arbres.
    const l = pieces.filter((q, i) => seuil[i] > perdu && Math.abs(q.c[0]) < 1.6).map((q) => q.c[1]);
    return l.length ? Math.max(...l) + 0.4 : 0.15;
  };
  return g;
}
/** Granite dont les morceaux s'écartent (uFente) puis disparaissent (uPerdu) ; uEau : roche mouillée. */
function matBloc() {
  const u = { uFente: { value: 0 }, uPerdu: { value: 0 }, uEau: { value: 0 } };
  const m = new THREE.MeshStandardMaterial({ ...granite(), roughness: 0.85 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aCentre; attribute vec2 aInfo; uniform float uFente; uniform float uPerdu; varying float vUsure;')
      .replace(
        '#include <begin_vertex>',
        `float usure = smoothstep(aInfo.x - .12, aInfo.x + .04, uPerdu);
        vUsure = max(usure, uPerdu * .5);
        vec3 bras = position - aCentre;
        float rond = clamp(uFente * .3 + uPerdu * .55, 0., .8);
        vec3 transformed = aCentre + mix(bras, normalize(bras) * min(length(bras), .46), rond) * (1. - uFente * (.03 + .05 * aInfo.y)) * (1. - usure);
        transformed.xz += aCentre.xz * uFente * .012 + (aInfo.y - .5) * uFente * .05;
        transformed.y -= usure * .3;`,
      );
    s.vertexShader = s.vertexShader.replace(
      '#include <beginnormal_vertex>',
      'vec3 objectNormal = normalize(mix(normal, normalize(position - aCentre), clamp(uFente * .3 + uPerdu * .55, 0., .8) * .9));',
    );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vUsure; uniform float uEau;')
      .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.02, .84, .64), clamp(vUsure * 1.1, 0., .7));\ndiffuseColor.rgb *= 1. - .16 * uEau;')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .22, uEau * .8);');
  };
  return { m, u, dispose: () => m.dispose() };
}

/** Racines qui descendent dans les fissures. */
function geoRacinesRoche() {
  const r = alea(8);
  const gs = [];
  for (const [x, z] of [[-1.1, 0.5], [0.9, 0.7]])
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.28 + r();
      const cote = Math.sin(a) > 0.1;
      const X = x + Math.cos(a) * (0.5 + r());
      const pts = [[x, LY + 0.05, z], [x + (X - x) * 0.4, LY + 0.06, z + (cote ? 0.45 : -0.2)]];
      if (cote) pts.push([X * 0.95, LY - 0.02, LZ / 2 + 0.03], [X, LY - 0.5 - r() * 0.3, LZ / 2 + 0.05], [X + (r() - 0.5) * 0.4, LY - 1.1 - r() * 0.7, LZ / 2 + 0.05], [X + (r() - 0.5) * 0.7, LY - 1.7 - r() * 1.1, LZ / 2 + 0.03]);
      else pts.push([X, LY + 0.02, z - 0.6 * r()], [X + Math.cos(a) * 0.3, LY - 0.15, z - 0.8 * r()]);
      gs.push(tube(pts, 0.065, 0.014, 8, 40));
    }
  return mergeSimple(gs);
}
function Arbre({ visible, age, haut }) {
  const g = useMemo(() => {
    const r = alea(3);
    const bois = [];
    const f = [];
    for (const [x, z, e] of [[-1.1, 0.5, 1], [0.9, 0.7, 0.8]]) {
      for (let i = 0; i < 7; i++) {
        const a = i * 2.4;
        const pts = [[x, LY, z], [x + Math.cos(a) * 0.15 * e, LY + 0.6 * e, z + Math.sin(a) * 0.15 * e], [x + Math.cos(a) * 0.6 * e, LY + (1.1 + 0.3 * r()) * e, z + Math.sin(a) * 0.6 * e]];
        bois.push(tube(pts, 0.06 * e, 0.015, 7, 16));
        for (let k = 0; k < 26; k++) {
          const t = 0.45 + 0.6 * r();
          const p = new THREE.Vector3(...pts[1]).lerp(new THREE.Vector3(...pts[2]), t);
          f.push(new THREE.SphereGeometry(0.1 + 0.05 * r(), 7, 5).scale(1.2, 0.35, 0.8).rotateZ(r() - 0.5).rotateY(r() * 6).translate(p.x + (r() - 0.5) * 0.35, p.y + (r() - 0.5) * 0.3, p.z + (r() - 0.5) * 0.35));
        }
      }
    }
    return { bois: mergeSimple(bois), f: mergeSimple(f), r: geoRacinesRoche() };
  }, []);
  useLiberer(g);
  const ref = useRef();
  const ra = useRef();
  const tout = useRef();
  useVers(haut, 2, (v) => void (tout.current && (tout.current.position.y = v - LY)));
  useVers(visible ? 0.35 + 0.65 * age : 0, 3, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.01;
    const s = Math.max(0.001, v);
    ref.current.scale.setScalar(s);
    ref.current.position.y = LY * (1 - s);
    ra.current.visible = v > 0.05;
    ra.current.scale.set(1, Math.max(0.01, 0.35 + 0.65 * v), 1);
    ra.current.position.y = LY * (0.65 - 0.65 * v);
  });
  return (
    <group ref={tout}>
      <group ref={ref}>
        <mesh geometry={g.bois} castShadow>
          <meshStandardMaterial color="#7a6045" roughness={0.85} />
        </mesh>
        <mesh geometry={g.f} castShadow receiveShadow>
          <meshStandardMaterial color="#6f9a3a" roughness={0.7} />
        </mesh>
      </group>
      <mesh ref={ra} geometry={g.r} castShadow receiveShadow>
        <meshStandardMaterial color="#b08a5c" roughness={0.8} />
      </mesh>
    </group>
  );
}
/** Bac qui reçoit un produit de l'altération : tas à la mesure de sa part (%). */
function Bac({ x, nom, part, type, couleur }) {
  const g = useMemo(() => {
    const t = terrain({ l: 1.7, p: 1.1, seg: 40, relief: (a, b) => clamp(1 - Math.hypot(a / 0.92, b / 0.62)) ** 0.8 * (0.9 + 0.2 * fbm2(a * 6, b * 6)), repetition: 1 });
    return { t };
  }, []);
  useLiberer(g);
  const tex = useMemo(() => repeter(sol(type), 1), [type]);
  const ref = useRef();
  useVers(part / 60, 3, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.004;
    ref.current.scale.set(0.45 + 0.55 * Math.min(1, v * 2), Math.max(0.01, v * 1.05), 0.45 + 0.55 * Math.min(1, v * 2));
  });
  const paroi = <meshStandardMaterial color="#e9edf2" roughness={0.4} />;
  return (
    <group position={[x, 0, 3.05]}>
      <mesh position={[0, 0.04, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.95, 0.08, 1.35]} />
        {paroi}
      </mesh>
      {[[0, 0.66, 1.95, 0.06], [0, -0.66, 1.95, 0.06], [0.95, 0, 0.06, 1.35], [-0.95, 0, 0.06, 1.35]].map(([a, b, l, p], i) => (
        <mesh key={i} position={[a, 0.17, b]} castShadow>
          <boxGeometry args={[l, 0.26, p]} />
          {paroi}
        </mesh>
      ))}
      <group position={[0, 0.08, 0]} ref={ref}>
        <mesh geometry={g.t} receiveShadow>
          <meshStandardMaterial {...tex} color={couleur} roughness={0.95} />
        </mesh>
      </group>
      <Chevalet texte={`${nom} : ${Math.round(part)} %`} largeur={1.9} hauteur={0.42} position={[0, 0, 0.92]} />
    </group>
  );
}
/** Soleil et lune qui passent : la roche chauffe, puis refroidit. */
function JourNuit({ actif }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const s = useRef();
  const l = useRef();
  const lum = useRef();
  useFrame(() => {
    if (!s.current) return;
    const t = actif ? (anime ? (TEMPS.value * 0.13) % 1 : 0.22) : 0.25;
    const a = t * Math.PI * 2;
    s.current.position.set(-Math.cos(a) * 9, 0.5 + Math.sin(a) * 7.5, -7);
    l.current.position.set(Math.cos(a) * 9, 0.5 - Math.sin(a) * 7.5, -7);
    s.current.visible = l.current.visible = actif;
    const j = lisse(-0.15, 0.35, Math.sin(a));
    lum.current.intensity = actif ? 2.2 * j : 0;
    lum.current.color.setRGB(1, 0.5 + 0.2 * j, 0.22 + 0.1 * j);
    if (actif && anime) invalidate();
  });
  return (
    <>
      <mesh ref={s}>
        <sphereGeometry args={[0.62, 28, 20]} />
        <meshBasicMaterial color="#ffd65a" toneMapped={false} fog={false} />
      </mesh>
      <mesh ref={l}>
        <sphereGeometry args={[0.48, 28, 20]} />
        <meshBasicMaterial color="#e3ebf7" toneMapped={false} fog={false} />
      </mesh>
      <directionalLight ref={lum} position={[2, 6, 6]} intensity={0} />
    </>
  );
}
function Eboulis({ part }) {
  const g = useMemo(() => {
    const r = alea(15);
    const gs = [];
    for (let i = 0; i < 90; i++) {
      const a = r() * 6.28;
      const k = 1 + r() * 0.42;
      const [x, z] = [Math.cos(a) * (LX / 2) * k * 1.05, Math.sin(a) * (LZ / 2) * k * 1.05];
      if (z > 2.2) continue;
      gs.push(rocher(0.08 + 0.16 * r() ** 2, i + 1, { detail: 2, aplati: 0.8 }).translate(x, 0.05, z));
    }
    return { g: mergeSimple(gs) };
  }, []);
  useLiberer(g);
  const tex = useMemo(() => granite(), []);
  const ref = useRef();
  useVers(part, 3, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.02;
    ref.current.geometry.setDrawRange(0, Math.floor((g.g.index?.count ?? g.g.attributes.position.count) / 3 * Math.min(1, v * 1.7)) * 3);
  });
  return (
    <mesh ref={ref} geometry={g.g} castShadow receiveShadow>
      <meshStandardMaterial {...tex} color="#d9c0a6" roughness={0.9} />
    </mesh>
  );
}
export default function Roche3D({ g, res }) {
  const geo = useMemo(() => ({ bloc: geoBloc(), sol: terrain({ l: 26, p: 22, seg: 60, relief: (x, z) => -0.02 + 0.05 * fbm2(x * 0.5, z * 0.5) * lisse(3, 6, Math.hypot(x, z)), repetition: 7 }) }), []);
  useLiberer(geo);
  const mat = useMemo(() => matBloc(), []);
  useEffect(() => () => mat.dispose(), [mat]);
  const r = res.roche;
  const perdu = 1 - r.blocs / 100;
  useVers(r.fissures, 2.6, (v) => void (mat.u.uFente.value = v));
  useVers(perdu, 2.6, (v) => void (mat.u.uPerdu.value = v));
  useVers(g.agents.includes('eau') ? 1 : 0, 3, (v) => void (mat.u.uEau.value = v));
  const texSol = useMemo(() => sol('savane'), []);
  const plaque = useToile(512, 128, (x, l, h) => { x.fillStyle = '#fbf7ec'; x.fillRect(0, 0, l, h); x.fillStyle = '#17233f'; x.font = '800 66px system-ui, sans-serif'; x.textAlign = 'center'; x.fillText(`${g.ansRoche.toLocaleString('fr-FR')} ans`, l / 2, 88); }, String(g.ansRoche));
  return (
    <>
      <Exterieur soleil={[-0.45, 0.72, 0.62]} etendueOmbres={8} cible={[0, 1, 0]} intensite={g.agents.includes('eau') ? 2.4 : 3.2} solVisible={false} horizon={false} />
      <FondFlou nom={g.agents.includes('eau') ? 'mare' : 'mil'} y={-3} />
      <JourNuit actif={g.agents.includes('chaleur')} />
      <mesh geometry={geo.sol} receiveShadow>
        <meshStandardMaterial {...texSol} roughness={0.97} />
      </mesh>
      <mesh geometry={geo.bloc} material={mat.m} castShadow receiveShadow />
      <Eboulis part={perdu} />
      <Arbre visible={g.agents.includes('racines')} age={g.ansRoche / 2000} haut={Math.min(LY, geo.bloc.userData.haut(perdu))} />
      <Pluie force={0.75} l={7} p={5} haut={7} actif={g.agents.includes('eau')} />
      <Bac x={-2.05} nom="Sable" part={r.sable} type="sable" couleur="#ffffff" />
      <Bac x={0.1} nom="Argile" part={r.argile} type="boue" couleur="#ffcfae" />
      <mesh position={[2.35, 0.3, 2.35]} rotation={[-0.2, 0.25, 0]} castShadow>
        <boxGeometry args={[1.5, 0.42, 0.04]} />
        <meshStandardMaterial map={plaque} roughness={0.8} />
      </mesh>
    </>
  );
}

'use client';
// Trois sacs de feuilles posés sur la terre : grosses mailles, mailles fines, terre stérilisée. Les
// feuilles se trouent, brunissent et deviennent humus, d'autant plus vite que les êtres vivants entrent.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { MASSE_FEUILLES, SACS } from '@/lab-engine/models/genese/modele';
import { useLiberer, useVers } from '../fougere/pieces';
import { Chevalet, FondSalle } from '../sols/pieces';
import { Interactif, Laboratoire, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { Cloporte, VerDeTerre } from '../svt3d/especes';
import { mergeSimple, tube } from '../svt3d/faune';
import { useAfficheur } from '../svt3d/ferme';
import { feuille, rocher, terrain } from '../svt3d/geometrie';
import { bois, feuilleNervures, repeter, sol } from '../svt3d/textures';

const X = { large: -3.15, fin: 0, sterile: 3.15 };
const [BL, BP, BH] = [2.75, 2.9, 0.75];
export const cadrageLitiere = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 16 * (etroit ? 1.12 / aspect : 1);
  const cible = [etroit ? d * 0.02 : 0.6, 0.6 - (aspect < 0.9 ? d * 0.03 : 1.0), 0.7];
  return { position: [cible[0] + d * 0.04, cible[1] + d * 0.74, cible[2] + d * 0.67], cible };
};
export const LIMITES_LITIERE = { min: 2, max: 30, polaire: 1.5 };

/** Feuille morte qui se troue : le tissu part d'abord, les nervures en dernier. */
function matFeuille() {
  const u = { uPerdu: { value: 0 }, uEau: { value: 0.6 } };
  const m = new THREE.MeshStandardMaterial({ normalMap: feuilleNervures().normalMap, side: THREE.DoubleSide, roughness: 0.85, vertexColors: true });
  const frag = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aCle; varying float vCle; varying vec2 vF;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCle = aCle; vF = uv;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
      varying float vCle; varying vec2 vF; uniform float uPerdu; uniform float uEau;
      float lh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float ln(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(lh(i), lh(i + vec2(1., 0.)), f.x), mix(lh(i + vec2(0., 1.)), lh(i + 1.), f.x), f.y); }
      float lReste(){
        float n = .6 * ln(vF * vec2(5., 9.) + vCle * 41.) + .4 * ln(vF * vec2(17., 31.) + vCle * 17.);
        float x = abs(vF.x - .5) * 2.;
        float ner = max(smoothstep(.09, .03, x), smoothstep(.16, .04, abs(fract(vF.y * 9. - x * 2.6) - .5) * 1.0) * .8);
        return n * .82 + ner * .3 + .02;
      }`,
      )
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat lr = lReste() + (vCle - .5) * .22; if (lr < uPerdu * 1.12) discard;');
    if (s.fragmentShader.includes('#include <color_fragment>'))
      s.fragmentShader = s.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.075, .04, .018), clamp(uPerdu * 1.15, 0., .88));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.05, .028, .014), smoothstep(.12, .0, lr - uPerdu * 1.12) * step(.02, uPerdu) * .8);
        diffuseColor.rgb *= 1. - .28 * uEau;`,
      );
  };
  m.onBeforeCompile = frag;
  return { m, u, dispose: () => m.dispose() };
}
function geoFeuilles(graine) {
  const r = alea(graine);
  const gs = [];
  const T = ['#c98f3c', '#a86a2c', '#d6ac58', '#8f5426', '#b9853f'];
  for (let i = 0; i < 26; i++) {
    const L = 0.72 + r() * 0.5;
    const g = feuille({ longueur: L, largeur: L * 0.48, forme: 'ovale', courbure: (r() - 0.35) * 0.55, pli: 0.12 + r() * 0.2, torsion: (r() - 0.5) * 0.6, segL: 14, segW: 8 });
    const n = g.attributes.position.count;
    const c = new THREE.Color(T[Math.floor(r() * 5)]);
    const col = new Float32Array(n * 3);
    const cle = new Float32Array(n).fill(r());
    for (let k = 0; k < n; k++) {
      const w = 0.8 + 0.35 * fbm2(g.attributes.uv.getX(k) * 4 + i, g.attributes.uv.getY(k) * 6);
      col.set([c.r * w, c.g * w, c.b * w], k * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('aCle', new THREE.BufferAttribute(cle, 1));
    g.translate(0, 0, -L / 2).rotateX((r() - 0.5) * 0.35).rotateZ((r() - 0.5) * 0.4).rotateY(r() * 6.28);
    const a = r() * 6.28;
    const k = Math.sqrt(r()) * 0.66;
    g.translate(Math.cos(a) * k, 0.07 + i * 0.011 + 0.03 * r(), Math.sin(a) * k * 1.05);
    gs.push(g);
  }
  return mergeSimple(gs);
}
/** Filet : fils croisés bombés au-dessus des feuilles. `pas` : taille des mailles. */
function geoFilet(pas) {
  const gs = [];
  const R = 1.12;
  const y = (x, z) => 0.1 + 0.42 * Math.max(0, 1 - ((x * x + z * z) / (R * R)) ** 1.6);
  for (let u = -R; u <= R + 1e-6; u += pas)
    for (const s of [0, 1]) {
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const w = -R + (i / 10) * 2 * R;
        const [x, z] = s ? [u, w] : [w, u];
        pts.push([x, y(x, z), z]);
      }
      gs.push(tube(pts, 0.009 + pas * 0.02, 0.009 + pas * 0.02, 4, 18));
    }
  return mergeSimple(gs);
}
/** Champignons : filaments blancs qui courent sur la terre et les feuilles. */
function geoFilaments(graine) {
  const r = alea(graine);
  const gs = [];
  for (let i = 0; i < 46; i++) {
    const a = r() * 6.28;
    const k = r() * 0.8;
    let [x, z] = [Math.cos(a) * k, Math.sin(a) * k];
    let d = r() * 6.28;
    const pts = [];
    for (let q = 0; q < 6; q++) {
      pts.push([x, 0.1 + 0.2 * r() * (1 - Math.hypot(x, z) * 0.6), z]);
      d += (r() - 0.5) * 1.6;
      x += Math.cos(d) * 0.12;
      z += Math.sin(d) * 0.12;
    }
    gs.push(tube(pts, 0.007, 0.004, 4, 16));
  }
  return mergeSimple(gs);
}
function geoHumus() {
  const r = alea(5);
  const gs = [];
  for (let i = 0; i < 260; i++) {
    const a = r() * 6.28;
    const k = Math.sqrt(r()) * 1.02;
    gs.push(rocher(0.03 + r() * 0.05, i, { detail: 1, aplati: 0.7 }).translate(Math.cos(a) * k, 0.02, Math.sin(a) * k));
  }
  return mergeSimple(gs);
}
/** Animal qui fait le tour du sac. */
function Promeneur({ rayon, phase, vitesse, children, y = 0.02 }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const t = phase + (anime ? TEMPS.value * vitesse : 0);
    const k = rayon * (1 + 0.22 * Math.sin(t * 2.3));
    ref.current.position.set(Math.cos(t) * k, y, Math.sin(t) * k);
    ref.current.rotation.y = -t - Math.PI / 2 + (vitesse < 0 ? Math.PI : 0);
    if (anime) invalidate();
  });
  return <group ref={ref}>{children}</group>;
}
function Essai({ sac, masse, humidite, actif, onSelect, graine }) {
  const g = useMemo(() => ({ f: geoFeuilles(graine), filet: sac.id === 'sterile' ? null : geoFilet(sac.id === 'large' ? 0.28 : 0.075), blanc: geoFilaments(graine + 1), h: geoHumus(), terre: terrain({ l: BL - 0.1, p: BP - 0.1, seg: 60, relief: (x, z) => 0.05 * fbm2(x * 2 + graine, z * 2), repetition: 1.2 }) }), [graine, sac.id]);
  useLiberer(g);
  const mat = useMemo(() => matFeuille(), []);
  useEffect(() => () => mat.dispose(), [mat]);
  const terre = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('terreau'), 1), roughness: 1 }), []);
  const planche = useMemo(() => repeter(bois('clair'), 1, 0.4), []);
  const perdu = 1 - masse / MASSE_FEUILLES;
  const hu = useRef();
  const bl = useRef();
  useVers(perdu, 2.2, (v) => {
    mat.u.uPerdu.value = v;
    if (hu.current) hu.current.geometry.setDrawRange(0, Math.floor((g.h.index?.count ?? g.h.attributes.position.count) / 3 * Math.min(1, v * 1.15)) * 3);
    if (bl.current) {
      const q = sac.id === 'sterile' ? 0 : lisse(0.03, 0.3, v) * lisse(1.02, 0.7, v);
      bl.current.visible = q > 0.02;
      bl.current.geometry.setDrawRange(0, Math.floor(((g.blanc.index?.count ?? 0) / 3) * q) * 3);
    }
  });
  const eau = lisse(10, 80, humidite);
  useVers(eau, 3, (v) => {
    mat.u.uEau.value = v;
    terre.color.setScalar(1.55 - 0.75 * v);
    terre.roughness = 1 - 0.55 * v;
  });
  const ecran = useAfficheur(`${masse.toFixed(1).replace('.', ',')} g`);
  const vivant = humidite > 12 && humidite < 96 && masse > 0.8;
  return (
    <Interactif nom={sac.nom} position={[X[sac.id], 0, 0]} rayon={1.55} actif={actif} hauteurNom={1.9} onSelect={onSelect}>
      {[[0, BP / 2, BL, 0.08], [0, -BP / 2, BL, 0.08], [BL / 2, 0, 0.08, BP], [-BL / 2, 0, 0.08, BP]].map(([x, z, l, p], i) => (
        <mesh key={i} position={[x, BH / 2, z]} castShadow receiveShadow>
          <boxGeometry args={[l + 0.08, BH, p]} />
          <meshStandardMaterial {...planche} roughness={0.6} />
        </mesh>
      ))}
      <group position={[0, BH - 0.16, -0.1]}>
        <mesh geometry={g.terre} material={terre} receiveShadow />
        <mesh ref={hu} geometry={g.h} receiveShadow castShadow>
          <meshStandardMaterial color="#24170c" roughness={1} />
        </mesh>
        <mesh geometry={g.f} material={mat.m} castShadow receiveShadow />
        <mesh ref={bl} geometry={g.blanc}>
          <meshStandardMaterial color="#f3f0e4" roughness={0.7} emissive="#f3f0e4" emissiveIntensity={0.15} />
        </mesh>
        {g.filet ? (
          <mesh geometry={g.filet} castShadow={sac.id === 'large'}>
            <meshStandardMaterial color={sac.id === 'large' ? '#2f7d5a' : '#e8edf0'} roughness={0.5} transparent={sac.id === 'fin'} opacity={sac.id === 'fin' ? 0.75 : 1} />
          </mesh>
        ) : (
          <mesh scale={[1.2, 0.56, 1.2]} position={[0, 0.02, 0]} renderOrder={4}>
            <sphereGeometry args={[1, 48, 24, 0, 6.283, 0, 1.571]} />
            <meshPhysicalMaterial color="#e6f2fa" transparent opacity={0.2} roughness={0.12} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
        )}
        {sac.id === 'large' && vivant && (
          <>
            <Promeneur rayon={0.95} phase={0.4} vitesse={0.16} y={0.05}>
              <Cloporte marche scale={24} />
            </Promeneur>
            <Promeneur rayon={0.75} phase={3.1} vitesse={-0.13} y={0.3}>
              <Cloporte marche scale={20} />
            </Promeneur>
            <VerDeTerre position={[0.35, 0.06, 1.05]} rotation={[0, 0.3, 0]} scale={6.5} />
            <VerDeTerre position={[-0.75, 0.05, -0.75]} rotation={[0, 2.1, 0]} scale={5.5} />
          </>
        )}
      </group>
      <mesh position={[0, 0.36, BP / 2 + 0.1]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[1.35, 0.5, 0.06]} />
        <meshStandardMaterial color="#2a3340" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.365, BP / 2 + 0.137]} rotation={[-0.12, 0, 0]}>
        <planeGeometry args={[1.22, 0.4]} />
        <meshBasicMaterial map={ecran} toneMapped={false} />
      </mesh>
      <Chevalet texte={sac.nom} actif={actif} largeur={2.35} hauteur={0.5} position={[0, 0, BP / 2 + 0.62]} />
    </Interactif>
  );
}
export default function Litiere3D({ g, res, actions }) {
  return (
    <>
      <Laboratoire table={[40, 18]} plateau="bois" etendueOmbres={8} fond={false} />
      <FondSalle echelle={1.6} y={3} />
      {SACS.map((s, i) => (
        <Essai key={s.id} sac={s} graine={i * 5 + 2} masse={res.sacs[s.id]} humidite={g.humidite} actif={g.sac === s.id} onSelect={() => actions.sac(s.id)} />
      ))}
    </>
  );
}

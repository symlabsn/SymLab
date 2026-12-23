'use client';
// Bloc de sol coupé, réutilisable (diversité des sols, genèse des sols). Les couches sont peintes par le
// matériau à partir d'une rampe : elles peuvent donc changer à chaque image. 1 unité = 20 cm.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { bois, repeter } from '../svt3d/textures';

export const CM = 1 / 20;
const N = 256;
const hexa = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const EAU = ['#e9dfc9', '#1c6fc4'];
const HUMUS = ['#ece4d2', '#3a1f0a'];
const melanger = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const adoucir = (t) => t * t * (3 - 2 * t);

/**
 * Remplit la rampe. `couches` du haut vers le bas : { de, a, couleur, roche, cailloux, film, argile, eau,
 * humus }, profondeurs en cm ; `flou` : épaisseur (cm) du passage d'une couche à l'autre.
 */
export function peindreRampe(data, couches, prof, vue = 'naturel', flou = 7) {
  const c = couches.filter((x) => x.a - x.de > 0.05).map((x) => ({ ...x, rgb: hexa(x.couleur) }));
  const [bas, haut, max, cle] = vue === 'humus' ? [...HUMUS.map(hexa), 8, 'humus'] : [...EAU.map(hexa), 36, 'eau'];
  for (let i = 0; i < N; i++) {
    const d = ((i + 0.5) / N) * prof;
    let k = c.findIndex((x) => d < x.a);
    if (k < 0) k = c.length - 1;
    const x = c[k];
    // Passage progressif vers la couche voisine la plus proche.
    const f = Math.min(flou, (x.a - x.de) * 0.8);
    let y = x;
    let t = 0;
    if (d - x.de < f / 2 && c[k - 1]) [y, t] = [c[k - 1], 0.5 - (d - x.de) / f];
    else if (x.a - d < f / 2 && c[k + 1]) [y, t] = [c[k + 1], 0.5 - (x.a - d) / f];
    t = adoucir(Math.max(0, Math.min(1, t * 2))) / 2;
    const v = (n) => (x[n] ?? 0) * (1 - t) + (y[n] ?? 0) * t;
    data.set([...melanger(x.rgb, y.rgb, t), 255], i * 4);
    data.set([v('roche') * 255, v('cailloux') * 255, v('film') * 255, v('argile') * 255], (N + i) * 4);
    data.set([...melanger(bas, haut, Math.min(1, v(cle) / max) ** 0.8), 255], (2 * N + i) * 4);
  }
}

const GLSL = /* glsl */ `
varying vec3 vSol; // motif (x, y), profondeur (cm)
uniform sampler2D uRampe; uniform float uProf; uniform float uAmp; uniform float uGraine; uniform float uFentes;
uniform float uNappe; uniform float uVue; uniform vec2 uChoisi; uniform float uTemps; uniform vec3 uPierre; uniform float uGrain;
float sh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(sh(i), sh(i + vec2(1., 0.)), f.x), mix(sh(i + vec2(0., 1.)), sh(i + 1.), f.x), f.y); }
float sf(vec2 p){ return .53 * sn(p) + .27 * sn(p * 2.03 + 7.1) + .13 * sn(p * 4.1 + 3.7) + .07 * sn(p * 8.3 + 1.3); }
vec3 sw(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9., id = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y));
    vec2 o = g + vec2(sh(i + g), sh(i + g + 31.7)) * .8 + .1 - f; float d = length(o);
    if (d < a) { b = a; a = d; id = sh(i + g + 5.3); } else if (d < b) b = d; }
  return vec3(a, b, id); }
float solH, solR;
vec3 solCouleur(){
  vec2 s = vSol.xy + uGraine * 37.;
  float d = clamp((vSol.z + (sf(s * vec2(.045, .03)) - .5) * uAmp * smoothstep(-6., 60., vSol.z)) / uProf, 0., .999);
  vec3 C = pow(texture2D(uRampe, vec2(d, 1. / 6.)).rgb, vec3(2.2));
  vec4 M = texture2D(uRampe, vec2(d, .5));
  float gros = sf(s * .2), fin = sn(s * 2.7) * .55 + sn(s * 6.1) * .45;
  C *= .7 + .6 * gros;
  C *= mix(1. - .28 * uGrain + .56 * uGrain * fin, .93 + .14 * fin, M.a);
  float grain = smoothstep(.8, .95, sn(s * 4.3 + 11.)) * (1. - M.a) * (1. - M.r);
  C = mix(C, C * 1.9 + .02, grain * .55);
  solH = gros * 1.1 + fin * .3 * (1. - .7 * M.a) + grain * .25;
  // Mottes et fines fissures de l'argile.
  if (M.a > .02) {
    vec3 q = sw(s * vec2(.13, .1) + sf(s * .3) * .5);
    float f = smoothstep(.07, .0, q.y - q.x) * M.a;
    C *= 1. - .45 * f; solH -= f * .8;
    C *= 1. + (q.z - .5) * .22 * M.a;
  }
  // Cailloux noyés dans la terre.
  if (M.g > .01) {
    vec3 q = sw(s * vec2(.14, .18) + .5 * vec2(sn(s * .2), sn(s * .2 + 9.)));
    float k = step(q.z, M.g) * smoothstep(.42, .34, q.x);
    C = mix(C, uPierre * (.65 + 1.0 * fract(q.z * 57.)) * (.8 + .4 * fin), k);
    solH += k * (1.3 - 6. * q.x * q.x);
  }
  // Roche : blocs séparés par des fissures d'autant plus larges qu'elle est altérée.
  if (M.r > .02) {
    vec3 q = sw(s * vec2(.026, .042) + .45 * vec2(sn(s * .07), sn(s * .07 + 4.)));
    float l = .015 + .3 * (1. - M.r);
    float bloc = smoothstep(l * .5, l, q.y - q.x) * smoothstep(.05, .35, M.r);
    vec3 R = uPierre * (.75 + .5 * q.z) * (.72 + .5 * sf(s * .5));
    float grainR = smoothstep(.62, .9, sn(s * 1.9)); R = mix(R, R * 1.5, grainR * .5);
    C = mix(C * .75, R, bloc);
    solH += bloc * (1.6 + .5 * q.z);
  }
  solR = mix(.96, .34, M.b);
  C *= 1. - .3 * M.b;
  // Fentes de dessiccation, ouvertes depuis la surface.
  if (uFentes > .5) {
    float x = s.x + (sn(vec2(s.y * .06, 2.)) - .5) * 11. + (sn(vec2(s.y * .35, 5.)) - .5) * 2.4;
    float k = floor(x / 21.);
    float L = uFentes * (.45 + .55 * sh(vec2(k, 9.)));
    float w = 1.9 * (1. - vSol.z / L);
    float f = w > 0. ? smoothstep(w, w * .45, abs(x - (k + .25 + .5 * sh(vec2(k, 3.))) * 21.)) : 0.;
    C *= 1. - .93 * f; solH -= f * 2.4;
  }
  float p = d * uProf;
  if (uNappe > .5) {
    float e = smoothstep(uNappe - 4., uNappe + 4., p);
    float v = sf(s * vec2(.09, .16) + vec2(uTemps * .06, uTemps * .16));
    C = mix(C, C * vec3(.55, .78, .95) + vec3(.0, .02, .035), e);
    C += e * vec3(.05, .085, .1) * smoothstep(.42, .74, v);
    solR = mix(solR, .14, e); solH *= 1. - .6 * e;
  }
  if (uVue > .5) C = mix(C, pow(texture2D(uRampe, vec2(d, 5. / 6.)).rgb, vec3(2.2)) * (.78 + .44 * gros), .88);
  if (uChoisi.y > 0.) {
    float i = smoothstep(uChoisi.x - .4, uChoisi.x + .4, p) * smoothstep(uChoisi.y + .4, uChoisi.y - .4, p);
    float b = max(smoothstep(1.1, .5, abs(p - uChoisi.x)), smoothstep(1.1, .5, abs(p - uChoisi.y)));
    C = mix(C * .62, C * 1.12, i);
    C = mix(C, vec3(1., .74, .12), b * .85);
  }
  return C;
}
vec3 solNormale(vec3 pos, vec3 n, float h){
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * n - g);
}`;

/** Matériau de la face coupée ; `u` : ses réglages (uniforms), `peindre(couches, vue)` met à jour la rampe. */
export function materiauCoupe({ prof = 150, amplitude = 16, graine = 1, pierre = '#8a8378', relief = 0.035 } = {}) {
  const data = new Uint8Array(N * 3 * 4);
  const rampe = new THREE.DataTexture(data, N, 3);
  rampe.magFilter = rampe.minFilter = THREE.LinearFilter;
  const u = { uRampe: { value: rampe }, uProf: { value: prof }, uAmp: { value: amplitude }, uGraine: { value: graine }, uFentes: { value: 0 }, uNappe: { value: 0 }, uVue: { value: 0 }, uChoisi: { value: new THREE.Vector2(0, 0) }, uTemps: TEMPS, uPierre: { value: new THREE.Color(pierre) }, uGrain: { value: 1 }, uPerdu: { value: 0 } };
  const m = new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aSol; varying vec3 vSol; uniform float uPerdu; uniform float uProf;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvSol = vec3(aSol.xy, aSol.z + uPerdu * (1. - aSol.z / uProf)); transformed.y -= uPerdu * (1. - aSol.z / uProf) * ${CM.toFixed(4)};`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${GLSL}`)
      .replace('#include <color_fragment>', 'diffuseColor.rgb = solCouleur();')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = solR;')
      .replace('#include <normal_fragment_maps>', `normal = solNormale(-vViewPosition, normal, solH * ${relief.toFixed(4)});`);
  };
  m.customProgramCacheKey = () => `coupe-sol-${relief}`;
  // L'ombre portée suit elle aussi la surface abaissée.
  const ombre = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  ombre.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uPerdu: u.uPerdu, uProf: u.uProf });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aSol; uniform float uPerdu; uniform float uProf;').replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed.y -= uPerdu * (1. - aSol.z / uProf) * ${CM.toFixed(4)};`);
  };
  const peindre = (couches, vue, flou) => {
    peindreRampe(data, couches, u.uProf.value, vue, flou);
    u.uVue.value = vue && vue !== 'naturel' ? 1 : 0;
    rampe.needsUpdate = true;
  };
  return { m, u, ombre, peindre, dispose: () => (m.dispose(), ombre.dispose(), rampe.dispose()) };
}

/** Face verticale du bloc : `axe` 'x' (devant) ou 'z' (côté droit), `sens` −1 pour la face opposée. Le haut suit `relief(x, z)` (unités). */
export function geoFace({ axe, l, p, prof, relief, nx = 120, ny = 90, creux = 0.07, sens = 1 }) {
  const L = axe === 'x' ? l : p;
  const pos = [];
  const sol = [];
  const idx = [];
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const t = i / nx;
      const a = axe === 'x' ? -l / 2 + L * t : (sens * l) / 2;
      const b = axe === 'x' ? (sens * p) / 2 : p / 2 - L * t;
      const h = relief(a, b);
      const y = h + (-prof * CM - h) * (j / ny);
      const s = axe === 'x' ? t * L : l + t * L;
      // Bosses de la terre, nulles sur les bords pour que les faces se rejoignent.
      const bord = Math.min(1, 8 * Math.min(t, 1 - t)) * Math.min(1, 10 * (j / ny)) * Math.min(1, 12 * (1 - j / ny));
      const k = creux * bord * fbm2(s * 1.3 + 4, y * 1.3) * 2;
      pos.push(axe === 'x' ? a : a + k, y, axe === 'x' ? b + k : b);
      sol.push(s / CM, -y / CM, Math.max(0, h - y) / CM * (prof / (prof + h / CM)));
      if (i < nx && j < ny) {
        const q = j * (nx + 1) + i;
        if (sens > 0) idx.push(q, q + nx + 1, q + 1, q + 1, q + nx + 1, q + nx + 2);
        else idx.push(q, q + 1, q + nx + 1, q + 1, q + nx + 2, q + nx + 1);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aSol', new THREE.Float32BufferAttribute(sol, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Dessus du bloc, peint comme la profondeur zéro : roche nue, puis terre. */
export function geoDessus({ l, p, relief, seg = 80 }) {
  const g = new THREE.PlaneGeometry(l, p, seg, Math.round((seg * p) / l)).rotateX(-Math.PI / 2);
  const q = g.attributes.position;
  const s = new Float32Array(q.count * 3);
  for (let i = 0; i < q.count; i++) {
    const [x, z] = [q.getX(i), q.getZ(i)];
    q.setY(i, relief(x, z));
    s.set([(x + l / 2) / CM, (z - p / 2) / CM, 0], i * 3);
  }
  g.setAttribute('aSol', new THREE.BufferAttribute(s, 3));
  g.computeVertexNormals();
  return g;
}

/**
 * Bloc coupé : deux faces peintes, dessus en terre, plateau de bois. `couches` : voir peindreRampe.
 * `dessus` : géométrie et matériau de la surface. `onProfondeur(cm)` : toucher une face.
 * Sans `matDessus`, le dessus est peint comme les faces. `animer(mat, dt)` : appelé à chaque image pour changer
 * les couches ou les réglages ; il renvoie vrai tant que quelque chose bouge.
 */
export function Monolithe({ l = 6, p = 3.4, prof = 150, relief, couches, vue = 'naturel', choisi = null, fentes = 0, nappe = 0, grain = 1, graine = 1, pierre, amplitude, matDessus, dessus, flou, onProfondeur, animer }) {
  const { invalidate } = useThree();
  const { qualite, anime } = useAmbiance();
  const g = useMemo(() => {
    const fin = qualite === 'haute' ? 1 : 0.6;
    return { a: geoFace({ axe: 'x', l, p, prof, relief, nx: Math.round(130 * fin), ny: Math.round(150 * fin) }), b: geoFace({ axe: 'z', l, p, prof, relief, nx: Math.round(70 * fin), ny: Math.round(150 * fin) }), c: geoFace({ axe: 'x', sens: -1, l, p, prof, relief, nx: 50, ny: 50 }), d: geoFace({ axe: 'z', sens: -1, l, p, prof, relief, nx: 40, ny: 50 }) };
  }, [l, p, prof, relief, qualite]);
  useEffect(() => () => Object.values(g).forEach((x) => x.dispose()), [g]);
  const mat = useMemo(() => materiauCoupe({ prof, graine, pierre, amplitude }), [prof, graine, pierre, amplitude]);
  useEffect(() => () => mat.dispose(), [mat]);
  useEffect(() => {
    if (couches) mat.peindre(couches, vue, flou);
    mat.u.uFentes.value = fentes;
    mat.u.uNappe.value = nappe;
    mat.u.uGrain.value = grain;
    mat.u.uChoisi.value.set(...(choisi ? [choisi.de || -9, choisi.a] : [0, 0]));
    invalidate();
  }, [mat, couches, vue, fentes, nappe, grain, choisi, flou, invalidate]);
  useFrame((_, dt) => {
    if (animer?.(mat, dt) || (nappe > 0 && anime)) invalidate();
  });
  const bas = useMemo(() => repeter(bois('sombre'), 3, 1), []);
  const clic = onProfondeur
    ? {
        onClick: (e) => {
          e.stopPropagation();
          if (e.delta < 6) {
            const q = e.object.worldToLocal(e.point.clone());
            onProfondeur(Math.max(0, (relief(q.x, q.z) - q.y) / CM));
          }
        },
        onPointerOver: () => (document.body.style.cursor = 'pointer'),
        onPointerOut: () => (document.body.style.cursor = ''),
      }
    : {};
  return (
    <group>
      <mesh geometry={g.a} material={mat.m} customDepthMaterial={mat.ombre} receiveShadow castShadow {...clic} />
      <mesh geometry={g.b} material={mat.m} customDepthMaterial={mat.ombre} receiveShadow castShadow {...clic} />
      <mesh geometry={g.c} material={mat.m} />
      <mesh geometry={g.d} material={mat.m} />
      {dessus && <mesh geometry={dessus} material={matDessus ?? mat.m} customDepthMaterial={matDessus ? undefined : mat.ombre} receiveShadow castShadow />}
      <mesh position={[0, -prof * CM - 0.13, 0]} castShadow receiveShadow>
        <boxGeometry args={[l + 0.5, 0.26, p + 0.5]} />
        <meshStandardMaterial {...bas} roughness={0.6} />
      </mesh>
    </group>
  );
}

/** Ruban gradué en centimètres, pendu contre la face. */
export function Ruban({ prof = 150, largeur = 0.46, ...props }) {
  const t = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 2048;
    const x = c.getContext('2d');
    x.fillStyle = '#f6d23c';
    x.fillRect(0, 0, 128, 2048);
    x.fillStyle = '#1b1b1b';
    x.textAlign = 'center';
    for (let i = 0; i <= prof; i += 2) {
      const y = (i / prof) * 2048;
      x.fillRect(0, y - 1.5, i % 10 ? 24 : 44, i % 10 ? 2 : 4);
      x.fillRect(128 - (i % 10 ? 24 : 44), y - 1.5, i % 10 ? 24 : 44, i % 10 ? 2 : 4);
      if (i && i % 10 === 0 && i < prof) {
        x.fillStyle = i % 50 ? '#1b1b1b' : '#b3200f';
        x.font = 'bold 50px system-ui, sans-serif';
        x.fillText(String(i), 64, y + 52);
        x.fillStyle = '#1b1b1b';
      }
    }
    const q = new THREE.CanvasTexture(c);
    q.colorSpace = THREE.SRGBColorSpace;
    q.anisotropy = 8;
    return q;
  }, [prof]);
  useEffect(() => () => t.dispose(), [t]);
  return (
    <group {...props}>
      <mesh position={[0, (-prof * CM) / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[largeur, prof * CM, 0.02]} />
        <meshStandardMaterial map={t} roughness={0.5} />
      </mesh>
    </group>
  );
}

/** Racines dégagées sur la face avant. `pieds` : [x, profondeur (cm), nombre, épaisseur] ; `bord` : |x| maximal. */
export function geoRacines(pieds, z, graine = 3, bord = 99) {
  const r = alea(graine);
  const gs = [];
  pieds.forEach(([x, prof, n, e]) => {
    for (let i = 0; i < n; i++) {
      const L = prof * CM * (0.45 + 0.55 * r());
      const dx = (r() - 0.5) * L * 0.75;
      const pts = [];
      for (let k = 0; k <= 7; k++) {
        const t = k / 7;
        pts.push([Math.max(-bord, Math.min(bord, x + dx * t ** 0.8 + (r() - 0.5) * 0.09)), 0.02 - L * t, z + 0.03 + 0.05 * r()]);
      }
      gs.push(tube(pts, e * (0.6 + 0.5 * r()), e * 0.2, 6, 26));
      // Radicelles.
      for (let q = 0; q < 6; q++) {
        const a = pts[1 + Math.floor(r() * 6)];
        const s = r() < 0.5 ? -1 : 1;
        const m = 0.12 + r() * 0.3;
        gs.push(tube([a, [a[0] + s * m * 0.5, a[1] - m * 0.35, a[2] + 0.01], [a[0] + s * m, a[1] - m * 0.9, a[2]]], e * 0.28, e * 0.1, 4, 10));
      }
    }
  });
  return mergeSimple(gs);
}

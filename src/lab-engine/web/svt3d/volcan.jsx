'use client';
// Volcans en 3D (bibliothèque SVT) : cône en relief (entier ou ouvert d'un quart), coulées, panache,
// nuée ardente, fontaine de lave, dôme. Le volcan a un rayon 1 et sa base est à y = 0.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useAnime } from '../figures/Objets3D';
import { alea, clamp, fbm2, lisse } from './bruit';
import { bosseler, rocher } from './geometrie';

/** `bouclier` : large et bas ; `cone` : pentu ; `mixte` : entre les deux. */
export const FORMES = { bouclier: { H: 0.3, p: 1.25, rc: 0.09, creux: 0.035 }, mixte: { H: 0.46, p: 1.55, rc: 0.075, creux: 0.05 }, cone: { H: 0.56, p: 1.8, rc: 0.085, creux: 0.06 } };
/** Altitude du volcan à la distance r (0 à 1) et à l'angle a. */
export function altitude(r, a, forme = 'cone') {
  const { H, p, rc, creux } = FORMES[forme];
  const cone = (q) => H * (1 - q) ** p;
  const [x, z] = [Math.cos(a), Math.sin(a)];
  if (r < rc) return cone(rc) - creux * (1 - (r / rc) ** 2) + 0.004 * fbm2(x * r * 60, z * r * 60, { octaves: 2 });
  const ravins = 0.05 * (fbm2(x * 2.6 + 7, z * 2.6 + 3, { octaves: 3 }) + 0.55 * fbm2(x * 7 + 1, z * 7, { octaves: 2 }));
  return Math.max(0, cone(r) + ravins * Math.sin(Math.PI * clamp((r - rc) / (1 - rc), 0, 1)) + 0.012 * fbm2(x * r * 9, z * r * 9, { octaves: 4 }) * (1 - r));
}
const ROCHES = { bouclier: ['#5d6a3c', '#54483b', '#2e2a29', '#5a2c22'], mixte: ['#66703f', '#6b5a48', '#4a423e', '#6a4236'], cone: ['#63703f', '#7a6d5c', '#8b8178', '#a59c92'] };
/** Relief du volcan entre les angles a0 et a1. */
export function reliefVolcan(forme, a0 = 0, a1 = Math.PI * 2, nr = 84, na = 200) {
  const [pos, col, idx] = [[], [], []];
  const teintes = ROCHES[forme].map((c) => new THREE.Color(c));
  const c = new THREE.Color();
  for (let i = 0; i <= nr; i++) {
    const r = (i / nr) ** 1.25;
    for (let j = 0; j <= na; j++) {
      const a = a0 + ((a1 - a0) * j) / na;
      const y = altitude(r, a, forme);
      pos.push(r * Math.cos(a), y, r * Math.sin(a));
      const n = fbm2(Math.cos(a) * r * 14 + 5, Math.sin(a) * r * 14, { octaves: 4 });
      const h = clamp(y / FORMES[forme].H + n * 0.35, 0, 1);
      if (h < 0.35) c.lerpColors(teintes[0], teintes[1], lisse(0.08, 0.35, h)); else if (h < 0.7) c.lerpColors(teintes[1], teintes[2], (h - 0.35) / 0.35); else c.lerpColors(teintes[2], teintes[3], (h - 0.7) / 0.3);
      c.multiplyScalar(0.85 + 0.45 * (n + 0.35));
      col.push(c.r, c.g, c.b);
      if (i < nr && j < na) { const k = i * (na + 1) + j; idx.push(k, k + 1, k + na + 1, k + 1, k + na + 2, k + na + 1); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
export function Relief({ forme = 'cone', a0, a1, ...props }) {
  const geo = useMemo(() => reliefVolcan(forme, a0, a1), [forme, a0, a1]);
  return <mesh geometry={geo} castShadow receiveShadow {...props}><meshStandardMaterial vertexColors roughness={0.95} side={THREE.DoubleSide} /></mesh>;
}

// ——— Lave
const BRUIT = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p*=2.03;a*=.5;}return s;}`;
/** Lave en fusion : croûte sombre qui se fend, fissures orange. `chaud` (0 à 1), `front` (0 à 1) : longueur couverte. */
export function useLave({ chaud = 1, front = 1, vitesse = 0.12, echelle = [6, 26] } = {}) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide,
    uniforms: { t: { value: 0 }, chaud: { value: chaud }, front: { value: front }, v: { value: vitesse }, e: { value: new THREE.Vector2(...echelle) } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float t,chaud,front,v;uniform vec2 e;varying vec2 u;${BRUIT}
void main(){vec2 p=vec2(u.x*e.x,u.y*e.y-t*v*e.y);float b=fb(p+fb(p*1.7+t*.05));float bord=smoothstep(0.,.16+.1*n2(vec2(u.y*30.,1.)),min(u.x,1.-u.x));
float tete=1.-smoothstep(front-.03,front,u.y+.03*n2(vec2(u.x*9.,2.)));if(tete*bord<.35)discard;
float c=clamp(chaud*1.15-u.y*.45-(.5-min(u.x,1.-u.x))*.35+smoothstep(front-.12,front,u.y)*.25,0.,1.);float f=1.-smoothstep(.05+.42*c,.16+.62*c,abs(b-.47)*2.6);
vec3 k=mix(vec3(.055,.045,.045)*(.6+b),mix(vec3(.62,.035,.0),vec3(1.,.36,.03),f*smoothstep(.34,.6,b)),f*step(.02,c));gl_FragColor=vec4(k*(1.+f*.35),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
  }), []); // eslint-disable-line react-hooks/exhaustive-deps
  const vise = useRef({ chaud, front });
  vise.current = { chaud, front, vitesse };
  useAnime((t, dt) => {
    const u = mat.uniforms;
    const q = dt >= 1 ? 1 : 1 - Math.exp(-dt * 4);
    u.t.value = t; u.v.value = vise.current.vitesse;
    u.chaud.value += (vise.current.chaud - u.chaud.value) * q; u.front.value += (vise.current.front - u.front.value) * q;
  });
  return mat;
}
/** Liquide coloré d'une maquette, couvert jusqu'à `front`. */
function useSirop(couleur, front) {
  const u = useMemo(() => ({ front: { value: front } }), []); // eslint-disable-line react-hooks/exhaustive-deps
  const mat = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.12, clearcoat: 1, side: THREE.DoubleSide });
    m.defines = { USE_UV: '' };
    m.onBeforeCompile = (s) => { s.uniforms.front = u.front; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float front;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vUv.y>front-.05*abs(vUv.x-.5)||min(vUv.x,1.-vUv.x)<.06*(1.+sin(vUv.y*40.)))discard;'); };
    m.customProgramCacheKey = () => 'sirop';
    return m;
  }, [couleur, u]);
  useAnime((t, dt) => { u.front.value += (front - u.front.value) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 6)); });
  return mat;
}
/** Ruban de lave posé sur le relief, du cratère vers l'angle `a` ; `l` : distance atteinte. */
export function Coulee({ forme, a = 1.2, l = 0.95, largeur = 0.05, depart = null, avance = 1, chaud = 1, vitesse = 0.05, graine = 1, sirop = null }) {
  const geo = useMemo(() => {
    const r0 = depart ?? FORMES[forme].rc * 0.75;
    const [N, M] = [110, 8];
    const [pos, uv, idx] = [[], [], []];
    const lieu = (u) => { const r = r0 + (l - r0) * u; return [r, a + 0.22 * u * fbm2(u * 4 + graine * 7, graine, { octaves: 3 }) * 2]; };
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const [r, b] = lieu(u);
      const w = largeur * (0.55 + 0.75 * u + 0.35 * fbm2(u * 9, graine * 3, { octaves: 2 }));
      for (let j = 0; j <= M; j++) {
        const s = j / M - 0.5;
        const [x, z] = [r * Math.cos(b) - s * w * Math.sin(b), r * Math.sin(b) + s * w * Math.cos(b)];
        const q = Math.hypot(x, z);
        pos.push(x, altitude(q, Math.atan2(z, x), forme) + 0.004 + 0.012 * (1 - 4 * s * s), z);
        uv.push(j / M, u);
        if (i < N && j < M) { const k = i * (M + 1) + j; idx.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    return g;
  }, [forme, a, l, largeur, depart, graine]);
  const mat = useLave({ chaud, front: avance * 1.05, vitesse, echelle: [largeur * 90, 34] });
  const liquide = useSirop(sirop ?? '#c4342c', avance * 1.05);
  if (sirop && !geo.attributes.normal) geo.computeVertexNormals();
  return <mesh geometry={geo} material={sirop ? liquide : mat} visible={avance > 0.005} renderOrder={1} />;
}

// ——— Nuages de cendres
let boufPartage = null;
const bouffee = () => { if (!boufPartage) { const g = new THREE.IcosahedronGeometry(1, 6); g.deleteAttribute('uv'); g.deleteAttribute('normal'); const u = mergeVertices(g); u.computeVertexNormals(); boufPartage = bosseler(u, 0.32, 2.1, 5); } return boufPartage; };
/** Bouffées opaques : `placer(o, t, i, p)` pose chacune ; p = hasards de la bouffée. */
export function Bouffees({ n = 90, couleur = '#6d6661', placer, graine = 3, opacite = 1, force = 1 }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const r = alea(graine); return Array.from({ length: n }, () => [r(), r(), r(), r()]); }, [n, graine]);
  const f = useRef(0);
  useAnime((t, dt) => {
    f.current += (force - f.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 1.6));
    ref.current.visible = f.current > 0.01;
    l.forEach((p, i) => { placer(o, t, i, p, f.current); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[bouffee(), undefined, n]} frustumCulled={false} castShadow={opacite === 1}><meshStandardMaterial color={couleur} roughness={1} transparent={opacite < 1} opacity={opacite} depthWrite={opacite === 1} /></instancedMesh>;
}
/** Colonne qui monte de y0 à y0 + h puis s'étale en parasol. */
export function Panache({ y0 = 0.5, h = 1, large = 0.05, couleur, force = 1, n = 110, vent = 0.25, vitesse = 0.05, opacite }) {
  return <Bouffees n={n} couleur={couleur} force={force} opacite={opacite} placer={(o, t, i, [a, b, c, d], f) => {
    const u = (a + t * vitesse * (0.85 + 0.3 * d)) % 1;
    const m = Math.min(1, u * 1.55) ** 0.72;
    const parasol = lisse(0.72, 1, u);
    const R = large * (0.35 + 1.5 * m) + parasol * h * 0.55 * c;
    const w = b * 6.283 + t * 0.12;
    o.position.set(Math.cos(w) * R + vent * m * m * h * (0.6 + parasol), y0 + h * f * m * (1 - 0.1 * parasol * c), Math.sin(w) * R);
    o.rotation.set(b * 6 + t * 0.15, c * 6 + t * 0.1, d * 6);
    o.scale.setScalar(Math.max(1e-4, large * (0.55 + 2.1 * m) * (0.75 + 0.5 * d) * Math.min(1, u * 12) * (1 - lisse(0.9, 1, u)) * Math.min(1, f * 1.2)));
  }} />;
}
/** Nuée ardente : bouffées brûlantes qui dévalent la pente dans la direction a. */
export function Nuee({ forme, a = 1.3, l = 1.05, force = 1, n = 80, ouverture = 0.35, vitesse = 0.16 }) {
  return <Bouffees n={n} graine={9} couleur="#8b7f76" force={force} placer={(o, t, i, [p, b, c, d], f) => {
    const u = (p + t * vitesse * (0.8 + 0.4 * d)) % 1;
    const r = 0.06 + (l - 0.06) * u;
    const w = a + (b - 0.5) * ouverture * (0.5 + u);
    const s = (0.014 + 0.05 * u) * (0.7 + 0.8 * d) * Math.min(1, u * 9) * (1 - lisse(0.86, 1, u)) * f;
    o.position.set(r * Math.cos(w), altitude(Math.min(1, r), w, forme) + s * 0.5 + c * (0.02 + 0.09 * u), r * Math.sin(w));
    o.rotation.set(b * 6 + t, c * 6, d * 6 - t * 0.7);
    o.scale.setScalar(Math.max(1e-4, s));
  }} />;
}
/** Jet de lave : gouttes brillantes qui retombent autour du cratère. */
export function Fontaine({ y0 = 0.3, h = 0.2, force = 1, n = 150, rayon = 0.09, taille = 0.006, couleur = '#ff7a1a', sol = null }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const r = alea(5); return Array.from({ length: n }, () => [r(), r() * 6.283, Math.sqrt(r()), 0.45 + 0.55 * r(), 0.5 + r()]); }, [n]);
  const f = useRef(0);
  const vu = useRef({ h });
  useAnime((t, dt) => {
    const q = dt >= 1 ? 1 : 1 - Math.exp(-dt * 3);
    f.current += (force - f.current) * q; vu.current.h += (h - vu.current.h) * q;
    ref.current.visible = f.current > 0.01;
    l.forEach(([p, a, d, v, s], i) => {
      const u = (p + t * 0.55) % 1;
      const H = vu.current.h * v * f.current;
      const y = Math.max((sol ?? y0) - 0.02, y0 + H * 4 * u * (1 - u) * (u < 0.5 ? 1 : 1) - (u > 0.5 ? (u - 0.5) * 0.1 * H : 0));
      const R = rayon * d * u * (0.4 + v);
      o.position.set(Math.cos(a) * R, y, Math.sin(a) * R);
      o.scale.set(taille * s * f.current + 1e-5, taille * s * 1.6 * f.current + 1e-5, taille * s * f.current + 1e-5);
      o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false}><icosahedronGeometry args={[1, 1]} /><meshBasicMaterial color={couleur} toneMapped={false} /></instancedMesh>;
}
/** Dôme de lave épaisse qui pousse dans le cratère (`t` de 0 à 1). */
export function Dome({ forme, t = 1, rayon = 0.085, pate = null }) {
  const mat = useLave({ chaud: 0.42, front: 2, vitesse: 0.01, echelle: [9, 7] });
  const geo = useMemo(() => bosseler(new THREE.SphereGeometry(1, 60, 40), 0.16, 2.6, 11), []);
  const { H, p, rc, creux } = FORMES[forme];
  const y = H * (1 - rc) ** p - creux;
  return <mesh geometry={geo} material={pate ? undefined : mat} visible={t > 0.01} position={[0, y, 0]} scale={[rayon * (0.5 + 0.5 * t), creux + 0.1 * t, rayon * (0.5 + 0.5 * t)]} castShadow>{pate && <meshPhysicalMaterial color={pate} roughness={0.5} clearcoat={0.4} />}</mesh>;
}
/** Lac de magma ou matière en fusion sur une géométrie donnée. */
export function EnFusion({ children, chaud = 1, echelle = [7, 7], vitesse = 0.03, ...props }) {
  const mat = useLave({ chaud, front: 2, vitesse, echelle });
  return <mesh material={mat} {...props}>{children}</mesh>;
}
/** Morceaux projetés, sombres, autour du volcan. */
export function Blocs({ n = 40, forme = 'cone', graine = 4 }) {
  const ref = useRef();
  const geo = useMemo(() => rocher(1, 3, { detail: 2 }), []);
  const m = useMemo(() => { const r = alea(graine); const o = new THREE.Object3D(); return Array.from({ length: n }, () => { const [q, a] = [0.12 + r() * 0.7, r() * 6.283]; o.position.set(q * Math.cos(a), altitude(q, a, forme), q * Math.sin(a)); o.rotation.set(r() * 3, r() * 6, r()); o.scale.setScalar(0.004 + 0.009 * r() * r()); o.updateMatrix(); return o.matrix.clone(); }); }, [n, forme, graine]);
  return <instancedMesh ref={(x) => { ref.current = x; if (x) { m.forEach((q, i) => x.setMatrixAt(i, q)); x.instanceMatrix.needsUpdate = true; } }} args={[geo, undefined, n]} castShadow><meshStandardMaterial color="#3a3230" roughness={0.95} /></instancedMesh>;
}

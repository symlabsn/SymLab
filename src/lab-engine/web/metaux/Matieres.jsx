'use client';
// Matières : lame de métal qui se couvre de rouille, de vert-de-gris ou d'une couche grise ; paille, poudre et
// grenaille qui brûlent d'un bord à l'autre.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { METAUX, OXYDES } from '@/lab-engine/models/metaux/modele';
import { useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { rythme } from '../svt3d/commandes';

const BRUIT = /* glsl */ `
float hb(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vb(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hb(i),hb(i+vec2(1.,0.)),f.x),mix(hb(i+vec2(0.,1.)),hb(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vb(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 relief(vec3 n,float h,float k){vec3 p=-vViewPosition;vec3 dx=dFdx(p),dy=dFdy(p);vec3 r1=cross(dy,n),r2=cross(n,dx);float d=dot(dx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2)*k;return normalize(abs(d)*n-g);}
`;
const COUCHES = {
  fer: ['#6e2c12', '#c4662a', 1, 0.95, 1],
  zinc: ['#949ca1', '#b7bdbd', 0.85, 0.8, 0.22],
  aluminium: ['#c3c9cf', '#cdd3d8', 0.3, 0.45, 0.03],
  plomb: ['#5b5e66', '#7b7f86', 0.9, 0.85, 0.2],
  cuivre: ['#4a2416', '#74402a', 0.92, 0.65, 0.3],
};
function matiereLame(metal, peinte) {
  const c = (h) => new THREE.Color(h);
  const [c1, c2, force, rugueux, relief] = COUCHES[metal];
  const u = {
    uK: { value: 0 }, uV: { value: 0 }, uT: { value: 0 }, uR: { value: 0 }, uP: { value: peinte ? 1 : 0 },
    uC1: { value: c(c1) }, uC2: { value: c(c2) }, uF: { value: force }, uRu: { value: rugueux }, uRe: { value: relief }, uG: { value: metal.length * 3.7 },
  };
  const mat = new THREE.MeshStandardMaterial({ color: METAUX[metal].couleur, metalness: 0.92, roughness: metal === 'plomb' ? 0.5 : 0.3, side: THREE.DoubleSide });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vL;uniform float uK,uV,uT,uR,uP,uF,uRu,uRe,uG;uniform vec3 uC1,uC2;`)
      .replace('void main() {', `${BRUIT}\nvoid main() {`)
      .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
        vec2 q=vL.xy+uG;
        float gros=clamp((fb(q*2.6)-.24)/.5,0.,1.);
        float coul=fb(vec2(q.x*8.,q.y*.9));
        float champ=gros*.72+coul*.28;
        float rayures=fb(vec2(q.x*2.+q.y*3.,(q.y*.55-q.x)*42.));
        float racle=uR*smoothstep(.30,.24,abs(vL.y*.8-vL.x*.9))*smoothstep(.46,.40,abs(vL.x))*smoothstep(.26,.44,rayures+.12);
        float c=smoothstep(1.-uK-.1,1.-uK+.1,champ)*step(.004,uK);
        if(uK>.97)c=1.;
        c*=1.-racle;
        float fin=fb(q*15.);
        vec3 couche=mix(uC1,uC2,smoothstep(.28,.72,fin*.6+coul*.4));
        float v=smoothstep(1.-uV-.12,1.-uV+.12,gros*.55+coul*.45)*step(.01,uV)*(1.-racle);
        couche=mix(couche,mix(vec3(.16,.42,.33),vec3(.44,.72,.60),fin),v);
        float laque=uP*(1.-racle);
        diffuseColor.rgb=mix(diffuseColor.rgb*(.94+.1*fb(vec2(q.x*70.,q.y*2.))),couche,c*uF);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.93,.90),laque);
        if(uT>0.&&gros*.7+fin*.3>1.02-uT*.42)discard;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(roughnessFactor,uRu,c),.42,laque);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor*=(1.-c*min(1.,uF*1.1))*(1.-laque);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=relief(normal,c*uRe*(.35+fin*.8),.035);');
  };
  mat.customProgramCacheKey = () => 'lame-metal';
  return { mat, u };
}
const geoLame = new THREE.BoxGeometry(1, 2, 0.012);
/** Lame de 10 cm × 20 cm, centrée. `etat` : { couvre, vert, percee }, `gratte`, `peinte`. */
export function LameMetal({ metal, etat, gratte, peinte = false }) {
  const { mat, u } = useMemo(() => matiereLame(metal, peinte), [metal, peinte]);
  useEffect(() => () => mat.dispose(), [mat]);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    const but = { uK: etat.couvre, uV: etat.vert, uT: etat.percee ? 1 : 0, uR: gratte ? 1 : 0 };
    let bouge = false;
    for (const [k, b] of Object.entries(but)) {
      const x = u[k].value;
      if (x === b) continue;
      const y = anime ? THREE.MathUtils.damp(x, b, 1.6, Math.min(dt, 0.08) * rythme()) : b;
      u[k].value = Math.abs(y - b) < 0.004 ? b : y;
      bouge = true;
    }
    if (bouge) invalidate();
  });
  return <mesh geometry={geoLame} material={mat} castShadow receiveShadow />;
}

// ——— Métaux divisés dans la coupelle ———————————————————————————————————————————————————————————
export const FEU = { fer: ['#ff8a2e', 1.5], aluminium: ['#ffffff', 5], zinc: ['#a6f2e0', 1.8], cuivre: ['#ff5a22', 0.35], plomb: ['#ffb070', 0.25] };
function matiereFeu(metal) {
  const f = new THREE.Color(FEU[metal][0]);
  const k = { fer: 4, aluminium: 9, zinc: 3, cuivre: 0.8, plomb: 0.3 }[metal];
  const u = { uX: { value: 0 }, uChaud: { value: 0 }, uRr: { value: 0.4 }, uOx: { value: new THREE.Color(OXYDES[metal].couleur) }, uFeu: { value: new THREE.Vector3(f.r * k, f.g * k, f.b * k) } };
  const mat = new THREE.MeshStandardMaterial({ color: METAUX[metal].couleur, metalness: metal === 'aluminium' ? 0.45 : 0.8, roughness: 0.42 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      vL=(instanceMatrix*vec4(position,1.)).xyz;
      #else
      vL=position;
      #endif`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vL;uniform float uX,uChaud,uRr;uniform vec3 uOx,uFeu;')
      .replace('void main() {', `${BRUIT}\nvoid main() {`)
      .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
        float lieu=.5-.5*vL.x/uRr+(fb(vL.xz*7.+vL.y*5.)-.5)*.35;
        float av=uX*1.4-.2-lieu;
        float brule=smoothstep(0.,.1,av)*step(.001,uX);
        if(uX>.995)brule=1.;
        float front=uChaud*step(.001,uX)*exp(-pow((av-.02)/.13,2.));
        diffuseColor.rgb=mix(diffuseColor.rgb,uOx*(.72+.5*fb(vL.xz*24.+vL.y*19.)),brule);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.95,brule);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor*=1.-brule;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uFeu*front;');
  };
  mat.customProgramCacheKey = () => 'metal-feu';
  return { mat, u };
}
function geoFils(metal) {
  const r = alea(metal === 'fer' ? 7 : 21);
  const morceaux = [];
  const n = metal === 'fer' ? 95 : 30;
  for (let i = 0; i < n; i++) {
    const pts = [];
    if (metal === 'fer') {
      // Longs fils emmêlés, retenus dans une boule aplatie.
      let p = new THREE.Vector3((r() - 0.5) * 1.3, r() * 0.7, (r() - 0.5) * 1.3);
      let d = new THREE.Vector3(r() - 0.5, (r() - 0.5) * 0.5, r() - 0.5).normalize();
      for (let k = 0; k < 14; k++) {
        pts.push(p.clone());
        d.add(new THREE.Vector3(r() - 0.5, (r() - 0.5) * 0.7, r() - 0.5).multiplyScalar(1.1)).normalize();
        p = p.clone().addScaledVector(d, 0.19);
        const e = Math.hypot(p.x, p.z);
        if (e > 0.95) p.multiplyScalar(0.95 / e);
        p.y = THREE.MathUtils.clamp(p.y, 0.02, 0.85 * Math.sqrt(Math.max(0.05, 1 - e * e)));
      }
    } else {
      // Tournure : copeaux enroulés en ressort.
      const a = r() * 6.28;
      const d = Math.sqrt(r()) * 0.75;
      const [ax, t] = [new THREE.Vector3(r() - 0.5, (r() - 0.5) * 0.5, r() - 0.5).normalize(), 2 + r() * 2.5];
      const b = new THREE.Vector3(0, 1, 0).cross(ax).normalize();
      const c = ax.clone().cross(b);
      const [l, R] = [0.3 + r() * 0.35, 0.09 + r() * 0.06];
      for (let k = 0; k <= 26; k++) {
        const w = (k / 26) * t * 6.28;
        pts.push(new THREE.Vector3(Math.cos(a) * d, 0.12 + r() * 0.004 + (1 - d) * 0.35 * ((i % 3) / 2), Math.sin(a) * d).addScaledVector(ax, (k / 26 - 0.5) * l).addScaledVector(b, Math.cos(w) * R).addScaledVector(c, Math.sin(w) * R));
      }
      pts.forEach((p) => (p.y = Math.max(0.02, p.y)));
    }
    morceaux.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), metal === 'fer' ? 40 : 60, metal === 'fer' ? 0.011 : 0.02, 5));
  }
  return morceaux;
}
function fusionner(l) {
  const [pos, nor, idx] = [[], [], []];
  let o = 0;
  for (const g of l) {
    pos.push(...g.attributes.position.array);
    nor.push(...g.attributes.normal.array);
    for (const i of g.index.array) idx.push(i + o);
    o += g.attributes.position.count;
    g.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}
/** Rayon du contenu de la coupelle pour `masse` grammes (le métal divisé prend beaucoup de place). */
export const rayonContenu = (metal, masse) => ({ fer: 0.27, aluminium: 0.25, zinc: 0.2, cuivre: 0.23, plomb: 0.17 })[metal] * Math.cbrt(masse);
/**
 * Métal divisé posé dans la coupelle : `x` (0 à 1) est la part déjà oxydée, le feu entre par la droite.
 * `surFeu(vif)` : appelé quand la combustion bouge, pour la lumière et les étincelles.
 */
export function MetalDivise({ metal, masse, x, avance }) {
  const { mat, u } = useMemo(() => matiereFeu(metal), [metal]);
  const fils = metal === 'fer' || metal === 'cuivre';
  const geo = useMemo(() => (fils ? fusionner(geoFils(metal)) : new THREE.IcosahedronGeometry(1, metal === 'aluminium' ? 0 : 1)), [metal, fils]);
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);
  const R = rayonContenu(metal, masse);
  const grains = useRef();
  const flaque = useRef();
  const n = { aluminium: 1100, zinc: 70, plomb: 60 }[metal] ?? 0;
  useEffect(() => {
    if (!grains.current) return;
    const r = alea(33);
    const o = new THREE.Object3D();
    const poudre = metal === 'aluminium';
    for (let i = 0; i < n; i++) {
      const [a, d, h] = [r() * 6.283, Math.sqrt(r()), r()];
      const s = R * (poudre ? 0.045 + r() * 0.03 : 0.12 + r() * 0.07);
      o.position.set(Math.cos(a) * d * R, (1 - d) * R * 0.5 * (poudre ? 0.75 + 0.25 * h : h) + s * 0.6, Math.sin(a) * d * R);
      o.rotation.set(r() * 6, r() * 6, r() * 6);
      o.scale.set(s, s * (poudre ? 0.8 : 0.6 + r() * 0.5), s * (0.8 + r() * 0.5));
      o.updateMatrix();
      grains.current.setMatrixAt(i, o.matrix);
    }
    grains.current.instanceMatrix.needsUpdate = true;
  }, [metal, n, R]);
  useFrame(() => {
    const v = avance.current;
    u.uX.value = v.x;
    u.uChaud.value = v.vif;
    u.uRr.value = fils ? 1 : R;
    // Plomb et zinc : le métal fond et s'étale avant de donner la poudre d'oxyde.
    if (flaque.current) {
      const k = THREE.MathUtils.smoothstep(v.x, 0.02, 0.25);
      flaque.current.scale.set(R * 0.98, Math.max(0.001, 0.13 * R * k), R * 0.98);
      flaque.current.visible = k > 0.02;
      grains.current.scale.set(1, 1 - 0.55 * k, 1);
    }
  });
  return (
    <group key={metal}>
      {fils ? (
        <mesh geometry={geo} material={mat} scale={R} castShadow receiveShadow />
      ) : (
        <instancedMesh ref={grains} args={[geo, mat, n]} castShadow receiveShadow frustumCulled={false} />
      )}
      {(metal === 'plomb' || metal === 'zinc') && (
        <mesh ref={flaque} position={[0, 0.004, 0]} receiveShadow visible={x > 0}>
          <sphereGeometry args={[1, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={x >= 1 ? OXYDES[metal].couleur : '#b9bec6'} metalness={x >= 1 ? 0 : 0.95} roughness={x >= 1 ? 0.95 : 0.12} />
        </mesh>
      )}
    </group>
  );
}

'use client';
// Images d'optique calculées point par point : image reçue par un écran (échelle, retournement, flou de
// mise au point) et vue à travers une lentille mince. Les textures sont dessinées ici.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { TEMPS } from '../svt3d/Ambiance';
import { une } from '../commun/mesures';

const VS = 'varying vec2 vUv; varying vec3 vP; varying vec3 vCam; void main(){ vUv = uv; vP = position; vCam = (inverse(modelMatrix)*vec4(cameraPosition,1.0)).xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
/* Lecture de l'objet ; la flamme ondule quand vive = 1. */
const LIRE = `uniform sampler2D map; uniform float uTemps; uniform float vive;
vec3 lire(vec2 u){
  if (vive > 0.5) { float h = max(0.0, u.y - 0.34); u.x += h*h*0.55*(sin(uTemps*7.0 + u.y*9.0)*0.35 + sin(uTemps*11.3 + 1.7)*0.18); u.y -= h*0.07*sin(uTemps*5.3); }
  if (u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0) return vec3(0.0);
  return texture2D(map, u).rgb;
}`;
const FS_ECRAN = `varying vec2 vUv; uniform vec2 dims; uniform vec2 objet; uniform float sens; uniform float flou; uniform float force; uniform vec3 fond; uniform float grille;
${LIRE}
float hasard(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec2 p = (vUv - 0.5)*dims;
  vec3 s = vec3(0.0);
  float a0 = flou > 0.02 ? hasard(gl_FragCoord.xy)*6.2832 : 0.0;
  for (int i = 0; i < 40; i++) {
    float r = sqrt((float(i) + 0.5)/40.0)*flou;
    float a = a0 + float(i)*2.399963;
    s += lire(sens*(p + r*vec2(cos(a), sin(a)))/objet + 0.5);
  }
  vec3 c = fond + s*force/40.0;
  if (grille > 0.0) { vec2 g = abs(fract(p - 0.5) - 0.5); vec2 w = fwidth(p); float t = 1.0 - min(smoothstep(0.0, w.x*1.3, g.x), smoothstep(0.0, w.y*1.3, g.y)); c = mix(c, vec3(0.20,0.36,0.55), t*grille); }
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
const FS_LENTILLE = `varying vec3 vP; varying vec3 vCam; uniform float f; uniform float oa; uniform float cote; uniform vec3 mur;
${LIRE}
void main(){
  if (vCam.z <= 0.02) { gl_FragColor = vec4(0.75,0.88,0.95,0.10); return; }
  vec2 s = (vP.xy - vCam.xy)/vCam.z;
  vec2 o = vP.xy + (s - vP.xy/f)*oa;
  vec3 c = lire(o/cote + 0.5)*1.5;
  float cache = step(max(abs(o.x), abs(o.y)), cote*0.62);
  c += mix(mur, vec3(0.012,0.014,0.018), cache);
  float r = length(vP.xy);
  gl_FragColor = vec4(c + vec3(0.015,0.03,0.04), 1.0);
  #include <colorspace_fragment>
}`;

/** Texture dessinée une fois. */
export function toile(cle, l, h, dessiner) {
  return une(`toile-${cle}`, () => {
    const c = document.createElement('canvas');
    c.width = l;
    c.height = h;
    dessiner(c.getContext('2d'), l, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
}
/** Diapositives carrées de 8 cm : la lettre ou la flamme mesure 6 cm. */
export const diapo = (id) =>
  id === 'bougie'
    ? toile('bougie', 512, 512, (g, l) => {
        g.fillStyle = '#000';
        g.fillRect(0, 0, l, l);
        const cire = g.createLinearGradient(0, l * 0.66, 0, l * 0.9);
        cire.addColorStop(0, '#7d6a45');
        cire.addColorStop(1, '#2c2416');
        g.fillStyle = cire;
        g.fillRect(l * 0.4, l * 0.66, l * 0.2, l * 0.22);
        g.save();
        g.translate(l / 2, l * 0.64);
        for (const [k, c] of [[1.12, 'rgba(255,120,20,0.35)'], [1, '#ff9d2e'], [0.82, '#ffc94f'], [0.6, '#fff1bd']]) {
          g.fillStyle = c;
          g.beginPath();
          g.moveTo(0, -l * 0.52 * k);
          g.bezierCurveTo(l * 0.05 * k, -l * 0.34 * k, l * 0.12 * k, -l * 0.18 * k, l * 0.085 * k, -l * 0.05 * k);
          g.bezierCurveTo(l * 0.06 * k, l * 0.03, -l * 0.06 * k, l * 0.03, -l * 0.085 * k, -l * 0.05 * k);
          g.bezierCurveTo(-l * 0.12 * k, -l * 0.18 * k, -l * 0.05 * k, -l * 0.34 * k, 0, -l * 0.52 * k);
          g.fill();
        }
        const bleu = g.createRadialGradient(0, 0, 0, 0, 0, l * 0.09);
        bleu.addColorStop(0, 'rgba(50,90,255,0.9)');
        bleu.addColorStop(1, 'rgba(50,90,255,0)');
        g.fillStyle = bleu;
        g.fillRect(-l * 0.1, -l * 0.08, l * 0.2, l * 0.14);
        g.restore();
        g.strokeStyle = '#1a1208';
        g.lineWidth = l * 0.014;
        g.beginPath();
        g.moveTo(l / 2, l * 0.67);
        g.lineTo(l / 2 + 4, l * 0.56);
        g.stroke();
      })
    : toile('lettre', 512, 512, (g, l) => {
        g.fillStyle = '#000';
        g.fillRect(0, 0, l, l);
        const d = g.createRadialGradient(l / 2, l / 2, 0, l / 2, l / 2, l * 0.5);
        d.addColorStop(0, '#fff3c4');
        d.addColorStop(1, '#ffc24a');
        g.fillStyle = d;
        const [x, y, h] = [l * 0.29, l * 0.125, l * 0.75];
        g.fillRect(x, y, h * 0.22, h);
        g.fillRect(x, y, h * 0.62, h * 0.21);
        g.fillRect(x, y + h * 0.38, h * 0.5, h * 0.19);
      });

function useUniformes(valeurs) {
  const { invalidate } = useThree();
  const u = useMemo(() => {
    const o = { uTemps: TEMPS };
    for (const [k, v] of Object.entries(valeurs)) o[k] = { value: v };
    return o;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    for (const [k, v] of Object.entries(valeurs)) u[k].value = v;
    invalidate();
  });
  return u;
}
/**
 * Plan de `l` × `h` unités qui montre `map`. `dims` : taille du plan en cm ; `objet` : taille de la figure
 * en cm ; `flou` : rayon de la tache d'un point en cm ; `sens` = −1 : image renversée.
 */
export function ImageRecue({ l, h, map, dims, objet, sens = 1, flou = 0, force = 1, fond = '#000000', grille = 0, vive = false, face = THREE.FrontSide, ...props }) {
  const u = useUniformes({ map, dims: new THREE.Vector2(...dims), objet: new THREE.Vector2(...objet), sens, force, fond: new THREE.Color(fond), grille, vive: vive ? 1 : 0, flou });
  return (
    <mesh {...props}>
      <planeGeometry args={[l, h]} />
      <shaderMaterial vertexShader={VS} fragmentShader={FS_ECRAN} uniforms={u} side={face} toneMapped={false} />
    </mesh>
  );
}
/** Ce qu'on voit à travers une lentille mince placée dans le plan du disque, l'objet étant derrière elle. */
export function VueLentille({ rayon, f, oa, cote, map, vive = false, mur = '#0a0d13', ...props }) {
  const u = useUniformes({ map, f, oa, cote, vive: vive ? 1 : 0, mur: new THREE.Color(mur) });
  return (
    <mesh {...props} renderOrder={4}>
      <circleGeometry args={[rayon, 56]} />
      <shaderMaterial vertexShader={VS} fragmentShader={FS_LENTILLE} uniforms={u} transparent side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}
/** Lentille de verre : `centre` et `bord`, demi-épaisseurs ; axe le long de z. */
export function VerreLentille({ rayon, centre, bord }) {
  const geo = useMemo(() => {
    const n = 18;
    const p = [];
    for (let i = 0; i <= n; i++) {
      const r = (rayon * i) / n;
      p.push(new THREE.Vector2(r, centre + (bord - centre) * (r / rayon) ** 2));
    }
    for (let i = n; i >= 0; i--) p.push(new THREE.Vector2(p[i].x, -p[i].y));
    return new THREE.LatheGeometry(p, 56).rotateX(Math.PI / 2);
  }, [rayon, centre, bord]);
  useEffect(() => () => geo.dispose(), [geo]);
  const mat = une('verre-lentille', () => new THREE.MeshPhysicalMaterial({ color: '#dff2fb', roughness: 0.03, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0.2, envMapIntensity: 2.6, side: THREE.DoubleSide, depthWrite: false }));
  return <mesh geometry={geo} material={mat} renderOrder={6} />;
}
/** Redemande une image tant que quelque chose bouge dans la texture (flamme). */
export function Battement({ on }) {
  useFrame(({ invalidate }) => {
    if (on) invalidate();
  });
  return null;
}

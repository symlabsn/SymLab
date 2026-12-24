'use client';
// Soleil, Terre et Lune éclairés par un vrai Soleil étendu : ombre et pénombre calculées en chaque point.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { textureLune } from '../lumiere/Objets';
import { alea, fbm3 } from '../svt3d/bruit';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { TERRES } from './terres';

let terre;
/** Planisphère peint : océans, continents (contours Natural Earth), déserts, forêts, glaces, nuages. */
export function textureTerre() {
  if (terre) return terre;
  const [l, h] = [1024, 512];
  const c = document.createElement('canvas');
  c.width = l;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#000';
  g.fillRect(0, 0, l, h);
  g.fillStyle = '#fff';
  g.beginPath();
  for (const t of TERRES) {
    // une côte qui franchit le méridien 180° est déroulée puis dessinée des deux côtés de la carte
    const lon = [t[0]];
    for (let i = 2; i < t.length; i += 2) lon.push(t[i] + 360 * Math.round((lon[lon.length - 1] - t[i]) / 360));
    const tour = Math.abs(lon[lon.length - 1] - lon[0]) > 180;
    for (const d of [-360, 0, 360]) {
      if (tour) g.moveTo(((lon[0] + d + 180) / 360) * l, h);
      lon.forEach((x, i) => g[i || tour ? 'lineTo' : 'moveTo'](((x + d + 180) / 360) * l, ((90 - t[2 * i + 1]) / 180) * h));
      if (tour) g.lineTo(((lon[lon.length - 1] + d + 180) / 360) * l, h);
      g.closePath();
    }
  }
  g.fill();
  const im = g.getImageData(0, 0, l, h);
  const D = im.data;
  const mel = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
  const b01 = (x) => Math.max(0, Math.min(1, x));
  for (let j = 0; j < h; j++) {
    const lat = 90 - ((j + 0.5) / h) * 180;
    const p = (lat * Math.PI) / 180;
    for (let i = 0; i < l; i++) {
      const lon = ((i + 0.5) / l) * 2 * Math.PI;
      const [x, y, z] = [Math.cos(p) * Math.cos(lon), Math.sin(p), Math.cos(p) * Math.sin(lon)];
      const n = fbm3(x * 5 + 9, y * 5, z * 5, 4);
      const k = (j * l + i) * 4;
      const sol = D[k] / 255;
      const A = Math.abs(lat);
      // forêts à l'équateur, déserts vers 25°, forêts tempérées, toundra puis glace
      let t = mel([46, 98, 42], [201, 170, 112], b01((A - 9 - n * 9) / 8));
      t = mel(t, [98, 122, 62], b01((A - 32 - n * 8) / 9));
      t = mel(t, [122, 124, 100], b01((A - 56 - n * 6) / 8));
      t = mel(t, [238, 243, 247], b01((A - 68 - n * 8) / 5));
      t = t.map((v) => v * (0.88 + n * 0.5));
      let m = mel([16, 58, 112], [30, 92, 140], b01(0.5 + n));
      m = mel(m, [226, 236, 244], b01((A - 76 - n * 10) / 4));
      const nu = b01((fbm3(x * 3.2 + n, y * 6.5 + 20, z * 3.2, 5) + 0.02) * 3.4) * 0.85;
      const v = mel(mel(m, t, sol), [250, 252, 255], nu);
      D[k] = v[0];
      D[k + 1] = v[1];
      D[k + 2] = v[2];
    }
  }
  g.putImageData(im, 0, 0);
  terre = new THREE.CanvasTexture(c);
  terre.colorSpace = THREE.SRGBColorSpace;
  terre.anisotropy = 8;
  terre.wrapS = THREE.RepeatWrapping;
  return terre;
}

/** Part cachée d'un disque lumineux de rayon a par un disque de rayon b, centres écartés de c. */
export const RECOUVRE = `
float recouvre(float a, float b, float c){
  if(c >= a+b) return 0.0;
  if(c <= abs(a-b)) return b >= a ? 1.0 : b*b/(a*a);
  float u = acos(clamp((c*c+a*a-b*b)/(2.0*c*a),-1.0,1.0));
  float v = acos(clamp((c*c+b*b-a*a)/(2.0*c*b),-1.0,1.0));
  float t = 0.5*sqrt(max(0.0,(-c+a+b)*(c+a-b)*(c-a+b)*(c+a+b)));
  return (a*a*u + b*b*v - t)/(3.14159265*a*a);
}`;
const VS = 'varying vec3 vP; varying vec3 vN; varying vec2 vU; void main(){ vU = uv; vP = (modelMatrix*vec4(position,1.0)).xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.0); }';
const FS = `${RECOUVRE}
uniform sampler2D carte; uniform vec3 S; uniform float rs; uniform vec3 O; uniform float ro; uniform vec3 rouge; uniform float air; uniform float nuit;
varying vec3 vP; varying vec3 vN; varying vec2 vU;
void main(){
  vec3 t = texture2D(carte, vU).rgb;
  vec3 n = normalize(vN);
  vec3 ls = S - vP; float ds = length(ls); ls /= ds;
  vec3 lo = O - vP; float d2 = length(lo); lo /= d2;
  float cache = dot(ls,lo) > 0.0 ? recouvre(asin(rs/ds), asin(min(1.0,ro/d2)), acos(clamp(dot(ls,lo),-1.0,1.0))) : 0.0;
  float jour = smoothstep(-0.03, 0.12, dot(n,ls)) * (0.25 + 0.75*max(0.0,dot(n,ls)));
  vec3 c = t * jour * (1.0-cache) * 1.7 + t * nuit + t * rouge * jour * smoothstep(0.75,1.0,cache);
  vec3 vue = normalize(cameraPosition - vP);
  float bord = pow(1.0 - max(0.0, dot(n,vue)), 2.6);
  c += vec3(0.25,0.5,1.0) * bord * air * (0.06 + jour*(1.0-cache));
  gl_FragColor = vec4(c,1.0);
  #include <colorspace_fragment>
}`;
function useAstre(carte, u) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VS,
        fragmentShader: FS,
        uniforms: { carte: { value: carte }, S: { value: new THREE.Vector3() }, rs: { value: 1 }, O: { value: new THREE.Vector3() }, ro: { value: 0 }, rouge: { value: new THREE.Color('#000') }, air: { value: 0 }, nuit: { value: 0.03 } },
      }),
    [carte],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  useEffect(() => {
    mat.uniforms.S.value.set(...u.S);
    mat.uniforms.rs.value = u.rs;
    mat.uniforms.ro.value = u.ro;
    mat.uniforms.rouge.value.set(u.rouge ?? '#000');
    mat.uniforms.air.value = u.air ?? 0;
    mat.uniforms.nuit.value = u.nuit ?? 0.03;
    if (u.O) mat.uniforms.O.value.set(...u.O);
  });
  return mat;
}
/** `ombre` : réf partagée { lune: Vector3 } mise à jour par l'animation de la Lune. */
export function Terre3D({ r, soleil, rs, lune, rl, tourne = true }) {
  const mat = useAstre(textureTerre(), { S: soleil, rs, ro: rl, air: 0.9, nuit: 0.035 });
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    mat.uniforms.O.value.copy(lune.current);
    if (anime && tourne && ref.current) {
      ref.current.rotation.y += Math.min(dt, 0.05) * 0.12 * rythme();
      invalidate();
    }
  });
  return (
    <group rotation={[0, 0, -0.41]}>
      <mesh ref={ref} material={mat} rotation={[0, -1.9, 0]}>
        <sphereGeometry args={[r, 72, 48]} />
      </mesh>
    </group>
  );
}
export function Lune3D({ r, soleil, rs, rt }) {
  const mat = useAstre(textureLune().map, { S: soleil, rs, O: [0, 0, 0], ro: rt, rouge: '#7a2410', nuit: 0.045 });
  return (
    <mesh material={mat}>
      <sphereGeometry args={[r, 48, 32]} />
    </mesh>
  );
}
let lueur;
function textureLueur() {
  if (lueur) return lueur;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const d = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  [[0, 'rgba(255,250,225,1)'], [0.3, 'rgba(255,236,170,0.9)'], [0.36, 'rgba(255,214,120,0.42)'], [0.55, 'rgba(255,180,80,0.14)'], [1, 'rgba(255,150,50,0)']].forEach(([k, v]) => d.addColorStop(k, v));
  g.fillStyle = d;
  g.fillRect(0, 0, 256, 256);
  lueur = new THREE.CanvasTexture(c);
  lueur.colorSpace = THREE.SRGBColorSpace;
  return lueur;
}
export function Soleil3D({ r }) {
  const carte = useMemo(() => textureLueur(), []);
  return (
    <group>
      <mesh>
        <sphereGeometry args={[r, 48, 32]} />
        <meshBasicMaterial color={[2.2, 1.85, 1.15]} toneMapped={false} />
      </mesh>
      <sprite scale={[r * 6.2, r * 6.2, 1]}>
        <spriteMaterial map={carte} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
    </group>
  );
}
export function Etoiles({ n = 900, R = 60 }) {
  const geo = useMemo(() => {
    const r = alea(4);
    const [p, c] = [[], []];
    for (let i = 0; i < n; i++) {
      const z = r() * 2 - 1;
      const a = r() * Math.PI * 2;
      const s = Math.sqrt(1 - z * z);
      p.push(R * s * Math.cos(a), R * z, R * s * Math.sin(a));
      const k = 0.25 + r() ** 3 * 0.9;
      c.push(k, k * (0.9 + r() * 0.1), k * (0.85 + r() * 0.2));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    return g;
  }, [n, R]);
  return (
    <points geometry={geo} frustumCulled={false}>
      <pointsMaterial size={2.2} sizeAttenuation={false} vertexColors toneMapped={false} />
    </points>
  );
}

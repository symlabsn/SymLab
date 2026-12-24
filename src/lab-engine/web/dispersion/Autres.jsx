'use client';
// Postes « Disque de Newton », « Objets sous des lampes de couleur » et « Arc-en-ciel ».
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ARC, LUMIERES, OBJETS, goutte, melange, parait } from '@/lab-engine/models/dispersion/modele';
import { fr } from '@/lab-engine/core/atelier';
import { Pluie } from '../cadre/pieces';
import { une } from '../commun/mesures';
import { Tablette } from '../lentilles/Banc';
import { Faisceau, Projecteur } from '../optique/Penombre';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Etiquette, Exterieur, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Maison } from '../svt3d/village';
import { fbm2 } from '../svt3d/bruit';

/* ---------- Disque de Newton ---------- */
export const SECTEURS = ['#e5231b', '#f47b16', '#f8d90f', '#22a63a', '#1f8fe0', '#2c3fb0', '#7a2a9e'];
const FD = `
uniform vec3 c[7]; uniform float a; uniform float flou; varying vec2 vUv;
vec3 lire(float t){ t = fract(t)*7.0; int k = int(floor(t)); vec3 v = c[0];
  for(int j=0;j<7;j++) if(j==k) v = c[j];
  return v; }
void main(){
  vec2 p = vUv*2.0-1.0; float r = length(p);
  float t = atan(p.y,p.x)/6.28318530718 - a;
  vec3 s = vec3(0.0);
  for(int j=0;j<42;j++) s += lire(t + flou*(float(j)+0.5)/42.0);
  s /= 42.0;
  if(r>0.955) s = vec3(0.78); if(r<0.1) s = vec3(0.32);
  s *= 0.93 + 0.07*smoothstep(0.1,0.9,r);
  gl_FragColor = vec4(s,1.0);
  #include <colorspace_fragment>
}`;
export function PosteNewton({ m, actions, sel }) {
  const tour = useRef(0);
  const { anime } = useAmbiance();
  const u = useMemo(() => {
    // Teintes corrigées pour que leur moyenne soit neutre : c'est ce que fait un disque bien réglé.
    const c = SECTEURS.map((h) => new THREE.Color(h));
    const moy = c.reduce((s, x) => s.add(x), new THREE.Color(0, 0, 0)).multiplyScalar(1 / 7);
    const k = c.map((x) => new THREE.Vector3((x.r * 0.6) / moy.r, (x.g * 0.6) / moy.g, (x.b * 0.6) / moy.b));
    return { c: { value: k.map((v) => v.clampScalar(0, 1.9)) }, a: { value: 0 }, flou: { value: 0 } };
  }, []);
  u.flou.value = melange(m.vitesse);
  useFrame((_, dt) => {
    if (!anime) return;
    // La rotation dessinée est ralentie : un écran à 60 images par seconde donnerait un faux sens de rotation.
    tour.current += Math.min(dt, 0.05) * Math.min(m.vitesse, 3 + m.vitesse * 0.1);
    u.a.value = tour.current;
  });
  const ecran = useToile(
    (g, l, h) => {
      g.fillStyle = '#0d1a14';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#7dff9a';
      g.textAlign = 'center';
      g.font = '800 88px ui-monospace, monospace';
      g.fillText(`${m.vitesse}`, l / 2, h * 0.58);
      g.font = '600 34px system-ui';
      g.fillText('tours par seconde', l / 2, h * 0.85);
    },
    `v${m.vitesse}`,
    384,
    192,
  );
  return (
    <>
      <Interactif nom="Disque de Newton" position={[0, 0, -0.4]} rayon={0.2} halo={false} hauteurNom={3.5} actif={sel === 'disque-newton'} onSelect={() => actions.voir('disque-newton')}>
        <mesh position={[0, 0.06, -0.3]} material={plastiqueNoir()} castShadow receiveShadow>
          <boxGeometry args={[1.5, 0.12, 1]} />
        </mesh>
        <mesh position={[0, 1, -0.32]} material={inox()} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 1.9, 18]} />
        </mesh>
        <mesh position={[0, 1.95, -0.3]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.6, 36]} />
          <meshStandardMaterial color="#2f5fa8" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.95, 0.06]} rotation={[Math.PI / 2, 0, 0]} material={inox()}>
          <cylinderGeometry args={[0.05, 0.05, 0.14, 18]} />
        </mesh>
        <mesh position={[0, 1.95, 0.1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[1.32, 1.32, 0.03, 72]} />
          <meshStandardMaterial color="#cfcfcf" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.95, 0.118]}>
          <circleGeometry args={[1.31, 72]} />
          <shaderMaterial uniforms={u} vertexShader="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }" fragmentShader={FD} />
        </mesh>
        <mesh position={[0, 1.95, 0.13]} rotation={[Math.PI / 2, 0, 0]} material={inox()}>
          <cylinderGeometry args={[0.09, 0.09, 0.05, 6]} />
        </mesh>
      </Interactif>
      <Interactif nom="Variateur de vitesse" position={[1.75, 0, 0.9]} rotation={[0, -0.2, 0]} rayon={0.2} halo={false} hauteurNom={1.25} onSelect={() => actions.regler({ vitesse: m.vitesse >= 30 ? 0 : m.vitesse + 5 })}>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.72, 0.6]} />
          <meshStandardMaterial color="#e6e8ec" roughness={0.5} />
        </mesh>
        <mesh position={[-0.2, 0.42, 0.302]}>
          <planeGeometry args={[0.74, 0.37]} />
          <meshBasicMaterial map={ecran} toneMapped={false} />
        </mesh>
        <group position={[0.42, 0.42, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh material={plastiqueNoir()}>
            <cylinderGeometry args={[0.13, 0.14, 0.08, 28]} />
          </mesh>
          <mesh position={[Math.sin(-2.2 + m.vitesse * 0.147) * 0.08, 0.045, -Math.cos(-2.2 + m.vitesse * 0.147) * 0.08]}>
            <boxGeometry args={[0.03, 0.02, 0.03]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      </Interactif>
      <Etiquette position={[0, 0.42, 0.55]} variante="fg-mesure">{`On voit : ${parait(m.vitesse)}`}</Etiquette>
    </>
  );
}

/* ---------- Objets colorés ---------- */
const teinte = ([r, v, b]) => new THREE.Color(r, v, b);
const mat = (id, k = 0, o = {}) => une(`obj-${id}-${k}`, () => new THREE.MeshPhysicalMaterial({ color: teinte(OBJETS[id].renvoie[k]), roughness: 0.6, side: THREE.DoubleSide, ...o }));
function geoTomate() {
  const g = new THREE.SphereGeometry(0.42, 64, 40);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const a = Math.atan2(z, x);
    const h = y / 0.42;
    const k = 1 + 0.045 * Math.cos(5 * a) * Math.max(0, h) + 0.03 * Math.cos(5 * a);
    p.setXYZ(i, x * k, y * 0.78 - 0.09 * Math.exp(-((x * x + z * z) / 0.012)) * Math.sign(h), z * k);
  }
  g.computeVertexNormals();
  return g;
}
function geoCitron() {
  const g = new THREE.SphereGeometry(0.3, 72, 56).rotateZ(Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const u = x / 0.3;
    const bout = 0.16 * Math.exp(-((1 - Math.abs(u)) / 0.05)) * Math.sign(u);
    const n = 1 + 0.018 * (fbm2(Math.atan2(z, y) * 9, u * 12, { octaves: 2 }) - 0.5);
    p.setXYZ(i, x * 1.22 + bout, y * n, z * n);
  }
  g.computeVertexNormals();
  return g;
}
function geoFeuille() {
  const g = new THREE.PlaneGeometry(1.5, 1, 40, 12).rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getX(i) / 1.5 + 0.5;
    const v = p.getZ(i) * 2;
    const l = 0.2 * Math.sin(Math.PI * t ** 0.8) ** 0.75 * (1 - 0.25 * t);
    p.setXYZ(i, p.getX(i), 0.16 * Math.sin(Math.PI * t) + 0.1 * Math.abs(v) * l * 5 * 0.5 + 0.008 * Math.sin(t * 46 - Math.abs(v) * 6) * Math.abs(v), v * l);
  }
  g.computeVertexNormals();
  return g;
}
/** Tissu suspendu : plis verticaux, bas légèrement évasé. */
function geoPagne() {
  const g = new THREE.PlaneGeometry(1.15, 1.75, 90, 30);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y] = [p.getX(i), p.getY(i)];
    const b = 0.45 + 0.55 * (0.5 - y / 1.75);
    p.setXYZ(i, x * (0.92 + 0.1 * b), y, b * (0.085 * Math.sin(x * 21 + 0.6 * Math.sin(y * 2)) + 0.03 * Math.sin(x * 47 + y)));
  }
  g.computeVertexNormals();
  return g;
}
function Drapeau() {
  const { anime } = useAmbiance();
  const t = useRef(0);
  const g = useMemo(() => [0, 1, 2].map((k) => new THREE.PlaneGeometry(0.42, 0.84, 12, 8).translate(0.21 + 0.42 * k, 0, 0)), []);
  useFrame((_, dt) => {
    if (anime) t.current += Math.min(dt, 0.05);
    g.forEach((x) => {
      const p = x.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.1 * p.getX(i) * Math.sin(p.getX(i) * 5.5 - t.current * 3 + p.getY(i)));
      p.needsUpdate = true;
      x.computeVertexNormals();
    });
  });
  const etoile = useMemo(() => {
    const s = new THREE.Shape();
    for (let k = 0; k < 10; k++) {
      const [a, r] = [(k * Math.PI) / 5 + Math.PI / 2, k % 2 ? 0.05 : 0.13];
      s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    return new THREE.ShapeGeometry(s);
  }, []);
  return (
    <group>
      <mesh position={[0, 0.05, 0]} material={plastiqueNoir()} castShadow>
        <cylinderGeometry args={[0.24, 0.28, 0.1, 30]} />
      </mesh>
      <mesh position={[0, 1.15, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 2.2, 12]} />
      </mesh>
      <group position={[0.02, 1.76, 0]}>
        {g.map((x, k) => <mesh key={k} geometry={x} material={mat('drapeau', k, { roughness: 0.8 })} castShadow />)}
        <mesh geometry={etoile} position={[0.63, 0, 0.08]} material={mat('drapeau', 0, { roughness: 0.8 })} />
      </group>
    </group>
  );
}
/** Place, hauteur du nom et dessin de chaque objet. */
const PLACES = {
  tomate: { p: [-0.75, 0, 1.75], h: 1, dessin: () => (
    <group position={[0, 0.33, 0]}>
      <mesh geometry={une('g-tomate', geoTomate)} material={mat('tomate', 0, { roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.25 })} castShadow receiveShadow />
      {[0, 1, 2, 3, 4].map((k) => (
        <mesh key={k} position={[Math.cos(k * 1.257) * 0.1, 0.3, Math.sin(k * 1.257) * 0.1]} rotation={[0, -k * 1.257, -0.2]} scale={[1.2, 0.16, 0.42]} material={mat('feuille')} castShadow>
          <sphereGeometry args={[0.1, 14, 8]} />
        </mesh>
      ))}
      <mesh position={[0, 0.36, 0]} rotation={[0.2, 0, 0.2]} material={mat('feuille')}>
        <cylinderGeometry args={[0.018, 0.026, 0.14, 10]} />
      </mesh>
    </group>
  ) },
  citron: { p: [0.55, 0, 1.95], h: 0.85, dessin: () => <mesh position={[0, 0.3, 0]} rotation={[0, 0.5, 0.04]} geometry={une('g-citron', geoCitron)} material={mat('citron', 0, { roughness: 0.42, clearcoat: 0.4 })} castShadow receiveShadow /> },
  feuille: { p: [1.85, 0, 1.45], h: 0.8, dessin: () => (
    <group position={[0, 0.03, 0]}>
      {[[0, 0, 0], [0.12, 0.06, 0.75], [-0.04, 0.1, -0.7]].map(([x, y, a], k) => (
        <group key={k} position={[x, y, a * 0.12]} rotation={[0, a, 0]}>
          <mesh geometry={une('g-feuille', geoFeuille)} material={mat('feuille', 0, { roughness: 0.45, clearcoat: 0.3 })} castShadow receiveShadow />
        </group>
      ))}
    </group>
  ) },
  pagne: { p: [-1.3, 0, -0.9], h: 2.9, dessin: () => <Pendu id="pagne" /> },
  boubou: { p: [0, 0, -0.9], h: 2.9, dessin: () => <Pendu id="boubou" /> },
  pantalon: { p: [1.3, 0, -0.9], h: 2.9, dessin: () => <Pendu id="pantalon" /> },
  drapeau: { p: [-2.35, 0, 0.75], h: 2.55, dessin: () => <Drapeau /> },
};
const Pendu = ({ id }) => <mesh position={[0, 1.6, 0]} geometry={une('g-pagne', geoPagne)} material={mat(id, 0, { roughness: 0.92 })} castShadow receiveShadow />;
export function PosteObjets({ m, r, actions }) {
  const c = LUMIERES[m.lumiere].c;
  const css = m.lumiere === 'blanche' ? '#fff6e6' : `#${new THREE.Color(...c).getHexString()}`;
  const lampe = [1.6, 5, 5.2];
  return (
    <>
      <Projecteur de={lampe} vers={[0, 0.8, 0]} intensite={m.lumiere === 'blanche' ? 58 : 64} angle={0.62} penombre={0.5} couleur={css} distance={18} />
      <Faisceau de={une('de-lampe', () => lampe)} vers={une('vers-lampe', () => [0, 0.2, 0])} r0={0.3} r1={3} couleur={css} force={0.05} />
      {/* portant des tissus */}
      {[-2.05, 2.05].map((x) => (
        <mesh key={x} position={[x, 1.3, -0.95]} material={inox()} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 2.6, 12]} />
        </mesh>
      ))}
      <mesh position={[0, 2.5, -0.95]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 4.15, 12]} />
      </mesh>
      {Object.entries(PLACES).map(([id, o]) => (
        <Interactif key={id} nom={OBJETS[id].nom} position={o.p} rayon={0.55} hauteurNom={o.h} actif={m.objet === id} onSelect={() => actions.objet(id)}>
          {o.dessin()}
          {m.objet === id && <Etiquette position={[id === 'drapeau' ? 0.65 : 0, o.h, 0.2]} variante="fg-mesure">{`on voit : ${r.vues.join(', ')}`}</Etiquette>}
        </Interactif>
      ))}
    </>
  );
}

/* ---------- Arc-en-ciel ---------- */
const FA = `
uniform vec3 o; uniform vec3 s; uniform float pluie; uniform float arc; uniform vec3 c[7]; varying vec3 vD;
void main(){
  vec3 d = normalize(vD);
  float voile = pluie*smoothstep(-0.35,0.75,dot(normalize(vec3(d.x,0.0,d.z)),normalize(vec3(o.x,0.0,o.z))))*smoothstep(0.95,0.1,d.y);
  float a = degrees(acos(clamp(dot(d,o),-1.0,1.0)));
  float t = (a-${(ARC.violet - 0.7).toFixed(1)})/${(ARC.rouge - ARC.violet + 1.4).toFixed(1)};
  vec3 col = vec3(0.0);
  for(int j=0;j<7;j++) col += c[j]*exp(-pow((t-(6.5-float(j))/7.0)*7.5,2.0));
  // Second arc, plus large et plus pâle, couleurs inversées ; ciel plus clair sous l'arc.
  float t2 = (a-50.0)/3.6;
  for(int j=0;j<7;j++) col += 0.3*c[j]*exp(-pow((t2-(float(j)+0.5)/7.0)*7.5,2.0));
  col += 0.09*smoothstep(${ARC.violet.toFixed(1)},${(ARC.violet - 9).toFixed(1)},a);
  float bas = smoothstep(-0.02,0.03,d.y);
  float lueur = pow(max(dot(d,s),0.0),260.0) + 3.0*smoothstep(0.99985,0.99995,dot(d,s)) + 0.25*pow(max(dot(d,s),0.0),14.0);
  vec3 gris = vec3(0.1,0.135,0.18);
  gl_FragColor = vec4(gris*voile*0.8 + (col*0.55*arc + vec3(1.0,0.93,0.76)*lueur)*bas, voile*0.8*step(-0.05,d.y));
  #include <colorspace_fragment>
}`;
function Voute({ soleil, pluie, arc }) {
  const ref = useRef();
  const u = useMemo(() => ({ o: { value: new THREE.Vector3() }, s: { value: new THREE.Vector3() }, pluie: { value: 0 }, arc: { value: 0 }, c: { value: ['#ff2d1f', '#ff8a1a', '#ffe22a', '#35d24a', '#3aa0ff', '#4a55e0', '#9a3fd0'].map((h) => new THREE.Color(h)) } }), []);
  u.s.value.set(...soleil).normalize();
  u.o.value.copy(u.s.value).negate();
  u.pluie.value = pluie ? 1 : 0;
  u.arc.value = arc ? 1 : 0;
  useFrame(({ camera }) => ref.current?.position.copy(camera.position));
  return (
    <mesh ref={ref} renderOrder={-5} frustumCulled={false}>
      <sphereGeometry args={[60, 48, 32]} />
      <shaderMaterial uniforms={u} vertexShader="varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }" fragmentShader={FA} side={THREE.BackSide} transparent depthWrite={false} blending={THREE.CustomBlending} blendSrc={THREE.OneFactor} blendDst={THREE.OneMinusSrcAlphaFactor} toneMapped={false} />
    </mesh>
  );
}
/** Objectif grand angle : un arc-en-ciel couvre plus de 80° de largeur. */
function GrandAngle() {
  const { camera, invalidate } = useThree();
  useEffect(() => {
    const avant = camera.fov;
    camera.fov = 66;
    camera.updateProjectionMatrix();
    invalidate();
    return () => {
      camera.fov = avant;
      camera.updateProjectionMatrix();
    };
  }, [camera, invalidate]);
  return null;
}
export function dessinerGoutte(g, l, h) {
  g.fillStyle = '#0f2f57';
  g.fillRect(0, 0, l, h);
  const R = h * 0.33;
  const [cx, cy] = [l * 0.62, h * 0.47];
  const P = ([x, y]) => [cx + x * R, cy - y * R];
  const d = g.createRadialGradient(cx - R * 0.3, cy - R * 0.4, R * 0.1, cx, cy, R);
  d.addColorStop(0, '#9fd3f2');
  d.addColorStop(1, '#3f8cc4');
  g.fillStyle = d;
  g.beginPath();
  g.arc(cx, cy, R, 0, 7);
  g.fill();
  g.lineWidth = h * 0.012;
  const trace = (pts, c) => {
    g.strokeStyle = c;
    g.beginPath();
    pts.forEach((p, k) => g[k ? 'lineTo' : 'moveTo'](...p));
    g.stroke();
  };
  for (const [n, c] of [[1.331, '#ff4a3a'], [1.344, '#b07cff']]) {
    const { angle, points } = goutte(n);
    const [a, b, s] = points.map(P);
    trace([[0, a[1]], a], '#ffffff');
    const L = l * 0.75;
    trace([a, b, s, [s[0] - L * Math.cos((angle * Math.PI) / 180), s[1] + L * Math.sin((angle * Math.PI) / 180)]], c);
  }
  g.fillStyle = '#ffffff';
  g.font = `700 ${h * 0.066}px system-ui`;
  g.fillText('lumière du Soleil', l * 0.02, h * 0.1);
  g.textAlign = 'center';
  g.fillText('goutte d’eau', cx + R * 0.1, h * 0.93);
  g.textAlign = 'left';
  g.fillStyle = '#ff9a8f';
  g.fillText(`rouge : ${fr(ARC.rouge, 0)}°`, l * 0.02, h * 0.52);
  g.fillStyle = '#cfb0ff';
  g.fillText(`violet : ${fr(ARC.violet, 0)}°`, l * 0.02, h * 0.63);
}
const ZONE = (r) => [(r() - 0.5) * 20, 6 - r() * 20];
export function PosteArc({ m, r, extra }) {
  const h = (m.soleil * Math.PI) / 180;
  const soleil = useMemo(() => [0, Math.sin(h), Math.cos(h)], [h]);
  const coupe = useToile(dessinerGoutte, 'goutte', 1024, 700);
  return (
    <>
      <GrandAngle />
      <Exterieur soleil={soleil} sol="savane" etendueOmbres={9} brume={[40, 130]} intensite={m.pluie ? 3.2 : 4.2} />
      <Voute soleil={soleil} pluie={m.pluie} arc={r.arc} />
      <Baobab position={[-8.5, 0, -17]} scale={1.15} />
      <Neem position={[9.5, 0, -14]} scale={1.1} />
      <Neem position={[6, 0, 12]} graine={5} />
      <Maison position={[4.9, 0, -9.5]} rotation={[0, -0.5, 0]} />
      <Maison n={1} position={[8.3, 0, -11]} rotation={[0, -0.9, 0]} />
      <Herbes zone={ZONE} nombre={2600} teintes="verte" hauteur={[0.1, 0.32]} largeur={0.02} />
      <Habitant qui="enfant" allure={1} pose={r.arc ? 'montrer' : 'debout'} position={[0.35, 0, -4.1]} rotation={[0, Math.PI / 2 - 0.1, 0]} />
      <Habitant qui="enfant" allure={2} pose="debout" position={[1.1, 0, -4.4]} rotation={[0, Math.PI / 2 + 0.2, 0]} />
      {m.pluie && (
        <group position={[0, 0, -11]}>
          <Pluie l={26} p={7} haut={9} force={1.7} />
        </group>
      )}
      {extra.goutte && m.regard === 'oppose' && (
        <group position={[-0.95, 0.98, -2.9]} rotation={[-0.1, 0.24, 0]} scale={0.46}>
          <Tablette l={2.6} h={1.78} titre="Dans une goutte">
            <mesh>
              <planeGeometry args={[2.6, 1.78]} />
              <meshBasicMaterial map={coupe} toneMapped={false} />
            </mesh>
          </Tablette>
        </group>
      )}
    </>
  );
}

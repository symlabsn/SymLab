'use client';
// Le globe : Terre d'aujourd'hui ou d'il y a 200 millions d'années. Les blocs continentaux tournent dans le
// matériau de la sphère : pour chaque point, on cherche quel bloc s'y trouvait à l'âge choisi.
import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { BLOCS, LIMITES_TYPEES, ORDRE_PLAQUES, PLAQUES, REGIONS, SEISMES, VOLCANS, depuisPoint, grillePlaques, jadis, placement, plaqueA, versPoint } from '@/lab-engine/models/plaques/donnees';
import { INDICES, TRAJETS } from '@/lab-engine/models/plaques/modele';
import { useToile } from '../paillasse/verres';
import { useAnime } from '../figures/Objets3D';
import { terresDeroulees } from '../optique/terres';
import { Interactif } from '../svt3d/Ambiance';
import { alea, fbm2, fbm3 } from '../svt3d/bruit';
import { COULEURS_LIMITES, prises } from './noms';

const R = 1.62;
const [W, H] = [2048, 1024];
const P = (lon, lat) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];
const tracer = (g) => { g.beginPath(); for (const t of terresDeroulees()) { for (let i = 0; i < t.length; i += 2) { const [x, y] = P(t[i], t[i + 1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); } };
let toiles = null;
/** Terres vues de l'espace (couleur + alpha), numéro du bloc, numéro de la plaque. */
function peindre() {
  if (toiles) return toiles;
  const neuve = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
  const [masque, gm] = neuve();
  gm.fillStyle = '#ffffff'; tracer(gm); gm.fill();
  const [flou, gf] = neuve();
  gf.filter = 'blur(14px)'; gf.drawImage(masque, 0, 0);
  const [m, f] = [gm.getImageData(0, 0, W, H).data, gf.getImageData(0, 0, W, H).data];
  const img = new ImageData(W, H);
  const teinte = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
  const doux = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let y = 0; y < H; y++) {
    const lat = 90 - (y / H) * 180;
    for (let x = 0; x < W; x++) {
      const k = 4 * (y * W + x);
      const a = m[k + 3];
      if (!a && f[k + 3] < 3) { img.data[k + 3] = 0; continue; }
      const lon = (x / W) * 360 - 180;
      const [px, py, pz] = versPoint(lon, lat);
      const n = fbm3(px * 5, py * 5, pz * 5, 4);
      const fin = fbm3(px * 26, py * 26, pz * 26, 3);
      const la = Math.abs(lat) + 7 * n;
      let c = teinte([44, 84, 38], [120, 128, 62], doux(6, 15, la));
      c = teinte(c, [214, 184, 128], doux(13, 20, la) * (1 - doux(30, 37, la)) * (lon > -20 && lon < 78 ? 1 : lon > 112 && lon < 150 ? 0.9 : 0.35));
      c = teinte(c, [88, 116, 58], doux(33, 42, la)); c = teinte(c, [52, 82, 48], doux(48, 55, la)); c = teinte(c, [146, 142, 118], doux(64, 69, la)); c = teinte(c, [243, 247, 250], Math.max(doux(70, 75, la), lon > -56 && lon < -22 && lat > 60 ? 1 : 0, lat < -61 ? 1 : 0));
      const o = 1 + 0.55 * fin + 0.25 * n;
      img.data[k] = c[0] * o; img.data[k + 1] = c[1] * o; img.data[k + 2] = c[2] * o;
      // Alpha : terre au-dessus de 0,5, plateau continental en dessous.
      img.data[k + 3] = a > 127 ? 255 : Math.min(120, f[k + 3] * 0.9);
    }
  }
  const terre = new THREE.DataTexture(img.data, W, H, THREE.RGBAFormat); terre.colorSpace = THREE.SRGBColorSpace; terre.flipY = false; terre.magFilter = terre.minFilter = THREE.LinearFilter; terre.wrapS = THREE.RepeatWrapping; terre.needsUpdate = true;
  const [cb, gb] = neuve(1024, 512);
  gb.imageSmoothingEnabled = false; gb.fillStyle = `rgb(${BLOCS.indexOf('eurasie') * 30},0,0)`; gb.fillRect(0, 0, 1024, 512); gb.scale(0.5, 0.5);
  for (const r of REGIONS) { gb.fillStyle = `rgb(${BLOCS.indexOf(r.bloc) * 30},0,0)`; gb.beginPath(); r.pts.forEach((q, i) => { const [x, y] = P(...q); if (i) gb.lineTo(x, y); else gb.moveTo(x, y); }); gb.fill(); }
  const db = gb.getImageData(0, 0, 1024, 512).data;
  for (let i = 0; i < db.length; i += 4) db[i] = Math.round(db[i] / 30) * 30;
  const plaque = grillePlaques();
  const dp = new Uint8Array(360 * 180 * 4); plaque.forEach((v, i) => { dp[4 * i] = v * 20; dp[4 * i + 3] = 255; });
  const point = (d, w, h) => { const t = new THREE.DataTexture(new Uint8Array(d), w, h, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.NearestFilter; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; return t; };
  toiles = { terre, blocs: point(db, 1024, 512), plaques: point(dp, 360, 180) };
  return toiles;
}
const FRAG = `
uniform sampler2D terre,blocs,plaques;uniform mat3 inv[7];uniform float choisie,frontiere,temps;uniform vec3 soleil;
varying vec3 vP;varying vec3 vN;varying vec3 vV;
const float PI=3.14159265;
vec2 uvDe(vec3 q){return vec2(atan(-q.z,q.x)/(2.*PI)+.5,.5-asin(clamp(q.y,-1.,1.))/PI);}
float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float bn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
 vec3 p=normalize(vP);vec3 sol=vec3(0.);float estTerre=0.,plateau=0.;
 for(int i=0;i<7;i++){vec3 q=inv[i]*p;vec2 u=uvDe(q);float id=floor(textureLod(blocs,u,0.).r*255./30.+.5);if(abs(id-float(i))>.5)continue;vec4 t=textureLod(terre,u,0.);if(t.a>.75){sol=t.rgb;estTerre=1.;break;}plateau=max(plateau,t.a*2.);}
 float n=bn(p*9.)*.6+bn(p*22.)*.4;
 vec3 mer=mix(vec3(.012,.05,.13),vec3(.02,.10,.22),n);mer=mix(mer,vec3(.08,.34,.42),smoothstep(.1,.95,plateau)*.8);
 vec3 c=mix(mer,sol,estTerre);
 if(choisie>=0.){float k=floor(textureLod(plaques,uvDe(p),0.).r*255./20.+.5);if(abs(k-choisie)<.5)c=mix(c,vec3(1.,.72,.12),.36);else c*=.72;}
 vec3 N=normalize(vN);vec3 V=normalize(vV);float d=max(dot(N,soleil),0.);
 vec3 col=c*(.34+1.25*d);
 float s=pow(max(dot(reflect(-soleil,N),V),0.),38.)*(1.-estTerre);col+=vec3(.9,.85,.7)*s*.45;
 float b=pow(1.-max(dot(N,V),0.),3.);col+=vec3(.25,.5,.95)*b*(.35+.5*d);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const VERT = 'varying vec3 vP;varying vec3 vN;varying vec3 vV;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
export const pose = (lon, lat, r = R) => versPoint(lon, lat).map((x) => x * r);
/** Âge affiché, qui rejoint doucement l'âge du modèle. */
function useAge(m) {
  const a = useRef(m.age);
  useAnime((_, dt) => { a.current += (m.age - a.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 5)); if (Math.abs(a.current - m.age) < 0.05) a.current = m.age; });
  return a;
}
function Terre({ m, age }) {
  const mat = useMemo(() => { const t = peindre(); return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { terre: { value: t.terre }, blocs: { value: t.blocs }, plaques: { value: t.plaques }, inv: { value: BLOCS.map(() => new THREE.Matrix3()) }, choisie: { value: -1 }, frontiere: { value: 0 }, temps: { value: 0 }, soleil: { value: new THREE.Vector3(-0.42, 0.5, 0.76).normalize() } } }); }, []);
  const vu = useRef(-1);
  useAnime(() => {
    mat.uniforms.choisie.value = m.plaque && m.age < 1 && m.geste === 'plaque' ? ORDRE_PLAQUES.indexOf(m.plaque) : -1;
    if (vu.current === age.current) return;
    vu.current = age.current;
    BLOCS.forEach((b, i) => mat.uniforms.inv.value[i].set(...placement(b, age.current)).transpose());
  });
  return <mesh material={mat}><sphereGeometry args={[R, 128, 96]} /></mesh>;
}
/** Nuages légers et halo de l'atmosphère. */
function Nuages({ force }) {
  const ref = useRef();
  const tex = useMemo(() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); const d = g.createImageData(1024, 512); for (let y = 0; y < 512; y++) for (let x = 0; x < 1024; x++) { const [a, b, e] = versPoint((x / 1024) * 360 - 180, 90 - (y / 512) * 180); const w = fbm3(a * 2 + 9, b * 4, e * 2, 3); const v = fbm3(a * 4 + w * 1.6, b * 7 + w, e * 4, 5); const k = 4 * (y * 1024 + x); d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = Math.max(0, Math.min(1, (v - 0.06) * 3.2)) * 225; } g.putImageData(d, 0, 0); return new THREE.CanvasTexture(c); }, []);
  useAnime((t, dt) => { ref.current.rotation.y = t * 0.006; const o = ref.current.material; o.opacity += (force - o.opacity) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 3)); ref.current.visible = o.opacity > 0.02; });
  return <mesh ref={ref} raycast={() => null} renderOrder={4}><sphereGeometry args={[R * 1.012, 96, 64]} /><meshStandardMaterial map={tex} transparent depthWrite={false} opacity={force} roughness={1} /></mesh>;
}
const Atmosphere = () => { const mat = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n;varying vec3 v;void main(){float k=pow(clamp(-dot(n,v)*2.1,0.,1.),2.2);gl_FragColor=vec4(.28,.55,1.,1.)*k*.75;}' }), []); return <mesh material={mat} raycast={() => null}><sphereGeometry args={[R * 1.11, 64, 48]} /></mesh>; };
function Etoiles() {
  const g = useMemo(() => { const r = alea(12); const p = []; for (let i = 0; i < 1500; i++) { const [u, a] = [r() * 2 - 1, r() * 6.283]; const q = Math.sqrt(1 - u * u) * 60; p.push(q * Math.cos(a), u * 60, q * Math.sin(a)); } const x = new THREE.BufferGeometry(); x.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return x; }, []);
  return <points geometry={g} raycast={() => null}><pointsMaterial color="#dfe9ff" size={1.6} sizeAttenuation={false} transparent opacity={0.8} /></points>;
}
/** Étiquette collée au globe, cachée quand elle passe derrière. */
function Nom({ lon, lat, de = null, age, children, haut = 1.05, className = '' }) {
  const [ref, div] = [useRef(), useRef()];
  const { camera } = useThree();
  const v = useMemo(() => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], []);
  useFrame(() => {
    if (!ref.current) return;
    const [a, b] = de ? jadis(de, lon, lat, age.current) : [lon, lat];
    ref.current.position.set(...pose(a, b, R * haut));
    if (!div.current) return;
    ref.current.getWorldPosition(v[0]); ref.current.parent.getWorldPosition(v[1]);
    const vu = v[0].clone().sub(v[1]).normalize().dot(v[2].copy(camera.position).sub(v[0]).normalize());
    div.current.style.opacity = vu > 0.12 ? 1 : 0;
  });
  return <group ref={ref}><Html ref={div} center zIndexRange={[20, 0]} className={`sv-etiquette ${className}`} style={{ pointerEvents: 'none' }}>{children}</Html></group>;
}
function Seismes() {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const c = useMemo(() => SEISMES.map(({ prof }) => new THREE.Color(prof < 70 ? '#ffd21f' : prof < 300 ? '#ff8a1f' : '#ff3b2f')), []);
  useAnime((t) => {
    SEISMES.forEach((s, i) => { o.position.set(...pose(s.lon, s.lat, R * 1.004)); o.lookAt(0, 0, 0); const k = 0.0125 * (1 + 0.55 * Math.max(0, Math.sin(t * 2.2 + i * 1.7)) ** 8); o.scale.set(k, k, k * 0.4); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); if (!ref.current.userData.ok) ref.current.setColorAt(i, c[i]); });
    ref.current.userData.ok = true; ref.current.instanceMatrix.needsUpdate = true; if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, SEISMES.length]} raycast={() => null} frustumCulled={false}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial toneMapped={false} /></instancedMesh>;
}
function Volcans() {
  const g = useMemo(() => { const x = new THREE.CylinderGeometry(0.32, 1, 1.5, 12).translate(0, 0.75, 0); x.rotateX(Math.PI / 2); return x; }, []);
  return VOLCANS.map((v) => {
    const p = pose(v.lon, v.lat);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...p).normalize());
    return (
      <group key={v.nom} position={p} quaternion={q} scale={0.032}>
        <mesh geometry={g} raycast={() => null}><meshStandardMaterial color={v.chaud ? '#7a4bd0' : '#5a3a2c'} roughness={0.8} /></mesh>
        <mesh position={[0, 0, 1.5]} raycast={() => null}><sphereGeometry args={[0.42, 12, 10]} /><meshBasicMaterial color="#ff4a16" toneMapped={false} /></mesh>
      </group>
    );
  });
}
const arcs = (pts, r) => { const l = []; for (let i = 1; i < pts.length; i++) { const [a, b] = [new THREE.Vector3(...versPoint(...pts[i - 1])), new THREE.Vector3(...versPoint(...pts[i]))]; const n = Math.max(2, Math.ceil(a.angleTo(b) * 30)); for (let k = i > 1 ? 1 : 0; k <= n; k++) l.push(a.clone().lerp(b, k / n).normalize().multiplyScalar(r).toArray()); } return l; };
function Limites() {
  const l = useMemo(() => LIMITES_TYPEES.map(({ type, pts }) => [type, arcs(pts, R * 1.006)]), []);
  return l.map(([type, pts], i) => <group key={i}><Line points={pts} color="#ffffff" lineWidth={5} transparent opacity={0.55} raycast={() => null} /><Line points={pts.map((p) => p.map((x) => x * 1.001))} color={COULEURS_LIMITES[type]} lineWidth={3} raycast={() => null} /></group>);
}
/** Arc tendu entre les deux villes du trajet. */
function Arc({ m, age, km }) {
  const t = TRAJETS[m.trajet];
  const [ref, pa, pb] = [useRef(), useRef(), useRef()];
  const vu = useRef('');
  const g = useMemo(() => new THREE.BufferGeometry(), []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe14a', toneMapped: false }), []);
  useAnime(() => {
    const k = `${m.trajet}${age.current}`;
    if (vu.current === k) return;
    vu.current = k;
    const [a, b] = [t.a, t.b].map((x) => jadis(x.bloc, x.lon, x.lat, age.current));
    pa.current.position.set(...pose(...a, R * 1.006)); pb.current.position.set(...pose(...b, R * 1.006));
    const [u, v] = [new THREE.Vector3(...versPoint(...a)), new THREE.Vector3(...versPoint(...b))];
    const ang = u.angleTo(v);
    const pts = Array.from({ length: 41 }, (_, i) => { const w = i / 40; return u.clone().multiplyScalar(Math.sin((1 - w) * ang) / Math.sin(ang)).add(v.clone().multiplyScalar(Math.sin(w * ang) / Math.sin(ang))).multiplyScalar(R * (1.008 + 0.22 * Math.sin(Math.PI * w) * Math.min(1, ang))); });
    const n = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.012, 8);
    g.copy(n); n.dispose();
  });
  const milieu = useMemo(() => { const [a, b] = [t.a, t.b].map((x) => new THREE.Vector3(...versPoint(...jadis(x.bloc, x.lon, x.lat, m.age)))); return depuisPoint(a.add(b).normalize().toArray()); }, [t, m.age]);
  return (
    <>
      <mesh ref={ref} geometry={g} material={mat} raycast={() => null} frustumCulled={false} />
      {[pa, pb].map((r, i) => <mesh key={i} ref={r} raycast={() => null}><sphereGeometry args={[0.034, 18, 14]} /><meshBasicMaterial color="#ffe14a" toneMapped={false} /></mesh>)}
      {[t.a, t.b].map((x) => <Nom key={x.nom} lon={x.lon} lat={x.lat} de={x.bloc} age={age} haut={1.07}>{x.nom}</Nom>)}
      <Nom lon={milieu[0]} lat={milieu[1]} age={age} haut={1.27}><b>{`${fr(km, 0)} km`}</b></Nom>
    </>
  );
}
/** Médaillon d'un indice : reptile, feuille ou montagnes. */
function toileIndice(id) {
  const c = document.createElement('canvas'); c.width = c.height = 192; const g = c.getContext('2d');
  g.fillStyle = { mesosaurus: '#fff4d6', glossopteris: '#e9f6dd', montagnes: '#efe9e2' }[id]; g.beginPath(); g.arc(96, 96, 90, 0, 7); g.fill(); g.lineWidth = 9; g.strokeStyle = { mesosaurus: '#b8772a', glossopteris: '#4d8a2c', montagnes: '#7a5c44' }[id]; g.stroke();
  g.lineCap = g.lineJoin = 'round';
  if (id === 'mesosaurus') {
    g.strokeStyle = '#6b4a22'; g.fillStyle = '#6b4a22';
    g.beginPath(); g.moveTo(34, 78); g.lineTo(66, 82); g.lineTo(64, 92); g.lineTo(36, 84); g.fill();
    g.lineWidth = 17; g.beginPath(); g.moveTo(68, 88); g.quadraticCurveTo(96, 84, 112, 98); g.stroke();
    for (let i = 0; i < 14; i++) { const u = i / 13; g.lineWidth = 15 * (1 - u) + 2; g.beginPath(); g.moveTo(112 + 40 * u, 98 + 34 * u * u - 6 * Math.sin(u * 5)); g.lineTo(115 + 40 * u, 100 + 34 * u * u - 6 * Math.sin(u * 5)); g.stroke(); }
    g.lineWidth = 6; for (const [x, y, a, b] of [[80, 92, 70, 118], [84, 84, 78, 62], [108, 102, 98, 128], [110, 92, 116, 68]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(a, b); g.stroke(); g.lineWidth = 3; for (const d of [-7, 0, 7]) { g.beginPath(); g.moveTo(a, b); g.lineTo(a + d, b + (b > y ? 9 : -9)); g.stroke(); } g.lineWidth = 6; }
  } else if (id === 'glossopteris') {
    for (const [a, k] of [[-0.55, 0.85], [0.55, 0.85], [0, 1]]) { g.save(); g.translate(96, 150); g.rotate(a); g.scale(k, k); g.fillStyle = '#5f9a35'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-34, -40, -24, -96, 0, -116); g.bezierCurveTo(24, -96, 34, -40, 0, 0); g.fill(); g.strokeStyle = '#2f5a1c'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -112); g.stroke(); g.lineWidth = 1.6; for (let y = -14; y > -96; y -= 12) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(s * 14, y - 8, s * 19, y - 20); g.stroke(); } g.restore(); }
  } else {
    for (const [x, h, k] of [[56, 74, '#9a8270'], [128, 66, '#8a7361'], [94, 98, '#77604f']]) { g.fillStyle = k; g.beginPath(); g.moveTo(x - 48, 146); g.lineTo(x, 146 - h); g.lineTo(x + 48, 146); g.fill(); g.strokeStyle = 'rgba(255,240,220,.55)'; g.lineWidth = 4; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x - 11 * i, 146 - h + 24 * i); g.quadraticCurveTo(x, 146 - h + 24 * i - 14, x + 11 * i, 146 - h + 24 * i); g.stroke(); } }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function Indices({ m, age, actions }) {
  const tex = useMemo(() => Object.fromEntries(Object.keys(INDICES).map((k) => [k, toileIndice(k)])), []);
  const refs = useRef([]);
  const l = useMemo(() => Object.entries(INDICES).flatMap(([id, x]) => x.lieux.map((p) => ({ id, ...p }))), []);
  useAnime((t) => l.forEach((p, i) => { const r = refs.current[i]; if (!r) return; r.position.set(...pose(...jadis(p.bloc, p.lon, p.lat, age.current), R * 1.05)); const k = m.indice === p.id ? 0.34 + 0.03 * Math.sin(t * 4) : 0.23; r.scale.set(k, k, k); }));
  return l.map((p, i) => <sprite key={i} ref={(x) => { refs.current[i] = x; }} onClick={(ev) => { ev.stopPropagation(); actions.indice(p.id); }} renderOrder={6}><spriteMaterial map={tex[p.id]} transparent alphaTest={0.4} toneMapped={false} /></sprite>);
}
/** Frise du temps : 0 à 200 millions d'années, avec un curseur. */
function Frise({ age }) {
  const tex = useToile((g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.strokeStyle = '#3f5f8a'; g.lineWidth = 6; g.strokeRect(3, 3, l - 6, h - 6);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe14a'; g.font = `800 ${h * 0.26}px system-ui, sans-serif`; g.fillText(age < 1 ? 'Aujourd’hui' : `Il y a ${fr(age, 0)} Ma`, l / 2, h * 0.27);
    const X = (a) => l * (0.93 - (0.86 * a) / 200);
    for (const [a, b, k] of [[200, 145, '#4f9ac9'], [145, 66, '#7cb342'], [66, 0, '#e7b04a']]) { g.fillStyle = k; g.fillRect(X(a), h * 0.52, X(b) - X(a), h * 0.16); }
    g.fillStyle = '#c9d8ea'; g.font = `600 ${h * 0.12}px system-ui, sans-serif`; for (const a of [200, 150, 100, 50, 0]) g.fillText(a, X(a), h * 0.84);
    g.fillStyle = '#ffffff'; g.fillRect(X(age) - 5, h * 0.46, 10, h * 0.28);
  }, `${Math.round(age)}`, 640, 270);
  return <mesh><planeGeometry args={[1.5, 0.633]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>;
}
const CENTRES = { afrique: [20, 8, 'Afrique'], eurasie: [70, 55, 'Eurasie'], 'amerique-nord': [-100, 46, 'Amérique du Nord'], 'amerique-sud': [-60, -8, 'Amérique du Sud'], inde: [78, 17, 'Inde'], australie: [134, -26, 'Australie'], antarctique: [80, -78, 'Antarctique'] };
const C = [0, 1.78, 0];
export function PosteGlobe({ m, r, actions, sel }) {
  const age = useAge(m);
  const prise = prises(actions, sel);
  const g = useRef();
  const auj = m.age < 1;
  const cible = auj ? (m.trajet === 'inde' ? 82 : -18) : 12;
  useAnime((_, dt) => { const vise = -Math.PI / 2 - (cible * Math.PI) / 180; g.current.rotation.y += (vise - g.current.rotation.y) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 1.6)); });
  const toucher = (e) => {
    e.stopPropagation();
    if (e.delta > 4) return;
    const p = g.current.worldToLocal(e.point.clone()).normalize();
    if (m.age < 1) actions.plaque(plaqueA(...depuisPoint(p.toArray()))); else actions.voir('globe-actif');
  };
  const on = (c) => m.calques.includes(c);
  return (
    <>
      <color attach="background" args={['#050a18']} />
      <Etoiles />
      <hemisphereLight args={['#dfe9ff', '#22304a', 0.7]} />
      <directionalLight position={[-4, 6, 7]} intensity={2.4} />
      <group position={C}>
        <group ref={g} rotation={[0, -Math.PI / 2 + 0.3, 0]}>
          <group onClick={toucher}><Terre m={m} age={age} /></group>
          <Nuages force={m.calques.length || !auj || m.geste === 'plaque' ? 0 : 0.85} />
          {auj && on('seismes') && <Seismes />}
          {auj && on('volcans') && <Volcans />}
          {auj && on('plaques') && <Limites />}
          {auj && on('plaques') && ORDRE_PLAQUES.filter((p) => !['cocos', 'caraibe', 'philippines'].includes(p) || m.plaque === p).map((p) => <Nom key={p} lon={PLAQUES[p].nomEn[0]} lat={PLAQUES[p].nomEn[1]} age={age} className={m.plaque === p ? 'is-choisi' : ''}>{PLAQUES[p].nom.replace('plaque ', '').replace(/^(de|des) /, '')}</Nom>)}
          {!auj && Object.entries(CENTRES).map(([b, [lon, lat, nom]]) => <Nom key={b} lon={lon} lat={lat} de={b} age={age}>{nom}</Nom>)}
          {on('fossiles') && <Indices m={m} age={age} actions={actions} />}
          {!(on('seismes') || on('volcans') || on('plaques')) && !on('fossiles') && <Arc m={m} age={age} km={r.ecart} />}
        </group>
        <Atmosphere />
      </group>
      <Interactif {...prise('curseur-temps', { hauteurNom: 0.5 })} position={[-1.62, 0.3, 1]} rotation={[0, 0.2, 0]}>
        <Frise age={m.age} />
      </Interactif>
    </>
  );
}

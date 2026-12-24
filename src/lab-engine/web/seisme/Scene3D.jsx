'use client';
// Séismes et globe : faille qui casse, sismographe, ondes P et S, villes secouées, globe ouvert, carte.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { CLASSES, CONSTRUCTIONS, DUREE_SISMO, LIEUX, ROMAINS, STATIONS, T_RUPTURE, arrivees, charge, degats, distanceStation, energie, intensite, intensiteVille, lieu, rejet, secousse, signal, traverse, ville, aTrouver } from '@/lab-engine/models/seisme/modele';
import { COUCHES, RT, VITESSES, coucheA, jusqua, rayons } from '@/lab-engine/models/seisme/ondes';
import { LIMITES_PLAQUES } from '@/lab-engine/models/planete/plaques';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { Herbes, Neem } from '../svt3d/flore';
import { rocher } from '../svt3d/geometrie';
import { CarteMonde, surCarte, toileMonde } from '../svt3d/planete';
import { enduit, repeter, sol, tole } from '../svt3d/textures';
import { Maison } from '../svt3d/village';
import { Bouffees } from '../svt3d/volcan';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { inox, useToile } from '../paillasse/verres';

const cap = (t) => t[0].toUpperCase() + t.slice(1);
const BOULE = new THREE.SphereGeometry(1, 40, 28);
const COULEURS = { P: '#ff8a3c', S: '#3fa7ff', L: '#8be08b' };
const police = (g, k, h) => { g.font = `${k > 0.07 ? 800 : 700} ${h * k}px system-ui, sans-serif`; };

// ——— Faille
const [FX, FH, FZ] = [4, 2.2, 1.3];
const Y_FOYER = (km) => FH - (km / 70) * FH;
const X_FAILLE = (y) => (y - FH / 2) * 0.5;
const amplitude = (M) => 0.1 + 0.075 * (M - 4);
/** Soulèvement de la surface en x : roches bloquées à la faille, puis relâchées d'un coup. */
function montee(x, t, M) {
  const u = Math.abs(x) / FX;
  const k = t < T_RUPTURE ? u * charge(t) : u + (1 - u) * (1 - Math.exp(-5 * (t - T_RUPTURE)) * Math.cos(22 * (t - T_RUPTURE)));
  return (x < 0 ? -1 : 1) * amplitude(M) * k;
}
function toileCroute() {
  const [W, H] = [1600, 440];
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const h = alea(3);
  ['#5f4a3a', '#8b6a4c', '#b08a5f', '#94785c', '#7d6552', '#a58a6d', '#8a7565'].forEach((k, i) => { const y = [0, 0.05, 0.15, 0.3, 0.44, 0.6, 0.78][i]; g.fillStyle = k; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 16) g.lineTo(x, H * y + (i ? 12 * fbm2(x * 0.006, i * 3, { octaves: 3 }) : 0)); g.lineTo(W, H); g.fill(); });
  for (let i = 0; i < 8000; i++) { g.fillStyle = h() > 0.5 ? 'rgba(255,245,225,.12)' : 'rgba(25,15,10,.17)'; g.fillRect(h() * W, h() * H, 2 + h() * 6, 1.5 + h() * 3); }
  return c;
}
function toileDessus() {
  const [W, H] = [1600, 520];
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const h = alea(8);
  g.fillStyle = '#8f9a55'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { g.fillStyle = ['rgba(200,170,110,.25)', 'rgba(70,95,40,.25)', 'rgba(150,150,80,.25)'][i % 3]; g.fillRect(h() * W, h() * H, 3 + h() * 9, 2 + h() * 6); }
  g.fillStyle = '#c9a77c'; g.fillRect(0, 300, W, 86); g.fillStyle = '#55585d'; g.fillRect(0, 312, W, 62); g.fillStyle = '#f4f4ee'; for (let x = 10; x < W; x += 70) g.fillRect(x, 340, 38, 6);
  return c;
}
function Bloc({ cote, m }) {
  const { geo, base } = useMemo(() => { const g = new THREE.BoxGeometry(FX, FH, 2 * FZ, 44, 8, 2); g.translate((cote * FX) / 2, FH / 2, 0); return { geo: g, base: g.attributes.position.array.slice() }; }, [cote]);
  const mats = useMemo(() => {
    const t = (c) => { const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; x.repeat.set(0.5, 1); x.offset.set(cote < 0 ? 0 : 0.5, 0); return x; };
    const cote3 = new THREE.MeshStandardMaterial({ color: '#80684f', roughness: 0.95 });
    const face = new THREE.MeshStandardMaterial({ map: t(toileCroute()), roughness: 0.95 });
    return [cote3, cote3, new THREE.MeshStandardMaterial({ map: t(toileDessus()), roughness: 1 }), cote3, face, cote3];
  }, [cote]);
  useAnime(() => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const [x, y] = [base[3 * i], base[3 * i + 1]]; const u = Math.abs(x) / FX; p.setXYZ(i, x + X_FAILLE(y) * (1 - u), y + (y > 0.01 ? montee(x === 0 ? cote * 1e-6 : x, m.secondes, m.magnitude) : 0), base[3 * i + 2]); }
    p.needsUpdate = true;
  });
  return <mesh geometry={geo} material={mats} castShadow receiveShadow />;
}
/** Objet posé sur le sol en (x, z) : il suit la surface et tremble. */
function Pose({ x, z, m, penche = 0, children }) {
  const ref = useRef();
  useAnime((t) => { const s = secousse(m.secondes) * 0.02 * (m.magnitude - 3); ref.current.position.set(x + X_FAILLE(FH) * (1 - Math.abs(x) / FX) + s * Math.sin(t * 47 + x), FH + montee(x, m.secondes, m.magnitude) + Math.abs(s * Math.sin(t * 61)), z); ref.current.rotation.z = 0.6 * s * Math.sin(t * 41 + z) + penche * lisse(T_RUPTURE, T_RUPTURE + 1.5, m.secondes); });
  return <group ref={ref}>{children}</group>;
}
function OndesFace({ m }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { f: { value: new THREE.Vector2() }, t: { value: -1 }, k: { value: 1 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec2 f;uniform float t,k;varying vec2 p;void main(){if(t<0.)discard;float d=distance(p,f);vec3 c=vec3(0.);float a=0.;for(int i=0;i<4;i++){float r=(t-float(i)*.42)*1.5;float w=smoothstep(.07,.0,abs(d-r))*step(0.,r);c+=vec3(1.,.5,.18)*w;a+=w;float q=(t-float(i)*.42)*.88;float v=smoothstep(.09,.0,abs(d-q))*step(0.,q);c+=vec3(.25,.65,1.)*v;a+=v;}a*=k*exp(-d*.28);if(a<.02)discard;gl_FragColor=vec4(c/max(a,.001)*k,min(a,.9));}' }), []);
  useAnime(() => { const y = Y_FOYER(m.profondeur); mat.uniforms.f.value.set(X_FAILLE(y), y - FH / 2); mat.uniforms.t.value = m.secondes - T_RUPTURE; mat.uniforms.k.value = 1 - lisse(5, 8, m.secondes - T_RUPTURE); });
  return <mesh material={mat} position={[0, FH / 2, FZ + 0.012]} renderOrder={3}><planeGeometry args={[2 * FX, FH - 0.06]} /></mesh>;
}
function Faille({ m, actions, sel }) {
  const y = Y_FOYER(m.profondeur);
  const casse = m.secondes >= T_RUPTURE;
  const I = intensite(m.magnitude, m.profondeur, 0);
  const foyer = useRef();
  useAnime((t) => { foyer.current.scale.setScalar(casse ? 0.12 + 0.03 * Math.sin(t * 9) : 0.07 + 0.02 * charge(m.secondes)); });
  const ecran = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textBaseline = 'middle'; g.textAlign = 'left';
    const lignes = casse ? [['décalage des roches', `${fr(rejet(m.magnitude), 2)} m`], ['énergie (séisme de magn. 5 = 1)', energie(m.magnitude) >= 1 ? fr(energie(m.magnitude), 0) : fr(energie(m.magnitude), 2)], ['intensité à l’épicentre', ROMAINS[I]]] : [['tension des roches', `${fr(100 * charge(m.secondes), 0)} %`], ['magnitude à venir', fr(m.magnitude, 1)], ['profondeur du foyer', `${m.profondeur} km`]];
    lignes.forEach(([a, b], i) => { g.fillStyle = '#a9bdd6'; police(g, 0.085, h); g.fillText(a, l * 0.05, h * (0.12 + i * 0.31)); g.fillStyle = casse ? '#ffb46b' : '#ffffff'; police(g, 0.14, h); g.fillText(b, l * 0.05, h * (0.26 + i * 0.31)); });
  };
  return (
    <group position={[-0.1, 0.02, 0]}>
      <Interactif nom="Bloc de roches et faille" onSelect={() => actions.auMateriel('bloc-faille')} actif={sel === 'bloc-faille'} halo={false} hauteurNom={3.4}>
        <Bloc cote={-1} m={m} /><Bloc cote={1} m={m} /><OndesFace m={m} />
        <mesh position={[0, FH / 2, FZ + 0.008]} rotation={[0, 0, Math.PI / 2 - Math.atan(0.5)]}><planeGeometry args={[FH * 1.1, casse ? 0.05 : 0.025]} /><meshBasicMaterial color={casse ? '#2a120a' : '#3d2a1e'} /></mesh>
        {[[-3.2, 0.45, 0, 0.3], [-1.7, 0.6, 1, -0.2], [1.5, 0.55, 2, 0.15], [3.1, 0.5, 0, -0.3], [-2.4, -0.75, 2, 0.1], [2.4, -0.8, 1, 0.2]].map(([x, z, n, a], i) => <Pose key={i} x={x} z={z} m={m} penche={I >= 8 ? (i % 2 ? -0.22 : 0.16) * (I - 7) * 0.5 : 0}><group scale={0.27} rotation={[0, a, 0]}><Maison n={n} /></group></Pose>)}
        {[[-0.8, -0.7], [0.75, -0.75], [3.6, 0.0], [-3.7, -0.5]].map(([x, z], i) => <Pose key={i} x={x} z={z} m={m}><group scale={0.17}><Neem /></group></Pose>)}
      </Interactif>
      <Interactif nom="Foyer et épicentre" onSelect={() => actions.auMateriel('reperes-foyer')} actif={sel === 'reperes-foyer'} halo={false} hauteurNom={0.4} position={[X_FAILLE(y), y, FZ + 0.03]}>
        <mesh ref={foyer} geometry={BOULE}><meshStandardMaterial color="#ff4a1a" emissive="#ff3a10" emissiveIntensity={casse ? 1.6 : 0.6} /></mesh>
        <mesh position={[0, (FH - y) / 2, 0]}><boxGeometry args={[0.018, FH - y, 0.01]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <group position={[0, FH - y + amplitude(m.magnitude) * (casse ? 0.4 : 0), 0]}><mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.018, 0.018, 0.6, 10]} /><meshStandardMaterial color="#e8edf2" /></mesh><mesh position={[0.16, 0.5, 0]}><planeGeometry args={[0.32, 0.2]} /><meshStandardMaterial color="#e2332b" side={THREE.DoubleSide} /></mesh></group>
        <Etiquette position={[0.12, -0.24, 0.1]}>{`foyer, ${m.profondeur} km`}</Etiquette><Etiquette position={[0, FH - y + 0.86, 0]}>épicentre</Etiquette>
      </Interactif>
      <Moniteur dessiner={ecran} cle={`${m.magnitude}${m.profondeur}${casse}${Math.round(m.secondes * 5)}`} l={2.4} h={1.5} pied={3.9} position={[2.3, 0, -2.3]} rotation={[0, -0.12, 0]} />
    </group>
  );
}

// ——— Sismographe
const RESSORT = boyau(Array.from({ length: 90 }, (_, i) => [0.13 * Math.cos(i * 0.63), -i / 89, 0.13 * Math.sin(i * 0.63)]), 0.018, 540, 8);
function Sismographe({ m, actions, sel }) {
  const d = distanceStation(m.station);
  const [socle, ressort, tambour, stylo] = [useRef(), useRef(), useRef(), useRef()];
  const pas = Math.round(m.temps * 2) / 2;
  const papier = useToile((g, l, h) => {
    g.fillStyle = '#fdfaf0'; g.fillRect(0, 0, l, h); g.strokeStyle = 'rgba(210,90,60,.28)'; g.lineWidth = 1; for (let x = 0; x < l; x += l / 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += h / 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(l, y); g.stroke(); }
    g.strokeStyle = '#16203a'; g.lineWidth = 3; g.beginPath(); for (let t = 0; t <= pas; t += 0.12) g.lineTo((t / DUREE_SISMO) * l, h * (0.5 + 0.33 * signal(t, d))); g.stroke();
  }, `${m.station}${pas}`, 1400, 380);
  useAnime(() => {
    const s = m.marche ? 0.2 * signal(m.temps, d) : 0;
    socle.current.position.y = s;
    const haut = 2.78 + s; const bas = 1.62;
    ressort.current.position.y = haut; ressort.current.scale.y = haut - bas;
    tambour.current.rotation.y = -Math.PI / 2 - (m.temps / DUREE_SISMO) * 2 * Math.PI;
    stylo.current.position.y = 0;
  });
  const a = arrivees(d);
  const trace = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h);
    const [x0, w, y0] = [l * 0.05, l * 0.91, h * 0.52];
    const X = (t) => x0 + (t / DUREE_SISMO) * w;
    g.strokeStyle = 'rgba(160,190,225,.18)'; g.lineWidth = 1; g.fillStyle = '#a9bdd6'; g.textAlign = 'center'; g.textBaseline = 'middle'; police(g, 0.055, h);
    for (let t = 0; t <= DUREE_SISMO; t += 20) { g.beginPath(); g.moveTo(X(t), h * 0.16); g.lineTo(X(t), h * 0.86); g.stroke(); g.fillText(`${t}`, X(t), h * 0.91); }
    g.textAlign = 'right'; g.fillText('secondes', l * 0.985, h * 0.965); g.textAlign = 'left'; police(g, 0.075, h); g.fillStyle = '#ffffff'; g.fillText(`Sismogramme, ${STATIONS.find((s) => s.id === m.station).nom}`, x0, h * 0.07);
    g.strokeStyle = '#ffe08a'; g.lineWidth = 2.6; g.beginPath(); for (let t = 0; t <= pas; t += 0.12) g.lineTo(X(t), y0 + h * 0.3 * signal(t, d)); g.stroke();
    ['P', 'S', 'L'].forEach((k, i) => { if (pas < a[k]) return; const n = m.noms[k]; g.strokeStyle = n ? (n === k ? COULEURS[k] : '#ff5a5a') : '#cfd9e6'; g.lineWidth = m.groupe === k ? 4 : 2; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(X(a[k]), h * 0.2); g.lineTo(X(a[k]), h * 0.84); g.stroke(); g.setLineDash([]); g.fillStyle = g.strokeStyle; g.textAlign = 'left'; police(g, 0.07, h); g.fillText(n ? n : `${i + 1}`, X(a[k]) + 6, h * (0.17 + 0.0 * i)); });
    if (pas >= DUREE_SISMO) { g.fillStyle = '#ffffff'; g.textAlign = 'left'; police(g, 0.06, h); g.fillText(`S − P = ${fr(a.S - a.P, 1)} s`, x0, h * 0.8); }
  };
  const plan = (g, l, h) => {
    g.fillStyle = '#e9e2c8'; g.fillRect(0, 0, l, h); const k = h / 900; const [cx, cy] = [l * 0.47, h * 0.52];
    g.strokeStyle = 'rgba(90,80,50,.2)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, i * h * 0.1); g.lineTo(l, i * h * 0.1); g.moveTo(i * h * 0.1, 0); g.lineTo(i * h * 0.1, h); g.stroke(); }
    for (const s of STATIONS) { const [x, y] = [cx + s.x * k, cy - s.y * k]; if (m.cercles.includes(s.id)) { g.strokeStyle = '#1f6fd0'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, Math.hypot(s.x, s.y) * k, 0, 6.3); g.stroke(); } g.fillStyle = m.station === s.id ? '#d9541e' : '#16203a'; g.beginPath(); g.moveTo(x, y - h * 0.045); g.lineTo(x + h * 0.04, y + h * 0.03); g.lineTo(x - h * 0.04, y + h * 0.03); g.fill(); police(g, 0.06, h); g.textAlign = 'center'; g.fillText(s.nom.replace('station ', ''), x, y + h * 0.075); }
    if (m.cercles.length === 3) { g.fillStyle = '#e2332b'; g.beginPath(); g.arc(cx, cy, h * 0.03, 0, 6.3); g.fill(); police(g, 0.07, h); g.fillText('épicentre', cx, cy - h * 0.07); }
    g.textAlign = 'left'; g.fillStyle = '#16203a'; police(g, 0.06, h); g.fillText(`cercles : ${m.cercles.length} sur 3`, l * 0.03, h * 0.05); g.fillRect(l * 0.04, h * 0.94, 200 * k, 5); g.fillText('200 km', l * 0.04, h * 0.9);
  };
  return (
    <group position={[-0.3, 0, 0]}>
      <Interactif nom="Sismographe" onSelect={() => actions.auMateriel('sismographe')} actif={sel === 'sismographe'} halo={false} hauteurNom={3.2} position={[-2, 0.25, 0.4]}>
        <group ref={socle}>
          <mesh position={[0, 0.09, 0]} castShadow receiveShadow><boxGeometry args={[2.7, 0.18, 1.5]} /><meshStandardMaterial color="#6d5a48" roughness={0.6} /></mesh>
          <mesh position={[-1.12, 1.5, 0]} material={inox()} castShadow><cylinderGeometry args={[0.07, 0.09, 2.7, 24]} /></mesh><mesh position={[-0.52, 2.8, 0]} material={inox()} castShadow><boxGeometry args={[1.35, 0.1, 0.12]} /></mesh>
          <group position={[0.95, 0.2, 0]}><mesh position={[0, 0.08, 0]} castShadow><cylinderGeometry args={[0.3, 0.36, 0.16, 36]} /><meshStandardMaterial color="#23272d" roughness={0.4} /></mesh><mesh ref={tambour} position={[0, 1.1, 0]} castShadow><cylinderGeometry args={[0.46, 0.46, 1.8, 72, 1, true]} /><meshStandardMaterial map={papier} roughness={0.8} /></mesh>{[0.19, 2.01].map((y) => <mesh key={y} position={[0, y, 0]} material={inox()}><cylinderGeometry args={[0.48, 0.48, 0.05, 48]} /></mesh>)}</group>
          <Ecriteau texte="le socle bouge avec le sol" l={1.7} h={0.24} position={[-0.3, 0.03, 0.83]} />
        </group>
        <group ref={ressort} position={[-0.1, 2.78, 0]}><mesh geometry={RESSORT} material={inox()} castShadow /></group>
        <group ref={stylo}><mesh position={[-0.1, 1.31, 0]} castShadow><cylinderGeometry args={[0.36, 0.36, 0.6, 48]} /><meshStandardMaterial color="#8c6a2c" metalness={0.85} roughness={0.3} /></mesh><mesh position={[0.36, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.02, 0.012, 0.32, 10]} /><meshStandardMaterial color="#c1121f" /></mesh></group>
      </Interactif>
      <Interactif nom="Sismogramme" onSelect={() => actions.auMateriel('sismogramme')} actif={sel === 'sismogramme'} halo={false} hauteurNom={3.7} position={[1.75, 0, -1.2]} rotation={[0, -0.08, 0]}><Moniteur dessiner={trace} cle={`${m.station}${pas}${JSON.stringify(m.noms)}${m.groupe}`} l={4} h={1.9} pied={1.75} /></Interactif>
      <Moniteur dessiner={plan} cle={`${m.station}${m.cercles.join()}`} l={1.75} h={1.4} pied={0.12} position={[0.75, 0, 0.75]} rotation={[-0.12, 0, 0]} />
    </group>
  );
}

// ——— Ondes : ressort et matière
const [ONX, NR] = [3.4, 120];
function deplacement(x, t, onde, milieu) {
  const v = onde === 'P' ? 1.9 : 1.15;
  const s = v * t - (x + ONX);
  if (s < 0) return 0;
  const e = Math.exp(-(((s % 3.2) - 0.75) ** 2) / 0.16);
  return Math.sin(((s % 3.2) - 0.75) * 7) * e * (traverse(onde, milieu) ? 1 : Math.exp(-(x + ONX) * 4)) * Math.min(1, t * 3);
}
function Ondes({ m, actions, sel }) {
  const [anneaux, grains, main] = [useRef(), useRef(), useRef()];
  const [NX, NY] = [46, 7];
  const boucle = useMemo(() => new THREE.TorusGeometry(0.3, 0.018, 8, 40), []);
  const teinte = COULEURS[m.onde];
  useAnime((_t, _dt) => {
    const o = new THREE.Object3D();
    for (let i = 0; i < NR; i++) { const x = -ONX + (i / (NR - 1)) * 2 * ONX; const d = deplacement(x, m.phase, m.onde, 'solide'); o.position.set(x + (m.onde === 'P' ? 0.2 * d : 0), m.onde === 'S' ? 0.4 * d : 0, 0); o.rotation.set(0, Math.PI / 2 + 0.09, 0); o.scale.setScalar(1); o.updateMatrix(); anneaux.current.setMatrixAt(i, o.matrix); }
    anneaux.current.instanceMatrix.needsUpdate = true;
    const h = alea(2); const c = new THREE.Color();
    for (let i = 0; i < NX * NY; i++) { const [a, b] = [i % NX, Math.floor(i / NX)]; const [j, k] = [h() - 0.5, h() - 0.5]; const L = m.milieu === 'liquide'; const x = -ONX + 0.1 + (a / (NX - 1)) * (2 * ONX - 0.2); const d = deplacement(x, m.phase, m.onde, m.milieu); o.position.set(x + (L ? j * 0.11 : 0) + (m.onde === 'P' ? 0.15 * d : 0), 0.2 + b * 0.175 + (L ? k * 0.1 : 0) + (m.onde === 'S' ? 0.17 * d : 0), 0); o.rotation.set(0, 0, 0); o.scale.setScalar(L ? 0.062 : 0.068); o.updateMatrix(); grains.current.setMatrixAt(i, o.matrix); c.set(L ? '#3f9fd8' : '#b98d5f').lerp(new THREE.Color(L ? '#c9ecff' : '#fff0c9'), Math.min(1, Math.abs(d))); grains.current.setColorAt(i, c); }
    grains.current.instanceMatrix.needsUpdate = true; if (grains.current.instanceColor) grains.current.instanceColor.needsUpdate = true;
    const d = deplacement(-ONX + 0.01, m.phase, m.onde, 'solide'); main.current.position.set(-ONX - 0.12 + (m.onde === 'P' ? 0.2 * d : 0), m.onde === 'S' ? 0.4 * d : 0, 0);
  });
  return (
    <group position={[0.05, 0, 0]}>
      <Interactif nom="Long ressort" onSelect={() => actions.auMateriel('ressort-ondes')} actif={sel === 'ressort-ondes'} halo={false} hauteurNom={0.8} position={[0, 2.9, -0.2]}>
        <instancedMesh ref={anneaux} args={[boucle, undefined, NR]} castShadow frustumCulled={false}><meshStandardMaterial color="#d5dbe2" metalness={0.75} roughness={0.25} /></instancedMesh>
        <group ref={main}><mesh castShadow><boxGeometry args={[0.1, 0.8, 0.8]} /><meshStandardMaterial color={teinte} roughness={0.45} /></mesh></group>
        <mesh position={[ONX + 0.12, 0, 0]} castShadow><boxGeometry args={[0.1, 0.8, 0.8]} /><meshStandardMaterial color="#23272d" roughness={0.45} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * (ONX + 0.28), -1.45, -0.1]} material={inox()} castShadow><cylinderGeometry args={[0.05, 0.05, 2.9, 18]} /></mesh>)}
        <Ecriteau texte={m.onde === 'P' ? 'onde P : pousse et tire' : 'onde S : secoue de côté'} fond={m.onde === 'P' ? '#ffe3cf' : '#d9ecff'} l={2.4} h={0.3} position={[-0.2, -0.95, 0.3]} />
      </Interactif>
      <Interactif nom={m.milieu === 'solide' ? 'Grains d’un solide' : 'Grains d’un liquide'} onSelect={() => actions.auMateriel('cuve-grains')} actif={sel === 'cuve-grains'} halo={false} hauteurNom={1.6} position={[0, 0.06, 0.9]}>
        <mesh position={[0, 0.72, -0.12]} receiveShadow><boxGeometry args={[2 * ONX + 0.2, 1.42, 0.04]} /><meshStandardMaterial color="#132238" roughness={0.6} /></mesh><mesh position={[0, 0.72, 0.12]}><boxGeometry args={[2 * ONX + 0.2, 1.42, 0.02]} /><meshPhysicalMaterial color="#d8ecf5" transparent opacity={0.1} roughness={0.03} clearcoat={1} depthWrite={false} /></mesh>
        <mesh position={[0, 0, 0]} castShadow><boxGeometry args={[2 * ONX + 0.4, 0.08, 0.5]} /><meshStandardMaterial color="#8a6b4c" roughness={0.6} /></mesh>
        <instancedMesh key={m.milieu} ref={grains} args={[BOULE, undefined, NX * NY]} frustumCulled={false}><meshStandardMaterial roughness={0.35} /></instancedMesh>
        <Ecriteau texte={`${m.milieu}${traverse(m.onde, m.milieu) ? ' : l’onde passe' : ' : l’onde s’arrête'}`} l={2.2} h={0.3} fond={traverse(m.onde, m.milieu) ? '#dff5e5' : '#fde0d8'} position={[-1.6, 0, 0.35]} />
      </Interactif>
    </group>
  );
}

// ——— Villes
let fissuresMat = null;
const fissures = () => { if (!fissuresMat) { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); const h = alea(4); g.strokeStyle = '#1d1511'; for (let k = 0; k < 9; k++) { let [x, y, a] = [h() * 512, h() * 512, h() * 6]; g.lineWidth = 3 + h() * 5; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 12; i++) { a += (h() - 0.5) * 1.5; x += Math.cos(a) * 32; y += Math.sin(a) * 32; g.lineTo(x, y); } g.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; fissuresMat = t; } return fissuresMat; };
const Fissures = ({ l, h, u, ...p }) => <mesh visible={u > 0.02} {...p}><planeGeometry args={[l, h]} /><meshBasicMaterial map={fissures()} transparent opacity={Math.min(1, u * 3)} depthWrite={false} /></mesh>;
const GRAVAT = rocher(1, 9, { detail: 2 });
function Gravats({ u, n = 70, couleur, graine }) {
  const set = (x) => { if (!x) return; const h = alea(graine); const o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const [r, a, s] = [0.6 + 1.5 * Math.sqrt(h()), h() * 6.28, 0.08 + 0.2 * h()]; o.position.set(r * Math.cos(a), s * 0.4, r * Math.sin(a) * 0.9 + 0.3); o.rotation.set(h() * 3, h() * 3, h() * 3); o.scale.setScalar(i / n < u * 1.2 - 0.2 ? s : 1e-4); o.updateMatrix(); x.setMatrixAt(i, o.matrix); } x.instanceMatrix.needsUpdate = true; };
  return <instancedMesh key={Math.round(u * 12)} ref={set} args={[GRAVAT, undefined, n]} castShadow receiveShadow><meshStandardMaterial color={couleur} roughness={1} /></instancedMesh>;
}
/** Un bâtiment qui oscille ; `u` : dégâts de 0 à 1 ; `force` : secousse en cours. */
function Oscille({ force, raideur = 1, isole = false, children, ...p }) {
  const ref = useRef();
  useAnime((t) => { const s = force * Math.sin(t * 17); ref.current.position.set(0.09 * s * (isole ? 0.35 : 1), 0, 0.03 * force * Math.sin(t * 23)); ref.current.rotation.z = -0.02 * s * raideur * (isole ? 0.25 : 1); });
  return <group {...p}><group ref={ref}>{children}</group></group>;
}
function MaisonBriques({ u, force }) {
  const mur = useMemo(() => repeter(enduit('#d9b98c'), 1, 1), []);
  const toit = useMemo(() => repeter(tole(), 2, 1), []);
  const f = lisse(0.45, 1, u);
  const P = ({ l, ...p }) => <group {...p}><group rotation={[1.42 * f, 0, 0]}><mesh position={[0, 0.95, 0]} castShadow receiveShadow><boxGeometry args={[l, 1.9, 0.16]} /><meshStandardMaterial {...mur} color="#c99b68" roughness={0.95} /></mesh><Fissures l={l} h={1.9} u={u} position={[0, 0.95, 0.085]} /></group></group>;
  return (
    <group><Oscille force={force}>
      <P l={2.6} position={[0, 0, 1]} /><P l={2.6} position={[0, 0, -1]} rotation={[0, Math.PI, 0]} /><P l={2} position={[1.3, 0, 0]} rotation={[0, Math.PI / 2, 0]} /><P l={2} position={[-1.3, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
      <mesh position={[-0.4, 0.75, 1.09]} visible={f < 0.02}><planeGeometry args={[0.7, 1.5]} /><meshStandardMaterial color="#3f7fb0" /></mesh><mesh position={[0.65, 1.15, 1.09]} visible={f < 0.02}><planeGeometry args={[0.55, 0.55]} /><meshStandardMaterial color="#2b2018" /></mesh>
      <group position={[0, 2 - 1.6 * f, 0]} rotation={[0.06 + 0.16 * f, 0, 0.2 * f]}><mesh castShadow><boxGeometry args={[3, 0.06, 2.6]} /><meshStandardMaterial {...toit} metalness={0.5} roughness={0.5} /></mesh></group>
    </Oscille><Gravats u={f} couleur="#c49a6c" graine={3} /></group>
  );
}
function Immeuble({ u, force, para, couleur }) {
  const mur = useMemo(() => repeter(enduit('#efe7d8'), 1, 1), []);
  const f = lisse(0.55, 1, u);
  const [N, H] = [3, 1.35];
  const y = (k) => (para ? 0.3 : 0.06) + Array.from({ length: k }, (_, i) => H * (1 - (i === 0 ? 0.9 : 0.8) * f)).reduce((a, b) => a + b, 0);
  return (
    <group>
      {para && <>{[[-1, 0.8], [1, 0.8], [-1, -0.8], [1, -0.8], [0, 0.8]].map(([x, z], i) => <mesh key={i} position={[x, 0.17, z]} castShadow><cylinderGeometry args={[0.2, 0.2, 0.24, 24]} /><meshStandardMaterial color="#1b1f25" roughness={0.8} /></mesh>)}<mesh position={[0, 0.03, 0]} receiveShadow><boxGeometry args={[2.9, 0.06, 2.4]} /><meshStandardMaterial color="#8d9297" /></mesh></>}
      <Oscille force={force} raideur={1.4} isole={para}>
        {Array.from({ length: N }, (_, k) => { const [a, b] = [y(k), y(k + 1)]; const h = Math.max(0.12, b - a - 0.12); return (
          <group key={k} position={[0.12 * k * f, a, 0]} rotation={[0, 0, f * (k % 2 ? 0.07 : -0.09)]}>
            <mesh castShadow receiveShadow><boxGeometry args={[2.7, 0.14, 2.2]} /><meshStandardMaterial color="#b9bcc0" roughness={0.85} /></mesh>
            {[[-1.22, 0.95], [1.22, 0.95], [-1.22, -0.95], [1.22, -0.95]].map(([x, z], i) => <mesh key={i} position={[x, h / 2 + 0.06, z]} castShadow><boxGeometry args={[0.18, h, 0.18]} /><meshStandardMaterial color="#a4a8ad" roughness={0.85} /></mesh>)}
            <mesh position={[0, h / 2 + 0.06, 0]} castShadow><boxGeometry args={[2.3, h, 1.8]} /><meshStandardMaterial {...mur} color={couleur} roughness={0.92} /></mesh>
            {f < 0.3 && [-0.65, 0.05, 0.75].map((x) => <mesh key={x} position={[x, h * 0.55 + 0.06, 0.905]}><planeGeometry args={[0.46, 0.55]} /><meshPhysicalMaterial color="#35506a" roughness={0.1} clearcoat={1} /></mesh>)}
            {para && [-1, 1].map((s) => <mesh key={s} position={[0, h / 2 + 0.06, 1.0]} rotation={[0, 0, s * Math.atan2(h, 2.4)]} castShadow><boxGeometry args={[2.62, 0.09, 0.07]} /><meshStandardMaterial color="#d9541e" metalness={0.4} roughness={0.4} /></mesh>)}
            <Fissures l={2.3} h={h} u={u} position={[0, h / 2 + 0.06, 0.915]} />
          </group>); })}
        <mesh position={[0.12 * N * f, y(N), 0]} rotation={[0, 0, -0.08 * f]} castShadow><boxGeometry args={[2.8, 0.14, 2.3]} /><meshStandardMaterial color="#b9bcc0" roughness={0.85} /></mesh>
      </Oscille><Gravats u={f} couleur="#a7a49e" graine={7} />
    </group>
  );
}
function Villes({ m, actions, sel }) {
  const I = intensiteVille(m.ville);
  const k = lisse(1.2, 5, m.tVille);
  const force = m.marche ? lisse(0, 0.8, m.tVille) * (1 - lisse(6, 8, m.tVille)) * lisse(1, 9, I) * 1.4 : 0;
  const u = (c) => degats(c, I) * k;
  const choix = m.degres[m.ville];
  const echelle = (g, l, h) => {
    g.fillStyle = '#fdfbf4'; g.fillRect(0, 0, l, h); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#10233f'; police(g, 0.062, h); g.fillText('Échelle d’intensité MSK', l * 0.05, h * 0.06);
    CLASSES.forEach((c, i) => { const y = h * (0.13 + i * 0.172); g.fillStyle = ['#e7f4e4', '#fff6cf', '#ffe2b0', '#ffc09a', '#f79a92'][i]; g.fillRect(l * 0.03, y, l * 0.94, h * 0.158); if (choix === c.id) { g.strokeStyle = '#1553c1'; g.lineWidth = 8; g.strokeRect(l * 0.03, y, l * 0.94, h * 0.158); } g.fillStyle = '#10233f'; police(g, 0.056, h); g.fillText(c.nom, l * 0.06, y + h * 0.036); g.font = `600 ${h * 0.038}px system-ui, sans-serif`; const mots = c.effets.split(' '); let [t, yy] = ['', y + h * 0.083]; for (const w of mots) { if (g.measureText(`${t} ${w}`).width > l * 0.86) { g.fillText(t, l * 0.06, yy); t = w; yy += h * 0.042; } else t = t ? `${t} ${w}` : w; } g.fillText(t, l * 0.06, yy); });
  };
  const sable = useMemo(() => repeter(sol('sable'), 14, 14), []);
  return (
    <group>
      <Interactif nom={cap(ville(m.ville).nom)} onSelect={() => actions.auMateriel('ville-secouee')} actif={sel === 'ville-secouee'} halo={false} hauteurNom={5.2} position={[0, 0, -4]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.5]} receiveShadow><planeGeometry args={[13, 6]} /><meshStandardMaterial {...sable} color="#e6d3ad" roughness={1} /></mesh>
        <group position={[-3.9, 0, 0.3]}><MaisonBriques u={u('banco')} force={force} /></group><group position={[-0.95, 0, 0]}><Immeuble u={u('beton')} force={force} couleur="#d8c7a4" /></group><group position={[2, 0, 0]}><Immeuble u={u('parasismique')} force={force} couleur="#c8d6de" para /></group>
        {[['banco', -3.9], ['beton', -0.95], ['parasismique', 2]].map(([c, x]) => <Ecriteau key={c} texte={CONSTRUCTIONS[c]} l={2.6} h={0.36} position={[x, 0.02, 2.35]} rotation={[-0.7, 0, 0]} />)}
        <Bouffees n={46} couleur="#cdb796" force={force > 0.4 && u('banco') > 0.4 ? 1 : 0} opacite={0.5} placer={(o, t, i, [a, b, c, d], f) => { const q = (a + t * 0.2) % 1; o.position.set(-3.9 + (b - 0.5) * 4 + (i % 2 && I >= 10 ? 3.2 : 0), 0.2 + 1.8 * q, 1 + (c - 0.5) * 2); o.rotation.set(b * 6, t * 0.3, 0); o.scale.setScalar(Math.max(1e-4, (0.25 + 0.5 * d) * Math.min(1, q * 5) * (1 - q) * f)); }} />
      </Interactif>
      <Neem position={[-7.5, 0, -10]} /><Neem position={[6.8, 0, -11]} scale={0.95} /><Neem position={[0.8, 0, -14]} /><Herbes zone={(a) => [(a() - 0.5) * 26, -8 - a() * 9]} nombre={400} />
      <Interactif nom="Échelle d’intensité MSK" onSelect={() => actions.auMateriel('echelle-msk')} actif={sel === 'echelle-msk'} halo={false} hauteurNom={3.2} position={[2.3, 0, 1.2]} rotation={[0, -0.22, 0]}><Moniteur dessiner={echelle} cle={`${choix}`} l={1.75} h={2.1} pied={0.75} /></Interactif>
      <Ecriteau texte={`${cap(ville(m.ville).nom)}, à ${ville(m.ville).d} km de l’épicentre`} sous="même séisme : magnitude 7, foyer à 15 km" l={3.1} h={0.62} fond={choix ? (choix === CLASSES.find((c) => I >= c.de && I <= c.a).id ? '#dff5e5' : '#fde0d8') : '#fdfbf4'} position={[-0.9, 0.02, 2.1]} rotation={[-0.6, 0, 0]} />
    </group>
  );
}

// ——— Globe
const RG = 2.1;
function Globe({ m, actions, sel }) {
  const L = 1400;
  const pas = Math.round(m.minutes * 4) / 4;
  const fond = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = L; const g = c.getContext('2d'); const h = alea(5);
    for (const q of COUCHES) { const [r0, r1] = [((RT - q.de) / RT) * (L / 2), ((RT - q.a) / RT) * (L / 2)]; const d = g.createRadialGradient(L / 2, L / 2, r1, L / 2, L / 2, Math.max(r1 + 1, r0)); const k = new THREE.Color(q.couleur); d.addColorStop(0, `#${k.clone().lerp(new THREE.Color('#ffd27a'), 0.28).getHexString()}`); d.addColorStop(1, `#${k.getHexString()}`); g.fillStyle = d; g.beginPath(); g.arc(L / 2, L / 2, r0, 0, 6.3); g.fill(); }
    for (let i = 0; i < 16000; i++) { const [r, a] = [Math.sqrt(h()) * L * 0.5, h() * 6.283]; g.fillStyle = h() > 0.5 ? 'rgba(255,240,200,.09)' : 'rgba(60,20,5,.12)'; const s = 1 + h() * 5; g.fillRect(L / 2 + r * Math.cos(a), L / 2 + r * Math.sin(a), s, s); }
    return c;
  }, []);
  const tex = useToile((g, l) => {
    g.drawImage(fond, 0, 0); const R = l / 2; const P = (x, y) => [R + x * R, R - y * R];
    m.limites.forEach((z) => { g.strokeStyle = '#ffffff'; g.lineWidth = z < 100 ? 3 : 6; g.setLineDash([20, 12]); g.beginPath(); g.arc(R, R, R * (1 - z / RT), 0, 6.3); g.stroke(); }); g.setLineDash([]);
    if (pas > 0) for (const r of rayons()) { const p = jusqua(r, pas); g.strokeStyle = r.onde === 'P' ? '#ffffff' : '#2b8cff'; g.lineWidth = r.onde === 'P' ? 4.5 : 5.5; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(...P(p[i], p[i + 1])); g.stroke(); const [x, y] = P(p[p.length - 2], p[p.length - 1]); g.fillStyle = r.onde === 'P' ? '#ff6a1a' : '#0b3f8c'; g.beginPath(); g.arc(x, y, 10, 0, 6.3); g.fill(); }
    const [sx] = P(1 - m.sonde / RT, 0); g.strokeStyle = '#ffe600'; g.lineWidth = 7; g.beginPath(); g.moveTo(l, R); g.lineTo(sx, R); g.stroke(); g.fillStyle = '#ffe600'; g.beginPath(); g.arc(sx, R, 15, 0, 6.3); g.fill(); g.strokeStyle = '#16203a'; g.lineWidth = 4; g.stroke();
  }, `${pas}${m.sonde}${m.limites.join()}`, L, L);
  const courbes = (g, l, h) => {
    const s = (k) => VITESSES.map((v) => [v[0] / 1000, v[k]]);
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: 6.4, pas: 1 }, axeY: { min: 0, max: 14, pas: 2 }, titreX: 'profondeur (milliers de km)', titreY: '', series: [{ couleur: COULEURS.P, points: s(1) }, { couleur: COULEURS.S, points: s(2) }, { couleur: '#ffe600', points: [[m.sonde / 1000, 0], [m.sonde / 1000 + 0.001, 14]] }] });
    g.textAlign = 'left'; police(g, 0.06, h); g.fillStyle = COULEURS.P; g.fillText('ondes P (km/s)', l * 0.14, h * 0.06); g.fillStyle = COULEURS.S; g.fillText('ondes S (km/s)', l * 0.55, h * 0.06);
  };
  const c = aTrouver(m);
  return (
    <group position={[-0.35, 0, 0]}>
      <Interactif nom="Globe ouvert" onSelect={() => actions.auMateriel('globe-ouvert')} actif={sel === 'globe-ouvert'} halo={false} hauteurNom={2.3} position={[-0.95, 2.42, -0.3]} rotation={[0, 0.3, 0]}>
        <mesh rotation={[0, Math.PI, 0]} castShadow><sphereGeometry args={[RG, 96, 64, 0, Math.PI]} /><meshStandardMaterial map={toileMonde(false)} roughness={0.7} side={THREE.DoubleSide} /></mesh>
        <mesh onClick={(e) => { e.stopPropagation(); if (e.uv) actions.toucherCouche((1 - Math.min(1, Math.hypot(e.uv.x * 2 - 1, e.uv.y * 2 - 1))) * RT); }}><circleGeometry args={[RG, 128]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
        <mesh position={[0, RG + 0.05, 0.02]}><octahedronGeometry args={[0.1]} /><meshStandardMaterial color="#e2332b" emissive="#e2332b" emissiveIntensity={0.7} /></mesh><Etiquette position={[0, RG + 0.3, 0]}>foyer du séisme</Etiquette>
        {m.couches.map((id) => { const q = COUCHES.find((x) => x.id === id); const r = RG * (1 - (Math.min(q.a, 6371) + q.de) / 2 / RT); const a = { lithosphere: 2.5, asthenosphere: 2.95, manteau: 3.5, 'noyau-externe': 3.75, 'noyau-interne': 4.71 }[id]; return <Etiquette key={id} position={[r * Math.cos(a), r * Math.sin(a) * (id === 'noyau-interne' ? 0.4 : 1), 0.08]}>{q.nom}</Etiquette>; })}
      </Interactif>
      <mesh position={[-0.95, 0.16, -0.3]} castShadow><cylinderGeometry args={[0.5, 0.75, 0.32, 48]} /><meshStandardMaterial color="#5b4232" roughness={0.5} /></mesh>
      <Interactif nom="Courbes de vitesse" onSelect={() => actions.auMateriel('courbe-vitesses')} actif={sel === 'courbe-vitesses'} halo={false} hauteurNom={4.1} position={[2.55, 0, -0.7]} rotation={[0, -0.12, 0]}><Moniteur dessiner={courbes} cle={`${m.sonde}`} l={2.7} h={2.1} pied={1.75} /></Interactif>
      <Ecriteau texte={c ? `Touche : ${c.nom}` : 'Les cinq couches sont trouvées'} sous={`sonde à ${fr(m.sonde, 0)} km : ${coucheA(m.sonde).etat}`} l={2.7} h={0.48} fond={c ? '#fff6d6' : '#dff5e5'} position={[-1.7, 0.02, 2.0]} rotation={[-0.35, 0.08, 0]} />
    </group>
  );
}

// ——— Monde
const CONE = new THREE.ConeGeometry(1, 1, 18, 1);
const EPICENTRES = (() => { const h = alea(21); const l = []; for (const t of LIMITES_PLAQUES) for (let i = 1; i < t.length; i++) { const [[a, b], [c, d]] = [t[i - 1], t[i]]; const n = Math.ceil(Math.hypot(a - c, b - d) / 1.6); for (let k = 0; k < n; k++) if (h() < 0.75) { const s = b > 24 && a > 0 && a < 100 ? 7 : 2.4; l.push([a + ((c - a) * k) / n + (h() - 0.5) * s, b + ((d - b) * k) / n + (h() - 0.5) * s]); } } for (let i = 0; i < 26; i++) l.push([h() * 340 - 170, h() * 110 - 50]); return l; })();
function Points() {
  const set = (x) => { if (!x) return; const h = alea(3); const o = new THREE.Object3D(); EPICENTRES.forEach(([a, b], i) => { const [u, v] = surCarte(a, b); o.position.set(u, v, 0.02); o.scale.setScalar(0.018 + 0.022 * h() ** 3); o.updateMatrix(); x.setMatrixAt(i, o.matrix); }); x.instanceMatrix.needsUpdate = true; };
  return <instancedMesh ref={set} args={[BOULE, undefined, EPICENTRES.length]}><meshStandardMaterial color="#c9261f" roughness={0.6} /></instancedMesh>;
}
function Repere({ x, m, actions }) {
  const g = m.risques[x.id];
  const actif = m.lieu === x.id;
  const c = g === undefined ? '#ffd23c' : g === x.souvent ? (g ? '#ff7a1a' : '#2fae6b') : '#8a8f98';
  return (
    <Interactif nom={cap(x.nom)} onSelect={() => actions.lieu(x.id)} actif={actif} halo={false} hauteurNom={0.35} position={[...surCarte(x.lon, x.lat), 0]}>
      <mesh geometry={CONE} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.16]} scale={actif ? [0.13, 0.32, 0.13] : [0.09, 0.24, 0.09]} castShadow><meshStandardMaterial color={c} roughness={0.5} emissive={c} emissiveIntensity={0.25} /></mesh><mesh position={[0, 0, 0.33]} geometry={BOULE} scale={actif ? 0.13 : 0.09}><meshStandardMaterial color={c} roughness={0.4} emissive={c} emissiveIntensity={0.25} /></mesh>
      {actif && <mesh position={[0, 0, 0.03]}><ringGeometry args={[0.18, 0.24, 40]} /><meshBasicMaterial color="#ffffff" /></mesh>}
    </Interactif>
  );
}
function Monde({ m, actions, sel }) {
  const x = lieu(m.lieu);
  const g = m.risques[x.id];
  return (
    <group position={[-0.25, 0, 0]}>
      <Interactif nom="Carte des séismes" onSelect={() => actions.auMateriel('carte-seismes')} actif={sel === 'carte-seismes'} halo={false} hauteurNom={2.3} position={[0, 2.62, -0.9]} rotation={[-0.12, 0, 0]}><CarteMonde plaques={m.plaques} /><Points />{LIEUX.map((q) => <Repere key={q.id} x={q} m={m} actions={actions} />)}</Interactif>
      <Ecriteau texte={cap(x.nom)} sous={g === undefined ? 'séismes fréquents ou rares ?' : g === x.souvent ? `${g ? 'séismes fréquents' : 'séismes rares'} : juste` : 'à revoir'} fond={g === undefined ? '#fdfbf4' : g === x.souvent ? '#dff5e5' : '#fde0d8'} l={2.9} h={0.55} position={[-1.5, 0.05, 2.5]} rotation={[-0.3, 0, 0]} />
    </group>
  );
}

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  faille: (a) => ({ position: [0, 4.6, e(a, 16.4, 11.8)], cible: [0, a < 1 ? 1.5 : 1.55, 0] }),
  sismographe: (a) => ({ position: [0, 3.9, e(a, 14, 11.6)], cible: [0, a < 1 ? 1.2 : 1.4, 0] }),
  ondes: (a) => ({ position: [0, 3.6, e(a, 14.4, 11.8)], cible: [0, a < 1 ? 1.3 : 1.35, 0] }),
  villes: (a) => ({ position: [0, 2.6, e(a, 15, 10.4)], cible: [0, a < 1 ? 1.4 : 1.6, -1] }),
  globe: (a) => ({ position: [0, 3.7, e(a, 13.6, 11.8)], cible: [0, a < 1 ? 1.6 : 1.75, 0] }),
  monde: (a) => ({ position: [0, 3.4, e(a, 14.4, 11.6)], cible: [0, a < 1 ? 1.4 : 1.6, 0] }),
};
const NOMS = { faille: 'Faille qui casse sous un village', sismographe: 'Sismographe, sismogramme et carte des stations', ondes: 'Ressort et grains traversés par une onde', villes: 'Trois constructions secouées', globe: 'Globe terrestre ouvert', monde: 'Carte des séismes du monde' };
const VUES = { faille: Faille, sismographe: Sismographe, ondes: Ondes, villes: Villes, globe: Globe, monde: Monde };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = VUES[m.poste];
  const dehors = m.poste === 'villes';
  return (
    <SceneSVT key={dehors ? 'dehors' : 'labo'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={dehors ? { min: 2, max: 20, polaire: 1.54 } : { min: 1.4, max: 18, polaire: 1.55 }} distanceVise={dehors ? 5 : 3.8}>
      {dehors ? <Exterieur etendueOmbres={7} soleil={[-0.5, 0.62, 0.6]} brume={[30, 90]} /> : <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={5.4} soleil={[-0.45, 0.8, 0.55]} />}
      <V m={m} actions={actions} sel={sel} />
    </SceneSVT>
  );
}

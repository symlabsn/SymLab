'use client';
// Deux falaises éloignées : chaque couche se fouille, son fossile apparaît dans la roche et, agrandi, sur la caisse de
// fouille. Des cordes relient les couches de même âge ; un panneau montre quand chaque espèce a vécu.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FALAISES, FOSSILES, coucheDe, memeAge } from '@/lab-engine/models/chronologie/modele';
import { matBois } from '../commun/marche';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { Interactif, Particules } from '../svt3d/Ambiance';
import { fbm2 } from '../svt3d/bruit';
import { matDessus } from '../svt3d/coupe';
import { Baobab, Herbes } from '../svt3d/flore';
import { ASPECTS, materiauRoche } from '../svt3d/roche-solide';
import { ERE_COULEUR, FOSSILE_COULEUR, prises } from './noms';
import { Eboulis, FossileRelief } from './fossiles3D';

const POLICE = 'system-ui, sans-serif';
const CX = { nord: -1.95, sud: 1.95 };
const [A, B, H] = [0.98, 0.85, 0.52];
const RETRAIT = { calcaire: 0.05, gres: 0.03, ardoise: 0.02, argile: -0.055 };
const TON = { N1: { pateC: '#cdbb92' }, N3: { pateC: '#e6dcc0' }, N4: { pateC: '#d8c79a' }, S4: { pateC: '#e9dcb8', tache: 1 } };
// Herbes : zones et tailles gardées hors du rendu, pour ne semer qu'une fois.
const SUR = Object.fromEntries(['nord', 'sud'].map((c) => [c, (h) => [CX[c] + (h() - 0.5) * 1.6, -0.15 + (h() - 0.5) * 1.3]]));
const PLAINE = (h) => { const [x, z] = [(h() - 0.5) * 9, -3 + h() * 5.4]; return Math.abs(Math.abs(x) - 1.95) < 1.15 && z < 1.1 ? [x, -4] : [x, z]; };
const [RASE, HAUTE] = [[0.05, 0.13], [0.06, 0.2]];
/** Point du bord de la falaise : `u` de 0 à 1 fait le tour par l'avant, `y` la hauteur. */
function bord(cote, u, y, i, p) {
  const a = (-0.12 + 1.24 * u) * Math.PI; const [c, s] = [Math.cos(a), Math.sin(a)]; const q = (Math.abs(c) ** 3.2 + Math.abs(s) ** 3.2) ** (-1 / 3.2);
  const g = cote === 'nord' ? 3 : 17; const w = (y - i * H) / H; const banc = Math.floor(w * 5) / 5;
  const d = 0.1 * (1 - y / (4 * H)) + RETRAIT[FALAISES[cote].couches[i].roche] + 0.12 * fbm2(u * 7 + g, y * 1.6, { octaves: 5 }) + 0.05 * fbm2(u * 16 + g, banc * 9 + i, { octaves: 2 }) - 0.03 * Math.exp(-((Math.min(w, 1 - w) / 0.05) ** 2));
  p[0] = CX[cote] + c * q * (A + d); p[1] = y; p[2] = -0.15 + s * q * (B + d);
}
function Couche({ cote, i, m, actions }) {
  const c = FALAISES[cote].couches[i];
  const geo = useMemo(() => {
    const [n, v] = [130, 16]; const pos = []; const idx = []; const p = [0, 0, 0];
    for (let j = 0; j <= v; j++) for (let k = 0; k <= n; k++) { bord(cote, k / n, (i + j / v) * H, i, p); pos.push(...p); if (k < n && j < v) { const q = j * (n + 1) + k; idx.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); } }
    // Dessus de la couche, visible dans les creux et au sommet.
    const o = pos.length / 3; pos.push(CX[cote], (i + 1) * H, -0.15); for (let k = 0; k <= n; k++) { bord(cote, k / n, (i + 1) * H - 1e-4, i, p); pos.push(p[0], (i + 1) * H, p[2]); if (k < n) idx.push(o, o + k + 2, o + k + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }, [cote, i]);
  const r = useMemo(() => { const t = TON[c.id] ?? {}; const base = ASPECTS[c.roche]; return materiauRoche({ ...base, feuillet: Math.max(base.feuillet, c.roche === 'argile' ? 0.75 : 0.45), pli: 0.02, ...t, ...(t.pateC ? { pateC: new THREE.Color(t.pateC) } : {}) }, { echelle: 0.95 }); }, [c.id, c.roche]);
  useEffect(() => () => { geo.dispose(); r.mat.dispose(); }, [geo, r]);
  const vue = m.vues.includes(c.id);
  const place = useMemo(() => { const p = [0, 0, 0]; bord(cote, cote === 'nord' ? 0.55 : 0.45, (i + 0.5) * H, i, p); return p; }, [cote, i]);
  const u = useRef(vue ? 1 : 0); const f = useRef();
  useAnime((t, dt) => { u.current = Math.max(0, Math.min(1, u.current + (vue ? 1 : -1) * (dt >= 1 ? 1 : dt * 2.2))); f.current.visible = u.current > 0.02; f.current.scale.setScalar(0.27 * (1 - (1 - u.current) ** 3)); });
  const choisi = m.couche === c.id; const x = CX[cote] + (cote === 'nord' ? 0.56 : -0.56);
  const tex = useToile((g, l, h) => { g.clearRect(0, 0, l, h); g.fillStyle = choisi ? '#ffcf3a' : '#fffdf6'; g.beginPath(); g.roundRect(6, 6, l - 12, h - 12, 26); g.fill(); g.lineWidth = 10; g.strokeStyle = vue ? FOSSILE_COULEUR[c.fossile] : '#10233f'; g.stroke(); g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.62}px ${POLICE}`; g.fillText(c.id, l / 2, h * 0.55); }, `${c.id}${choisi}${vue}`, 220, 132);
  return (
    <Interactif nom={`Couche ${c.id} : ${{ calcaire: 'calcaire', argile: 'argile', gres: 'grès', ardoise: 'ardoise' }[c.roche]}`} halo={false} hauteurNom={(i + 1) * H + 0.15} position={[0, 0, 0]} onSelect={() => { actions.voir('falaises-fossiles'); actions.fouiller(c.id); }}>
      <mesh geometry={geo} material={r.mat} castShadow receiveShadow />
      <group ref={f} position={[place[0], place[1], place[2] + 0.03]}><FossileRelief id={c.fossile} dalle={false} rotation={[-0.08, 0, c.fossile === 'mesosaure' ? 0 : 0.3]} /></group>
      <mesh position={[x, (i + 0.5) * H, 0.93 + 0.1 * (1 - i / 4)]} renderOrder={7}><planeGeometry args={[0.35, 0.21]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh>
    </Interactif>
  );
}
function Sommet({ cote }) {
  const geo = useMemo(() => {
    const [n, k] = [90, 14]; const pos = []; const col = []; const idx = []; const p = [0, 0, 0]; const c = new THREE.Color(); const [a, b] = [new THREE.Color('#8c8a45'), new THREE.Color('#c2a56b')];
    for (let j = 0; j <= k; j++) for (let i = 0; i <= n; i++) { bord(cote, i / n, 4 * H - 1e-4, 3, p); const r = j / k; const x = CX[cote] + (p[0] - CX[cote]) * r; const z = -0.15 + (p[2] + 0.15) * r; const y = 4 * H + 0.06 * (1 - r ** 6) + 0.05 * (1 - r ** 4) * fbm2(x * 2.4, z * 2.4, { octaves: 3 }); pos.push(x, y, z); c.lerpColors(a, b, Math.min(1, Math.max(0, 0.5 + 1.1 * fbm2(x * 4, z * 4) + (r > 0.94 ? 0.4 : 0)))); col.push(c.r, c.g, c.b); if (i < n && j < k) { const q = j * (n + 1) + i; idx.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }, [cote]);
  useEffect(() => () => geo.dispose(), [geo]);
  const x = CX[cote];
  return (
    <group>
      <mesh geometry={geo} material={matDessus()} receiveShadow />
      <group position={[0, 4 * H + 0.05, 0]}><Herbes zone={SUR[cote]} nombre={240} hauteur={RASE} largeur={0.007} graine={cote === 'nord' ? 3 : 8} /></group>
      <Baobab graine={cote === 'nord' ? 4 : 9} fruits={3} densite={0.45} position={[x + (cote === 'nord' ? -0.35 : 0.3), 4 * H + 0.05, -0.35]} scale={0.17} />
    </group>
  );
}
/** Corde tendue entre deux couches de même âge (bleue) ou non (rouge). */
function Lien({ a, b }) {
  const bon = memeAge(a, b);
  const geo = useMemo(() => {
    const p = [0, 0, 0]; const l = (id) => { const cote = id[0] === 'N' ? 'nord' : 'sud'; const i = FALAISES[cote].couches.findIndex((c) => c.id === id); bord(cote, cote === 'nord' ? 0.15 : 0.85, (i + 0.5) * H, i, p); return new THREE.Vector3(...p); };
    const [P, Q] = [l(a), l(b)]; const pts = Array.from({ length: 24 }, (_, k) => { const t = k / 23; const v = P.clone().lerp(Q, t); v.y -= 0.16 * 4 * t * (1 - t); return v; });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.022, 10);
  }, [a, b]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} castShadow><meshStandardMaterial color={bon ? FOSSILE_COULEUR[coucheDe(a).fossile] : '#d8322b'} roughness={0.6} emissive={bon ? '#000000' : '#6a0f08'} /></mesh>;
}
/** Panneau : durée de vie de chaque espèce, de 540 millions d'années à aujourd'hui. */
export function dessinerDurees(g, L, H2, m, fond = '#0d1b2e') {
  g.fillStyle = fond; g.fillRect(0, 0, L, H2);
  const [x0, x1, y0, y1] = [L * 0.245, L * 0.965, H2 * 0.2, H2 * 0.86]; const X = (ma) => x0 + ((540 - ma) / 540) * (x1 - x0);
  g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `800 ${H2 * 0.068}px ${POLICE}`; g.textAlign = 'left'; g.fillText('Quand ces espèces ont-elles vécu ?', L * 0.03, H2 * 0.065);
  for (const [k, n, a, b] of [['paleozoique', 'Paléozoïque', 540, 252], ['mesozoique', 'Mésozoïque', 252, 66], ['cenozoique', 'Cén.', 66, 0]]) { g.fillStyle = ERE_COULEUR[k]; g.fillRect(X(a), H2 * 0.115, X(b) - X(a) - 2, H2 * 0.075); g.fillStyle = '#10233f'; g.font = `700 ${H2 * 0.048}px ${POLICE}`; g.textAlign = 'center'; g.fillText(n, (X(a) + X(b)) / 2, H2 * 0.155, X(b) - X(a) - 4); }
  g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 2; g.fillStyle = '#cfe0f5'; g.font = `600 ${H2 * 0.046}px ${POLICE}`;
  for (const v of [500, 400, 300, 200, 100, 0]) { g.beginPath(); g.moveTo(X(v), y0); g.lineTo(X(v), y1); g.stroke(); g.textAlign = v ? 'center' : 'right'; g.fillText(v ? `${v}` : 'auj.', v ? X(v) : L * 0.99, H2 * 0.9); }
  g.textAlign = 'center'; g.fillText('millions d’années', (x0 + x1) / 2, H2 * 0.962);
  const vus = new Set(m.vues.map((c) => coucheDe(c).fossile)); const l = ['trilobite', 'mesosaure', 'ammonite', 'nummulite', 'coquille', 'coelacanthe']; const p = (y1 - y0) / l.length;
  l.forEach((f, i) => { const on = vus.has(f) || f === 'coelacanthe'; const y = y0 + p * (i + 0.5); const F = FOSSILES[f]; const actif = m.couche && coucheDe(m.couche).fossile === f; g.textAlign = 'left'; g.font = `${actif ? 800 : 600} ${H2 * 0.052}px ${POLICE}`; g.fillStyle = on ? (actif ? '#ffcf3a' : '#fff') : '#6b7f9c'; g.fillText(on ? F.nom : '?', L * 0.03, y, L * 0.2); if (!on) return; g.fillStyle = FOSSILE_COULEUR[f]; const w = Math.max(7, X(F.a) - X(F.de)); g.beginPath(); g.roundRect(X(F.a) - w, y - p * 0.27, w, p * 0.54, 6); g.fill(); if (actif) { g.strokeStyle = '#ffcf3a'; g.lineWidth = 4; g.stroke(); } });
}
function Caisse({ m, actions, sel }) {
  const prise = prises(actions, sel);
  const c = m.couche ? coucheDe(m.couche) : null; const f = c?.fossile;
  const ref = useRef(); const u = useRef(1); const avant = useRef(f);
  useAnime((t, dt) => { if (avant.current !== m.couche) { avant.current = m.couche; u.current = 0; } u.current = Math.min(1, u.current + (dt >= 1 ? 1 : dt * 1.8)); if (!ref.current) return; const k = 1 - (1 - u.current) ** 3; ref.current.scale.setScalar(0.86 * (0.4 + 0.6 * k)); ref.current.rotation.y = 0.32 * Math.sin(t * 0.5) + (1 - k) * 2; });
  return (
    <group position={[0.02, 0, 1.45]}>
      <Interactif {...prise('table-fossiles', { hauteurNom: 1.7 })}>
        <mesh position={[0, 0.17, 0]} material={matBois('clair')} castShadow receiveShadow><boxGeometry args={[1.35, 0.3, 0.62]} /></mesh>
        {[-0.62, 0.62].map((x) => <mesh key={x} position={[x, 0.17, 0.325]} material={matBois('fonce')} castShadow><boxGeometry args={[0.07, 0.34, 0.03]} /></mesh>)}
        <mesh position={[0, 0.335, 0]} receiveShadow><boxGeometry args={[1.2, 0.03, 0.5]} /><meshStandardMaterial color="#d9bd86" roughness={1} /></mesh>
        <mesh position={[0, 0.365, 0]} material={matBois('fonce')} castShadow><cylinderGeometry args={[0.24, 0.27, 0.05, 40]} /></mesh>
        <group position={[0, f === 'mesosaure' ? 0.79 : 1.0, 0]}><group ref={ref}>{f && <FossileRelief id={f} roche={c.roche === 'ardoise' ? 'ardoise' : c.roche} rotation={[-0.16, 0, 0]} />}</group></group>
      </Interactif>
      <Ecriteau texte={f ? FOSSILES[f].nom : 'Fossile à trouver'} sous={f ? `couche ${c.id}` : 'touche une couche'} l={0.95} h={0.27} position={[0, 0.02, 0.47]} />
    </group>
  );
}
export function PosteFossiles({ m, actions, sel }) {
  const prise = prises(actions, sel);
  return (
    <>
      <Interactif {...prise('falaises-fossiles', { hauteurNom: 2.5 })}>
        {['nord', 'sud'].map((c) => <group key={c}>{[0, 1, 2, 3].map((i) => <Couche key={i} cote={c} i={i} m={m} actions={actions} />)}<Sommet cote={c} /></group>)}
      </Interactif>
      <Eboulis roche="calcaire" graine={2} places={[[-2.75, 0.03, 1.05, 0.13, 1], [-1.2, 0.02, 1.0, 0.09, 2], [-1.62, 0.02, 1.16, 0.07, 0.4], [-0.86, 0.03, 0.55, 0.12, 3]]} />
      <Eboulis roche="gres" graine={8} places={[[2.8, 0.03, 0.95, 0.12, 1], [1.25, 0.02, 1.02, 0.1, 2], [1.7, 0.02, 1.15, 0.06, 0.4], [0.92, 0.03, 0.5, 0.11, 3]]} />
      {m.liens.map(([a, b]) => <Lien key={`${a}${b}`} a={a} b={b} />)}
      <Moniteur l={1.86} h={1.24} pied={2.0} incline={-0.02} position={[0, 0, -0.95]} cle={`${m.vues.join()}|${m.couche}`} dessiner={(g, L, h) => dessinerDurees(g, L, h, m)} />
      <Ecriteau texte="Falaise nord" l={0.95} h={0.2} position={[-1.95, 0.02, 1.22]} />
      <Ecriteau texte="Falaise sud, à 40 km" l={1.15} h={0.2} position={[1.95, 0.02, 1.22]} />
      <Caisse m={m} actions={actions} sel={sel} />
      <Herbes zone={PLAINE} nombre={320} hauteur={HAUTE} largeur={0.009} graine={12} />
      <Poussiere m={m} />
    </>
  );
}
/** Poussière et éclats quand on casse la roche. */
function Poussiere({ m }) {
  const t = useRef(0); const n = useRef(m.n); const lieu = useRef([0, 0, 0]);
  useAnime((s, dt) => { if (n.current !== m.n) { n.current = m.n; if (m.geste === 'fouiller' && m.couche) { t.current = 0.9; const cote = m.couche[0] === 'N' ? 'nord' : 'sud'; const i = Number(m.couche[1]) - 1; bord(cote, cote === 'nord' ? 0.55 : 0.45, (i + 0.5) * H, i, lieu.current); } } t.current = dt >= 1 ? 0 : Math.max(0, t.current - dt); });
  return <Particules nombre={60} taille={0.05} couleur="#d8c49a" graine={3} init={(i, p, r, debut) => { p.x = lieu.current[0] + (r() - 0.5) * 0.3; p.y = debut ? -50 : lieu.current[1] + (r() - 0.5) * 0.25; p.z = lieu.current[2] + 0.05; p.vx = (r() - 0.5) * 0.8; p.vy = 0.5 * r(); p.vz = 0.3 + 0.6 * r(); p.age = 0; }} maj={(p, dt) => { if (t.current <= 0 && p.age === 0) { p.y = -50; return t.current <= 0; } p.age += dt; p.vy -= 2.6 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0.01) { if (t.current > 0) return false; p.y = -50; p.age = 0; } return true; }} />;
}
